import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeStorageRouter = t.router({
  getActionDescribeStorage: t.procedure
    .input(type({ Action: "'DescribeStorage'", Version: "'2012-12-01'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeStorage: t.procedure
    .input(type({ Action: "'DescribeStorage'", Version: "'2012-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
