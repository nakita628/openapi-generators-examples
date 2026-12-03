import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GetRulesResultSchema,
  IdentifierSchema,
  WholeNumberVersionStringSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetRulesRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetRules: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'ruleId?': type(IdentifierSchema).and(type('unknown').describe('The rule ID.')),
        detectorId: type(IdentifierSchema).and(type('unknown').describe('The detector ID.')),
        'ruleVersion?': type(WholeNumberVersionStringSchema).and(
          type('unknown').describe('The rule version.'),
        ),
      }),
    )
    .output(GetRulesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
