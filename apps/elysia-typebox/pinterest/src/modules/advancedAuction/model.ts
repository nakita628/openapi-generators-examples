import { t, type UnwrapSchema } from 'elysia'

export const AdvancedAuctionModel = {
  advancedAuctionItemsGetPostQuery: t.Object({
    ad_account_id: t.Optional(t.String({ pattern: '^\\d+$', maxLength: 18 })),
  }),
  advancedAuctionItemsSubmitPostQuery: t.Object({
    ad_account_id: t.Optional(t.String({ pattern: '^\\d+$', maxLength: 18 })),
  }),
} as const

export type AdvancedAuctionModel = {
  [k in keyof typeof AdvancedAuctionModel]: UnwrapSchema<(typeof AdvancedAuctionModel)[k]>
}
