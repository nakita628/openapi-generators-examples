import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DocumentSchema,
  PolicySchema,
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const documentsUnpublishHandler = new Hono().post(
  '/documents.unpublish',
  describeRoute({
    tags: ['Documents'],
    summary: 'Unpublish a document',
    description:
      'Unpublishing a document moves it back to a draft status and out of the collection.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              type({ 'data?': DocumentSchema, 'policies?': type(PolicySchema).array() }),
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
    operationId: 'documentsUnpublish',
  }),
  validator(
    'json',
    type({
      id: type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      'detach?': type('boolean').describe('Whether to detach the document from the collection'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
