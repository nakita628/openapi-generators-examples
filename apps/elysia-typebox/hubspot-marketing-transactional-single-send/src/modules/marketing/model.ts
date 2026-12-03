import { t, type UnwrapSchema } from 'elysia'

export const MarketingModel = {
  getMarketingTransactional202609SmtpTokensGetTokensPageQuery: t.Object({
    after: t.Optional(t.String({ example: null })),
    campaignName: t.Optional(t.String({ example: null })),
    emailCampaignId: t.Optional(t.String({ example: null })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
  }),
  getMarketingTransactional202609SmtpTokensTokenIdGetTokenByIdParams: t.Object({
    tokenId: t.String({ example: null }),
  }),
  deleteMarketingTransactional202609SmtpTokensTokenIdArchiveTokenParams: t.Object({
    tokenId: t.String({ example: null }),
  }),
  postMarketingTransactional202609SmtpTokensTokenIdPasswordResetResetPasswordParams: t.Object({
    tokenId: t.String({ example: null }),
  }),
} as const

export type MarketingModel = {
  [k in keyof typeof MarketingModel]: UnwrapSchema<(typeof MarketingModel)[k]>
}
