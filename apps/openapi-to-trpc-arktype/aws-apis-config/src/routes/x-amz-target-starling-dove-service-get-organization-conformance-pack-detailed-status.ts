import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GetOrganizationConformancePackDetailedStatusResponseSchema,
  OrganizationConformancePackNameSchema,
  OrganizationResourceDetailedStatusFiltersSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceGetOrganizationConformancePackDetailedStatusRouter =
  t.router({
    postXAmzTargetStarlingDoveServiceGetOrganizationConformancePackDetailedStatus: t.procedure
      .input(
        type({
          'Limit?': 'string',
          'NextToken?': 'string',
          OrganizationConformancePackName: type(OrganizationConformancePackNameSchema).and(
            type('unknown').describe(
              'The name of organization conformance pack for which you want status details for member accounts.',
            ),
          ),
          'Filters?': type(OrganizationResourceDetailedStatusFiltersSchema).and(
            type('unknown').describe(
              'An <code>OrganizationResourceDetailedStatusFilters</code> object.',
            ),
          ),
        }),
      )
      .output(GetOrganizationConformancePackDetailedStatusResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
