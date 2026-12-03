import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionMoveByoipCidrToIpamRouter = t.router({
  getActionMoveByoipCidrToIpam: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        Cidr: 'string',
        IpamPoolId: 'string',
        IpamPoolOwner: 'string',
        Action: "'MoveByoipCidrToIpam'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionMoveByoipCidrToIpam: t.procedure
    .input(type({ Action: "'MoveByoipCidrToIpam'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
