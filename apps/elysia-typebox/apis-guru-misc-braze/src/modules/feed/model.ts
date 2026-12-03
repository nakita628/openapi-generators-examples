import { t, type UnwrapSchema } from 'elysia'

export const FeedModel = {
  newsFeedCardAnalyticsQuery: t.Object({
    card_id: t.Optional(t.String({ example: '{{card_identifier}}' })),
    length: t.Optional(t.String({ example: '14' })),
    unit: t.Optional(t.String({ example: 'day' })),
    ending_at: t.Optional(t.String({ example: '2018-06-28T23:59:59-5:00' })),
  }),
  newsFeedCardsDetailsQuery: t.Object({
    card_id: t.Optional(t.String({ example: '{{card_identifier}}' })),
  }),
  newsFeedCardsListQuery: t.Object({
    page: t.Optional(t.String({ example: '1' })),
    include_archived: t.Optional(t.String({ example: 'true' })),
    sort_direction: t.Optional(t.String({ example: 'desc' })),
  }),
} as const

export type FeedModel = { [k in keyof typeof FeedModel]: UnwrapSchema<(typeof FeedModel)[k]> }
