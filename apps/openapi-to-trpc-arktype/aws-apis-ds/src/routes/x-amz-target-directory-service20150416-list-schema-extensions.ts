import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DirectoryIdSchema, ListSchemaExtensionsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416ListSchemaExtensionsRouter = t.router({
  postXAmzTargetDirectoryService20150416ListSchemaExtensions: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        DirectoryId: type(DirectoryIdSchema).and(
          type('unknown').describe(
            'The identifier of the directory from which to retrieve the schema extension information.',
          ),
        ),
      }),
    )
    .output(ListSchemaExtensionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
