import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { HTTPValidationErrorSchema, ReviewSegmentResponseSchema } from '../components'

export const reviewIdsHandler = new Hono().get(
  '/review_ids',
  describeRoute({
    tags: ['Review'],
    summary: 'Review Ids',
    operationId: 'review_ids_review_ids_get',
    responses: {
      '200': {
        description: 'Successful Response',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ReviewSegmentResponseSchema))),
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
  validator('query', Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
