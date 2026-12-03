import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteOptionGroupRouter = t.router({
  getActionDeleteOptionGroup: t.procedure
    .input(
      type({ OptionGroupName: 'string', Action: "'DeleteOptionGroup'", Version: "'2014-10-31'" }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteOptionGroup: t.procedure
    .input(type({ Action: "'DeleteOptionGroup'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
