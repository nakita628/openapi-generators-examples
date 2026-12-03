import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteKeyPairRouter = t.router({
  getActionDeleteKeyPair: t.procedure
    .input(
      type({
        'KeyName?': 'string',
        'KeyPairId?': 'string',
        'DryRun?': 'boolean',
        Action: "'DeleteKeyPair'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteKeyPair: t.procedure
    .input(type({ Action: "'DeleteKeyPair'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
