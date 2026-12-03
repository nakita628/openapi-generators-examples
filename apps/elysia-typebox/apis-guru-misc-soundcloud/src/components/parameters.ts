import { t } from 'elysia'

export const AccessParamsSchema = t.Array(
  t.UnionEnum(['playable', 'preview', 'blocked'], { default: undefined }),
  { default: 'playable,preview' },
)

export const BpmParamsSchema = t.Object({
  from: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 123,
      description: 'Return tracks with at least this bpm value',
    }),
  ),
  to: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 456,
      description: 'Return tracks with at most this bpm value',
    }),
  ),
})

export const ClientIdParamsSchema = t.String()

export const CommentIdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const ConnectionIdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const CreatedAtParamsSchema = t.Object({
  from: t.Optional(
    t.String({
      example: '2020-12-24T00:00:00.000Z',
      description: '(yyyy-mm-dd hh:mm:ss) return tracks created at this date or later',
    }),
  ),
  to: t.Optional(
    t.String({
      example: '2020-12-26T00:00:00.000Z',
      description: '(yyyy-mm-dd hh:mm:ss) return tracks created at this date or earlier',
    }),
  ),
})

export const DurationParamsSchema = t.Object({
  from: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 123456,
      description: 'Return tracks with at least this duration value',
    }),
  ),
  to: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 456789,
      description: 'Return tracks with at most this duration value',
    }),
  ),
})

export const FakePlaylistIdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const FollowerIdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const FollowingIdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const GenresParamsSchema = t.String()

export const IdsParamsSchema = t.String()

export const LimitParamsSchema = t.Integer({ minimum: 1, maximum: 200, default: 50 })

export const LinkedPartitioningParamsSchema = t.Boolean()

export const OffsetParamsSchema = t.Integer({ maximum: 9007199254740991, default: 0 })

export const PlaylistIdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const QParamsSchema = t.String()

export const RedirectUriParamsSchema = t.String()

export const RepostPlaylistIdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const ResponseTypeParamsSchema = t.UnionEnum(['code', 'token', 'code_and_token'], {
  default: undefined,
})

export const ScopeParamsSchema = t.String()

export const SecretTokenParamsSchema = t.String()

export const StateParamsSchema = t.String()

export const TagParamsSchema = t.String()

export const TagsParamsSchema = t.String()

export const TestTrackIdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const TrackIdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const UrlParamsSchema = t.String()

export const UserIdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const UserIdToFollowParamsSchema = t.Integer({ maximum: 9007199254740991 })
