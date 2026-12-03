import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteIdentityRouter = t.router({
  getActionDeleteIdentity: t.procedure
    .input(type({ Identity: 'string', Action: "'DeleteIdentity'", Version: "'2010-12-01'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteIdentity: t.procedure
    .input(type({ Action: "'DeleteIdentity'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
