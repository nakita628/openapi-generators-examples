import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  PaginationSchema,
  SortingSchema,
  CollectionFilterSchema,
  CollectionStatusSchema,
} from '../components'

export const collectionsListHandler = new Hono().post(
  '/collections.list',
  sValidator(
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
