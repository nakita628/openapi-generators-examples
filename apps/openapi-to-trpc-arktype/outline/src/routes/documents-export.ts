import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const documentsExportRouter = t.router({
  postDocumentsExport: t.procedure
    .input(
      type({
        id: type('string').describe(
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        ),
        'paperSize?': type('string').describe('Paper size for PDF export (e.g., "A4", "Letter")'),
        'signedUrls?': type('number').describe(
          'How long signed URLs should remain valid for attachment links (in seconds)',
        ),
        'includeChildDocuments?': type('boolean').describe(
          'Whether to include child documents in the export. Using this option will always return a zip file.',
        ),
      }),
    )
    .output(
      type({ 'data?': type('string').describe('The document content in Markdown formatting') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
