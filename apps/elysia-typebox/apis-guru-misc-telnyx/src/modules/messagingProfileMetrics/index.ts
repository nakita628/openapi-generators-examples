import { Elysia } from 'elysia'
import {
  ErrorSchema,
  ErrorsSchema,
  MessagingProfileHighLevelMetricsSchema,
  PaginationMetaSchema,
} from '../../components/schemas'
import { MessagingProfileMetricsModel } from './model'

export const messagingProfileMetrics = new Elysia()
  .model({
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    MessagingProfileHighLevelMetrics: MessagingProfileHighLevelMetricsSchema,
    PaginationMeta: PaginationMetaSchema,
  })
  .get('/messaging_profile_metrics', ({ query }) => { throw new Error('Not implemented') }, {
    query: MessagingProfileMetricsModel.listMessagingProfileMetricsQuery,
    response: {
      200: MessagingProfileMetricsModel.listMessagingProfileMetricsResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Messaging Profiles'],
      summary: 'List messaging profile metrics',
      operationId: 'listMessagingProfileMetrics',
    },
  })
