import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AddIpamOperatingRegionSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateIpamResourceDiscoveryRouter = t.router({
  getActionCreateIpamResourceDiscovery: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        'Description?': 'string',
        'OperatingRegion?': type(type(AddIpamOperatingRegionSchema).array()).and(
          type('0 <= unknown[] <= 50'),
        ),
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        'ClientToken?': 'string',
        Action: "'CreateIpamResourceDiscovery'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateIpamResourceDiscovery: t.procedure
    .input(type({ Action: "'CreateIpamResourceDiscovery'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
