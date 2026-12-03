import { t, type UnwrapSchema } from 'elysia'

export const PodcastsModel = {
  getPodcastsInBatchHeaders: t.Object({ 'x-listenapi-key': t.String() }),
  getPodcastsInBatchBody: t.Object({
    ids: t.Optional(
      t.String({
        examples: [
          '3302bc71139541baa46ecb27dbf6071a,68faf62be97149c280ebcc25178aa731,37589a3e121e40debe4cef3d9638932a,9cf19c590ff0484d97b18b329fed0c6a',
        ],
        description: 'Comma-separated list of podcast ids.',
      }),
    ),
    itunes_ids: t.Optional(
      t.String({
        examples: ['1457514703,1386234384,659155419'],
        description: 'Comma-separated Apple Podcasts (iTunes) ids, e.g., 659155419',
      }),
    ),
    next_episode_pub_date: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        examples: [1557394247000],
        description:
          "For latest episodes pagination. It's the value of **next_episode_pub_date** from the response of last request. If not specified, just return latest 15 episodes.\n",
      }),
    ),
    rsses: t.Optional(
      t.String({
        examples: [
          'https://rss.art19.com/recode-decode,https://rss.art19.com/the-daily,https://www.npr.org/rss/podcast.php?id=510331,https://www.npr.org/rss/podcast.php?id=510331',
        ],
        description: 'Comma-separated rss urls.',
      }),
    ),
    show_latest_episodes: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1')]),
            t.UnionEnum([0, 1], {
              examples: [1],
              description:
                'Whether or not to fetch up to 15 latest episodes from these podcasts, sorted by pub_date. 1 is yes, and 0 is no.\n',
              default: 0,
            }),
          ]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    spotify_ids: t.Optional(
      t.String({
        examples: ['3DDfEsKDIDrTlnPOiG4ZF4,4qDNe5Gvl1XxdLinUGEXrC,23NZCM4ik6o3UYkM473Itz'],
        description: 'Comma-separated Spotify ids, e.g., 3DDfEsKDIDrTlnPOiG4ZF4',
      }),
    ),
  }),
  submitPodcastHeaders: t.Object({ 'x-listenapi-key': t.String() }),
  submitPodcastBody: t.Object({
    email: t.Optional(
      t.String({
        examples: ['hello@example.com'],
        description:
          "A valid email address. If **email** is specified, then we'll notify this email address once the podcast is accepted.",
      }),
    ),
    rss: t.String({
      examples: ['https://feeds.megaphone.fm/committed'],
      description: 'A valid podcast rss url.',
    }),
  }),
  getPodcastByIdParams: t.Object({ id: t.String() }),
  getPodcastByIdQuery: t.Object({
    next_episode_pub_date: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.UnionEnum(['recent_first', 'oldest_first'], { default: 'recent_first' })),
  }),
  getPodcastByIdHeaders: t.Object({ 'x-listenapi-key': t.String() }),
  deletePodcastByIdParams: t.Object({ id: t.String() }),
  deletePodcastByIdQuery: t.Object({ reason: t.Optional(t.String()) }),
  deletePodcastByIdHeaders: t.Object({ 'x-listenapi-key': t.String() }),
  getPodcastAudienceParams: t.Object({ id: t.String() }),
  getPodcastAudienceHeaders: t.Object({ 'x-listenapi-key': t.String() }),
  getPodcastRecommendationsParams: t.Object({ id: t.String() }),
  getPodcastRecommendationsQuery: t.Object({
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
  getPodcastRecommendationsHeaders: t.Object({ 'x-listenapi-key': t.String() }),
} as const

export type PodcastsModel = {
  [k in keyof typeof PodcastsModel]: UnwrapSchema<(typeof PodcastsModel)[k]>
}
