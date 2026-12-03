import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PaginationSchema,
  SortingSchema,
  CollectionFilterSchema,
  CollectionSchema,
  CollectionStatusSchema,
  PolicySchema,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const collectionsListHandler = new Hono().post(
  '/collections.list',
  describeRoute({
    tags: ['Collections'],
    summary: 'List all collections',
    description: 'List all collections that the authenticated user has access to.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              type({
                'data?': type(CollectionSchema).array(),
                'pagination?': PaginationSchema,
                'policies?': type(PolicySchema).array(),
              }),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'collectionsList',
  }),
  validator(
    'json',
    type(type(PaginationSchema).and(SortingSchema)).and(
      type({
        'filters?': type(CollectionFilterSchema)
          .array()
          .describe(
            'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `query` or `statusFilter` parameters.',
          ),
        'query?': type('string').describe(
          'If set, will filter the results by collection name. Deprecated – prefer the `filters` parameter.',
        ),
        'statusFilter?': type(CollectionStatusSchema)
          .array()
          .describe(
            'An optional array of statuses to filter by. Deprecated – prefer the `filters` parameter.',
          ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
