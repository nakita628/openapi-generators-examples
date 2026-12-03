import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FileOperationSchema } from '../components'

const t = initTRPC.create()

export const collectionsExportAllRouter = t.router({
  postCollectionsExportAll: t.procedure
    .input(
      type({
        'format?': "'outline-markdown' | 'json' | 'html' | 'okf'",
        'includeAttachments?': type('boolean').describe(
          'Whether to include attachments in the export.',
        ),
        'includePrivate?': type('boolean').describe(
          'Whether to include private collections in the export.',
        ),
      }),
    )
    .output(type({ 'data?': type({ 'fileOperation?': FileOperationSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
