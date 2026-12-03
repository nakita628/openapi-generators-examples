import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      caseId: z.string().length(18).exactOptional(),
      requestedDate: z.iso.datetime({ offset: true }).length(25).exactOptional(),
      status: z.enum(['IN_PROGRESS', 'COMPLETE', 'FAILURE']).exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .meta({ examples: [1] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
