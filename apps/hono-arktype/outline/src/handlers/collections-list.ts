import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
