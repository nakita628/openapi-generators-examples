import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CollectionResponseSmtpApiTokenViewForwardPagingSchema,
  EmailSendStatusViewSchema,
  PublicSingleSendRequestEggSchema,
  SmtpApiTokenRequestEggSchema,
  SmtpApiTokenViewSchema,
} from '../components'

const t = initTRPC.create()

export const marketingRouter = t.router({
  postMarketingTransactional202609SingleEmailSend: t.procedure
    .input(PublicSingleSendRequestEggSchema)
    .output(EmailSendStatusViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingTransactional202609SmtpTokens: t.procedure
    .input(
      type({
        'after?': 'string',
        'campaignName?': 'string',
        'emailCampaignId?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(CollectionResponseSmtpApiTokenViewForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingTransactional202609SmtpTokens: t.procedure
    .input(SmtpApiTokenRequestEggSchema)
    .output(SmtpApiTokenViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingTransactional202609SmtpTokensTokenId: t.procedure
    .input(type({ tokenId: 'string' }))
    .output(SmtpApiTokenViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingTransactional202609SmtpTokensTokenId: t.procedure
    .input(type({ tokenId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingTransactional202609SmtpTokensTokenIdPasswordReset: t.procedure
    .input(type({ tokenId: 'string' }))
    .output(SmtpApiTokenViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
