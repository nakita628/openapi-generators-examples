import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PaginationSchema,
  ViewSchema,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const viewsListHandler = new Hono().post(
  '/views.list',
  describeRoute({
    tags: ['Views'],
    summary: 'List all views',
    description: 'List all users that have viewed a document and the overall view count.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              type({ 'data?': type(ViewSchema).array(), 'pagination?': PaginationSchema }),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'viewsList',
  }),
  validator(
    'json',
    type(PaginationSchema).and(
      type({
        documentId: type('string.uuid').describe('The document ID to retrieve views for'),
        'includeSuspended?': type('boolean').describe(
          'Whether to include views from suspended users',
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
