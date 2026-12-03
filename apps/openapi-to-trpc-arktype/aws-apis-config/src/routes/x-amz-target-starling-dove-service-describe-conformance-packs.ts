import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ConformancePackNamesListSchema,
  DescribeConformancePacksResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeConformancePacksRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeConformancePacks: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        'ConformancePackNames?': type(ConformancePackNamesListSchema).and(
          type('unknown').describe(
            'Comma-separated list of conformance pack names for which you want details. If you do not specify any names, Config returns details for all your conformance packs. ',
          ),
        ),
      }),
    )
    .output(DescribeConformancePacksResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
