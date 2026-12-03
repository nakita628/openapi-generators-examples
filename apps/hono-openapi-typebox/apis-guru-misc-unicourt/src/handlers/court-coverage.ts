import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CourtCoverageSchema, ExceptionSchema } from '../components'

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

export const courtCoverageHandler = new Hono().get(
  '/courtCoverage/:courtId',
  describeRoute({
    description: 'Gets Court Coverage of all courts.',
    operationId: 'getCourtCoverage',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { CourtCoverageResponse: { $ref: '#/components/examples/CourtCoverage' } },
            schema: resolver(toStandardSchemaV1(CourtCoverageSchema)),
          },
        },
        description: 'The request is received.',
      },
      '404': {
        content: {
          'application/json': {
            examples: {
              RequestedCourtIdIsInvalid: { $ref: '#/components/examples/FailureInvalidCourtId' },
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
    summary: 'Gets Court Coverage of all courts of specific type.',
    tags: ['Court Availability API'],
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({
        courtId: Type.String({ minLength: 18, maxLength: 18, examples: ['CORTV4vCEaKrhystBz'] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
