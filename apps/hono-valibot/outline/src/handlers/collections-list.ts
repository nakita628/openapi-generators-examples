import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
