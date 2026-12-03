import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ConfigRuleNamesSchema,
  DescribeConfigRuleEvaluationStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeConfigRuleEvaluationStatusRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeConfigRuleEvaluationStatus: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        'ConfigRuleNames?': type(ConfigRuleNamesSchema).and(
          type('unknown').describe(
            'The name of the Config managed rules for which you want status information. If you do not specify any names, Config returns status information for all Config managed rules that you use.',
          ),
        ),
      }),
    )
    .output(DescribeConfigRuleEvaluationStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
