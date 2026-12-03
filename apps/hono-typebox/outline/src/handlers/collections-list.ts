import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  PaginationSchema,
  SortingSchema,
  CollectionFilterSchema,
  CollectionStatusSchema,
} from '../components'

export const collectionsListHandler = new Hono().post(
  '/collections.list',
  tbValidator(
    'json',
    Type.Intersect([
      PaginationSchema,
      SortingSchema,
      Type.Object({
        filters: Type.Optional(
          Type.Array(CollectionFilterSchema, {
            description:
              'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `query` or `statusFilter` parameters.',
          }),
        ),
        query: Type.Optional(
          Type.String({
            description:
              'If set, will filter the results by collection name. Deprecated – prefer the `filters` parameter.',
            deprecated: true,
          }),
        ),
        statusFilter: Type.Optional(
          Type.Array(CollectionStatusSchema, {
            description:
              'An optional array of statuses to filter by. Deprecated – prefer the `filters` parameter.',
            deprecated: true,
          }),
        ),
      }),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
