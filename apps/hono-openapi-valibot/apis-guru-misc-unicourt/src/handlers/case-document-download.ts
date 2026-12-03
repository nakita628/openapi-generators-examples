import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DocumentDownloadSchema, ExceptionSchema } from '../components'

export const caseDocumentDownloadHandler = new Hono().get(
  '/caseDocumentDownload/:caseDocumentId',
  describeRoute({
    description: 'Gets downloadable URL for a requested Document ID.',
    operationId: 'getCaseDocumentDownloadById',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              sampleResponse: {
                value: {
                  caseDocumentDownloadAPI:
                    'https://enterpriseapi.unicourt.com/caseDocumentDownload/CDOCaqe42a86394f63',
                  caseDocumentId: 'CDOCaqe42a86394f63',
                  expiryDate: '2023-02-28T16:57:54+00:00',
                  fileUrl:
                    'https://casedocs.unicourt.com/ca/sm/CDOCaqe42a86394f63_1648691795.pdf?Expires=1677603474&Key-Pair-Id=K1K4HTY1FAWDYU&Signature=TtwJcIUIwc~Sr-egZEnDjO8HbBU3EKDQ~0AZoesSRucPSTf-IkxFtKXxK-~iwdzIFVkeppleK-VA75p89bWDZvuYLxjXJkXFhdIlh9PfaRzCklU7nggIGyRTSzX7jaka2Xndl2s01P3~irtjpDdIJyF8DZZU1kwovgc3306N1AX~k29xFDh-YG2GHXY8uwU6kIo7GmeDRsnkcmjhhDBTT0EshwqFsRVbO~B8LHvseTznRaVa7a5JXmCamKqRQJAfghMCYrryaUw5hky3oHNDQFik9pDJMbgGf22Wg90sjaBgpP3eWvX~bn8qkWdsu2Uxub7j7yrQhJ8ntXNaH6Ugxg__',
                  object: 'DocumentDownload',
                },
              },
              sampleResponse1: {
                value: {
                  code: 'UN101',
                  details: 'The Document is no longer available in the Court.',
                  message: 'NO_LONGER_AVAILABLE_IN_COURT',
                  object: 'Exception',
                },
              },
            },
            schema: resolver(v.union([DocumentDownloadSchema, ExceptionSchema])),
          },
        },
        description: 'The request is recieved.',
      },
      '400': {
        content: {
          'application/json': {
            examples: {
              sample400Response: {
                $ref: '#/components/examples/FailureDocumentNotAvailableInCrowdSourceLibrary',
              },
            },
            schema: resolver(ExceptionSchema),
          },
        },
        description: 'Invalid Input Parameter',
      },
      '403': {
        content: {
          'application/json': {
            examples: {
              sample403Callbacks: {
                value: {
                  code: 'UN203',
                  details:
                    'You have reached 300 Document Download per day. Please contact support to increase this limit.',
                  message: 'LIMIT_REACHED',
                  object: 'Exception',
                },
              },
            },
            schema: resolver(ExceptionSchema),
          },
        },
        description: 'Forbidden',
      },
      '404': {
        content: {
          'application/json': {
            examples: {
              sample404Response: {
                value: {
                  code: 'UN404',
                  details: 'Invalid request. Please check the `caseDocumentId`.',
                  message: 'RESOURCE_NOT_FOUND',
                  object: 'Exception',
                },
              },
            },
            schema: resolver(ExceptionSchema),
          },
        },
        description: 'Not Found',
      },
      '451': {
        content: {
          'application/json': {
            examples: {
              sample451Response: {
                value: {
                  code: 'UN100',
                  details: 'This Document is no longer available as it is Sealed from the Court.',
                  message: 'SEALED',
                  object: 'Exception',
                },
              },
            },
            schema: resolver(ExceptionSchema),
          },
        },
        description: 'Sealed Case',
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
    summary: 'Gets downloadable URL for a requested Document ID.',
    tags: ['Case Documents API'],
  }),
  validator('param', v.object({ caseDocumentId: v.pipe(v.string(), v.codePoints(18)) })),
  validator(
    'query',
    v.object({
      isPreviewDocument: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
