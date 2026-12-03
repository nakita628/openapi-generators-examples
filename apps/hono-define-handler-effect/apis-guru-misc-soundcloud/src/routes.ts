import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const MetaUserSchema = Schema.NullOr(
  Schema.Struct({
    avatar_url: Schema.optionalKey(Schema.String.annotate({ description: 'URL to a JPEG image' })),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'profile creation datetime' }),
    ),
    id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'unique identifier' }),
    ),
    kind: Schema.optionalKey(Schema.String.annotate({ description: 'kind of resource' })),
    last_modified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'last modified datetime' }),
    ),
    permalink: Schema.optionalKey(
      Schema.String.annotate({ description: 'permalink of the resource' }),
    ),
    permalink_url: Schema.optionalKey(
      Schema.String.annotate({ description: 'URL to the SoundCloud.com page' }),
    ),
    uri: Schema.optionalKey(Schema.String.annotate({ description: 'API resource URL' })),
    username: Schema.optionalKey(Schema.String.annotate({ description: 'username' })),
  }),
).annotate({ description: 'SoundCloud User object.' })

export type MetaUser = Schema.Schema.Type<typeof MetaUserSchema>

export const TrackSchema = Schema.Struct({
  access: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['playable', 'preview', 'blocked'])).annotate({
      description:
        'Level of access the user (logged in or anonymous) has to the track.\n  * `playable` - user is allowed to listen to a full track.\n  * `preview` - user is allowed to preview a track, meaning a snippet is available\n  * `blocked` - user can only see the metadata of a track, no streaming is possible\n',
    }),
  ),
  artwork_url: Schema.optionalKey(Schema.String.annotate({ description: 'URL to a JPEG image.' })),
  available_country_codes: Schema.optionalKey(
    Schema.String.annotate({ description: 'List of countries where track is available.' }),
  ),
  bpm: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ description: 'Tempo.' })),
  comment_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of comments.' }),
  ),
  commentable: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is commentable.' })),
  created_at: Schema.optionalKey(Schema.String.annotate({ description: 'Created timestamp.' })),
  description: Schema.optionalKey(Schema.String.annotate({ description: 'Track description.' })),
  download_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'NUmber of downloads.' }),
  ),
  download_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL to download a track.' }),
  ),
  downloadable: Schema.optionalKey(Schema.String.annotate({ description: 'Is downloadable.' })),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Track duration.' }),
  ),
  embeddable_by: Schema.optionalKey(
    Schema.String.annotate({ description: 'Embeddable by.', jsonSchemaDeprecated: true }),
  ),
  favoritings_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of favoritings.' }),
  ),
  genre: Schema.optionalKey(Schema.String.annotate({ description: 'Genre' })),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Track identifier.' }),
  ),
  isrc: Schema.optionalKey(Schema.String.annotate({ description: 'ISRC code.' })),
  key_signature: Schema.optionalKey(Schema.String.annotate({ description: 'Key signature.' })),
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'Type of object (track).' })),
  label_name: Schema.optionalKey(Schema.String.annotate({ description: 'Label user name.' })),
  license: Schema.optionalKey(Schema.String.annotate({ description: 'License' })),
  permalink_url: Schema.optionalKey(Schema.String.annotate({ description: 'Permalink URL.' })),
  playback_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of plays.' }),
  ),
  purchase_title: Schema.optionalKey(Schema.String.annotate({ description: 'Purchase title.' })),
  purchase_url: Schema.optionalKey(Schema.String.annotate({ description: 'Purchase URL.' })),
  release: Schema.optionalKey(Schema.String.annotate({ description: 'Release.' })),
  release_day: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Day of release.' }),
  ),
  release_month: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Month of release.' }),
  ),
  release_year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Year of release.' }),
  ),
  reposts_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of reposts.' }),
  ),
  secret_uri: Schema.optionalKey(Schema.String.annotate({ description: 'Secret URL.' })),
  sharing: Schema.optionalKey(
    Schema.String.annotate({ description: 'Type of sharing (public/private).' }),
  ),
  stream_url: Schema.optionalKey(Schema.String.annotate({ description: 'URL to stream.' })),
  streamable: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is streamable.' })),
  tag_list: Schema.optionalKey(Schema.String.annotate({ description: 'Tags.' })),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Track title.' })),
  uri: Schema.optionalKey(Schema.String.annotate({ description: 'Track URI.' })),
  user: Schema.optionalKey(MetaUserSchema.annotate({ description: 'User who uploaded a track' })),
  user_favorite: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Is user's favourite." }),
  ),
  user_playback_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of plays by a user.' }),
  ),
  waveform_url: Schema.optionalKey(Schema.String.annotate({ description: 'Waveform URL.' })),
}).annotate({ description: 'Soundcloud Track object.' })

export type Track = Schema.Schema.Type<typeof TrackSchema>

export const PlaylistSchema = Schema.Struct({
  artwork_url: Schema.optionalKey(Schema.String.annotate({ description: 'URL to a JPEG image.' })),
  created_at: Schema.optionalKey(Schema.String.annotate({ description: 'Created timestamp.' })),
  description: Schema.optionalKey(Schema.String.annotate({ description: 'Playlist description.' })),
  downloadable: Schema.optionalKey(Schema.Boolean.annotate({ description: 'is downloadable.' })),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Playlist duration.' }),
  ),
  ean: Schema.optionalKey(Schema.String.annotate({ description: 'European Article Number.' })),
  embeddable_by: Schema.optionalKey(Schema.String.annotate({ description: 'Embeddable by.' })),
  genre: Schema.optionalKey(Schema.String.annotate({ description: 'Playlist genre.' })),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Playlist identifier.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'Type of Soundcloud object (playlist).' }),
  ),
  label: Schema.optionalKey(MetaUserSchema),
  label_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Label user identifier.' }),
  ),
  label_name: Schema.optionalKey(Schema.String.annotate({ description: 'Label name.' })),
  last_modified: Schema.optionalKey(
    Schema.String.annotate({ description: 'Last modified timestamp.' }),
  ),
  license: Schema.optionalKey(Schema.String.annotate({ description: 'License.' })),
  likes_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Count of playlist likes.' }),
  ),
  permalink: Schema.optionalKey(Schema.String.annotate({ description: 'Playlist permalink.' })),
  permalink_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Playlist permalink URL.' }),
  ),
  playlist_type: Schema.optionalKey(Schema.String.annotate({ description: 'Type of playlist.' })),
  purchase_title: Schema.optionalKey(Schema.String.annotate({ description: 'Purchase title.' })),
  purchase_url: Schema.optionalKey(Schema.String.annotate({ description: 'Purchase URL.' })),
  release: Schema.optionalKey(Schema.String.annotate({ description: 'Release.' })),
  release_day: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Day of release.' }),
  ),
  release_month: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Month of release.' }),
  ),
  release_year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Year of release.' }),
  ),
  sharing: Schema.optionalKey(
    Schema.String.annotate({ description: 'Type of sharing (private/public).' }),
  ),
  streamable: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is streamable.' })),
  tag_list: Schema.optionalKey(Schema.String.annotate({ description: 'Tags.' })),
  tags: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'Tags.' })),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Playlist title.' })),
  track_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Count of tracks.' }),
  ),
  tracks: Schema.optionalKey(
    Schema.Array(TrackSchema).annotate({ description: 'List of tracks.' }),
  ),
  tracks_uri: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'tracks URI.' }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'Playlist type.' })),
  uri: Schema.optionalKey(Schema.String.annotate({ description: 'Playlist URI.' })),
  user: Schema.optionalKey(MetaUserSchema),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'User identifier.' }),
  ),
}).annotate({ description: 'Soundcloud Playlist Object' })

export type Playlist = Schema.Schema.Type<typeof PlaylistSchema>

export const ActivitiesSchema = Schema.Struct({
  collection: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        created_at: Schema.optionalKey(
          Schema.String.annotate({ description: 'Created timestamp.' }),
        ),
        origin: Schema.optionalKey(
          Schema.Union([TrackSchema, PlaylistSchema]).annotate({ description: 'Origin.' }),
        ),
        type: Schema.optionalKey(
          Schema.String.annotate({ description: 'Type of activity (track).' }),
        ),
      }),
    ),
  ),
  future_href: Schema.optionalKey(Schema.String),
  next_href: Schema.optionalKey(Schema.String),
}).annotate({ description: "User's activities." })

export type Activities = Schema.Schema.Type<typeof ActivitiesSchema>

export const AuthorizationCodeSchema = Schema.Struct({
  authorization_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'Authorization code' }),
  ),
  client_id: Schema.optionalKey(Schema.String.annotate({ description: 'Client ID' })),
  client_secret: Schema.optionalKey(Schema.String.annotate({ description: 'Client secret' })),
  grant_type: Schema.optionalKey(Schema.Literals(['authorization_code', 'client_credentials'])),
  redirect_uri: Schema.optionalKey(Schema.String.annotate({ description: 'Redirect URI' })),
})

export type AuthorizationCode = Schema.Schema.Type<typeof AuthorizationCodeSchema>

export const CommentSchema = Schema.Struct({
  body: Schema.optionalKey(Schema.String.annotate({ description: 'Comment body.' })),
  created_at: Schema.optionalKey(Schema.String.annotate({ description: 'Created timestamp.' })),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Identifier.' }),
  ),
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'Kind (comment).' })),
  timestamp: Schema.optionalKey(Schema.String.annotate({ description: 'Timestamp.' })),
  track_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: "Track's identifier." }),
  ),
  uri: Schema.optionalKey(Schema.String.annotate({ description: "Comment's URL." })),
  user: Schema.optionalKey(
    Schema.Struct({
      avatar_url: Schema.optionalKey(
        Schema.String.annotate({ description: 'URL to a JPEG image.' }),
      ),
      followers_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'number of followers.' }),
      ),
      followings_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'number of followed users.' }),
      ),
      id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'unique identifier' }),
      ),
      kind: Schema.optionalKey(Schema.String.annotate({ description: 'kind of resource.' })),
      last_modified: Schema.optionalKey(
        Schema.String.annotate({ description: 'last modified timestamp.' }),
      ),
      permalink: Schema.optionalKey(
        Schema.String.annotate({ description: 'permalink of the resource.' }),
      ),
      permalink_url: Schema.optionalKey(
        Schema.String.annotate({ description: 'URL to the SoundCloud.com page.' }),
      ),
      reposts_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'number of reposts from user',
        }),
      ),
      uri: Schema.optionalKey(Schema.String.annotate({ description: 'API resource URL.' })),
      username: Schema.optionalKey(Schema.String.annotate({ description: 'username' })),
    }).annotate({ description: 'SoundCloud User object' }),
  ),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: "User's identifier." }),
  ),
}).annotate({ description: "User's Comment" })

export type Comment = Schema.Schema.Type<typeof CommentSchema>

export const CommentsSchema = Schema.Struct({
  collection: Schema.optionalKey(Schema.Array(CommentSchema)),
  next_href: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Comments = Schema.Schema.Type<typeof CommentsSchema>

export const CommentsListSchema = Schema.Array(CommentSchema).annotate({
  jsonSchemaDeprecated: true,
})

export type CommentsList = Schema.Schema.Type<typeof CommentsListSchema>

export const CompleteUserSchema = Schema.Struct({
  avatar_url: Schema.optionalKey(Schema.String.annotate({ description: 'URL to a JPEG image.' })),
  city: Schema.optionalKey(Schema.String.annotate({ description: 'city.' })),
  country: Schema.optionalKey(Schema.String.annotate({ description: 'country.' })),
  description: Schema.optionalKey(Schema.String.annotate({ description: 'description.' })),
  discogs_name: Schema.optionalKey(Schema.String.annotate({ description: 'discogs name.' })),
  first_name: Schema.optionalKey(Schema.String.annotate({ description: 'first name.' })),
  followers_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'number of followers.' }),
  ),
  followings_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'number of followed users.' }),
  ),
  full_name: Schema.optionalKey(Schema.String.annotate({ description: 'first and last name.' })),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'unique identifier' }),
  ),
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'kind of resource.' })),
  last_modified: Schema.optionalKey(
    Schema.String.annotate({ description: 'last modified timestamp.' }),
  ),
  last_name: Schema.optionalKey(Schema.String.annotate({ description: 'last name.' })),
  locale: Schema.optionalKey(Schema.String.annotate({ description: 'locale.' })),
  myspace_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'myspace name', jsonSchemaDeprecated: true }),
  ),
  permalink: Schema.optionalKey(
    Schema.String.annotate({ description: 'permalink of the resource.' }),
  ),
  permalink_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL to the SoundCloud.com page.' }),
  ),
  plan: Schema.optionalKey(
    Schema.String.annotate({ description: 'subscription plan of the user.' }),
  ),
  playlist_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'number of public playlists.' }),
  ),
  primary_email_confirmed: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'boolean if email is confirmed.' }),
  ),
  private_playlists_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'number of private playlists.' }),
  ),
  private_tracks_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'number of private tracks.' }),
  ),
  public_favorites_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'number of favorited public tracks',
    }),
  ),
  quota: Schema.optionalKey(
    Schema.Struct({
      unlimited_upload_quota: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'unlimited upload quota.' }),
      ),
      upload_seconds_used: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'upload seconds used.' }),
      ),
    }).annotate({ description: "user's upload quota" }),
  ),
  reposts_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'number of reposts from user' }),
  ),
  subscriptions: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'a list subscriptions associated with the user' }),
  ),
  track_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'number of public tracks.' }),
  ),
  uri: Schema.optionalKey(Schema.String.annotate({ description: 'API resource URL.' })),
  username: Schema.optionalKey(Schema.String.annotate({ description: 'username' })),
  website: Schema.optionalKey(Schema.String.annotate({ description: 'a URL to the website.' })),
  website_title: Schema.optionalKey(
    Schema.String.annotate({ description: 'a custom title for the website.' }),
  ),
}).annotate({ description: 'SoundCloud Complete User object' })

export type CompleteUser = Schema.Schema.Type<typeof CompleteUserSchema>

export const ConnectionSchema = Schema.Struct({
  created_at: Schema.optionalKey(Schema.String.annotate({ description: 'Created timestamp.' })),
  display_name: Schema.optionalKey(Schema.String.annotate({ description: 'Full Name.' })),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Unique identifier' }),
  ),
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'Kind of resource.' })),
  post_favorite: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaDeprecated: true })),
  post_publish: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaDeprecated: true })),
  service: Schema.optionalKey(Schema.String.annotate({ description: 'Service.' })),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'Type.' })),
  uri: Schema.optionalKey(Schema.String.annotate({ description: 'The external link URI.' })),
})

export type Connection = Schema.Schema.Type<typeof ConnectionSchema>

export const ConnectionsSchema = Schema.Array(ConnectionSchema)

export type Connections = Schema.Schema.Type<typeof ConnectionsSchema>

export const CreateUpdatePlaylistRequestSchema = Schema.Struct({
  playlist: Schema.optionalKey(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.annotate({ description: 'Description of the playlist' }),
      ),
      sharing: Schema.optionalKey(
        Schema.Literals(['public', 'private']).annotate({ description: 'public or private' }),
      ),
      title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the playlist' })),
      tracks: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({ id: Schema.String.annotate({ description: 'SoundCloud track id' }) }),
        ).annotate({ description: 'List of tracks to add to playlist' }),
      ),
    }),
  ),
})

export type CreateUpdatePlaylistRequest = Schema.Schema.Type<
  typeof CreateUpdatePlaylistRequestSchema
>

export const ErrorSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  error: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ jsonSchemaDeprecated: true })),
  errors: Schema.optionalKey(Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true })),
  link: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const FoundSchema = Schema.Struct({
  location: Schema.optionalKey(
    Schema.String.annotate({ description: 'Location URL of the resource.' }),
  ),
  status: Schema.optionalKey(Schema.String.annotate({ description: 'Status code.' })),
})

export type Found = Schema.Schema.Type<typeof FoundSchema>

export const MetaUsersSchema = Schema.Struct({
  collection: Schema.optionalKey(Schema.Array(MetaUserSchema)),
  next_href: Schema.optionalKey(Schema.String),
})

export type MetaUsers = Schema.Schema.Type<typeof MetaUsersSchema>

export const PasswordSchema = Schema.Struct({
  client_id: Schema.optionalKey(Schema.String.annotate({ description: 'Client ID' })),
  client_secret: Schema.optionalKey(Schema.String.annotate({ description: 'Client secret' })),
  grant_type: Schema.optionalKey(Schema.Literal('password')),
  password: Schema.optionalKey(Schema.String.annotate({ description: 'User password' })),
  redirect_uri: Schema.optionalKey(Schema.String.annotate({ description: 'Redirect URI' })),
  user_name: Schema.optionalKey(Schema.String.annotate({ description: 'User name' })),
}).annotate({ jsonSchemaDeprecated: true })

export type Password = Schema.Schema.Type<typeof PasswordSchema>

export const PlaylistsSchema = Schema.Struct({
  collection: Schema.optionalKey(Schema.Array(PlaylistSchema)),
  next_href: Schema.optionalKey(Schema.String),
})

export type Playlists = Schema.Schema.Type<typeof PlaylistsSchema>

export const PlaylistsArraySchema = Schema.Array(PlaylistSchema).annotate({
  jsonSchemaDeprecated: true,
})

export type PlaylistsArray = Schema.Schema.Type<typeof PlaylistsArraySchema>

export const RefreshTokenSchema = Schema.Struct({
  client_id: Schema.optionalKey(Schema.String.annotate({ description: 'Client ID' })),
  client_secret: Schema.optionalKey(Schema.String.annotate({ description: 'Client secret' })),
  grant_type: Schema.optionalKey(Schema.Literal('refresh_token')),
  redirect_uri: Schema.optionalKey(Schema.String.annotate({ description: 'Redirect URI' })),
  refresh_token: Schema.optionalKey(Schema.String.annotate({ description: 'Refresh token' })),
})

export type RefreshToken = Schema.Schema.Type<typeof RefreshTokenSchema>

export const StreamsSchema = Schema.Struct({
  hls_mp3_128_url: Schema.optionalKey(Schema.String),
  hls_opus_64_url: Schema.optionalKey(Schema.String),
  http_mp3_128_url: Schema.optionalKey(Schema.String),
  preview_mp3_128_url: Schema.optionalKey(Schema.String),
})

export type Streams = Schema.Schema.Type<typeof StreamsSchema>

export const TooManyRequestsSchema = (() => {
  const M0 = ErrorSchema
  const M1 = Schema.Struct({ spam_warning_urn: Schema.optionalKey(Schema.String) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type TooManyRequests = Schema.Schema.Type<typeof TooManyRequestsSchema>

export const TrackDataRequestSchema = Schema.Struct({
  'track[artwork_data]': Schema.optionalKey(Schema.instanceOf(File)),
  'track[asset_data]': Schema.optionalKey(Schema.instanceOf(File)),
  'track[commentable]': Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  'track[description]': Schema.optionalKey(Schema.String),
  'track[downloadable]': Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  'track[embeddable_by]': Schema.optionalKey(
    Schema.Literals(['all', 'me', 'none']).annotate({
      description: 'who can embed this track "all", "me", or "none"',
    }),
  ),
  'track[genre]': Schema.optionalKey(Schema.String),
  'track[isrc]': Schema.optionalKey(Schema.String),
  'track[label_name]': Schema.optionalKey(Schema.String),
  'track[license]': Schema.optionalKey(
    Schema.Literals([
      'no-rights-reserved',
      'all-rights-reserved',
      'cc-by',
      'cc-by-nc',
      'cc-by-nd',
      'cc-by-sa',
      'cc-by-nc-nd',
      'cc-by-nc-sa',
    ]).annotate({
      description:
        'Possible values: no-rights-reserved, all-rights-reserved, cc-by, cc-by-nc, cc-by-nd, cc-by-sa, cc-by-nc-nd, cc-by-nc-sa',
    }),
  ),
  'track[permalink]': Schema.optionalKey(Schema.String),
  'track[purchase_url]': Schema.optionalKey(Schema.String),
  'track[release]': Schema.optionalKey(Schema.String),
  'track[release_date]': Schema.optionalKey(
    Schema.String.annotate({
      description: 'string, formatted as yyyy-mm-dd, representing release date',
    }),
  ),
  'track[sharing]': Schema.Literals(['public', 'private']).pipe(
    Schema.withDecodingDefault(Effect.succeed('public')),
  ),
  'track[streamable]': Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  'track[tag_list]': Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The tag_list property contains a list of tags separated by spaces. Multiword tags are quoted in double quotes. We also support machine tags that follow the pattern NAMESPACE:KEY=VALUE. For example: geo:lat=43.555 camel:size=medium “machine:tag=with space” Machine tags are not revealed to the user on the track pages.',
    }),
  ),
  'track[title]': Schema.optionalKey(Schema.String),
})

export type TrackDataRequest = Schema.Schema.Type<typeof TrackDataRequestSchema>

export const TrackMetadataRequestSchema = Schema.Struct({
  track: Schema.Struct({
    commentable: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
    description: Schema.optionalKey(Schema.String),
    downloadable: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
    embeddable_by: Schema.optionalKey(
      Schema.Literals(['all', 'me', 'none']).annotate({
        description: 'who can embed this track "all", "me", or "none"',
      }),
    ),
    genre: Schema.optionalKey(Schema.String),
    isrc: Schema.optionalKey(Schema.String),
    label_name: Schema.optionalKey(Schema.String),
    license: Schema.optionalKey(
      Schema.Literals([
        'no-rights-reserved',
        'all-rights-reserved',
        'cc-by',
        'cc-by-nc',
        'cc-by-nd',
        'cc-by-sa',
        'cc-by-nc-nd',
        'cc-by-nc-sa',
      ]).annotate({
        description:
          'Possible values: no-rights-reserved, all-rights-reserved, cc-by, cc-by-nc, cc-by-nd, cc-by-sa, cc-by-nc-nd, cc-by-nc-sa',
      }),
    ),
    permalink: Schema.optionalKey(Schema.String),
    purchase_url: Schema.optionalKey(Schema.String),
    release: Schema.optionalKey(Schema.String),
    release_date: Schema.optionalKey(
      Schema.String.annotate({
        description: 'string, formatted as yyyy-mm-dd, representing release date',
      }),
    ),
    sharing: Schema.Literals(['public', 'private']).pipe(
      Schema.withDecodingDefault(Effect.succeed('public')),
    ),
    streamable: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
    tag_list: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The tag_list property contains a list of tags separated by spaces. Multiword tags are quoted in double quotes. We also support machine tags that follow the pattern NAMESPACE:KEY=VALUE. For example: geo:lat=43.555 camel:size=medium “machine:tag=with space” Machine tags are not revealed to the user on the track pages.',
      }),
    ),
    title: Schema.optionalKey(Schema.String),
  }),
})

export type TrackMetadataRequest = Schema.Schema.Type<typeof TrackMetadataRequestSchema>

export const TracksSchema = Schema.Struct({
  collection: Schema.optionalKey(Schema.Array(TrackSchema)),
  next_href: Schema.optionalKey(Schema.String),
})

export type Tracks = Schema.Schema.Type<typeof TracksSchema>

export const TracksListSchema = Schema.Array(TrackSchema).annotate({ jsonSchemaDeprecated: true })

export type TracksList = Schema.Schema.Type<typeof TracksListSchema>

export const UserSchema = Schema.Struct({
  avatar_url: Schema.optionalKey(Schema.String.annotate({ description: 'URL to a JPEG image' })),
  city: Schema.optionalKey(Schema.String.annotate({ description: 'city' })),
  country: Schema.optionalKey(Schema.String.annotate({ description: 'country' })),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'profile creation datetime' }),
  ),
  description: Schema.optionalKey(Schema.String.annotate({ description: 'description' })),
  discogs_name: Schema.optionalKey(Schema.String.annotate({ description: 'discogs name' })),
  first_name: Schema.optionalKey(Schema.String.annotate({ description: 'first name' })),
  followers_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'number of followers' }),
  ),
  followings_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'number of followed users' }),
  ),
  full_name: Schema.optionalKey(Schema.String.annotate({ description: 'first and last name' })),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'unique identifier' }),
  ),
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'kind of resource' })),
  last_modified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'last modified datetime' }),
  ),
  last_name: Schema.optionalKey(Schema.String.annotate({ description: 'last name' })),
  myspace_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'myspace name', jsonSchemaDeprecated: true }),
  ),
  permalink: Schema.optionalKey(
    Schema.String.annotate({ description: 'permalink of the resource' }),
  ),
  permalink_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL to the SoundCloud.com page' }),
  ),
  plan: Schema.optionalKey(
    Schema.String.annotate({ description: 'subscription plan of the user' }),
  ),
  playlist_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'number of public playlists' }),
  ),
  public_favorites_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'number of favorited public tracks',
    }),
  ),
  reposts_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'number of reposts from user' }),
  ),
  subscriptions: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'a list subscriptions associated with the user',
      jsonSchemaDeprecated: true,
    }),
  ),
  track_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'number of public tracks' }),
  ),
  uri: Schema.optionalKey(Schema.String.annotate({ description: 'API resource URL' })),
  username: Schema.optionalKey(Schema.String.annotate({ description: 'username' })),
  website: Schema.optionalKey(Schema.String.annotate({ description: 'a URL to the website' })),
  website_title: Schema.optionalKey(
    Schema.String.annotate({ description: 'a custom title for the website' }),
  ),
}).annotate({ description: 'SoundCloud User object' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const UsersSchema = Schema.Struct({
  collection: Schema.optionalKey(Schema.Array(UserSchema)),
  next_href: Schema.optionalKey(Schema.String),
})

export type Users = Schema.Schema.Type<typeof UsersSchema>

export const UsersListSchema = Schema.Array(
  Schema.Struct({
    avatar_url: Schema.optionalKey(Schema.String.annotate({ description: 'URL to a JPEG image' })),
    city: Schema.optionalKey(Schema.String.annotate({ description: 'city' })),
    country: Schema.optionalKey(Schema.String.annotate({ description: 'country' })),
    description: Schema.optionalKey(Schema.String.annotate({ description: 'description' })),
    discogs_name: Schema.optionalKey(Schema.String.annotate({ description: 'discogs name' })),
    first_name: Schema.optionalKey(Schema.String.annotate({ description: 'first name' })),
    followers_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'number of followers' }),
    ),
    followings_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'number of followed users' }),
    ),
    full_name: Schema.optionalKey(Schema.String.annotate({ description: 'first and last name' })),
    id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'unique identifier' }),
    ),
    kind: Schema.optionalKey(Schema.String.annotate({ description: 'kind of resource' })),
    last_modified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'last modified datetime' }),
    ),
    last_name: Schema.optionalKey(Schema.String.annotate({ description: 'last name' })),
    myspace_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'myspace name', jsonSchemaDeprecated: true }),
    ),
    permalink: Schema.optionalKey(
      Schema.String.annotate({ description: 'permalink of the resource' }),
    ),
    permalink_url: Schema.optionalKey(
      Schema.String.annotate({ description: 'URL to the SoundCloud.com page' }),
    ),
    plan: Schema.optionalKey(
      Schema.String.annotate({ description: 'subscription plan of the user' }),
    ),
    playlist_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'number of public playlists' }),
    ),
    public_favorites_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'number of favorited public tracks',
      }),
    ),
    reposts_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'number of reposts from user' }),
    ),
    subscriptions: Schema.optionalKey(
      Schema.Unknown.annotate({
        description: 'a list subscriptions associated with the user',
        jsonSchemaDeprecated: true,
      }),
    ),
    track_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'number of public tracks' }),
    ),
    uri: Schema.optionalKey(Schema.String.annotate({ description: 'API resource URL' })),
    username: Schema.optionalKey(Schema.String.annotate({ description: 'username' })),
    website: Schema.optionalKey(Schema.String.annotate({ description: 'a URL to the website' })),
    website_title: Schema.optionalKey(
      Schema.String.annotate({ description: 'a custom title for the website' }),
    ),
  }).annotate({ description: 'SoundCloud User object' }),
).annotate({ jsonSchemaDeprecated: true })

export type UsersList = Schema.Schema.Type<typeof UsersListSchema>

export const WebProfilesSchema = Schema.Array(
  Schema.Struct({
    created_at: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Timestamp of when the link was added to the profile.',
      }),
    ),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ description: 'Id' })),
    kind: Schema.optionalKey(Schema.String.annotate({ description: 'Kind' })),
    service: Schema.optionalKey(Schema.String.annotate({ description: 'Service or platform' })),
    title: Schema.optionalKey(Schema.String.annotate({ description: "Link's title" })),
    url: Schema.optionalKey(Schema.String.annotate({ description: 'URL of the external link' })),
    username: Schema.optionalKey(
      Schema.String.annotate({ description: 'Username extracted from the external link' }),
    ),
  }),
).annotate({ description: "User's links added to their profile" })

export type WebProfiles = Schema.Schema.Type<typeof WebProfilesSchema>

export const AccessParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.Literals(['playable', 'preview', 'blocked']))),
    ),
  ),
)
export const BpmParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
        const out = Object.entries(input).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
          const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
          return name === undefined ? acc : { ...acc, [name]: value }
        }, {})
        return Object.keys(out).length > 0 ? out : input
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Struct({
      from: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description: 'Return tracks with at least this bpm value',
            jsonSchemaExamples: [123],
          }),
      ),
      to: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description: 'Return tracks with at most this bpm value',
            jsonSchemaExamples: [456],
          }),
      ),
    }),
  ),
)
export const ClientIdParamsSchema = Schema.String
export const CommentIdParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const ConnectionIdParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const CreatedAtParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
        const out = Object.entries(input).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
          const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
          return name === undefined ? acc : { ...acc, [name]: value }
        }, {})
        return Object.keys(out).length > 0 ? out : input
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Struct({
      from: Schema.optionalKey(
        Schema.String.annotate({
          description: '(yyyy-mm-dd hh:mm:ss) return tracks created at this date or later',
          jsonSchemaExamples: ['2020-12-24T00:00:00.000Z'],
        }),
      ),
      to: Schema.optionalKey(
        Schema.String.annotate({
          description: '(yyyy-mm-dd hh:mm:ss) return tracks created at this date or earlier',
          jsonSchemaExamples: ['2020-12-26T00:00:00.000Z'],
        }),
      ),
    }),
  ),
)
export const DurationParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
        const out = Object.entries(input).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
          const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
          return name === undefined ? acc : { ...acc, [name]: value }
        }, {})
        return Object.keys(out).length > 0 ? out : input
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Struct({
      from: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description: 'Return tracks with at least this duration value',
            jsonSchemaExamples: [123456],
          }),
      ),
      to: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description: 'Return tracks with at most this duration value',
            jsonSchemaExamples: [456789],
          }),
      ),
    }),
  ),
)
export const FakePlaylistIdParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const FollowerIdParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const FollowingIdParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const GenresParamsSchema = Schema.String
export const IdsParamsSchema = Schema.String
export const LimitParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(50)))
export const LinkedPartitioningParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const OffsetParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
export const PlaylistIdParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const QParamsSchema = Schema.String
export const RedirectUriParamsSchema = Schema.String
export const RepostPlaylistIdParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const ResponseTypeParamsSchema = Schema.Literals(['code', 'token', 'code_and_token'])
export const ScopeParamsSchema = Schema.String
export const SecretTokenParamsSchema = Schema.String
export const StateParamsSchema = Schema.String
export const TagParamsSchema = Schema.String
export const TagsParamsSchema = Schema.String
export const TestTrackIdParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const TrackIdParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const UrlParamsSchema = Schema.String
export const UserIdParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const UserIdToFollowParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())

export const AuthHeaderSecurityScheme = {
  description: 'The string "OAuth" followed by the user’s token: OAuth ACCESS_TOKEN',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}
export const ClientIdSecurityScheme = {
  description: 'Your product key. This is not the same as the API key used for most requests',
  in: 'query',
  name: 'client_id',
  type: 'apiKey',
}

export const AcceptedResponse = {
  content: {
    'application/json; charset=utf-8': {
      examples: { default: { $ref: '#/components/examples/Accepted' } },
    },
  },
  description: 'Accepted',
}
export const ActivitiesResponse = {
  content: {
    'application/json; charset=utf-8': {
      examples: { default: { $ref: '#/components/examples/Activities' } },
      schema: ActivitiesSchema,
    },
  },
  description: 'Success',
}
export const BadRequestResponse = {
  content: {
    'application/json; charset=utf-8': {
      examples: { default: { $ref: '#/components/examples/BadRequest' } },
      schema: ErrorSchema,
    },
  },
  description: 'Bad Request',
}
export const CommentResponse = {
  content: {
    'application/json; charset=utf-8': {
      examples: { default: { $ref: '#/components/examples/Comment' } },
      schema: CommentSchema,
    },
  },
  description: 'Success',
}
export const CommentsResponse = {
  content: {
    'application/json; charset=utf-8': {
      examples: {
        commentsList: { $ref: '#/components/examples/CommentsList' },
        default: { $ref: '#/components/examples/Comments' },
      },
      schema: Schema.Union([CommentsSchema, CommentsListSchema]),
    },
  },
  description: 'Success',
}
export const CommentsListResponse = {
  content: {
    'application/json; charset=utf-8': {
      examples: { default: { $ref: '#/components/examples/CommentsList' } },
      schema: CommentsListSchema,
    },
  },
  description: 'Success',
}
export const CompleteUserResponse = {
  content: {
    'application/json; charset=utf-8': {
      examples: { default: { $ref: '#/components/examples/CompleteUser' } },
      schema: CompleteUserSchema,
    },
  },
  description: 'Success',
}
export const ConnectionResponse = {
  content: {
    'application/json; charset=utf-8': {
      examples: { default: { $ref: '#/components/examples/Connection' } },
      schema: ConnectionSchema,
    },
  },
  description: 'Success',
}
export const ConnectionsResponse = {
  content: {
    'application/json; charset=utf-8': {
      examples: { default: { $ref: '#/components/examples/Connections' } },
      schema: ConnectionsSchema,
    },
  },
  description: 'Success',
}
export const CreatedResponse = {
  content: {
    'application/json; charset=utf-8': {
      examples: { default: { $ref: '#/components/examples/Created' } },
    },
  },
  description: 'Created',
}
export const ForbiddenResponse = {
  content: {
    'application/json': {
      examples: { default: { $ref: '#/components/examples/Forbidden' } },
      schema: ErrorSchema,
    },
  },
  description: 'Forbidden',
}
export const FoundResponse = {
  content: { 'application/json; charset=utf-8': { schema: FoundSchema } },
  description: 'Found',
}
export const FoundHtmlResponse = {
  content: { 'application/json; charset=utf-8': { schema: Schema.String } },
  description: 'Found',
}
export const LegacyPlaylistResponse = {
  content: {
    'application/json; charset=utf-8': {
      schema: Schema.Struct({
        artwork_url: Schema.optionalKey(
          Schema.String.annotate({ description: 'URL to a JPEG image.' }),
        ),
        created_at: Schema.optionalKey(
          Schema.String.annotate({ description: 'Created timestamp.' }),
        ),
        description: Schema.optionalKey(
          Schema.String.annotate({ description: 'Playlist description.' }),
        ),
        downloadable: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'is downloadable.' }),
        ),
        duration: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Playlist duration.' }),
        ),
        ean: Schema.optionalKey(
          Schema.String.annotate({ description: 'European Article Number.' }),
        ),
        embeddable_by: Schema.optionalKey(
          Schema.String.annotate({ description: 'Embeddable by.' }),
        ),
        genre: Schema.optionalKey(Schema.String.annotate({ description: 'Playlist genre.' })),
        id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Playlist identifier.' }),
        ),
        kind: Schema.optionalKey(
          Schema.String.annotate({ description: 'Type of Soundcloud object (playlist).' }),
        ),
        label_id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Label user identifier.' }),
        ),
        label_name: Schema.optionalKey(Schema.String.annotate({ description: 'Label name.' })),
        last_modified: Schema.optionalKey(
          Schema.String.annotate({ description: 'Last modified timestamp.' }),
        ),
        license: Schema.optionalKey(Schema.String.annotate({ description: 'License.' })),
        permalink: Schema.optionalKey(
          Schema.String.annotate({ description: 'Playlist permalink.' }),
        ),
        permalink_url: Schema.optionalKey(
          Schema.String.annotate({ description: 'Playlist permalink URL.' }),
        ),
        playlist_type: Schema.optionalKey(
          Schema.String.annotate({ description: 'Type of playlist.' }),
        ),
        purchase_title: Schema.optionalKey(
          Schema.String.annotate({ description: 'Purchase title.' }),
        ),
        purchase_url: Schema.optionalKey(Schema.String.annotate({ description: 'Purchase URL.' })),
        release: Schema.optionalKey(Schema.String.annotate({ description: 'Release.' })),
        release_day: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Day of release.' }),
        ),
        release_month: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Month of release.' }),
        ),
        release_year: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Year of release.' }),
        ),
        sharing: Schema.optionalKey(
          Schema.String.annotate({ description: 'Type of sharing (private/public).' }),
        ),
        streamable: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is streamable.' })),
        tag_list: Schema.optionalKey(Schema.String.annotate({ description: 'Tags.' })),
        title: Schema.optionalKey(Schema.String.annotate({ description: 'Playlist title.' })),
        track_count: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Count of tracks.' }),
        ),
        tracks: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              artwork_url: Schema.optionalKey(
                Schema.String.annotate({ description: 'URL to a JPEG image.' }),
              ),
              bpm: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ description: 'Tempo.' }),
              ),
              comment_count: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of comments.',
                }),
              ),
              commentable: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Is commentable.' }),
              ),
              created_at: Schema.optionalKey(
                Schema.String.annotate({ description: 'Created timestamp.' }),
              ),
              description: Schema.optionalKey(
                Schema.String.annotate({ description: 'Track description.' }),
              ),
              download_count: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'NUmber of downloads.',
                }),
              ),
              downloadable: Schema.optionalKey(
                Schema.String.annotate({ description: 'Is downloadable.' }),
              ),
              duration: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ description: 'Track duration.' }),
              ),
              embeddable_by: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Embeddable by.',
                  jsonSchemaDeprecated: true,
                }),
              ),
              favoritings_count: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of favoritings.',
                }),
              ),
              genre: Schema.optionalKey(Schema.String.annotate({ description: 'Genre' })),
              id: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ description: 'Track identifier.' }),
              ),
              isrc: Schema.optionalKey(Schema.String.annotate({ description: 'ISRC code.' })),
              key_signature: Schema.optionalKey(
                Schema.String.annotate({ description: 'Key signature.' }),
              ),
              kind: Schema.optionalKey(
                Schema.String.annotate({ description: 'Type of object (track).' }),
              ),
              label_name: Schema.optionalKey(
                Schema.String.annotate({ description: 'Label user name.' }),
              ),
              license: Schema.optionalKey(Schema.String.annotate({ description: 'License' })),
              permalink_url: Schema.optionalKey(
                Schema.String.annotate({ description: 'Permalink URL.' }),
              ),
              playback_count: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of plays.' }),
              ),
              purchase_title: Schema.optionalKey(
                Schema.String.annotate({ description: 'Purchase title.' }),
              ),
              purchase_url: Schema.optionalKey(
                Schema.String.annotate({ description: 'Purchase URL.' }),
              ),
              release: Schema.optionalKey(Schema.String.annotate({ description: 'Release.' })),
              release_day: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ description: 'Day of release.' }),
              ),
              release_month: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ description: 'Month of release.' }),
              ),
              release_year: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ description: 'Year of release.' }),
              ),
              sharing: Schema.optionalKey(
                Schema.String.annotate({ description: 'Type of sharing (public/private).' }),
              ),
              stream_url: Schema.optionalKey(
                Schema.String.annotate({ description: 'URL to stream.' }),
              ),
              streamable: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Is streamable.' }),
              ),
              tag_list: Schema.optionalKey(Schema.String.annotate({ description: 'Tags.' })),
              title: Schema.optionalKey(Schema.String.annotate({ description: 'Track title.' })),
              uri: Schema.optionalKey(Schema.String.annotate({ description: 'Track URI.' })),
              user: Schema.optionalKey(
                MetaUserSchema.annotate({ description: 'User who uploaded a track' }),
              ),
              user_favorite: Schema.optionalKey(
                Schema.Boolean.annotate({ description: "Is user's favourite." }),
              ),
              user_playback_count: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of plays by a user.',
                }),
              ),
              waveform_url: Schema.optionalKey(
                Schema.String.annotate({ description: 'Waveform URL.' }),
              ),
            }).annotate({ description: 'Soundcloud Track object.' }),
          ).annotate({ description: 'List of tracks.' }),
        ),
        type: Schema.optionalKey(Schema.String.annotate({ description: 'Playlist type.' })),
        uri: Schema.optionalKey(Schema.String.annotate({ description: 'Playlist URI.' })),
        user: Schema.optionalKey(MetaUserSchema),
        user_id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'User identifier.' }),
        ),
      }).annotate({ description: 'Soundcloud Playlist Object' }),
    },
  },
  description: 'Success',
}
export const MetaUserResponse = {
  content: {
    'application/json; charset=utf-8': {
      examples: { default: { $ref: '#/components/examples/UserOf' } },
      schema: MetaUserSchema,
    },
  },
  description: 'Success',
}
export const MetaUsersResponse = {
  content: {
    'application/json; charset=utf-8': {
      examples: { default: { $ref: '#/components/examples/MetaUsers' } },
      schema: MetaUsersSchema,
    },
  },
  description: 'Success',
}
export const NotFoundResponse = {
  content: {
    'application/json': {
      examples: { default: { $ref: '#/components/examples/NotFound' } },
      schema: ErrorSchema,
    },
  },
  description: 'Not Found',
}
export const PlaylistResponse = {
  content: {
    'application/json; charset=utf-8': {
      examples: { default: { $ref: '#/components/examples/Playlist' } },
      schema: PlaylistSchema,
    },
  },
  description: 'Success',
}
export const PlaylistsResponse = {
  content: {
    'application/json; charset=utf-8': {
      examples: {
        default: { $ref: '#/components/examples/Playlists' },
        playlistsArray: { $ref: '#/components/examples/PlaylistsArray' },
      },
      schema: Schema.Union([PlaylistsSchema, PlaylistsArraySchema]),
    },
  },
  description: 'Success',
}
export const PlaylistsArrayResponse = {
  content: {
    'application/json; charset=utf-8': {
      examples: { default: { $ref: '#/components/examples/PlaylistsArray' } },
      schema: PlaylistsArraySchema,
    },
  },
  description: 'Success',
}
export const StreamsResponse = {
  content: {
    'application/json; charset=utf-8': {
      examples: { default: { $ref: '#/components/examples/Streams' } },
      schema: StreamsSchema,
    },
  },
  description: 'Success',
}
export const SuccessResponse = {
  content: {
    'application/json; charset=utf-8': {
      examples: { default: { $ref: '#/components/examples/Success' } },
    },
  },
  description: 'Success',
}
export const SuccessfulResponse = {
  content: {
    'application/json; charset=utf-8': {
      examples: { default: { $ref: '#/components/examples/Successful' } },
    },
  },
  description: 'Success',
}
export const TooManyRequestsResponse = {
  content: {
    'application/json': {
      examples: { default: { $ref: '#/components/examples/TooManyRequests' } },
      schema: TooManyRequestsSchema,
    },
  },
  description: 'Too Many Requests',
}
export const TrackResponse = {
  content: {
    'application/json; charset=utf-8': {
      examples: { default: { $ref: '#/components/examples/Track' } },
      schema: TrackSchema,
    },
  },
  description: 'Success',
}
export const TracksResponse = {
  content: {
    'application/json; charset=utf-8': {
      examples: {
        default: { $ref: '#/components/examples/Tracks' },
        tracksList: { $ref: '#/components/examples/TracksList' },
      },
      schema: Schema.Union([TracksSchema, TracksListSchema]),
    },
  },
  description: 'Success',
}
export const TracksListResponse = {
  content: {
    'application/json; charset=utf-8': {
      examples: { default: { $ref: '#/components/examples/TracksList' } },
      schema: TracksListSchema,
    },
  },
  description: 'Success',
}
export const UnauthorizedResponse = {
  content: {
    'application/json; charset=utf-8': {
      examples: { default: { $ref: '#/components/examples/Unauthorized' } },
      schema: ErrorSchema,
    },
  },
  description: 'Unauthorized',
}
export const UnprocessableEntityResponse = {
  content: {
    'application/json': {
      examples: { default: { $ref: '#/components/examples/UnprocessableEntity' } },
      schema: ErrorSchema,
    },
  },
  description: 'Unprocessable Entity',
}
export const UserResponse = {
  content: {
    'application/json; charset=utf-8': {
      examples: { default: { $ref: '#/components/examples/User' } },
      schema: UserSchema,
    },
  },
  description: 'Success',
}
export const UsersResponse = {
  content: {
    'application/json; charset=utf-8': {
      examples: {
        default: { $ref: '#/components/examples/Users' },
        usersList: { $ref: '#/components/examples/UsersList' },
      },
      schema: Schema.Union([UsersSchema, UsersListSchema]),
    },
  },
  description: 'Success',
}
export const UsersListResponse = {
  content: {
    'application/json; charset=utf-8': {
      examples: { default: { $ref: '#/components/examples/UsersList' } },
      schema: UsersListSchema,
    },
  },
  description: 'Success',
}
export const WebProfilesResponse = {
  content: {
    'application/json; charset=utf-8': {
      examples: { default: { $ref: '#/components/examples/WebProfiles' } },
      schema: WebProfilesSchema,
    },
  },
  description: 'Success',
}

export const AcceptedExample = { value: { status: '202 - Accepted' } }
export const ActivitiesExample = {
  value: {
    collection: [
      {
        created_at: '2020/10/12 12:02:44 +0000',
        origin: { allOf: [{ $ref: '#/components/examples/Track/value' }] },
        type: 'track:repost',
      },
      {
        created_at: '2020/10/12 12:02:44 +0000',
        origin: { allOf: [{ $ref: '#/components/examples/Playlist/value' }] },
        type: 'playlist',
      },
    ],
    future_href: 'https://api.soundcloud.com/me/activities?limit=10&cursor=000001',
    next_href: 'https://api.soundcloud.com/me/activities?limit=10&cursor=00000',
  },
}
export const AuthorizationCodeExample = {
  value: {
    client_id: 'CLIENT_ID',
    client_secret: 'CLIENT_SECRET',
    code: '1-123456-12345678-FAbcfbe9ir2wdj0',
    grant_type: 'authorization_code',
    redirect_uri: 'https://mywebsite/auth/soundcloud',
  },
}
export const BadRequestExample = {
  value: {
    code: 400,
    link: 'https://developers.soundcloud.com/docs/api/explorer/open-api',
    message: 'Detailed message of errors, when available',
  },
}
export const ClientCredentialsExample = {
  value: {
    client_id: 'CLIENT_ID',
    client_secret: 'CLIENT_SECRET',
    grant_type: 'client_credentials',
  },
}
export const CommentExample = {
  value: {
    body: 'comment body',
    created_at: '2007/09/11 15:40:24 +0000',
    id: 1234,
    kind: 'comment',
    timestamp: 4960,
    track_id: 123456,
    uri: 'https://api.soundcloud.com/comments/1234',
    user: {
      avatar_url: 'https://i1.sndcdn.com/avatars-large.jpg',
      followers_count: 138,
      followings_count: 172,
      id: 12345,
      kind: 'user',
      last_modified: '2017/04/10 14:48:03 +0000',
      permalink: 'permalink',
      permalink_url: 'https://soundcloud.com/permalink',
      public_favorites_count: 5,
      reposts_count: 0,
      uri: 'https://api.soundcloud.com/users/12345',
      username: 'user name',
    },
    user_id: 12345,
  },
}
export const CommentsExample = {
  value: {
    collection: { $ref: '#/components/examples/Comment/value' },
    next_href:
      'https://api.soundcloud.com/collection?client_id=client_id&page_size=10&cursor=1234567',
  },
}
export const CommentsListExample = {
  description: 'Deprecated, use Comments instead.',
  value: { $ref: '#/components/examples/Comment/value' },
}
export const CompleteUserExample = {
  value: {
    avatar_url: 'https://i1.sndcdn.com/avatars.jpg',
    city: 'City',
    country: 'Country',
    description: null,
    discogs_name: null,
    first_name: 'First_name',
    followers_count: 0,
    followings_count: 0,
    full_name: 'Full Name',
    id: 12345,
    kind: 'user',
    last_modified: '2020/01/03 12:08:25 +0000',
    last_name: 'Last_name',
    locale: 'en',
    myspace_name: null,
    permalink: 'permalink',
    permalink_url: 'https://soundcloud.com/permalink',
    plan: 'Free',
    playlist_count: 3,
    primary_email_confirmed: true,
    private_playlists_count: 0,
    private_tracks_count: 0,
    public_favorites_count: 20,
    quota: { unlimited_upload_quota: false, upload_seconds_left: 10800, upload_seconds_used: 0 },
    reposts_count: 0,
    subscriptions: [{ product: { id: 'some-id', name: 'some.name' } }],
    track_count: 0,
    upload_seconds_left: 10800,
    uri: 'https://api.soundcloud.com/users/1234',
    username: 'some.user',
    website: null,
    website_title: null,
  },
}
export const ConnectionExample = {
  value: {
    created_at: '1995/07/24 08:55:02 +0000',
    display_name: 'Full Name',
    id: 123456,
    kind: 'connection',
    post_favorite: true,
    post_publish: true,
    service: 'google_plus',
    type: 'google_plus',
    uri: 'https://api.soundcloud.com/connections/123456',
  },
}
export const ConnectionsExample = { value: { $ref: '#/components/examples/Connection/value' } }
export const CreateUpdatePlaylistRequestExample = {
  value: {
    playlist: {
      description: 'Playlist for test purposes',
      sharing: 'private',
      title: 'Test Auto-created Playlist',
      tracks: [{ id: 219787221 }, { id: 783019264 }, { id: 870073492 }],
    },
  },
}
export const CreatedExample = { value: { status: '201 - Created' } }
export const ErrorInvalidGrantExample = {
  value: {
    code: 400,
    link: 'https://developers.soundcloud.com/docs/api/guide#authentication',
    message: 'invalid_grant',
  },
}
export const ErrorUnsupportedGrantExample = {
  value: {
    code: 400,
    link: 'https://developers.soundcloud.com/docs/api/guide#authentication',
    message: 'unsupported_grant',
  },
}
export const ExpiringTokenExample = {
  value: {
    access_token: 'some string',
    expires_in: 21599,
    refresh_token: 'some string',
    scope: '',
  },
}
export const ForbiddenExample = {
  value: {
    code: 403,
    link: 'https://developers.soundcloud.com/docs/api/explorer/open-api',
    message: 'Detailed message of errors, when available',
  },
}
export const MetaUsersExample = {
  value: {
    collection: { $ref: '#/components/examples/UserOf/value' },
    next_href:
      'https://api.soundcloud.com/collection?client_id=client_id&page_size=10&cursor=1234567',
  },
}
export const NonExpiringTokenExample = {
  value: { access_token: 'some string', scope: 'non-expiring' },
}
export const NotFoundExample = {
  value: {
    code: 404,
    link: 'https://developers.soundcloud.com/docs/api/explorer/open-api',
    message: 'Detailed message of errors, when available',
  },
}
export const OKExample = { value: { status: 'Status(200) - OK' } }
export const PasswordExample = {
  value: {
    client_id: 'CLIENT_ID',
    client_secret: 'CLIENT_SECRET',
    password: 'my-password',
    username: 'my-user-name',
  },
}
export const PlaylistExample = {
  value: {
    artwork_url: '',
    created_at: '2020/07/16 16:09:54 +0000',
    description: null,
    downloadable: true,
    duration: 11000,
    ean: null,
    embeddable_by: 'all',
    genre: '',
    id: 12345,
    kind: 'playlist',
    label: null,
    label_id: null,
    label_name: null,
    last_modified: '2020/09/08 09:13:00 +0000',
    license: 'all-rights-reserved',
    likes_count: 0,
    permalink: 'permalink',
    permalink_url: 'https://soundcloud.com/userPermalink/sets/permalink',
    playlist_type: '',
    purchase_title: null,
    purchase_url: null,
    release: null,
    release_day: null,
    release_month: null,
    release_year: null,
    sharing: 'public',
    streamable: true,
    tag_list: '',
    tags: '',
    title: 'permalink',
    track_count: 2,
    tracks: { $ref: '#/components/examples/Track/value' },
    tracks_uri: 'https://api.soundcloud.com/playlists/12345/tracks',
    type: '',
    uri: 'https://api.soundcloud.com/playlists/12345',
    user: { $ref: '#/components/examples/UserOf/value' },
    user_id: 1234,
  },
}
export const PlaylistsExample = {
  value: {
    collection: { $ref: '#/components/examples/Playlist/value' },
    next_href:
      'https://api.soundcloud.com/collection?client_id=client_id&page_size=10&cursor=1234567',
  },
}
export const PlaylistsArrayExample = {
  description: 'Deprecated, use Playlists instead.',
  value: { $ref: '#/components/examples/Playlist/value' },
}
export const RefreshTokenExample = {
  value: {
    client_id: 'CLIENT_ID',
    client_secret: 'CLIENT_SECRET',
    grant_type: 'refresh_token',
    refresh_token: '1234c331329477150e7b6056ff212345',
  },
}
export const StreamsExample = {
  value: {
    hls_mp3_128_url: 'https://cf-media.sndcdn.com/',
    hls_opus_64_url: 'https://cf-media.sndcdn.com/',
    http_mp3_128_url: 'https://cf-media.sndcdn.com/',
    preview_mp3_128_url: 'https://cf-media.sndcdn.com/',
  },
}
export const SuccessExample = { value: { status: '200 - OK' } }
export const SuccessfulExample = { value: { status: '200 - Successful' } }
export const TooManyRequestsExample = {
  value: {
    code: 429,
    link: 'https://developers.soundcloud.com/docs/api/rate-limits#errors',
    message: 'Detailed message of errors, when available',
    spam_warning_urn: 'soundcloud:spam-warnings:1',
  },
}
export const TrackExample = {
  value: {
    access: 'playable',
    artwork_url: 'https://i1.sndcdn.com/artworks-large.jpg',
    available_country_codes: null,
    bpm: null,
    comment_count: 4,
    commentable: true,
    created_at: '2019/01/15 15:40:49 +0000',
    description: null,
    download_count: 0,
    download_url: 'https://api.soundcloud.com/tracks/1234/download',
    downloadable: false,
    duration: 40000,
    embeddable_by: 'all',
    favoritings_count: 271,
    genre: 'Rock',
    id: 1234,
    isrc: null,
    key_signature: null,
    kind: 'track',
    label_name: 'some label',
    license: 'all-rights-reserved',
    permalink_url: 'https://soundcloud.com/userPermalink/trackPermalink',
    playback_count: 8027,
    purchase_title: null,
    purchase_url: null,
    release: null,
    release_day: 22,
    release_month: 8,
    release_year: 2019,
    reposts_count: 18,
    secret_uri: null,
    sharing: 'public',
    stream_url: 'https://api.soundcloud.com/tracks/1234/stream',
    streamable: true,
    tag_list: '',
    title: 'Some title',
    uri: 'https://api.soundcloud.com/tracks/1234',
    user: { $ref: '#/components/examples/UserOf/value' },
    user_favorite: true,
    user_playback_count: 1,
    waveform_url: 'https://wave.sndcdn.com/someString.png',
  },
}
export const TrackDataRequestExample = {
  value: {
    'track[artwork_data]': null,
    'track[asset_data]': '<binary string>',
    'track[commentable]': true,
    'track[description]': 'Public-api test sample upload',
    'track[downloadable]': false,
    'track[embeddable_by]': 'me',
    'track[genre]': 'Pop',
    'track[isrc]': null,
    'track[label_name]': null,
    'track[license]': 'no-rights-reserved',
    'track[permalink]': 'test-drum-sample',
    'track[purchase_url]': null,
    'track[release]': null,
    'track[release_date]': '2021-02-18T00:00:00.000Z',
    'track[sharing]': 'private',
    'track[streamable]': true,
    'track[tag_list]': null,
    'track[title]': 'Test drum sample',
  },
}
export const TrackMetadataRequestExample = { value: { 'track[title]': 'Updated Test Track' } }
export const TracksExample = {
  value: {
    collection: { $ref: '#/components/examples/Track/value' },
    next_href:
      'https://api.soundcloud.com/collection?client_id=client_id&page_size=10&cursor=1234567',
  },
}
export const TracksListExample = {
  description: 'Deprecated, use Tracks instead.',
  value: { $ref: '#/components/examples/Track/value' },
}
export const UnauthorizedExample = {
  value: {
    code: 401,
    link: 'https://developers.soundcloud.com/docs/api/explorer/open-api',
    message: 'Detailed message of errors, when available',
  },
}
export const UnprocessableEntityExample = {
  value: {
    code: 422,
    link: 'https://developers.soundcloud.com/docs/api/explorer/open-api',
    message: 'Detailed message of errors, when available',
  },
}
export const UserExample = {
  value: {
    avatar_url: 'https://i1.sndcdn.com/avatars.jpg',
    city: 'City',
    country: 'Country',
    created_at: '2018/01/01 12:08:25 +0000',
    description: null,
    discogs_name: null,
    first_name: 'First_name',
    followers_count: 0,
    followings_count: 0,
    full_name: 'Full Name',
    id: 12345,
    kind: 'user',
    last_modified: '2020/01/03 12:08:25 +0000',
    last_name: 'Last_name',
    myspace_name: null,
    permalink: 'permalink',
    permalink_url: 'https://soundcloud.com/permalink',
    plan: 'Free',
    playlist_count: 3,
    public_favorites_count: 20,
    reposts_count: 0,
    subscriptions: [{ product: { id: 'some-id', name: 'some.name' } }],
    track_count: 0,
    upload_seconds_left: 10800,
    uri: 'https://api.soundcloud.com/users/1234',
    username: 'some.user',
    website: null,
    website_title: null,
  },
}
export const UserOfExample = {
  value: {
    avatar_url: 'https://i1.sndcdn.com/avatars-large.jpg',
    id: 12345,
    kind: 'user',
    last_modified: '2020/09/03 14:08:25 +0000',
    permalink: 'permalink',
    permalink_url: 'https://soundcloud.com/permalink',
    uri: 'https://api.soundcloud.com/users/12345',
    username: 'user.name',
  },
}
export const UsersExample = {
  value: {
    collection: { $ref: '#/components/examples/User/value' },
    next_href:
      'https://api.soundcloud.com/collection?client_id=client_id&page_size=10&cursor=1234567',
  },
}
export const UsersListExample = {
  description: 'Deprecated, use Users instead.',
  value: { $ref: '#/components/examples/User/value' },
}
export const WebProfilesExample = {
  value: [
    {
      created_at: '1995/10/20 12:10:39 +0000',
      id: 1234,
      kind: 'web-profile',
      service: 'facebook',
      title: 'my facebook',
      url: 'http://facebook.com',
      username: 'username',
    },
  ],
}

export const getConnectHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      client_id: Schema.String,
      redirect_uri: Schema.String,
      response_type: Schema.Literals(['code', 'token', 'code_and_token']),
      scope: Schema.String,
      state: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postLikesPlaylistsPlaylistIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      playlist_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const deleteLikesPlaylistsPlaylistIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      playlist_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const postLikesTracksTrackIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      track_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const deleteLikesTracksTrackIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      track_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getMeHandler = defineHandler({})

export const getMeActivitiesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      access: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['playable', 'preview', 'blocked']))),
        ),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
    }),
  ),
})

export const getMeActivitiesAllOwnHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      access: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['playable', 'preview', 'blocked']))),
        ),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
    }),
  ),
})

export const getMeActivitiesTracksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      access: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['playable', 'preview', 'blocked']))),
        ),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
    }),
  ),
})

export const getMeConnectionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
})

export const getMeConnectionsConnectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      connection_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getMeFavoritesIdsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
    }),
  ),
})

export const getMeFollowersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
    }),
  ),
})

export const getMeFollowersFollowerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      follower_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getMeFollowingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
})

export const getMeFollowingsTracksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      access: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['playable', 'preview', 'blocked']))),
        ),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
})

export const getMeFollowingsUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const putMeFollowingsUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const deleteMeFollowingsUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getMeLikesTracksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      linked_partitioning: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const getMePlaylistsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
    }),
  ),
})

export const getMePlaylistsPlaylistIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      playlist_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getMeTracksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      linked_partitioning: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const getMeTracksTrackIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      track_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const postOauth2TokenHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Union([AuthorizationCodeSchema, RefreshTokenSchema, PasswordSchema]),
  ),
})

export const getPlaylistsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.String,
      access: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['playable', 'preview', 'blocked']))),
        ),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      linked_partitioning: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const postPlaylistsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateUpdatePlaylistRequestSchema),
})

export const getPlaylistsPlaylistIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      playlist_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      secret_token: Schema.optionalKey(Schema.String),
      access: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['playable', 'preview', 'blocked']))),
        ),
      ),
    }),
  ),
})

export const putPlaylistsPlaylistIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      playlist_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateUpdatePlaylistRequestSchema),
})

export const deletePlaylistsPlaylistIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      playlist_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getPlaylistsPlaylistIdRepostersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      playlist_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
    }),
  ),
})

export const getPlaylistsPlaylistIdTracksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      playlist_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      secret_token: Schema.optionalKey(Schema.String),
      access: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['playable', 'preview', 'blocked']))),
        ),
      ),
      linked_partitioning: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const postRepostsPlaylistsPlaylistIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      playlist_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const deleteRepostsPlaylistsPlaylistIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      playlist_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const postRepostsTracksTrackIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      track_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const deleteRepostsTracksTrackIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      track_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getResolveHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ url: Schema.String })),
})

export const getTracksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.String,
      ids: Schema.optionalKey(Schema.String),
      genres: Schema.optionalKey(Schema.String),
      tags: Schema.optionalKey(Schema.String),
      bpm: Schema.optionalKey(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description: 'Return tracks with at least this bpm value',
                jsonSchemaExamples: [123],
              }),
          ),
          to: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description: 'Return tracks with at most this bpm value',
                jsonSchemaExamples: [456],
              }),
          ),
        }),
      ),
      duration: Schema.optionalKey(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description: 'Return tracks with at least this duration value',
                jsonSchemaExamples: [123456],
              }),
          ),
          to: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description: 'Return tracks with at most this duration value',
                jsonSchemaExamples: [456789],
              }),
          ),
        }),
      ),
      created_at: Schema.optionalKey(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({
              description: '(yyyy-mm-dd hh:mm:ss) return tracks created at this date or later',
              jsonSchemaExamples: ['2020-12-24T00:00:00.000Z'],
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({
              description: '(yyyy-mm-dd hh:mm:ss) return tracks created at this date or earlier',
              jsonSchemaExamples: ['2020-12-26T00:00:00.000Z'],
            }),
          ),
        }),
      ),
      access: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['playable', 'preview', 'blocked']))),
        ),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      linked_partitioning: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const postTracksHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      'track[artwork_data]': Schema.optionalKey(Schema.instanceOf(File)),
      'track[asset_data]': Schema.instanceOf(File),
      'track[commentable]': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      'track[description]': Schema.optionalKey(Schema.String),
      'track[downloadable]': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      'track[embeddable_by]': Schema.optionalKey(
        Schema.Literals(['all', 'me', 'none']).annotate({
          description: 'who can embed this track "all", "me", or "none"',
        }),
      ),
      'track[genre]': Schema.optionalKey(Schema.String),
      'track[isrc]': Schema.optionalKey(Schema.String),
      'track[label_name]': Schema.optionalKey(Schema.String),
      'track[license]': Schema.optionalKey(
        Schema.Literals([
          'no-rights-reserved',
          'all-rights-reserved',
          'cc-by',
          'cc-by-nc',
          'cc-by-nd',
          'cc-by-sa',
          'cc-by-nc-nd',
          'cc-by-nc-sa',
        ]).annotate({
          description:
            'Possible values: no-rights-reserved, all-rights-reserved, cc-by, cc-by-nc, cc-by-nd, cc-by-sa, cc-by-nc-nd, cc-by-nc-sa',
        }),
      ),
      'track[permalink]': Schema.optionalKey(Schema.String),
      'track[purchase_url]': Schema.optionalKey(Schema.String),
      'track[release]': Schema.optionalKey(Schema.String),
      'track[release_date]': Schema.optionalKey(
        Schema.String.annotate({
          description: 'string, formatted as yyyy-mm-dd, representing release date',
        }),
      ),
      'track[sharing]': Schema.Literals(['public', 'private']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('public')),
      ),
      'track[streamable]': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      'track[tag_list]': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The tag_list property contains a list of tags separated by spaces. Multiword tags are quoted in double quotes. We also support machine tags that follow the pattern NAMESPACE:KEY=VALUE. For example: geo:lat=43.555 camel:size=medium “machine:tag=with space” Machine tags are not revealed to the user on the track pages.',
        }),
      ),
      'track[title]': Schema.String,
    }),
  ),
})

export const getTracksTrackIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      track_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ secret_token: Schema.optionalKey(Schema.String) }),
  ),
})

export const putTracksTrackIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      track_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      'track[artwork_data]': Schema.optionalKey(Schema.instanceOf(File)),
      'track[asset_data]': Schema.optionalKey(Schema.instanceOf(File)),
      'track[commentable]': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      'track[description]': Schema.optionalKey(Schema.String),
      'track[downloadable]': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      'track[embeddable_by]': Schema.optionalKey(
        Schema.Literals(['all', 'me', 'none']).annotate({
          description: 'who can embed this track "all", "me", or "none"',
        }),
      ),
      'track[genre]': Schema.optionalKey(Schema.String),
      'track[isrc]': Schema.optionalKey(Schema.String),
      'track[label_name]': Schema.optionalKey(Schema.String),
      'track[license]': Schema.optionalKey(
        Schema.Literals([
          'no-rights-reserved',
          'all-rights-reserved',
          'cc-by',
          'cc-by-nc',
          'cc-by-nd',
          'cc-by-sa',
          'cc-by-nc-nd',
          'cc-by-nc-sa',
        ]).annotate({
          description:
            'Possible values: no-rights-reserved, all-rights-reserved, cc-by, cc-by-nc, cc-by-nd, cc-by-sa, cc-by-nc-nd, cc-by-nc-sa',
        }),
      ),
      'track[permalink]': Schema.optionalKey(Schema.String),
      'track[purchase_url]': Schema.optionalKey(Schema.String),
      'track[release]': Schema.optionalKey(Schema.String),
      'track[release_date]': Schema.optionalKey(
        Schema.String.annotate({
          description: 'string, formatted as yyyy-mm-dd, representing release date',
        }),
      ),
      'track[sharing]': Schema.Literals(['public', 'private']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('public')),
      ),
      'track[streamable]': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      'track[tag_list]': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The tag_list property contains a list of tags separated by spaces. Multiword tags are quoted in double quotes. We also support machine tags that follow the pattern NAMESPACE:KEY=VALUE. For example: geo:lat=43.555 camel:size=medium “machine:tag=with space” Machine tags are not revealed to the user on the track pages.',
        }),
      ),
      'track[title]': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TrackMetadataRequestSchema),
})

export const deleteTracksTrackIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      track_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getTracksTrackIdCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      track_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      linked_partitioning: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const postTracksTrackIdCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      track_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getTracksTrackIdFavoritersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      track_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
})

export const getTracksTrackIdRelatedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      track_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      access: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['playable', 'preview', 'blocked']))),
        ),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      linked_partitioning: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const getTracksTrackIdRepostersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      track_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
    }),
  ),
})

export const getTracksTrackIdStreamsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      track_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ secret_token: Schema.optionalKey(Schema.String) }),
  ),
})

export const getUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.String,
      ids: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      linked_partitioning: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const getUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getUsersUserIdCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
})

export const getUsersUserIdFavoritesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      linked_partitioning: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const getUsersUserIdFollowersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
    }),
  ),
})

export const getUsersUserIdFollowingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
    }),
  ),
})

export const getUsersUserIdFollowingsFollowingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      following_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getUsersUserIdLikesTracksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      access: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['playable', 'preview', 'blocked']))),
        ),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      linked_partitioning: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const getUsersUserIdPlaylistsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      access: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['playable', 'preview', 'blocked']))),
        ),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      linked_partitioning: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const getUsersUserIdTracksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      access: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['playable', 'preview', 'blocked']))),
        ),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      linked_partitioning: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const getUsersUserIdWebProfilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
    }),
  ),
})
