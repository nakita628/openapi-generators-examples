import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CallbackListResponseSchema, ExceptionSchema } from '../components'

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

export const callbacksHandler = new Hono().get(
  '/callbacks',
  describeRoute({
    description: 'Get list of callback types with count for a requested Date.',
    operationId: 'getCallbacks',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              sampleCallbacks: {
                value: {
                  caseDocumentOrderCallbacks: {
                    count: 7,
                    link: 'https://enterpriseapi.unicourt.com/caseDocumentOrder/callbacks?&date=2022-03-08T00:00:00+00:00',
                  },
                  caseExportCallbacks: {
                    count: 6,
                    link: 'https://enterpriseapi.unicourt.com/caseExport/callbacks?&date=2022-03-08T00:00:00+00:00',
                  },
                  object: 'CallbackListResponse',
                },
              },
            },
            schema: resolver(toStandardSchemaV1(CallbackListResponseSchema)),
          },
        },
        description: 'OK',
      },
      '400': {
        content: {
          'application/json': {
            examples: { sample400Callbacks: { $ref: '#/components/examples/Invalid_Date' } },
            schema: resolver(toStandardSchemaV1(ExceptionSchema)),
          },
        },
        description: 'Bad Request',
      },
      '500': {
        content: {
          'application/json': {
            examples: {
              Internal_Server_Error: {
                value: {
                  code: 'UN500',
                  details: 'Something went wrong. Please retry again later.',
                  message: 'INTERNAL_SERVER_ERROR',
                  object: 'Exception',
                },
              },
            },
            schema: resolver(toStandardSchemaV1(ExceptionSchema)),
          },
        },
        description: 'Internal Server Error',
      },
    },
    security: [{ bearerAuth: [] }],
    summary: 'Get list of callback types with count for a requested Date.',
    tags: ['Callback API'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        date: Type.Optional(Type.String({ format: 'date-time', minLength: 25, maxLength: 25 })),
        status: Type.Optional(
          Type.Union([
            Type.Literal('IN_PROGRESS'),
            Type.Literal('COMPLETE'),
            Type.Literal('FAILURE'),
          ]),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
