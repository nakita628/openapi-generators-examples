import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NavigationNodeSchema,
  NotFoundResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const collectionsDocumentsHandler = new Hono().post(
  '/collections.documents',
  describeRoute({
    tags: ['Collections'],
    summary: 'Retrieve a collections document structure',
    description:
      'Returns the document structure of a collection as a tree of navigation nodes, representing the hierarchy of documents within the collection.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(type({ 'data?': type(NavigationNodeSchema).array() })),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'collectionsDocuments',
  }),
  validator(
    'json',
    type({ id: type('string.uuid').describe('Unique identifier for the collection.') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
