import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const v1Handler = new Hono().get(
  '/v1/iec/:iec',
  describeRoute({
    description: 'Description of Importer-Exporter Code (IEC) Verification API.',
    operationId: 'Importer-Exporter Code Verification API',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  addressLine1: Type.String({ minLength: 1, examples: ['Noida'] }),
                  addressLine2: Type.String({ examples: [''] }),
                  branch: Type.Array(
                    Type.Object({
                      badd1: Type.String({ minLength: 1, examples: ['Bokaro'] }),
                      badd2: Type.String({ examples: [''] }),
                      branchCode: Type.String({ minLength: 1, examples: [1] }),
                      city: Type.String({ minLength: 1, examples: ['Bokaro'] }),
                      pin: Type.String({ minLength: 1, examples: [827012] }),
                      state: Type.String({ minLength: 1, examples: ['JHARKHAND'] }),
                    }),
                    { minItems: 1, uniqueItems: true },
                  ),
                  city: Type.String({ minLength: 1, examples: ['Bokaro'] }),
                  dataAsOn: Type.String({ format: 'date-time' }),
                  directors: Type.Array(
                    Type.Object({
                      name: Type.String({ minLength: 1, examples: ["Mukund's IEC"] }),
                    }),
                    { minItems: 1, uniqueItems: true },
                  ),
                  entityName: Type.String({ minLength: 1, examples: ["Mukund's IEC"] }),
                  exporterType: Type.String({ minLength: 1, examples: [1] }),
                  iec: Type.String({ minLength: 1, examples: ['CGRPK3746C'] }),
                  iecIssueDate: Type.String({ minLength: 1, examples: [8062020] }),
                  iecModificationDate: Type.String({ examples: [''] }),
                  iecStatus: Type.String({ minLength: 0, examples: [0] }),
                  natureOfConcern: Type.String({ minLength: 1, examples: [1] }),
                  pan: Type.String({ minLength: 1, examples: ['CGRPK3746CFT001'] }),
                  pin: Type.String({ minLength: 1, examples: [827012] }),
                  state: Type.String({ minLength: 1, examples: ['JHARKHAND'] }),
                }),
              ),
            ),
          },
        },
        description: 'successful operation',
      },
      '400': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  error: Type.Optional(
                    Type.Union([
                      Type.Literal('invalid parameter'),
                      Type.Literal('missing parameter'),
                    ]),
                  ),
                  errorDescription: Type.Optional(
                    Type.Union([
                      Type.Literal('Bad request'),
                      Type.Literal('Please provide all mandatory parameters.'),
                    ]),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'Bad Request',
      },
      '401': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  error: Type.Optional(
                    Type.Union([
                      Type.Literal('invalid_authentication'),
                      Type.Literal('invalid_authorization'),
                    ]),
                  ),
                  errorDescription: Type.Optional(
                    Type.Union([
                      Type.Literal('Authentication failed'),
                      Type.Literal('You are not authorized to use this API'),
                    ]),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'Authentication failed',
      },
      '404': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  error: Type.Optional(
                    Type.Union([Type.Literal('record_not_found'), Type.Literal('Url not found')]),
                  ),
                  errorDescription: Type.Optional(
                    Type.Union([
                      Type.Literal('No record found'),
                      Type.Literal('Your API url or path is incorrect.'),
                    ]),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'Not Found',
      },
      '500': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  error: Type.Optional(Type.Literal('internal_server_error')),
                  errorDescription: Type.Optional(Type.Literal('Internal server error')),
                }),
              ),
            ),
          },
        },
        description: 'Internal Server Error',
      },
      '502': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  error: Type.Optional(Type.Literal('bad gateway')),
                  errorDescription: Type.Optional(
                    Type.Literal('Publisher service returned an invalid response.'),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'Bad Gateway',
      },
      '503': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  error: Type.Optional(Type.Literal('service_unavailable')),
                  errorDescription: Type.Optional(
                    Type.Literal('Publisher service is temporarily unavailable'),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'Service Unavailable',
      },
      '504': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  error: Type.Optional(Type.Literal('gateway_timeout')),
                  errorDescription: Type.Optional(
                    Type.Literal('Publisher service did not respond in time'),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'Gateway Timeout',
      },
    },
    security: [{ api_key: [] }, { clientId: [] }],
    summary: 'Importer-Exporter Code (IEC) Verification API.',
    tags: ['APIs'],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ iec: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
