import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AttachmentSchema, JsonSuccessBaseSchema, JsonSuccessSchema } from '../components'

const t = initTRPC.create()

export const attachmentsRouter = t.router({
  getAttachments: t.procedure
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          'result?': 'unknown',
          'msg?': 'unknown',
          'ignored_parameters_unsupported?': 'unknown',
          'attachments?': type(AttachmentSchema)
            .array()
            .describe(
              'A list of `attachment` objects, each containing\ndetails about a file uploaded by the user.\n',
            ),
          'upload_space_used?': type('number.integer').describe(
            'The total size of all files uploaded by users in the organization,\nin bytes.\n',
          ),
          '+': 'reject',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAttachmentsAttachmentId: t.procedure
    .input(type({ attachment_id: 'number.integer' }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
