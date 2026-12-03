import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionModifyIpamResourceCidrRouter = t.router({
  getActionModifyIpamResourceCidr: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        ResourceId: 'string',
        ResourceCidr: 'string',
        ResourceRegion: 'string',
        CurrentIpamScopeId: 'string',
        'DestinationIpamScopeId?': 'string',
        Monitored: 'boolean',
        Action: "'ModifyIpamResourceCidr'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyIpamResourceCidr: t.procedure
    .input(type({ Action: "'ModifyIpamResourceCidr'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
