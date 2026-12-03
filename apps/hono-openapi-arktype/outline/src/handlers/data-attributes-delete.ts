import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NotFoundResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const dataAttributesDeleteHandler = new Hono().post(
  '/dataAttributes.delete',
  describeRoute({
    tags: ['DataAttributes'],
    summary: 'Delete a data attribute',
    description: 'Delete a data attribute. Only admins can delete data attributes.',
    responses: {
      '200': {
        description: 'OK',
        content: { 'application/json': { schema: resolver(type({ 'success?': 'boolean' })) } },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'dataAttributesDelete',
  }),
  validator(
    'json',
    type({ id: type('string.uuid').describe('Unique identifier for the data attribute.') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
