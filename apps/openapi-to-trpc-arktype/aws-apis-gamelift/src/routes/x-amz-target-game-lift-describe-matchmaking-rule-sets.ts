import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeMatchmakingRuleSetsOutputSchema,
  MatchmakingRuleSetNameListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeMatchmakingRuleSetsRouter = t.router({
  postXAmzTargetGameLiftDescribeMatchmakingRuleSets: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        'Names?': type(MatchmakingRuleSetNameListSchema).and(
          type('unknown').describe(
            'A list of one or more matchmaking rule set names to retrieve details for. (Note: The rule set name is different from the optional "name" field in the rule set body.) You can use either the rule set name or ARN value. ',
          ),
        ),
      }),
    )
    .output(DescribeMatchmakingRuleSetsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
