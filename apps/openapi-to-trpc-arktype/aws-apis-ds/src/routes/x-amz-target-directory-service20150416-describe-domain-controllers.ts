import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeDomainControllersResultSchema,
  DirectoryIdSchema,
  DomainControllerIdsSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DescribeDomainControllersRouter = t.router({
  postXAmzTargetDirectoryService20150416DescribeDomainControllers: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        DirectoryId: type(DirectoryIdSchema).and(
          type('unknown').describe(
            'Identifier of the directory for which to retrieve the domain controller information.',
          ),
        ),
        'DomainControllerIds?': type(DomainControllerIdsSchema).and(
          type('unknown').describe(
            'A list of identifiers for the domain controllers whose information will be provided.',
          ),
        ),
      }),
    )
    .output(DescribeDomainControllersResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
