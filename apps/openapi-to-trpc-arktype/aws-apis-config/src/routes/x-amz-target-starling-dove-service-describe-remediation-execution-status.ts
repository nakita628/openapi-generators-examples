import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ConfigRuleNameSchema,
  DescribeRemediationExecutionStatusResponseSchema,
  ResourceKeysSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeRemediationExecutionStatusRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeRemediationExecutionStatus: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        ConfigRuleName: type(ConfigRuleNameSchema).and(
          type('unknown').describe('A list of Config rule names.'),
        ),
        'ResourceKeys?': type(ResourceKeysSchema).and(
          type('unknown').describe(
            'A list of resource keys to be processed with the current request. Each element in the list consists of the resource type and resource ID. ',
          ),
        ),
      }),
    )
    .output(DescribeRemediationExecutionStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
