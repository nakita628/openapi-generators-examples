import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeWorkspaceDirectoriesResultSchema,
  DirectoryIdListSchema,
  LimitSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDescribeWorkspaceDirectoriesRouter = t.router({
  postXAmzTargetWorkspacesServiceDescribeWorkspaceDirectories: t.procedure
    .input(
      type({
        'NextToken?': 'string',
        'DirectoryIds?': type(DirectoryIdListSchema).and(
          type('unknown').describe(
            'The identifiers of the directories. If the value is null, all directories are retrieved.',
          ),
        ),
        'Limit?': type(LimitSchema).and(
          type('unknown').describe('The maximum number of directories to return.'),
        ),
      }),
    )
    .output(DescribeWorkspaceDirectoriesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
