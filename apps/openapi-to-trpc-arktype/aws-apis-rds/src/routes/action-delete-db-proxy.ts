import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteDBProxyRouter = t.router({
  getActionDeleteDBProxy: t.procedure
    .input(type({ DBProxyName: 'string', Action: "'DeleteDBProxy'", Version: "'2014-10-31'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDBProxy: t.procedure
    .input(type({ Action: "'DeleteDBProxy'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
