import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeFileSystemsResponseSchema, FileSystemIdsSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301DescribeFileSystemsRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301DescribeFileSystems: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'FileSystemIds?': type(FileSystemIdsSchema).and(
          type('unknown').describe(
            'IDs of the file systems whose descriptions you want to retrieve (String).',
          ),
        ),
      }),
    )
    .output(DescribeFileSystemsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
