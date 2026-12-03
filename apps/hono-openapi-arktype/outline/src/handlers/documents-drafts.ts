import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PaginationSchema,
  SortingSchema,
  DocumentSchema,
  PolicySchema,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const documentsDraftsHandler = new Hono().post(
  '/documents.drafts',
  describeRoute({
    tags: ['Documents'],
    summary: 'List all draft documents',
    description: 'This method will list all draft documents belonging to the current user.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              type({
                'data?': type(DocumentSchema).array(),
                'policies?': type(PolicySchema).array(),
                'pagination?': PaginationSchema,
              }),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'documentsDrafts',
  }),
  validator(
    'json',
    type(type(PaginationSchema).and(SortingSchema)).and(
      type({
        'collectionId?': type('string.uuid').describe('A collection to search within'),
        'dateFilter?': type("'day' | 'week' | 'month' | 'year'").describe(
          'Any documents that have not been updated within the specified period will be filtered out',
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
