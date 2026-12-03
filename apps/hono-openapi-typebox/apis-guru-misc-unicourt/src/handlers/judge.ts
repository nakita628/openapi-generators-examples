import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ExceptionSchema, JudgeSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const judgeHandler = new Hono().get(
  '/judge/:judgeId',
  describeRoute({
    description: 'Retrieve the judge with the specified judgeId value.',
    operationId: 'getJudgeById',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { AllJudgesForACase: { $ref: '#/components/examples/CaseApiJudgeResponse' } },
            schema: resolver(toStandardSchemaV1(JudgeSchema)),
          },
        },
        description: 'The request is recieved.',
      },
      '404': {
        content: {
          'application/json': {
            examples: {
              RequestedJudgeIdIsInvalid: { $ref: '#/components/examples/FailureInvalidJudgeId' },
            },
            schema: resolver(toStandardSchemaV1(ExceptionSchema)),
          },
        },
        description: 'Resource Not Found',
      },
      '451': {
        content: {
          'application/json': {
            examples: { SealedCase: { $ref: '#/components/examples/SealedCase' } },
            schema: resolver(toStandardSchemaV1(ExceptionSchema)),
          },
        },
        description: 'Sealed Case',
      },
      '500': {
        content: {
          'application/json': {
            examples: { ServerError: { $ref: '#/components/examples/FailureServerError' } },
            schema: resolver(toStandardSchemaV1(ExceptionSchema)),
          },
        },
        description: 'Server Error',
      },
    },
    security: [{ bearerAuth: [] }],
    summary: 'Gets details for a requested Judge ID.',
    tags: ['Case Docket API'],
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({
        judgeId: Type.String({ minLength: 18, maxLength: 18, examples: ['JUDGgue04d2894de7a'] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
