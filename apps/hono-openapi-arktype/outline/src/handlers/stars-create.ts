import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  StarSchema,
  PolicySchema,
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const starsCreateHandler = new Hono().post(
  '/stars.create',
  describeRoute({
    tags: ['Stars'],
    summary: 'Create a star',
    description:
      'Stars a document or collection so it appears in the users sidebar. One of either `documentId` or `collectionId` must be provided.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              type({ 'data?': StarSchema, 'policies?': type(PolicySchema).array() }),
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
    operationId: 'starsCreate',
  }),
  validator(
    'json',
    type({
      'documentId?': type('string').describe(
        'Identifier for the document to star. Either the UUID or the urlId is acceptable.',
      ),
      'collectionId?': 'string.uuid',
      'index?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
