import { t, type UnwrapSchema } from 'elysia'
import { FeedSchema } from '../../components/schemas'

export const FeedsModel = {
  listFeedsResponse200: t.Object({ feeds: t.Array(FeedSchema) }),
  createFeedBody: t.Object({
    name: t.String({ minLength: 1, maxLength: 100 }),
    url: t.String({ format: 'uri', maxLength: 2000 }),
    enabled: t.Boolean(),
    importTags: t.Optional(t.Boolean({ default: false })),
  }),
  getFeedParams: t.Object({
    feedId: t.String({
      example: 'ieidlxygmwj87oxz5hxttoc8',
      description: 'The unique identifier of the feed.',
    }),
  }),
  deleteFeedParams: t.Object({
    feedId: t.String({
      example: 'ieidlxygmwj87oxz5hxttoc8',
      description: 'The unique identifier of the feed.',
    }),
  }),
  updateFeedParams: t.Object({
    feedId: t.String({
      example: 'ieidlxygmwj87oxz5hxttoc8',
      description: 'The unique identifier of the feed.',
    }),
  }),
  updateFeedBody: t.Object({
    name: t.Optional(t.String({ minLength: 1, maxLength: 100 })),
    url: t.Optional(t.String({ format: 'uri', maxLength: 2000 })),
    enabled: t.Optional(t.Boolean()),
    importTags: t.Optional(t.Boolean()),
  }),
  fetchFeedNowParams: t.Object({
    feedId: t.String({
      example: 'ieidlxygmwj87oxz5hxttoc8',
      description: 'The unique identifier of the feed.',
    }),
  }),
} as const

export type FeedsModel = { [k in keyof typeof FeedsModel]: UnwrapSchema<(typeof FeedsModel)[k]> }
