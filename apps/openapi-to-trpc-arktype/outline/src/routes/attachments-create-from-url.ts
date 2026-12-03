import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AttachmentSchema } from '../components'

const t = initTRPC.create()

export const attachmentsCreateFromUrlRouter = t.router({
  postAttachmentsCreateFromUrl: t.procedure
    .input(
      type({
        url: type('string.url').describe('The remote URL to fetch the file from.'),
        'documentId?': type('string.uuid').describe(
          'Identifier for the associated document, if any.',
        ),
        'id?': type('string.uuid').describe(
          'An optional client-generated identifier for the attachment.',
        ),
      }),
    )
    .output(type({ 'data?': AttachmentSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
