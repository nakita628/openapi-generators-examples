import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DirectoryIdSchema, ListIpRoutesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416ListIpRoutesRouter = t.router({
  postXAmzTargetDirectoryService20150416ListIpRoutes: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        DirectoryId: type(DirectoryIdSchema).and(
          type('unknown').describe(
            'Identifier (ID) of the directory for which you want to retrieve the IP addresses.',
          ),
        ),
      }),
    )
    .output(ListIpRoutesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
