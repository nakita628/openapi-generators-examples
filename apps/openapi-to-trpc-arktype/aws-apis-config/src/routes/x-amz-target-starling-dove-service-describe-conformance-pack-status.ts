import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ConformancePackNamesListSchema,
  DescribeConformancePackStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeConformancePackStatusRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeConformancePackStatus: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        'ConformancePackNames?': type(ConformancePackNamesListSchema).and(
          type('unknown').describe('Comma-separated list of conformance pack names.'),
        ),
      }),
    )
    .output(DescribeConformancePackStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
