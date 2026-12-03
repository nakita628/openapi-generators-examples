import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          'application/json': { schema: resolver(type(ReviewSegmentResponseSchema).array()) },
        },
      },
      '422': {
        description: 'Validation Error',
        content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
      },
    },
    security: [{ frigateUserAuth: [] }],
    description: '**Access:** Authenticated user with access to the referenced camera.',
  }),
  validator('query', type({ ids: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
