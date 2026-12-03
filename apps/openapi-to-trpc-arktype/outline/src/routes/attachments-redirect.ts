import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const attachmentsRedirectRouter = t.router({
  postAttachmentsRedirect: t.procedure
    .input(type({ id: type('string.uuid').describe('Unique identifier for the attachment.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
