import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionMoveAddressToVpcRouter = t.router({
  getActionMoveAddressToVpc: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        PublicIp: 'string',
        Action: "'MoveAddressToVpc'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionMoveAddressToVpc: t.procedure
    .input(type({ Action: "'MoveAddressToVpc'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
