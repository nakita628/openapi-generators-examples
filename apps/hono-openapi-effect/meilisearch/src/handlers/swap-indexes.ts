import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResponseErrorSchema,
  SummarizedTaskViewSchema,
  SwapIndexesPayloadSchema,
} from '../components'

export const swapIndexesHandler = new Hono().post(
  '/swap-indexes',
  describeRoute({
    tags: ['Indexes'],
    summary: 'Swap indexes',
    description:
      'Swap the documents, settings, and task history of two or more indexes. You can only swap indexes in pairs. However, a single request can swap as many index pairs as you wish.\nSwapping indexes is an atomic transaction: either all indexes are successfully swapped, or none are.\nSwapping indexA and indexB will also replace every mention of indexA by indexB and vice-versa in the task history. enqueued tasks are left unmodified.',
    operationId: 'swap_indexes',
    responses: {
      '200': {
        description: 'Task successfully enqueued',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SummarizedTaskViewSchema)),
            example: {
              taskUid: 3,
              indexUid: null,
              status: 'enqueued',
              type: 'indexSwap',
              enqueuedAt: '2021-08-12T10:00:00.000000Z',
            },
          },
        },
      },
      '401': {
        description: 'The authorization header is missing',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResponseErrorSchema)),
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
    security: [{ Bearer: ['search', '*'] }],
  }),
  validator('json', Schema.toStandardSchemaV1(Schema.Array(SwapIndexesPayloadSchema))),
  (c) => { throw new Error('Not implemented') },
)
