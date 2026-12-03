import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeDirectoriesResultSchema, DirectoryIdsSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DescribeDirectoriesRouter = t.router({
  postXAmzTargetDirectoryService20150416DescribeDirectories: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        'DirectoryIds?': type(DirectoryIdsSchema).and(
          type('unknown').describe(
            '<p>A list of identifiers of the directories for which to obtain the information. If this member is null, all directories that belong to the current account are returned.</p> <p>An empty list results in an <code>InvalidParameterException</code> being thrown.</p>',
          ),
        ),
      }),
    )
    .output(DescribeDirectoriesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
