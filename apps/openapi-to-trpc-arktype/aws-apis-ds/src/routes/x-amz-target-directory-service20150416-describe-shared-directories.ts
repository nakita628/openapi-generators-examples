import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeSharedDirectoriesResultSchema,
  DirectoryIdSchema,
  DirectoryIdsSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DescribeSharedDirectoriesRouter = t.router({
  postXAmzTargetDirectoryService20150416DescribeSharedDirectories: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        OwnerDirectoryId: type(DirectoryIdSchema).and(
          type('unknown').describe(
            'Returns the identifier of the directory in the directory owner account. ',
          ),
        ),
        'SharedDirectoryIds?': type(DirectoryIdsSchema).and(
          type('unknown').describe(
            'A list of identifiers of all shared directories in your account. ',
          ),
        ),
      }),
    )
    .output(DescribeSharedDirectoriesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
