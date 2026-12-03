import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TrafficMirrorNetworkServiceSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyTrafficMirrorFilterNetworkServicesRouter = t.router({
  getActionModifyTrafficMirrorFilterNetworkServices: t.procedure
    .input(
      type({
        TrafficMirrorFilterId: 'string',
        'AddNetworkService?': type(type(TrafficMirrorNetworkServiceSchema).and('unknown')).array(),
        'RemoveNetworkService?': type(
          type(TrafficMirrorNetworkServiceSchema).and('unknown'),
        ).array(),
        'DryRun?': 'boolean',
        Action: "'ModifyTrafficMirrorFilterNetworkServices'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyTrafficMirrorFilterNetworkServices: t.procedure
    .input(type({ Action: "'ModifyTrafficMirrorFilterNetworkServices'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
