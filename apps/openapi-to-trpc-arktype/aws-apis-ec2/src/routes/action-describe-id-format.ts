import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeIdFormatRouter = t.router({
  getActionDescribeIdFormat: t.procedure
    .input(type({ 'Resource?': 'string', Action: "'DescribeIdFormat'", Version: "'2016-11-15'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeIdFormat: t.procedure
    .input(type({ Action: "'DescribeIdFormat'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
