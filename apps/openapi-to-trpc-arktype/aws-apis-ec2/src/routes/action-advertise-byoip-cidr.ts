import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionAdvertiseByoipCidrRouter = t.router({
  getActionAdvertiseByoipCidr: t.procedure
    .input(
      type({
        Cidr: 'string',
        'DryRun?': 'boolean',
        Action: "'AdvertiseByoipCidr'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAdvertiseByoipCidr: t.procedure
    .input(type({ Action: "'AdvertiseByoipCidr'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
