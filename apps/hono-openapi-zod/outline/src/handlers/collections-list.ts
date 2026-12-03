import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({
                data: z.array(CollectionSchema).exactOptional(),
                pagination: PaginationSchema.exactOptional(),
                policies: z.array(PolicySchema).exactOptional(),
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
    z.intersection(
      z.intersection(PaginationSchema, SortingSchema),
      z.object({
        filters: z
          .array(CollectionFilterSchema)
          .meta({
            description:
              'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `query` or `statusFilter` parameters.',
          })
          .exactOptional(),
        query: z
          .string()
          .meta({
            description:
              'If set, will filter the results by collection name. Deprecated – prefer the `filters` parameter.',
            deprecated: true,
          })
          .exactOptional(),
        statusFilter: z
          .array(CollectionStatusSchema)
          .meta({
            description:
              'An optional array of statuses to filter by. Deprecated – prefer the `filters` parameter.',
            deprecated: true,
          })
          .exactOptional(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
