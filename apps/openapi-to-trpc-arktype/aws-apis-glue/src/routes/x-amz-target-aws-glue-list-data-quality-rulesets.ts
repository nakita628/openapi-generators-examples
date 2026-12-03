import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DataQualityRulesetFilterCriteriaSchema,
  ListDataQualityRulesetsResponseSchema,
  TagsMapSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueListDataQualityRulesetsRouter = t.router({
  postXAmzTargetAWSGlueListDataQualityRulesets: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filter?': type(DataQualityRulesetFilterCriteriaSchema).and(
          type('unknown').describe('The filter criteria. '),
        ),
        'Tags?': type(TagsMapSchema).and(
          type('unknown').describe('A list of key-value pair tags.'),
        ),
      }),
    )
    .output(ListDataQualityRulesetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
