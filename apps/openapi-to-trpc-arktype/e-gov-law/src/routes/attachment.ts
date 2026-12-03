import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const attachmentRouter = t.router({
  getAttachmentLawRevisionId: t.procedure
    .input(type({ law_revision_id: 'string', 'src?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
