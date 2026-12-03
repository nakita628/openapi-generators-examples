import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  GenericResponseSchema,
  HTTPValidationErrorSchema,
  ReviewModifyMultipleBodySchema,
} from '../components'

export const reviewsHandler = new Hono()
  .post(
    '/reviews/viewed',
    describeRoute({
      tags: ['Review'],
      summary: 'Set Multiple Reviewed',
      operationId: 'set_multiple_reviewed_reviews_viewed_post',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: resolver(GenericResponseSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
      security: [{ frigateUserAuth: [] }],
      description: '**Access:** Authenticated user with access to the referenced camera.',
    }),
    validator('json', ReviewModifyMultipleBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reviews/delete',
    describeRoute({
      tags: ['Review'],
      summary: 'Delete Reviews',
      operationId: 'delete_reviews_reviews_delete_post',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: resolver(GenericResponseSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
      security: [{ frigateAdminAuth: [] }],
      description: '**Access:** Admin role required.',
    }),
    validator('json', ReviewModifyMultipleBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
