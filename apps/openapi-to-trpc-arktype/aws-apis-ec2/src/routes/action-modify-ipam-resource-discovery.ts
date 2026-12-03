import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AddIpamOperatingRegionSchema, RemoveIpamOperatingRegionSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyIpamResourceDiscoveryRouter = t.router({
  getActionModifyIpamResourceDiscovery: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        IpamResourceDiscoveryId: 'string',
        'Description?': 'string',
        'AddOperatingRegion?': type(type(AddIpamOperatingRegionSchema).array()).and(
          type('0 <= unknown[] <= 50'),
        ),
        'RemoveOperatingRegion?': type(type(RemoveIpamOperatingRegionSchema).array()).and(
          type('0 <= unknown[] <= 50'),
        ),
        Action: "'ModifyIpamResourceDiscovery'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyIpamResourceDiscovery: t.procedure
    .input(type({ Action: "'ModifyIpamResourceDiscovery'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
