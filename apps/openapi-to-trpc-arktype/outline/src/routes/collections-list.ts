import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CollectionFilterSchema,
  CollectionSchema,
  CollectionStatusSchema,
  PaginationSchema,
  PolicySchema,
  SortingSchema,
} from '../components'

const t = initTRPC.create()

export const collectionsListRouter = t.router({
  postCollectionsList: t.procedure
    .input(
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
    )
    .output(
      type({
        'data?': type(CollectionSchema).array(),
        'pagination?': PaginationSchema,
        'policies?': type(PolicySchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
