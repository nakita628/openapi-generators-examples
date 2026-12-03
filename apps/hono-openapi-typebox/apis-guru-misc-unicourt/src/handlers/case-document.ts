import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CaseDocumentSchema, ExceptionSchema } from '../components'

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

export const caseDocumentHandler = new Hono().get(
  '/caseDocument/:caseDocumentId',
  describeRoute({
    description: 'Gets details for a requested Document ID.',
    operationId: 'getDocumentById',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              CaseDocument: { $ref: '#/components/examples/CaseApiCaseDocumentResponse' },
            },
            schema: resolver(toStandardSchemaV1(CaseDocumentSchema)),
          },
        },
        description: 'The request is recieved.',
      },
      '404': {
        content: {
          'application/json': {
            examples: {
              RequestedCaseDocumentIdIsInvalid: {
                $ref: '#/components/examples/FailureInvalidCaseDocumentId',
              },
            },
            schema: resolver(toStandardSchemaV1(ExceptionSchema)),
          },
        },
        description: 'Resource Not Found',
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
    summary: 'Gets details for a requested Document ID.',
    tags: ['Case Documents API'],
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({
        caseDocumentId: Type.String({
          minLength: 18,
          maxLength: 18,
          examples: ['CDOCag3e5eba43b870'],
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
