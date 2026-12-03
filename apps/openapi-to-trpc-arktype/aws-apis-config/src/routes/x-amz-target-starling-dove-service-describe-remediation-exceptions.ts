import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ConfigRuleNameSchema,
  DescribeRemediationExceptionsResponseSchema,
  RemediationExceptionResourceKeysSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeRemediationExceptionsRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeRemediationExceptions: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        ConfigRuleName: type(ConfigRuleNameSchema).and(
          type('unknown').describe('The name of the Config rule.'),
        ),
        'ResourceKeys?': type(RemediationExceptionResourceKeysSchema).and(
          type('unknown').describe(
            'An exception list of resource exception keys to be processed with the current request. Config adds exception for each resource key. For example, Config adds 3 exceptions for 3 resource keys. ',
          ),
        ),
      }),
    )
    .output(DescribeRemediationExceptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
