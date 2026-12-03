import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ClientRequestTokenSchema,
  DescribeFileSystemAliasesResponseSchema,
  FileSystemIdSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301DescribeFileSystemAliasesRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301DescribeFileSystemAliases: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'ClientRequestToken?': ClientRequestTokenSchema,
        FileSystemId: type(FileSystemIdSchema).and(
          type('unknown').describe(
            'The ID of the file system to return the associated DNS aliases for (String).',
          ),
        ),
      }),
    )
    .output(DescribeFileSystemAliasesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
