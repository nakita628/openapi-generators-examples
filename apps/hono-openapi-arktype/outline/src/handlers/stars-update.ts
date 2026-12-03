import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  StarSchema,
  PolicySchema,
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const starsUpdateHandler = new Hono().post(
  '/stars.update',
  describeRoute({
    tags: ['Stars'],
    summary: 'Update a stars order in the sidebar',
    description:
      'Update the position of a starred document in the sidebar. The index parameter determines the display order relative to other starred documents.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              type({ 'data?': StarSchema, 'policies?': type(PolicySchema).array() }),
            ),
          },
        },
      },
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'starsUpdate',
  }),
  validator('json', type({ id: 'string.uuid', index: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
