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

export const documentsDocumentsHandler = new Hono().post(
  '/documents.documents',
  describeRoute({
    tags: ['Documents'],
    summary: "Retrieve a document's child structure",
    description:
      'This method returns the nested document structure (tree) for the children of the specified document.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': { schema: resolver(type({ 'data?': NavigationNodeSchema })) },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'documentsDocuments',
  }),
  validator(
    'json',
    type({
      id: type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
