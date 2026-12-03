import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TrafficMirrorSessionFieldSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyTrafficMirrorSessionRouter = t.router({
  getActionModifyTrafficMirrorSession: t.procedure
    .input(
      type({
        TrafficMirrorSessionId: 'string',
        'TrafficMirrorTargetId?': 'string',
        'TrafficMirrorFilterId?': 'string',
        'PacketLength?': 'number.integer',
        'SessionNumber?': 'number.integer',
        'VirtualNetworkId?': 'number.integer',
        'Description?': 'string',
        'RemoveField?': type(TrafficMirrorSessionFieldSchema).array(),
        'DryRun?': 'boolean',
        Action: "'ModifyTrafficMirrorSession'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyTrafficMirrorSession: t.procedure
    .input(type({ Action: "'ModifyTrafficMirrorSession'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
