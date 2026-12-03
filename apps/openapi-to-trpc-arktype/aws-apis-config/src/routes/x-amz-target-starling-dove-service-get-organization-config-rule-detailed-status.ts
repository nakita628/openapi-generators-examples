import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GetOrganizationConfigRuleDetailedStatusResponseSchema,
  OrganizationConfigRuleNameSchema,
  StatusDetailFiltersSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceGetOrganizationConfigRuleDetailedStatusRouter = t.router({
  postXAmzTargetStarlingDoveServiceGetOrganizationConfigRuleDetailedStatus: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        OrganizationConfigRuleName: type(OrganizationConfigRuleNameSchema).and(
          type('unknown').describe(
            'The name of your organization Config rule for which you want status details for member accounts.',
          ),
        ),
        'Filters?': type(StatusDetailFiltersSchema).and(
          type('unknown').describe('A <code>StatusDetailFilters</code> object.'),
        ),
      }),
    )
    .output(GetOrganizationConfigRuleDetailedStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
