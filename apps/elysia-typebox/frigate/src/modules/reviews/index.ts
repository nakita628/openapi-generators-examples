import { Elysia } from 'elysia'
import {
  GenericResponseSchema,
  HTTPValidationErrorSchema,
  ReviewModifyMultipleBodySchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { ReviewsModel } from './model'

export const reviews = new Elysia()
  .model({
    GenericResponse: GenericResponseSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    ReviewModifyMultipleBody: ReviewModifyMultipleBodySchema,
    ValidationError: ValidationErrorSchema,
  })
  .post('/reviews/viewed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReviewModifyMultipleBody',
    response: { 200: 'GenericResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Review'],
      summary: 'Set Multiple Reviewed',
      description: '**Access:** Authenticated user with access to the referenced camera.',
      operationId: 'set_multiple_reviewed_reviews_viewed_post',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .post('/reviews/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReviewModifyMultipleBody',
    response: { 200: 'GenericResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Review'],
      summary: 'Delete Reviews',
      description: '**Access:** Admin role required.',
      operationId: 'delete_reviews_reviews_delete_post',
      security: [{ frigateAdminAuth: [] }],
    },
  })
