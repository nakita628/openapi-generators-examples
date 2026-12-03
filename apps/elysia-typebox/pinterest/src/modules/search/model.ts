import { t, type UnwrapSchema } from 'elysia'
import { BoardSchema, PinSchema, SummaryPinSchema } from '../../components/schemas'

export const SearchModel = {
  searchUserBoardsGetQuery: t.Object({
    ad_account_id: t.Optional(t.String({ pattern: '^\\d+$', maxLength: 18 })),
    query: t.Optional(t.String()),
    bookmark: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 25 })),
  }),
  searchUserBoardsGetResponse200: t.Object({
    bookmark: t.Optional(t.Union([t.String(), t.Null()])),
    items: t.Array(BoardSchema),
  }),
  search_partner_pinsQuery: t.Object({
    term: t.String(),
    country_code: t.String(),
    bookmark: t.Optional(t.String()),
    locale: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50, default: 10 })),
  }),
  search_partner_pinsResponse200: t.Object({
    bookmark: t.Optional(t.Union([t.String(), t.Null()])),
    items: t.Array(SummaryPinSchema),
  }),
  searchUserPinsListQuery: t.Object({
    ad_account_id: t.Optional(t.String({ pattern: '^\\d+$', maxLength: 18 })),
    query: t.String(),
    bookmark: t.Optional(t.String()),
  }),
  searchUserPinsListResponse200: t.Object({
    bookmark: t.Optional(t.Union([t.String(), t.Null()])),
    items: t.Array(PinSchema),
  }),
} as const

export type SearchModel = { [k in keyof typeof SearchModel]: UnwrapSchema<(typeof SearchModel)[k]> }
