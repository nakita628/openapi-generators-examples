import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AttachmentSchema } from '../components'

const t = initTRPC.create()

export const attachmentsRouter = t.router({
  getAttachmentsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(AttachmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAttachmentsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'title?': type('string').describe(
          'The new title of the attachment. If the title is blank or not provided, the server will derive a title from the file name.',
        ),
      }),
    )
    .output(AttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAttachmentsId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
