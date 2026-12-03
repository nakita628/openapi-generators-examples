import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AutoScalingConfigurationNameSchema,
  BooleanSchema,
  ListAutoScalingConfigurationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerListAutoScalingConfigurationsRouter = t.router({
  postXAmzTargetAppRunnerListAutoScalingConfigurations: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'AutoScalingConfigurationName?': type(AutoScalingConfigurationNameSchema).and(
          type('unknown').describe(
            'The name of the App Runner auto scaling configuration that you want to list. If specified, App Runner lists revisions that share this name. If not specified, App Runner returns revisions of all active configurations.',
          ),
        ),
        'LatestOnly?': type(BooleanSchema).and(
          type('unknown').describe(
            '<p>Set to <code>true</code> to list only the latest revision for each requested configuration name.</p> <p>Set to <code>false</code> to list all revisions for each requested configuration name.</p> <p>Default: <code>true</code> </p>',
          ),
        ),
      }),
    )
    .output(ListAutoScalingConfigurationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
