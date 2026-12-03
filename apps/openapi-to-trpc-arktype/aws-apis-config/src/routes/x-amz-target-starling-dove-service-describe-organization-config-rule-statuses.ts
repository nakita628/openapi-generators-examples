import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeOrganizationConfigRuleStatusesResponseSchema,
  OrganizationConfigRuleNamesSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeOrganizationConfigRuleStatusesRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeOrganizationConfigRuleStatuses: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        'OrganizationConfigRuleNames?': type(OrganizationConfigRuleNamesSchema).and(
          type('unknown').describe(
            'The names of organization Config rules for which you want status details. If you do not specify any names, Config returns details for all your organization Config rules.',
          ),
        ),
      }),
    )
    .output(DescribeOrganizationConfigRuleStatusesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
