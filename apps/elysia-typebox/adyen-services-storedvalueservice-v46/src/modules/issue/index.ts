import { Elysia } from 'elysia'
import {
  AmountSchema,
  ServiceErrorSchema,
  StoredValueIssueRequestSchema,
  StoredValueIssueResponseSchema,
} from '../../components/schemas'
import { IssueModel } from './model'

export const issue = new Elysia()
  .model({
    Amount: AmountSchema,
    ServiceError: ServiceErrorSchema,
    StoredValueIssueRequest: StoredValueIssueRequestSchema,
    StoredValueIssueResponse: StoredValueIssueResponseSchema,
  })
  .post('/issue', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'StoredValueIssueRequest',
    response: {
      200: 'StoredValueIssueResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['General'],
      summary: 'Issues a new card.',
      description: 'Issues a new card of the given payment method.',
      operationId: 'post-issue',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
