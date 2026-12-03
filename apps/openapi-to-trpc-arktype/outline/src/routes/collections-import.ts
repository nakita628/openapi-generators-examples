import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FileOperationSchema, PermissionSchema } from '../components'

const t = initTRPC.create()

export const collectionsImportRouter = t.router({
  postCollectionsImport: t.procedure
    .input(
      type({
        attachmentId: type('string.uuid').describe(
          'Identifier for the attachment that contains the file to import.',
        ),
        'format?': type("'outline-markdown' | 'json'").describe(
          'The format of the file being imported.',
        ),
        'permission?': PermissionSchema,
      }),
    )
    .output(type({ 'data?': type({ 'fileOperation?': FileOperationSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
