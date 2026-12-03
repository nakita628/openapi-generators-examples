import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CollectionSchema,
  PolicySchema,
  NotFoundResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const collectionsInfoHandler = new Hono().post(
  '/collections.info',
  describeRoute({
    tags: ['Collections'],
    summary: 'Retrieve a collection',
    description: 'Retrieve the details of a collection by its unique identifier.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              type({ 'data?': CollectionSchema, 'policies?': type(PolicySchema).array() }),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'collectionsInfo',
  }),
  validator(
    'json',
    type({ id: type('string.uuid').describe('Unique identifier for the collection.') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
