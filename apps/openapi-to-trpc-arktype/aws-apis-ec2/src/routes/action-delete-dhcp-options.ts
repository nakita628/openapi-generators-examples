import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteDhcpOptionsRouter = t.router({
  getActionDeleteDhcpOptions: t.procedure
    .input(
      type({
        DhcpOptionsId: 'string',
        'DryRun?': 'boolean',
        Action: "'DeleteDhcpOptions'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDhcpOptions: t.procedure
    .input(type({ Action: "'DeleteDhcpOptions'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
