import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeRegionsResultSchema, DirectoryIdSchema, RegionNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DescribeRegionsRouter = t.router({
  postXAmzTargetDirectoryService20150416DescribeRegions: t.procedure
    .input(
      type({
        'NextToken?': 'string',
        DirectoryId: type(DirectoryIdSchema).and(
          type('unknown').describe('The identifier of the directory.'),
        ),
        'RegionName?': type(RegionNameSchema).and(
          type('unknown').describe('The name of the Region. For example, <code>us-east-1</code>.'),
        ),
      }),
    )
    .output(DescribeRegionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
