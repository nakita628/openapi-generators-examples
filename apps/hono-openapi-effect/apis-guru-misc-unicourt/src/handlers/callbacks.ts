import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { CallbackListResponseSchema, ExceptionSchema } from '../components'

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
            schema: resolver(Schema.toStandardSchemaV1(CallbackListResponseSchema)),
          },
        },
        description: 'OK',
      },
      '400': {
        content: {
          'application/json': {
            examples: { sample400Callbacks: { $ref: '#/components/examples/Invalid_Date' } },
            schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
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
            schema: resolver(Schema.toStandardSchemaV1(ExceptionSchema)),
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        date: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            Schema.makeFilter((input) => [...input].length === 25, {
              expected: 'a string of 25 characters',
            }),
          ),
        ),
        status: Schema.optionalKey(Schema.Literals(['IN_PROGRESS', 'COMPLETE', 'FAILURE'])),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
