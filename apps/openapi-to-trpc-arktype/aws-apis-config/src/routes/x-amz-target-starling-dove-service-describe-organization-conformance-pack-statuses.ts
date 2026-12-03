import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeOrganizationConformancePackStatusesResponseSchema,
  OrganizationConformancePackNamesSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeOrganizationConformancePackStatusesRouter =
  t.router({
    postXAmzTargetStarlingDoveServiceDescribeOrganizationConformancePackStatuses: t.procedure
      .input(
        type({
          'Limit?': 'string',
          'NextToken?': 'string',
          'OrganizationConformancePackNames?': type(OrganizationConformancePackNamesSchema).and(
            type('unknown').describe(
              'The names of organization conformance packs for which you want status details. If you do not specify any names, Config returns details for all your organization conformance packs. ',
            ),
          ),
        }),
      )
      .output(DescribeOrganizationConformancePackStatusesResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
