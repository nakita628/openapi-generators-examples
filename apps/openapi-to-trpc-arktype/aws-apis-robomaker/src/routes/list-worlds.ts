import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, ListWorldsResponseSchema } from '../components'

const t = initTRPC.create()

export const listWorldsRouter = t.router({
  postListWorlds: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'filters?': type(type(FilterSchema).array())
          .and(type('unknown[] == 1'))
          .describe('Optional filters to limit results. You can use <code>status</code>.'),
      }),
    )
    .output(ListWorldsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
