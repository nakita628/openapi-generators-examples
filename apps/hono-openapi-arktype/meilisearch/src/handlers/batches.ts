import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'from?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'reverse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'batchUids?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'uids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0'),
          ).array(),
        ),
        'canceledBy?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0'),
          ).array(),
        ),
        'types?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'statuses?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StatusSchema).array(),
        ),
        'indexUids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'afterEnqueuedAt?': 'string',
        'beforeEnqueuedAt?': 'string',
        'afterStartedAt?': 'string',
        'beforeStartedAt?': 'string',
        'afterFinishedAt?': 'string',
        'beforeFinishedAt?': 'string',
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
    validator('param', type({ batchUid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
