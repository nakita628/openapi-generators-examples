import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DirectoryIdSchema, ListCertificatesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416ListCertificatesRouter = t.router({
  postXAmzTargetDirectoryService20150416ListCertificates: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        DirectoryId: type(DirectoryIdSchema).and(
          type('unknown').describe('The identifier of the directory.'),
        ),
      }),
    )
    .output(ListCertificatesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
