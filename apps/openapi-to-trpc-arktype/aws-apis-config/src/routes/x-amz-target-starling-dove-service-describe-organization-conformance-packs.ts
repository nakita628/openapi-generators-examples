import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeOrganizationConformancePacksResponseSchema,
  OrganizationConformancePackNamesSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeOrganizationConformancePacksRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeOrganizationConformancePacks: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        'OrganizationConformancePackNames?': type(OrganizationConformancePackNamesSchema).and(
          type('unknown').describe('The name that you assign to an organization conformance pack.'),
        ),
      }),
    )
    .output(DescribeOrganizationConformancePacksResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
