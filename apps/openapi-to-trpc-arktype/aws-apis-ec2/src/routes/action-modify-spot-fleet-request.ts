import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LaunchTemplateConfigSchema } from '../components'

const t = initTRPC.create()

export const ActionModifySpotFleetRequestRouter = t.router({
  getActionModifySpotFleetRequest: t.procedure
    .input(
      type({
        'ExcessCapacityTerminationPolicy?': "'noTermination' | 'default'",
        'LaunchTemplateConfig?': type(type(LaunchTemplateConfigSchema).and('unknown')).array(),
        SpotFleetRequestId: 'string',
        'TargetCapacity?': 'number.integer',
        'OnDemandTargetCapacity?': 'number.integer',
        'Context?': 'string',
        Action: "'ModifySpotFleetRequest'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifySpotFleetRequest: t.procedure
    .input(type({ Action: "'ModifySpotFleetRequest'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
