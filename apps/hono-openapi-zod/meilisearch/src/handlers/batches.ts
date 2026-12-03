import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { AllBatchesSchema, BatchViewSchema, ResponseErrorSchema, StatusSchema } from '../components'

export const batchesHandler = new Hono()
  .get(
    '/batches',
    describeRoute({
      tags: ['Batches'],
      summary: 'Get batches',
      description:
        'List all batches, regardless of index. The batch objects are contained in the results array.\nBatches are always returned in descending order of uid. This means that by default, the most recently created batch objects appear first.\nBatch results are paginated and can be filtered with query parameters.',
      operationId: 'get_batches',
      responses: {
        '200': {
          description: 'Return the batches',
          content: {
            'application/json': {
              schema: resolver(AllBatchesSchema),
              example: {
                results: [
                  {
                    uid: 2,
                    details: { stopWords: ['of', 'the'] },
                    progress: null,
                    stats: {
                      totalNbTasks: 1,
                      status: { succeeded: 1 },
                      types: { settingsUpdate: 1 },
                      indexUids: { INDEX_NAME: 1 },
                    },
                    duration: 'PT0.110083S',
                    startedAt: '2024-12-10T15:49:04.995321Z',
                    finishedAt: '2024-12-10T15:49:05.105404Z',
                  },
                ],
                total: 3,
                limit: 1,
                from: 2,
                next: 1,
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
              example: {
                message:
                  'The Authorization header is missing. It must use the bearer authorization method.',
                code: 'missing_authorization_header',
                type: 'auth',
                link: 'https://docs.meilisearch.com/errors#missing_authorization_header',
              },
            },
          },
        },
      },
      security: [{ Bearer: ['tasks.get', 'tasks.*', '*'] }],
    }),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(20)
          .exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        reverse: z.stringbool().exactOptional(),
        batchUids: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        uids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(0),
              ),
            ),
          )
          .exactOptional(),
        canceledBy: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(0),
              ),
            ),
          )
          .exactOptional(),
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        statuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StatusSchema),
          )
          .exactOptional(),
        indexUids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        afterEnqueuedAt: z.string().exactOptional(),
        beforeEnqueuedAt: z.string().exactOptional(),
        afterStartedAt: z.string().exactOptional(),
        beforeStartedAt: z.string().exactOptional(),
        afterFinishedAt: z.string().exactOptional(),
        beforeFinishedAt: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/batches/:batchUid',
    describeRoute({
      tags: ['Batches'],
      summary: 'Get one batch',
      description: 'Get a single batch.',
      operationId: 'get_batch',
      responses: {
        '200': {
          description: 'Return the batch',
          content: {
            'application/json': {
              schema: resolver(BatchViewSchema),
              example: {
                uid: 1,
                details: { receivedDocuments: 1, indexedDocuments: 1 },
                progress: null,
                stats: {
                  totalNbTasks: 1,
                  status: { succeeded: 1 },
                  types: { documentAdditionOrUpdate: 1 },
                  indexUids: { INDEX_NAME: 1 },
                },
                duration: 'PT0.364788S',
                startedAt: '2024-12-10T15:48:49.672141Z',
                finishedAt: '2024-12-10T15:48:50.036929Z',
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(ResponseErrorSchema),
              example: {
                message:
                  'The Authorization header is missing. It must use the bearer authorization method.',
                code: 'missing_authorization_header',
                type: 'auth',
                link: 'https://docs.meilisearch.com/errors#missing_authorization_header',
              },
            },
          },
        },
      },
      security: [{ Bearer: ['tasks.get', 'tasks.*', '*'] }],
    }),
    validator('param', z.object({ batchUid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
