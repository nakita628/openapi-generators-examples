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

export const pinsDeleteHandler = new Hono().post(
  '/pins.delete',
  describeRoute({
    tags: ['Pins'],
    summary: 'Delete a pin',
    description:
      'Remove a pin, un-pinning the document from its collection or the home screen. The document itself is not affected.',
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
    operationId: 'pinsDelete',
  }),
  validator('json', type({ id: type('string.uuid').describe('Unique identifier for the pin.') })),
  (c) => { throw new Error('Not implemented') },
)
