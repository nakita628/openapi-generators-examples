import { t, type UnwrapSchema } from 'elysia'

export const BestPodcastsModel = {
  getBestPodcastsQuery: t.Object({
    genre_id: t.Optional(t.String({ examples: [93] })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, examples: [2] })),
    region: t.Optional(t.String({ examples: ['us'], default: 'us' })),
    publisher_region: t.Optional(t.String()),
    language: t.Optional(t.String()),
    sort: t.Optional(
      t.UnionEnum(
        [
          'recent_added_first',
          'oldest_added_first',
          'recent_published_first',
          'oldest_published_first',
          'listen_score',
        ],
        { default: 'recent_added_first' },
      ),
    ),
    safe_mode: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1')]),
            t.UnionEnum([0, 1], { examples: [0], default: 0 }),
          ]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
  }),
  getBestPodcastsHeaders: t.Object({ 'x-listenapi-key': t.String() }),
} as const

export type BestPodcastsModel = {
  [k in keyof typeof BestPodcastsModel]: UnwrapSchema<(typeof BestPodcastsModel)[k]>
}
