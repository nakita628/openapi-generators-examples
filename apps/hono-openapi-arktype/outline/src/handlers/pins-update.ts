import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PolicySchema,
  PinSchema,
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const pinsUpdateHandler = new Hono().post(
  '/pins.update',
  describeRoute({
    tags: ['Pins'],
    summary: 'Update a pin',
    description: 'Update the position of an existing pin, used to reorder pinned documents.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(type({ 'data?': PinSchema, 'policies?': type(PolicySchema).array() })),
          },
        },
      },
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'pinsUpdate',
  }),
  validator(
    'json',
    type({
      id: type('string.uuid').describe('Unique identifier for the pin.'),
      index: type('string').describe('The fractional index to move the pin to.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
