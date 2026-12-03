import { t, type UnwrapSchema } from 'elysia'

export const NegativeKeywordModel = {
  getNegativeKeywordsQuery: t.Object({
    ad_group_ids: t.Optional(t.String()),
    campaign_ids: t.Optional(t.String()),
    limit: t.Optional(t.String()),
    negative_keyword_status: t.Optional(t.String()),
    offset: t.Optional(t.String()),
  }),
  createNegativeKeywordResponse201: t.Object({}),
  getNegativeKeywordParams: t.Object({ negative_keyword_id: t.String() }),
  updateNegativeKeywordParams: t.Object({ negative_keyword_id: t.String() }),
} as const

export type NegativeKeywordModel = {
  [k in keyof typeof NegativeKeywordModel]: UnwrapSchema<(typeof NegativeKeywordModel)[k]>
}
