import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const starsDeleteHandler = new Hono().post(
  '/stars.delete',
  describeRoute({
    tags: ['Stars'],
    summary: 'Delete a star',
    description:
      "Remove a star from a document, removing it from the user's starred documents list in the sidebar.",
    responses: {
      '200': {
        description: 'OK',
        content: { 'application/json': { schema: resolver(type({ 'success?': 'boolean' })) } },
      },
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'starsDelete',
  }),
  validator('json', type({ id: 'string.uuid' })),
  (c) => { throw new Error('Not implemented') },
)
