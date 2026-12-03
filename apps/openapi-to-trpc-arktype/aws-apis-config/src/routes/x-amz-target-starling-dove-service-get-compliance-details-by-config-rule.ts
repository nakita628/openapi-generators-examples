import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ComplianceTypesSchema,
  GetComplianceDetailsByConfigRuleResponseSchema,
  StringWithCharLimit64Schema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceGetComplianceDetailsByConfigRuleRouter = t.router({
  postXAmzTargetStarlingDoveServiceGetComplianceDetailsByConfigRule: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        ConfigRuleName: type(StringWithCharLimit64Schema).and(
          type('unknown').describe(
            'The name of the Config rule for which you want compliance information.',
          ),
        ),
        'ComplianceTypes?': type(ComplianceTypesSchema).and(
          type('unknown').describe(
            '<p>Filters the results by compliance.</p> <p> <code>INSUFFICIENT_DATA</code> is a valid <code>ComplianceType</code> that is returned when an Config rule cannot be evaluated. However, <code>INSUFFICIENT_DATA</code> cannot be used as a <code>ComplianceType</code> for filtering results.</p>',
          ),
        ),
      }),
    )
    .output(GetComplianceDetailsByConfigRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
