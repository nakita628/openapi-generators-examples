import { t, type UnwrapSchema } from 'elysia'

export const FeedsModel = {
  getSyndicatedCommentsParams: t.Object({
    format: t.UnionEnum(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1'], {
      default: undefined,
    }),
  }),
  getSyndicatedCommentsQuery: t.Object({
    videoId: t.Optional(t.String()),
    accountId: t.Optional(t.String()),
    accountName: t.Optional(t.String()),
    videoChannelId: t.Optional(t.String()),
    videoChannelName: t.Optional(t.String()),
    isLocal: t.Optional(t.Boolean()),
    onLocalVideo: t.Optional(t.Boolean()),
  }),
  getSyndicatedCommentsResponse200: t.Object({}),
  getSyndicatedVideosParams: t.Object({
    format: t.UnionEnum(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1'], {
      default: undefined,
    }),
  }),
  getSyndicatedVideosQuery: t.Object({
    accountId: t.Optional(t.String()),
    accountName: t.Optional(t.String()),
    videoChannelId: t.Optional(t.String()),
    videoChannelName: t.Optional(t.String()),
    sort: t.Optional(t.String({ example: '-createdAt' })),
    nsfw: t.Optional(t.UnionEnum(['true', 'false'], { default: undefined })),
    isLocal: t.Optional(t.Boolean()),
    include: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('0'),
              t.Literal('1'),
              t.Literal('2'),
              t.Literal('4'),
              t.Literal('8'),
              t.Literal('16'),
              t.Literal('32'),
            ]),
            t.UnionEnum([0, 1, 2, 4, 8, 16, 32], { default: undefined }),
          ]),
        )
        .Decode((v): 0 | 1 | 2 | 4 | 8 | 16 | 32 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    privacyOneOf: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('1'),
              t.Literal('2'),
              t.Literal('3'),
              t.Literal('4'),
              t.Literal('5'),
            ]),
            t.UnionEnum([1, 2, 3, 4, 5], {
              description:
                'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 1 | 2 | 3 | 4 | 5 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    hasHLSFiles: t.Optional(t.Boolean()),
    hasWebVideoFiles: t.Optional(t.Boolean()),
  }),
  getSyndicatedVideosResponse200: t.Object({}),
  getSyndicatedSubscriptionVideosParams: t.Object({
    format: t.UnionEnum(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1'], {
      default: undefined,
    }),
  }),
  getSyndicatedSubscriptionVideosQuery: t.Object({
    accountId: t.String(),
    token: t.String(),
    sort: t.Optional(t.String({ example: '-createdAt' })),
    nsfw: t.Optional(t.UnionEnum(['true', 'false'], { default: undefined })),
    isLocal: t.Optional(t.Boolean()),
    include: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('0'),
              t.Literal('1'),
              t.Literal('2'),
              t.Literal('4'),
              t.Literal('8'),
              t.Literal('16'),
              t.Literal('32'),
            ]),
            t.UnionEnum([0, 1, 2, 4, 8, 16, 32], { default: undefined }),
          ]),
        )
        .Decode((v): 0 | 1 | 2 | 4 | 8 | 16 | 32 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    privacyOneOf: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('1'),
              t.Literal('2'),
              t.Literal('3'),
              t.Literal('4'),
              t.Literal('5'),
            ]),
            t.UnionEnum([1, 2, 3, 4, 5], {
              description:
                'privacy id of the video (see [/videos/privacies](https://docs.joinpeertube.org/api-rest-reference/api/operations/getvideoprivacypolicies.html))',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 1 | 2 | 3 | 4 | 5 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    hasHLSFiles: t.Optional(t.Boolean()),
    hasWebVideoFiles: t.Optional(t.Boolean()),
  }),
  getSyndicatedSubscriptionVideosResponse200: t.Object({}),
  getVideosPodcastFeedQuery: t.Object({
    videoChannelId: t.Optional(t.String()),
    playlistId: t.Optional(t.String()),
    enclosurePreference: t.Optional(
      t.UnionEnum(['video-only', 'audio-only'], { default: undefined }),
    ),
  }),
  getVideoPodcastChaptersQuery: t.Object({ videoId: t.String() }),
} as const

export type FeedsModel = { [k in keyof typeof FeedsModel]: UnwrapSchema<(typeof FeedsModel)[k]> }
