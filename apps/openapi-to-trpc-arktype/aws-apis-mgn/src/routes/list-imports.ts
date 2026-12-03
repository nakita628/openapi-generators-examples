import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ImportIDsFilterSchema, ListImportsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListImportsRouter = t.router({
  postListImports: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'filters?': type({
          'importIDs?': type(ImportIDsFilterSchema).and(
            type('unknown').describe('List imports request filters import IDs.'),
          ),
        }).describe('List imports request filters.'),
      }),
    )
    .output(ListImportsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
