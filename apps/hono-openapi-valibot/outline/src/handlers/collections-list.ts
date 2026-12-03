import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({
                  data: v.array(CollectionSchema),
                  pagination: PaginationSchema,
                  policies: v.array(PolicySchema),
                }),
              ),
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
    v.intersect([
      PaginationSchema,
      SortingSchema,
      v.partial(
        v.object({
          filters: v.pipe(
            v.array(CollectionFilterSchema),
            v.description(
              'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `query` or `statusFilter` parameters.',
            ),
          ),
          query: v.pipe(
            v.string(),
            v.description(
              'If set, will filter the results by collection name. Deprecated – prefer the `filters` parameter.',
            ),
            v.metadata({ deprecated: true }),
          ),
          statusFilter: v.pipe(
            v.array(CollectionStatusSchema),
            v.description(
              'An optional array of statuses to filter by. Deprecated – prefer the `filters` parameter.',
            ),
            v.metadata({ deprecated: true }),
          ),
        }),
      ),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
