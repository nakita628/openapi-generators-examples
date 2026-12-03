import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            schema: resolver(CallbackListResponseSchema),
          },
        },
        description: 'OK',
      },
      '400': {
        content: {
          'application/json': {
            examples: { sample400Callbacks: { $ref: '#/components/examples/Invalid_Date' } },
            schema: resolver(ExceptionSchema),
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
            schema: resolver(ExceptionSchema),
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
    z.object({
      date: z.iso.datetime({ offset: true }).length(25).exactOptional(),
      status: z.enum(['IN_PROGRESS', 'COMPLETE', 'FAILURE']).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
