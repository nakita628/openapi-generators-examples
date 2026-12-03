import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeleteSamplingRuleResultSchema } from '../components'

const t = initTRPC.create()

export const DeleteSamplingRuleRouter = t.router({
  postDeleteSamplingRule: t.procedure
    .input(
      type({
        'RuleName?': type('string').describe(
          'The name of the sampling rule. Specify a rule by either name or ARN, but not both.',
        ),
        'RuleARN?': type('string').describe(
          'The ARN of the sampling rule. Specify a rule by either name or ARN, but not both.',
        ),
      }),
    )
    .output(DeleteSamplingRuleResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
