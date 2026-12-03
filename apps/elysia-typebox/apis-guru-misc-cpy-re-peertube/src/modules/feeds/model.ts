import { t, type UnwrapSchema } from 'elysia'

export const FeedsModel = {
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
            ]),
            t.UnionEnum([0, 1, 2, 4, 8], { default: undefined }),
          ]),
        )
        .Decode((v): 0 | 1 | 2 | 4 | 8 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    privacyOneOf: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('1'), t.Literal('2'), t.Literal('3'), t.Literal('4')]),
            t.UnionEnum([1, 2, 3, 4], {
              description:
                'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 1 | 2 | 3 | 4 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    hasHLSFiles: t.Optional(t.Boolean()),
    hasWebtorrentFiles: t.Optional(t.Boolean()),
  }),
  getSyndicatedSubscriptionVideosResponse204: t.Object({}),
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
  }),
  getSyndicatedCommentsResponse204: t.Object({}),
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
            ]),
            t.UnionEnum([0, 1, 2, 4, 8], { default: undefined }),
          ]),
        )
        .Decode((v): 0 | 1 | 2 | 4 | 8 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    privacyOneOf: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('1'), t.Literal('2'), t.Literal('3'), t.Literal('4')]),
            t.UnionEnum([1, 2, 3, 4], {
              description:
                'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 1 | 2 | 3 | 4 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    hasHLSFiles: t.Optional(t.Boolean()),
    hasWebtorrentFiles: t.Optional(t.Boolean()),
  }),
  getSyndicatedVideosResponse204: t.Object({}),
} as const

export type FeedsModel = { [k in keyof typeof FeedsModel]: UnwrapSchema<(typeof FeedsModel)[k]> }
