import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const CommunityContentRouter = t.router({
  getCommunityContentGetSortMediaFilterPage: t.procedure
    .input(
      type({
        mediaFilter: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        page: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        sort: 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
