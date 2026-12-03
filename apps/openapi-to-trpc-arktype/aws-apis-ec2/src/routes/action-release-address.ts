import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionReleaseAddressRouter = t.router({
  getActionReleaseAddress: t.procedure
    .input(
      type({
        'AllocationId?': 'string',
        'PublicIp?': 'string',
        'NetworkBorderGroup?': 'string',
        'DryRun?': 'boolean',
        Action: "'ReleaseAddress'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionReleaseAddress: t.procedure
    .input(type({ Action: "'ReleaseAddress'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
