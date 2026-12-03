import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MagazinesQueryOrderbySchema, MagazinesSchema, SearchQuerySortSchema } from '../components'

const t = initTRPC.create()

export const magazinesRouter = t.router({
  getMagazines: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'limit?': 'number.integer',
        'q?': 'string',
        'order_by?': MagazinesQueryOrderbySchema,
        'sort?': SearchQuerySortSchema,
        'letter?': 'string',
      }),
    )
    .output(MagazinesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
