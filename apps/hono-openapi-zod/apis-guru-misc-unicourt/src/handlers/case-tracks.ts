import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { CaseTrackListResponseSchema, ExceptionSchema } from '../components'

export const caseTracksHandler = new Hono().get(
  '/caseTracks',
  describeRoute({
    description: 'Retrieve a list of all tracked cases.',
    operationId: 'getCaseTracks',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              sampleResponse1: {
                value: {
                  caseTrackPreviewArray: [
                    {
                      caseAPI: 'https://enterpriseapi.unicourt.com/case/CASEhq2c3224900a48',
                      caseId: 'CASEhq2c3224900a48',
                      lastFetchDate: null,
                      lastFetchDateWithUpdates: null,
                      lastTrackedDetails: {
                        lastTrackDate: '2022-07-05T11:04:18+00:00',
                        lastTrackException: null,
                        object: 'LastTrackedDetails',
                        pacerOptions: null,
                      },
                      object: 'CaseTrackPreview',
                      pacerOptions: null,
                      schedule: { days: [], object: 'Schedule', type: 'daily' },
                    },
                  ],
                  nextPageAPI: null,
                  object: 'CaseTrackListResponse',
                  pageNumber: 1,
                  previousPageAPI: null,
                  totalCount: 1,
                  totalPages: 1,
                },
              },
            },
            schema: resolver(CaseTrackListResponseSchema),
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
                  details: 'Invalid request. Please check the `pageNumber`',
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
    summary: 'Get Case Track list.',
    tags: ['Case Tracking API'],
  }),
  validator(
    'query',
    z.object({
      lastFetchDate: z.iso
        .datetime({ offset: true })
        .length(25)
        .meta({ examples: ['2022-03-08T10:17:56+00:00'] })
        .exactOptional(),
      lastFetchDateWithUpdates: z.iso
        .datetime({ offset: true })
        .length(25)
        .meta({ examples: ['2022-03-08T10:17:56+00:00'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [1] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
