import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateTrafficMirrorSessionRouter = t.router({
  getActionCreateTrafficMirrorSession: t.procedure
    .input(
      type({
        NetworkInterfaceId: 'string',
        TrafficMirrorTargetId: 'string',
        TrafficMirrorFilterId: 'string',
        'PacketLength?': 'number.integer',
        SessionNumber: 'number.integer',
        'VirtualNetworkId?': 'number.integer',
        'Description?': 'string',
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        'ClientToken?': 'string',
        Action: "'CreateTrafficMirrorSession'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTrafficMirrorSession: t.procedure
    .input(type({ Action: "'CreateTrafficMirrorSession'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
