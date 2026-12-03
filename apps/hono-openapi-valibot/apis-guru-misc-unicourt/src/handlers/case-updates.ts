import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { CaseUpdateListResponseSchema, ExceptionSchema } from '../components'

export const caseUpdatesHandler = new Hono().get(
  '/caseUpdates',
  describeRoute({
    description: 'Retrieve case updates for the specified date.',
    operationId: 'getCaseUpdates',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              sampleResponse: {
                value: {
                  caseUpdatePreviewArray: [
                    {
                      caseAPI: 'https://enterpriseapi.unicourt.com/case/CASEakfbd1817d7431',
                      caseId: 'CASEhzcde7525188dd',
                      exception: {
                        code: 'UN100',
                        details: 'This Case is no longer available as it is Sealed from the Court.',
                        message: 'SEALED',
                        object: 'Exception',
                      },
                      object: 'CaseUpdatePreview',
                      pacerOptions: null,
                      requestedDate: '2020-05-16T11:51:27+00:00',
                      status: 'FAILURE',
                    },
                    {
                      caseAPI: 'https://enterpriseapi.unicourt.com/case/CASEakfbd1817d7431',
                      caseId: 'CASEhq9d8b72d0800c',
                      exception: null,
                      object: 'CaseUpdatePreview',
                      pacerOptions: null,
                      requestedDate: '2020-05-16T11:51:27+00:00',
                      status: 'COMPLETE',
                    },
                  ],
                  nextPageAPI: null,
                  object: 'CaseUpdateListResponse',
                  pageNumber: 1,
                  previousPageAPI: null,
                  totalCount: 2,
                  totalPages: 1,
                },
              },
            },
            schema: resolver(CaseUpdateListResponseSchema),
          },
        },
        description: 'OK',
      },
      '400': {
        content: {
          'application/json': {
            examples: {
              sample400Response: {
                value: {
                  code: 'UN400',
                  details: 'Invalid request. Please check the `requestedDate`',
                  message: 'INVALID_INPUT',
                  object: 'Exception',
                },
              },
            },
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
    summary: 'Get Case Update  list for a requested Date.',
    tags: ['Case Update API'],
  }),
  validator(
    'query',
    v.object({
      caseId: v.optional(v.pipe(v.string(), v.codePoints(18))),
      requestedDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.codePoints(25),
        ),
      ),
      status: v.optional(v.picklist(['IN_PROGRESS', 'COMPLETE', 'FAILURE'])),
      pageNumber: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          '1',
        ),
        v.metadata({ examples: [1], default: 1 }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
