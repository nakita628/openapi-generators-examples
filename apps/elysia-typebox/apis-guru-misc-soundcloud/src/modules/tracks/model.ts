import { t, type UnwrapSchema } from 'elysia'

export const TracksModel = {
  getTracksQuery: t.Object({
    q: t.String(),
    ids: t.Optional(t.String()),
    genres: t.Optional(t.String()),
    tags: t.Optional(t.String()),
    bpm: t.Optional(
      t.ObjectString({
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
      }),
    ),
    duration: t.Optional(
      t.ObjectString({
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
      }),
    ),
    created_at: t.Optional(
      t.ObjectString({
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
      }),
    ),
    access: t.Optional(
      t.Array(t.UnionEnum(['playable', 'preview', 'blocked'], { default: undefined }), {
        default: 'playable,preview',
      }),
    ),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 50 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    linked_partitioning: t.Optional(t.Boolean()),
  }),
  postTracksBody: t.Form({
    'track[artwork_data]': t.Optional(t.File({ title: 'Only for uploading, for PRO users' })),
    'track[asset_data]': t.Optional(t.File({ title: 'Only for uploading' })),
    'track[commentable]': t.Optional(t.BooleanString({ default: true })),
    'track[description]': t.Optional(t.String()),
    'track[downloadable]': t.Optional(t.BooleanString({ default: true })),
    'track[embeddable_by]': t.Optional(
      t.UnionEnum(['all', 'me', 'none'], {
        description: 'who can embed this track "all", "me", or "none"',
        default: undefined,
      }),
    ),
    'track[genre]': t.Optional(t.String()),
    'track[isrc]': t.Optional(t.String()),
    'track[label_name]': t.Optional(t.String()),
    'track[license]': t.Optional(
      t.UnionEnum(
        [
          'no-rights-reserved',
          'all-rights-reserved',
          'cc-by',
          'cc-by-nc',
          'cc-by-nd',
          'cc-by-sa',
          'cc-by-nc-nd',
          'cc-by-nc-sa',
        ],
        {
          description:
            'Possible values: no-rights-reserved, all-rights-reserved, cc-by, cc-by-nc, cc-by-nd, cc-by-sa, cc-by-nc-nd, cc-by-nc-sa',
          default: undefined,
        },
      ),
    ),
    'track[permalink]': t.Optional(t.String()),
    'track[purchase_url]': t.Optional(t.String()),
    'track[release]': t.Optional(t.String()),
    'track[release_date]': t.Optional(
      t.String({
        title: 'write only!',
        description: 'string, formatted as yyyy-mm-dd, representing release date',
      }),
    ),
    'track[sharing]': t.Optional(t.UnionEnum(['public', 'private'], { default: 'public' })),
    'track[streamable]': t.Optional(t.BooleanString({ default: true })),
    'track[tag_list]': t.Optional(
      t.String({
        description:
          'The tag_list property contains a list of tags separated by spaces. Multiword tags are quoted in double quotes. We also support machine tags that follow the pattern NAMESPACE:KEY=VALUE. For example: geo:lat=43.555 camel:size=medium “machine:tag=with space” Machine tags are not revealed to the user on the track pages.',
      }),
    ),
    'track[title]': t.Optional(t.String()),
  }),
  getTracksByTrack_idParams: t.Object({ track_id: t.Integer({ maximum: 9007199254740991 }) }),
  getTracksByTrack_idQuery: t.Object({ secret_token: t.Optional(t.String()) }),
  putTracksByTrack_idParams: t.Object({ track_id: t.Integer({ maximum: 9007199254740991 }) }),
  deleteTracksByTrack_idParams: t.Object({ track_id: t.Integer({ maximum: 9007199254740991 }) }),
  getTracksByTrack_idCommentsParams: t.Object({
    track_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getTracksByTrack_idCommentsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 50 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    linked_partitioning: t.Optional(t.Boolean()),
  }),
  postTracksByTrack_idCommentsParams: t.Object({
    track_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getTracksByTrack_idFavoritersParams: t.Object({
    track_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getTracksByTrack_idFavoritersQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 50 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
  }),
  getTracksByTrack_idRelatedParams: t.Object({
    track_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getTracksByTrack_idRelatedQuery: t.Object({
    access: t.Optional(
      t.Array(t.UnionEnum(['playable', 'preview', 'blocked'], { default: undefined }), {
        default: 'playable,preview',
      }),
    ),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 50 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    linked_partitioning: t.Optional(t.Boolean()),
  }),
  getTracksByTrack_idRepostersParams: t.Object({
    track_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getTracksByTrack_idRepostersQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 50 })),
  }),
  getTracksByTrack_idStreamsParams: t.Object({
    track_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getTracksByTrack_idStreamsQuery: t.Object({ secret_token: t.Optional(t.String()) }),
} as const

export type TracksModel = { [k in keyof typeof TracksModel]: UnwrapSchema<(typeof TracksModel)[k]> }
