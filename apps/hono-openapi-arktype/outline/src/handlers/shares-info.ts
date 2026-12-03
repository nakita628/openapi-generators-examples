import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ShareSchema,
  PolicySchema,
  NotFoundResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const sharesInfoHandler = new Hono().post(
  '/shares.info',
  describeRoute({
    tags: ['Shares'],
    summary: 'Retrieve a share object',
    description:
      'Retrieve the details of a share link by its unique identifier or by the associated document ID. Shares allow documents to be accessed publicly or by specific users.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              type({ 'data?': ShareSchema, 'policies?': type(PolicySchema).array() }),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'sharesInfo',
  }),
  validator(
    'json',
    type({
      'id?': type('string').describe(
        'Unique identifier for the share. Either the UUID or the share slug is acceptable.',
      ),
      'documentId?': type('string.uuid').describe(
        'Unique identifier for a document. One of id or documentId must be provided.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
