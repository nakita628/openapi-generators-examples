import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GenericResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      security: [{ frigateUserAuth: [] }],
      description: '**Access:** Authenticated user with access to the referenced camera.',
    }),
    validator('json', Schema.toStandardSchemaV1(ReviewModifyMultipleBodySchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GenericResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
      description: '**Access:** Admin role required.',
    }),
    validator('json', Schema.toStandardSchemaV1(ReviewModifyMultipleBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
