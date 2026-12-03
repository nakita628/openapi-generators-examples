import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeAccountAttributesRouter = t.router({
  getActionDescribeAccountAttributes: t.procedure
    .input(type({ Action: "'DescribeAccountAttributes'", Version: "'2014-10-31'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAccountAttributes: t.procedure
    .input(type({ Action: "'DescribeAccountAttributes'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
