import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PolicySchema,
  PinSchema,
  NotFoundResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const pinsInfoHandler = new Hono().post(
  '/pins.info',
  describeRoute({
    tags: ['Pins'],
    summary: 'Retrieve a pin',
    description:
      'Retrieve the pin for a document, either within a collection or on the home screen.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(type({ 'data?': PinSchema, 'policies?': type(PolicySchema).array() })),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'pinsInfo',
  }),
  validator(
    'json',
    type({
      documentId: type('string.uuid').describe('Identifier for the pinned document.'),
      'collectionId?': type('string.uuid | null').describe(
        'Identifier for the collection. Omit to retrieve the home screen pin.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
