import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionRestoreAddressToClassicRouter = t.router({
  getActionRestoreAddressToClassic: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        PublicIp: 'string',
        Action: "'RestoreAddressToClassic'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRestoreAddressToClassic: t.procedure
    .input(type({ Action: "'RestoreAddressToClassic'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
