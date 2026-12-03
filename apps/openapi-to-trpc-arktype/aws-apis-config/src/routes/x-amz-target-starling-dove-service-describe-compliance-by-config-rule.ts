import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ComplianceTypesSchema,
  ConfigRuleNamesSchema,
  DescribeComplianceByConfigRuleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeComplianceByConfigRuleRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeComplianceByConfigRule: t.procedure
    .input(
      type({
        'NextToken?': 'string',
        'ConfigRuleNames?': type(ConfigRuleNamesSchema).and(
          type('unknown').describe(
            'Specify one or more Config rule names to filter the results by rule.',
          ),
        ),
        'ComplianceTypes?': type(ComplianceTypesSchema).and(
          type('unknown').describe('Filters the results by compliance.'),
        ),
      }),
    )
    .output(DescribeComplianceByConfigRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
