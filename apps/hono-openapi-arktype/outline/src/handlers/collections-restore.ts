import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CollectionSchema,
  PolicySchema,
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const collectionsRestoreHandler = new Hono().post(
  '/collections.restore',
  describeRoute({
    tags: ['Collections'],
    summary: 'Restore an archived collection',
    description:
      'Restore a previously archived collection, making it and the documents within it visible in the sidebar and search results once again.',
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
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'collectionsRestore',
  }),
  validator(
    'json',
    type({ id: type('string.uuid').describe('Unique identifier for the collection.') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
