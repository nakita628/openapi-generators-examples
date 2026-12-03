import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeUpdateDirectoryResultSchema,
  DirectoryIdSchema,
  RegionNameSchema,
  UpdateTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DescribeUpdateDirectoryRouter = t.router({
  postXAmzTargetDirectoryService20150416DescribeUpdateDirectory: t.procedure
    .input(
      type({
        'NextToken?': 'string',
        DirectoryId: type(DirectoryIdSchema).and(
          type('unknown').describe(' The unique identifier of the directory. '),
        ),
        UpdateType: type(UpdateTypeSchema).and(
          type('unknown').describe(' The type of updates you want to describe for the directory. '),
        ),
        'RegionName?': type(RegionNameSchema).and(
          type('unknown').describe(' The name of the Region. '),
        ),
      }),
    )
    .output(DescribeUpdateDirectoryResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
