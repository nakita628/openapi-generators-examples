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

export const collectionsArchiveHandler = new Hono().post(
  '/collections.archive',
  describeRoute({
    tags: ['Collections'],
    summary: 'Archive a collection',
    description:
      'Archiving a collection hides it, and all of the documents within it, from the sidebar and search results. Archived collections can be restored at a later date.',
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
    operationId: 'collectionsArchive',
  }),
  validator(
    'json',
    type({
      id: type('string.uuid').describe('Unique identifier for the collection.'),
      'reason?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
        ),
      )
        .or('null')
        .describe(
          'An optional reason for archiving the collection. This is stored and returned as `deprecatedReason`.',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
