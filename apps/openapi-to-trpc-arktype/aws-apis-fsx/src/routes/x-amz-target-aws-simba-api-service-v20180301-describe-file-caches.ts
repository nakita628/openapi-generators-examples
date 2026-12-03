import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeFileCachesResponseSchema, FileCacheIdsSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301DescribeFileCachesRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301DescribeFileCaches: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'FileCacheIds?': type(FileCacheIdsSchema).and(
          type('unknown').describe(
            'IDs of the caches whose descriptions you want to retrieve (String).',
          ),
        ),
      }),
    )
    .output(DescribeFileCachesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
