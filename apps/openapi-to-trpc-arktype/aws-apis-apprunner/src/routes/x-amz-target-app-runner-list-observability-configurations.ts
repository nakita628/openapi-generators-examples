import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BooleanSchema,
  ListObservabilityConfigurationsResponseSchema,
  ObservabilityConfigurationNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerListObservabilityConfigurationsRouter = t.router({
  postXAmzTargetAppRunnerListObservabilityConfigurations: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'ObservabilityConfigurationName?': type(ObservabilityConfigurationNameSchema).and(
          type('unknown').describe(
            'The name of the App Runner observability configuration that you want to list. If specified, App Runner lists revisions that share this name. If not specified, App Runner returns revisions of all active configurations.',
          ),
        ),
        'LatestOnly?': type(BooleanSchema).and(
          type('unknown').describe(
            '<p>Set to <code>true</code> to list only the latest revision for each requested configuration name.</p> <p>Set to <code>false</code> to list all revisions for each requested configuration name.</p> <p>Default: <code>true</code> </p>',
          ),
        ),
      }),
    )
    .output(ListObservabilityConfigurationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
