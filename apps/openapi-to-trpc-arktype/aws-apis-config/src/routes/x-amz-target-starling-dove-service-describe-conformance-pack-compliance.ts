import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ConformancePackComplianceFiltersSchema,
  ConformancePackNameSchema,
  DescribeConformancePackComplianceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeConformancePackComplianceRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeConformancePackCompliance: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        ConformancePackName: type(ConformancePackNameSchema).and(
          type('unknown').describe('Name of the conformance pack.'),
        ),
        'Filters?': type(ConformancePackComplianceFiltersSchema).and(
          type('unknown').describe('A <code>ConformancePackComplianceFilters</code> object.'),
        ),
      }),
    )
    .output(DescribeConformancePackComplianceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
