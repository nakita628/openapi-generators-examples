import { Elysia } from 'elysia'
import {
  HTTPValidationErrorSchema,
  ReviewSegmentResponseSchema,
  SeverityEnumSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { ReviewIdsModel } from './model'

export const reviewIds = new Elysia()
  .model({
    HTTPValidationError: HTTPValidationErrorSchema,
    ReviewSegmentResponse: ReviewSegmentResponseSchema,
    SeverityEnum: SeverityEnumSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/review_ids', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReviewIdsModel.review_ids_review_ids_getQuery,
    response: {
      200: ReviewIdsModel.review_ids_review_ids_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Review'],
      summary: 'Review Ids',
      description: '**Access:** Authenticated user with access to the referenced camera.',
      operationId: 'review_ids_review_ids_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
