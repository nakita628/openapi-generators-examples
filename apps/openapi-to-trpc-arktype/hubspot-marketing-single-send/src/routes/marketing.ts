import { initTRPC, TRPCError } from '@trpc/server'
import { EmailSendStatusViewSchema, PublicSingleSendRequestEggSchema } from '../components'

const t = initTRPC.create()

export const marketingRouter = t.router({
  postMarketingEmailCampaigns202609SingleSend: t.procedure
    .input(PublicSingleSendRequestEggSchema)
    .output(EmailSendStatusViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
