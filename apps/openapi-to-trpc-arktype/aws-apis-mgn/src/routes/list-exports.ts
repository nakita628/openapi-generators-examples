import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListExportsRequestFiltersExportIDsSchema, ListExportsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListExportsRouter = t.router({
  postListExports: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'filters?': type({
          'exportIDs?': type(ListExportsRequestFiltersExportIDsSchema).and(
            type('unknown').describe('List exports request filters export ids.'),
          ),
        }).describe('List exports request filters.'),
      }),
    )
    .output(ListExportsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
