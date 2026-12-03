import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const MetaUserSchema = Type.Union([
  Type.Object(
    {
      avatar_url: Type.Optional(Type.String({ description: 'URL to a JPEG image' })),
      created_at: Type.Optional(
        Type.String({ format: 'date-time', description: 'profile creation datetime' }),
      ),
      id: Type.Optional(Type.Integer({ description: 'unique identifier' })),
      kind: Type.Optional(Type.String({ description: 'kind of resource' })),
      last_modified: Type.Optional(
        Type.String({ format: 'date-time', description: 'last modified datetime' }),
      ),
      permalink: Type.Optional(Type.String({ description: 'permalink of the resource' })),
      permalink_url: Type.Optional(Type.String({ description: 'URL to the SoundCloud.com page' })),
      uri: Type.Optional(Type.String({ description: 'API resource URL' })),
      username: Type.Optional(Type.String({ description: 'username' })),
    },
    { ref: 'MetaUser', description: 'SoundCloud User object.' },
  ),
  Type.Null(),
])

export type MetaUser = Static<typeof MetaUserSchema>

export const TrackSchema = Type.Object(
  {
    access: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('playable'), Type.Literal('preview'), Type.Literal('blocked')], {
          description:
            'Level of access the user (logged in or anonymous) has to the track.\n  * `playable` - user is allowed to listen to a full track.\n  * `preview` - user is allowed to preview a track, meaning a snippet is available\n  * `blocked` - user can only see the metadata of a track, no streaming is possible\n',
        }),
        Type.Null(),
      ]),
    ),
    artwork_url: Type.Optional(Type.String({ description: 'URL to a JPEG image.' })),
    available_country_codes: Type.Optional(
      Type.String({ description: 'List of countries where track is available.' }),
    ),
    bpm: Type.Optional(Type.Integer({ description: 'Tempo.' })),
    comment_count: Type.Optional(Type.Integer({ description: 'Number of comments.' })),
    commentable: Type.Optional(Type.Boolean({ description: 'Is commentable.' })),
    created_at: Type.Optional(Type.String({ description: 'Created timestamp.' })),
    description: Type.Optional(Type.String({ description: 'Track description.' })),
    download_count: Type.Optional(Type.Integer({ description: 'NUmber of downloads.' })),
    download_url: Type.Optional(Type.String({ description: 'URL to download a track.' })),
    downloadable: Type.Optional(Type.String({ description: 'Is downloadable.' })),
    duration: Type.Optional(Type.Integer({ description: 'Track duration.' })),
    embeddable_by: Type.Optional(Type.String({ description: 'Embeddable by.', deprecated: true })),
    favoritings_count: Type.Optional(Type.Integer({ description: 'Number of favoritings.' })),
    genre: Type.Optional(Type.String({ description: 'Genre' })),
    id: Type.Optional(Type.Integer({ description: 'Track identifier.' })),
    isrc: Type.Optional(Type.String({ description: 'ISRC code.' })),
    key_signature: Type.Optional(Type.String({ description: 'Key signature.' })),
    kind: Type.Optional(Type.String({ description: 'Type of object (track).' })),
    label_name: Type.Optional(Type.String({ description: 'Label user name.' })),
    license: Type.Optional(Type.String({ description: 'License' })),
    permalink_url: Type.Optional(Type.String({ description: 'Permalink URL.' })),
    playback_count: Type.Optional(Type.Integer({ description: 'Number of plays.' })),
    purchase_title: Type.Optional(Type.String({ description: 'Purchase title.' })),
    purchase_url: Type.Optional(Type.String({ description: 'Purchase URL.' })),
    release: Type.Optional(Type.String({ description: 'Release.' })),
    release_day: Type.Optional(Type.Integer({ description: 'Day of release.' })),
    release_month: Type.Optional(Type.Integer({ description: 'Month of release.' })),
    release_year: Type.Optional(Type.Integer({ description: 'Year of release.' })),
    reposts_count: Type.Optional(Type.Integer({ description: 'Number of reposts.' })),
    secret_uri: Type.Optional(Type.String({ description: 'Secret URL.' })),
    sharing: Type.Optional(Type.String({ description: 'Type of sharing (public/private).' })),
    stream_url: Type.Optional(Type.String({ description: 'URL to stream.' })),
    streamable: Type.Optional(Type.Boolean({ description: 'Is streamable.' })),
    tag_list: Type.Optional(Type.String({ description: 'Tags.' })),
    title: Type.Optional(Type.String({ description: 'Track title.' })),
    uri: Type.Optional(Type.String({ description: 'Track URI.' })),
    user: Type.Optional(MetaUserSchema),
    user_favorite: Type.Optional(Type.Boolean({ description: "Is user's favourite." })),
    user_playback_count: Type.Optional(Type.Integer({ description: 'Number of plays by a user.' })),
    waveform_url: Type.Optional(Type.String({ description: 'Waveform URL.' })),
  },
  { ref: 'Track', description: 'Soundcloud Track object.' },
)

export type Track = Static<typeof TrackSchema>

export const PlaylistSchema = Type.Object(
  {
    artwork_url: Type.Optional(Type.String({ description: 'URL to a JPEG image.' })),
    created_at: Type.Optional(Type.String({ description: 'Created timestamp.' })),
    description: Type.Optional(Type.String({ description: 'Playlist description.' })),
    downloadable: Type.Optional(Type.Boolean({ description: 'is downloadable.' })),
    duration: Type.Optional(Type.Integer({ description: 'Playlist duration.' })),
    ean: Type.Optional(Type.String({ description: 'European Article Number.' })),
    embeddable_by: Type.Optional(Type.String({ description: 'Embeddable by.' })),
    genre: Type.Optional(Type.String({ description: 'Playlist genre.' })),
    id: Type.Optional(Type.Integer({ description: 'Playlist identifier.' })),
    kind: Type.Optional(Type.String({ description: 'Type of Soundcloud object (playlist).' })),
    label: Type.Optional(MetaUserSchema),
    label_id: Type.Optional(Type.Integer({ description: 'Label user identifier.' })),
    label_name: Type.Optional(Type.String({ description: 'Label name.' })),
    last_modified: Type.Optional(Type.String({ description: 'Last modified timestamp.' })),
    license: Type.Optional(Type.String({ description: 'License.' })),
    likes_count: Type.Optional(Type.Integer({ description: 'Count of playlist likes.' })),
    permalink: Type.Optional(Type.String({ description: 'Playlist permalink.' })),
    permalink_url: Type.Optional(Type.String({ description: 'Playlist permalink URL.' })),
    playlist_type: Type.Optional(Type.String({ description: 'Type of playlist.' })),
    purchase_title: Type.Optional(Type.String({ description: 'Purchase title.' })),
    purchase_url: Type.Optional(Type.String({ description: 'Purchase URL.' })),
    release: Type.Optional(Type.String({ description: 'Release.' })),
    release_day: Type.Optional(Type.Integer({ description: 'Day of release.' })),
    release_month: Type.Optional(Type.Integer({ description: 'Month of release.' })),
    release_year: Type.Optional(Type.Integer({ description: 'Year of release.' })),
    sharing: Type.Optional(Type.String({ description: 'Type of sharing (private/public).' })),
    streamable: Type.Optional(Type.Boolean({ description: 'Is streamable.' })),
    tag_list: Type.Optional(Type.String({ description: 'Tags.' })),
    tags: Type.Optional(Type.Union([Type.String({ description: 'Tags.' }), Type.Null()])),
    title: Type.Optional(Type.String({ description: 'Playlist title.' })),
    track_count: Type.Optional(Type.Integer({ description: 'Count of tracks.' })),
    tracks: Type.Optional(Type.Array(TrackSchema, { description: 'List of tracks.' })),
    tracks_uri: Type.Optional(
      Type.Union([Type.String({ description: 'tracks URI.' }), Type.Null()]),
    ),
    type: Type.Optional(Type.String({ description: 'Playlist type.' })),
    uri: Type.Optional(Type.String({ description: 'Playlist URI.' })),
    user: Type.Optional(MetaUserSchema),
    user_id: Type.Optional(Type.Integer({ description: 'User identifier.' })),
  },
  { ref: 'Playlist', description: 'Soundcloud Playlist Object' },
)

export type Playlist = Static<typeof PlaylistSchema>

export const ActivitiesSchema = Type.Object(
  {
    collection: Type.Optional(
      Type.Array(
        Type.Object({
          created_at: Type.Optional(Type.String({ description: 'Created timestamp.' })),
          origin: Type.Optional(
            Type.Union([TrackSchema, PlaylistSchema], { description: 'Origin.' }),
          ),
          type: Type.Optional(Type.String({ description: 'Type of activity (track).' })),
        }),
      ),
    ),
    future_href: Type.Optional(Type.String()),
    next_href: Type.Optional(Type.String()),
  },
  { ref: 'Activities', description: "User's activities." },
)

export type Activities = Static<typeof ActivitiesSchema>

export const AuthorizationCodeSchema = Type.Object(
  {
    authorization_code: Type.Optional(Type.String({ description: 'Authorization code' })),
    client_id: Type.Optional(Type.String({ description: 'Client ID' })),
    client_secret: Type.Optional(Type.String({ description: 'Client secret' })),
    grant_type: Type.Optional(
      Type.Union([Type.Literal('authorization_code'), Type.Literal('client_credentials')]),
    ),
    redirect_uri: Type.Optional(Type.String({ description: 'Redirect URI' })),
  },
  { ref: 'AuthorizationCode' },
)

export type AuthorizationCode = Static<typeof AuthorizationCodeSchema>

export const CommentSchema = Type.Object(
  {
    body: Type.Optional(Type.String({ description: 'Comment body.' })),
    created_at: Type.Optional(Type.String({ description: 'Created timestamp.' })),
    id: Type.Optional(Type.Integer({ description: 'Identifier.' })),
    kind: Type.Optional(Type.String({ description: 'Kind (comment).' })),
    timestamp: Type.Optional(Type.String({ description: 'Timestamp.' })),
    track_id: Type.Optional(Type.Integer({ description: "Track's identifier." })),
    uri: Type.Optional(Type.String({ description: "Comment's URL." })),
    user: Type.Optional(
      Type.Object(
        {
          avatar_url: Type.Optional(Type.String({ description: 'URL to a JPEG image.' })),
          followers_count: Type.Optional(Type.Integer({ description: 'number of followers.' })),
          followings_count: Type.Optional(
            Type.Integer({ description: 'number of followed users.' }),
          ),
          id: Type.Optional(Type.Integer({ description: 'unique identifier' })),
          kind: Type.Optional(Type.String({ description: 'kind of resource.' })),
          last_modified: Type.Optional(Type.String({ description: 'last modified timestamp.' })),
          permalink: Type.Optional(Type.String({ description: 'permalink of the resource.' })),
          permalink_url: Type.Optional(
            Type.String({ description: 'URL to the SoundCloud.com page.' }),
          ),
          reposts_count: Type.Optional(
            Type.Integer({ description: 'number of reposts from user' }),
          ),
          uri: Type.Optional(Type.String({ description: 'API resource URL.' })),
          username: Type.Optional(Type.String({ description: 'username' })),
        },
        { description: 'SoundCloud User object' },
      ),
    ),
    user_id: Type.Optional(Type.Integer({ description: "User's identifier." })),
  },
  { ref: 'Comment', description: "User's Comment" },
)

export type Comment = Static<typeof CommentSchema>

export const CommentsSchema = Type.Object(
  {
    collection: Type.Optional(Type.Array(CommentSchema)),
    next_href: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Comments' },
)

export type Comments = Static<typeof CommentsSchema>

export const CommentsListSchema = Type.Array(CommentSchema, {
  ref: 'CommentsList',
  deprecated: true,
})

export type CommentsList = Static<typeof CommentsListSchema>

export const CompleteUserSchema = Type.Object(
  {
    avatar_url: Type.Optional(Type.String({ description: 'URL to a JPEG image.' })),
    city: Type.Optional(Type.String({ description: 'city.' })),
    country: Type.Optional(Type.String({ description: 'country.' })),
    description: Type.Optional(Type.String({ description: 'description.' })),
    discogs_name: Type.Optional(Type.String({ description: 'discogs name.' })),
    first_name: Type.Optional(Type.String({ description: 'first name.' })),
    followers_count: Type.Optional(Type.Integer({ description: 'number of followers.' })),
    followings_count: Type.Optional(Type.Integer({ description: 'number of followed users.' })),
    full_name: Type.Optional(Type.String({ description: 'first and last name.' })),
    id: Type.Optional(Type.Integer({ description: 'unique identifier' })),
    kind: Type.Optional(Type.String({ description: 'kind of resource.' })),
    last_modified: Type.Optional(Type.String({ description: 'last modified timestamp.' })),
    last_name: Type.Optional(Type.String({ description: 'last name.' })),
    locale: Type.Optional(Type.String({ description: 'locale.' })),
    myspace_name: Type.Optional(Type.String({ description: 'myspace name', deprecated: true })),
    permalink: Type.Optional(Type.String({ description: 'permalink of the resource.' })),
    permalink_url: Type.Optional(Type.String({ description: 'URL to the SoundCloud.com page.' })),
    plan: Type.Optional(Type.String({ description: 'subscription plan of the user.' })),
    playlist_count: Type.Optional(Type.Integer({ description: 'number of public playlists.' })),
    primary_email_confirmed: Type.Optional(
      Type.Boolean({ description: 'boolean if email is confirmed.' }),
    ),
    private_playlists_count: Type.Optional(
      Type.Integer({ description: 'number of private playlists.' }),
    ),
    private_tracks_count: Type.Optional(Type.Integer({ description: 'number of private tracks.' })),
    public_favorites_count: Type.Optional(
      Type.Integer({ description: 'number of favorited public tracks' }),
    ),
    quota: Type.Optional(
      Type.Object(
        {
          unlimited_upload_quota: Type.Optional(
            Type.Boolean({ description: 'unlimited upload quota.' }),
          ),
          upload_seconds_used: Type.Optional(Type.Integer({ description: 'upload seconds used.' })),
        },
        { description: "user's upload quota" },
      ),
    ),
    reposts_count: Type.Optional(Type.Integer({ description: 'number of reposts from user' })),
    subscriptions: Type.Optional(
      Type.Any({ description: 'a list subscriptions associated with the user' }),
    ),
    track_count: Type.Optional(Type.Integer({ description: 'number of public tracks.' })),
    uri: Type.Optional(Type.String({ description: 'API resource URL.' })),
    username: Type.Optional(Type.String({ description: 'username' })),
    website: Type.Optional(Type.String({ description: 'a URL to the website.' })),
    website_title: Type.Optional(Type.String({ description: 'a custom title for the website.' })),
  },
  { ref: 'CompleteUser', description: 'SoundCloud Complete User object' },
)

export type CompleteUser = Static<typeof CompleteUserSchema>

export const ConnectionSchema = Type.Object(
  {
    created_at: Type.Optional(Type.String({ description: 'Created timestamp.' })),
    display_name: Type.Optional(Type.String({ description: 'Full Name.' })),
    id: Type.Optional(Type.Integer({ description: 'Unique identifier' })),
    kind: Type.Optional(Type.String({ description: 'Kind of resource.' })),
    post_favorite: Type.Optional(Type.Boolean({ deprecated: true })),
    post_publish: Type.Optional(Type.Boolean({ deprecated: true })),
    service: Type.Optional(Type.String({ description: 'Service.' })),
    type: Type.Optional(Type.String({ description: 'Type.' })),
    uri: Type.Optional(Type.String({ description: 'The external link URI.' })),
  },
  { ref: 'Connection' },
)

export type Connection = Static<typeof ConnectionSchema>

export const ConnectionsSchema = Type.Array(ConnectionSchema, { ref: 'Connections' })

export type Connections = Static<typeof ConnectionsSchema>

export const CreateUpdatePlaylistRequestSchema = Type.Object(
  {
    playlist: Type.Optional(
      Type.Object({
        description: Type.Optional(Type.String({ description: 'Description of the playlist' })),
        sharing: Type.Optional(
          Type.Union([Type.Literal('public'), Type.Literal('private')], {
            description: 'public or private',
          }),
        ),
        title: Type.Optional(Type.String({ description: 'Title of the playlist' })),
        tracks: Type.Optional(
          Type.Array(Type.Object({ id: Type.String({ description: 'SoundCloud track id' }) }), {
            description: 'List of tracks to add to playlist',
          }),
        ),
      }),
    ),
  },
  { ref: 'CreateUpdatePlaylistRequest' },
)

export type CreateUpdatePlaylistRequest = Static<typeof CreateUpdatePlaylistRequestSchema>

export const ErrorSchema = Type.Object(
  {
    code: Type.Optional(Type.Integer()),
    error: Type.Optional(Type.Union([Type.String({ deprecated: true }), Type.Null()])),
    errors: Type.Optional(Type.Array(Type.Any(), { deprecated: true })),
    link: Type.Optional(Type.String()),
    message: Type.Optional(Type.String()),
    status: Type.Optional(Type.String({ deprecated: true })),
  },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const FoundSchema = Type.Object(
  {
    location: Type.Optional(Type.String({ description: 'Location URL of the resource.' })),
    status: Type.Optional(Type.String({ description: 'Status code.' })),
  },
  { ref: 'Found' },
)

export type Found = Static<typeof FoundSchema>

export const MetaUsersSchema = Type.Object(
  {
    collection: Type.Optional(Type.Array(MetaUserSchema)),
    next_href: Type.Optional(Type.String()),
  },
  { ref: 'MetaUsers' },
)

export type MetaUsers = Static<typeof MetaUsersSchema>

export const PasswordSchema = Type.Object(
  {
    client_id: Type.Optional(Type.String({ description: 'Client ID' })),
    client_secret: Type.Optional(Type.String({ description: 'Client secret' })),
    grant_type: Type.Optional(Type.Literal('password')),
    password: Type.Optional(Type.String({ description: 'User password' })),
    redirect_uri: Type.Optional(Type.String({ description: 'Redirect URI' })),
    user_name: Type.Optional(Type.String({ description: 'User name' })),
  },
  { ref: 'Password', deprecated: true },
)

export type Password = Static<typeof PasswordSchema>

export const PlaylistsSchema = Type.Object(
  {
    collection: Type.Optional(Type.Array(PlaylistSchema)),
    next_href: Type.Optional(Type.String()),
  },
  { ref: 'Playlists' },
)

export type Playlists = Static<typeof PlaylistsSchema>

export const PlaylistsArraySchema = Type.Array(PlaylistSchema, {
  ref: 'PlaylistsArray',
  deprecated: true,
})

export type PlaylistsArray = Static<typeof PlaylistsArraySchema>

export const RefreshTokenSchema = Type.Object(
  {
    client_id: Type.Optional(Type.String({ description: 'Client ID' })),
    client_secret: Type.Optional(Type.String({ description: 'Client secret' })),
    grant_type: Type.Optional(Type.Literal('refresh_token')),
    redirect_uri: Type.Optional(Type.String({ description: 'Redirect URI' })),
    refresh_token: Type.Optional(Type.String({ description: 'Refresh token' })),
  },
  { ref: 'RefreshToken' },
)

export type RefreshToken = Static<typeof RefreshTokenSchema>

export const StreamsSchema = Type.Object(
  {
    hls_mp3_128_url: Type.Optional(Type.String()),
    hls_opus_64_url: Type.Optional(Type.String()),
    http_mp3_128_url: Type.Optional(Type.String()),
    preview_mp3_128_url: Type.Optional(Type.String()),
  },
  { ref: 'Streams' },
)

export type Streams = Static<typeof StreamsSchema>

export const TooManyRequestsSchema = Type.Intersect(
  [ErrorSchema, Type.Object({ spam_warning_urn: Type.Optional(Type.String()) })],
  { ref: 'TooManyRequests' },
)

export type TooManyRequests = Static<typeof TooManyRequestsSchema>

export const TrackDataRequestSchema = Type.Object(
  {
    'track[artwork_data]': Type.Optional(Type.String()),
    'track[asset_data]': Type.Optional(Type.String()),
    'track[commentable]': Type.Optional(Type.Boolean({ default: true })),
    'track[description]': Type.Optional(Type.String()),
    'track[downloadable]': Type.Optional(Type.Boolean({ default: true })),
    'track[embeddable_by]': Type.Optional(
      Type.Union([Type.Literal('all'), Type.Literal('me'), Type.Literal('none')], {
        description: 'who can embed this track "all", "me", or "none"',
      }),
    ),
    'track[genre]': Type.Optional(Type.String()),
    'track[isrc]': Type.Optional(Type.String()),
    'track[label_name]': Type.Optional(Type.String()),
    'track[license]': Type.Optional(
      Type.Union(
        [
          Type.Literal('no-rights-reserved'),
          Type.Literal('all-rights-reserved'),
          Type.Literal('cc-by'),
          Type.Literal('cc-by-nc'),
          Type.Literal('cc-by-nd'),
          Type.Literal('cc-by-sa'),
          Type.Literal('cc-by-nc-nd'),
          Type.Literal('cc-by-nc-sa'),
        ],
        {
          description:
            'Possible values: no-rights-reserved, all-rights-reserved, cc-by, cc-by-nc, cc-by-nd, cc-by-sa, cc-by-nc-nd, cc-by-nc-sa',
        },
      ),
    ),
    'track[permalink]': Type.Optional(Type.String()),
    'track[purchase_url]': Type.Optional(Type.String()),
    'track[release]': Type.Optional(Type.String()),
    'track[release_date]': Type.Optional(
      Type.String({ description: 'string, formatted as yyyy-mm-dd, representing release date' }),
    ),
    'track[sharing]': Type.Optional(
      Type.Union([Type.Literal('public'), Type.Literal('private')], { default: 'public' }),
    ),
    'track[streamable]': Type.Optional(Type.Boolean({ default: true })),
    'track[tag_list]': Type.Optional(
      Type.String({
        description:
          'The tag_list property contains a list of tags separated by spaces. Multiword tags are quoted in double quotes. We also support machine tags that follow the pattern NAMESPACE:KEY=VALUE. For example: geo:lat=43.555 camel:size=medium “machine:tag=with space” Machine tags are not revealed to the user on the track pages.',
      }),
    ),
    'track[title]': Type.Optional(Type.String()),
  },
  { ref: 'TrackDataRequest' },
)

export type TrackDataRequest = Static<typeof TrackDataRequestSchema>

export const TrackMetadataRequestSchema = Type.Object(
  {
    track: Type.Optional(
      Type.Object({
        commentable: Type.Optional(Type.Boolean({ default: true })),
        description: Type.Optional(Type.String()),
        downloadable: Type.Optional(Type.Boolean({ default: true })),
        embeddable_by: Type.Optional(
          Type.Union([Type.Literal('all'), Type.Literal('me'), Type.Literal('none')], {
            description: 'who can embed this track "all", "me", or "none"',
          }),
        ),
        genre: Type.Optional(Type.String()),
        isrc: Type.Optional(Type.String()),
        label_name: Type.Optional(Type.String()),
        license: Type.Optional(
          Type.Union(
            [
              Type.Literal('no-rights-reserved'),
              Type.Literal('all-rights-reserved'),
              Type.Literal('cc-by'),
              Type.Literal('cc-by-nc'),
              Type.Literal('cc-by-nd'),
              Type.Literal('cc-by-sa'),
              Type.Literal('cc-by-nc-nd'),
              Type.Literal('cc-by-nc-sa'),
            ],
            {
              description:
                'Possible values: no-rights-reserved, all-rights-reserved, cc-by, cc-by-nc, cc-by-nd, cc-by-sa, cc-by-nc-nd, cc-by-nc-sa',
            },
          ),
        ),
        permalink: Type.Optional(Type.String()),
        purchase_url: Type.Optional(Type.String()),
        release: Type.Optional(Type.String()),
        release_date: Type.Optional(
          Type.String({
            description: 'string, formatted as yyyy-mm-dd, representing release date',
          }),
        ),
        sharing: Type.Optional(
          Type.Union([Type.Literal('public'), Type.Literal('private')], { default: 'public' }),
        ),
        streamable: Type.Optional(Type.Boolean({ default: true })),
        tag_list: Type.Optional(
          Type.String({
            description:
              'The tag_list property contains a list of tags separated by spaces. Multiword tags are quoted in double quotes. We also support machine tags that follow the pattern NAMESPACE:KEY=VALUE. For example: geo:lat=43.555 camel:size=medium “machine:tag=with space” Machine tags are not revealed to the user on the track pages.',
          }),
        ),
        title: Type.Optional(Type.String()),
      }),
    ),
  },
  { ref: 'TrackMetadataRequest' },
)

export type TrackMetadataRequest = Static<typeof TrackMetadataRequestSchema>

export const TracksSchema = Type.Object(
  { collection: Type.Optional(Type.Array(TrackSchema)), next_href: Type.Optional(Type.String()) },
  { ref: 'Tracks' },
)

export type Tracks = Static<typeof TracksSchema>

export const TracksListSchema = Type.Array(TrackSchema, { ref: 'TracksList', deprecated: true })

export type TracksList = Static<typeof TracksListSchema>

export const UserSchema = Type.Object(
  {
    avatar_url: Type.Optional(Type.String({ description: 'URL to a JPEG image' })),
    city: Type.Optional(Type.String({ description: 'city' })),
    country: Type.Optional(Type.String({ description: 'country' })),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'profile creation datetime' }),
    ),
    description: Type.Optional(Type.String({ description: 'description' })),
    discogs_name: Type.Optional(Type.String({ description: 'discogs name' })),
    first_name: Type.Optional(Type.String({ description: 'first name' })),
    followers_count: Type.Optional(Type.Integer({ description: 'number of followers' })),
    followings_count: Type.Optional(Type.Integer({ description: 'number of followed users' })),
    full_name: Type.Optional(Type.String({ description: 'first and last name' })),
    id: Type.Optional(Type.Integer({ description: 'unique identifier' })),
    kind: Type.Optional(Type.String({ description: 'kind of resource' })),
    last_modified: Type.Optional(
      Type.String({ format: 'date-time', description: 'last modified datetime' }),
    ),
    last_name: Type.Optional(Type.String({ description: 'last name' })),
    myspace_name: Type.Optional(Type.String({ description: 'myspace name', deprecated: true })),
    permalink: Type.Optional(Type.String({ description: 'permalink of the resource' })),
    permalink_url: Type.Optional(Type.String({ description: 'URL to the SoundCloud.com page' })),
    plan: Type.Optional(Type.String({ description: 'subscription plan of the user' })),
    playlist_count: Type.Optional(Type.Integer({ description: 'number of public playlists' })),
    public_favorites_count: Type.Optional(
      Type.Integer({ description: 'number of favorited public tracks' }),
    ),
    reposts_count: Type.Optional(Type.Integer({ description: 'number of reposts from user' })),
    subscriptions: Type.Optional(
      Type.Any({ description: 'a list subscriptions associated with the user', deprecated: true }),
    ),
    track_count: Type.Optional(Type.Integer({ description: 'number of public tracks' })),
    uri: Type.Optional(Type.String({ description: 'API resource URL' })),
    username: Type.Optional(Type.String({ description: 'username' })),
    website: Type.Optional(Type.String({ description: 'a URL to the website' })),
    website_title: Type.Optional(Type.String({ description: 'a custom title for the website' })),
  },
  { ref: 'User', description: 'SoundCloud User object' },
)

export type User = Static<typeof UserSchema>

export const UsersSchema = Type.Object(
  { collection: Type.Optional(Type.Array(UserSchema)), next_href: Type.Optional(Type.String()) },
  { ref: 'Users' },
)

export type Users = Static<typeof UsersSchema>

export const UsersListSchema = Type.Array(
  Type.Object(
    {
      avatar_url: Type.Optional(Type.String({ description: 'URL to a JPEG image' })),
      city: Type.Optional(Type.String({ description: 'city' })),
      country: Type.Optional(Type.String({ description: 'country' })),
      description: Type.Optional(Type.String({ description: 'description' })),
      discogs_name: Type.Optional(Type.String({ description: 'discogs name' })),
      first_name: Type.Optional(Type.String({ description: 'first name' })),
      followers_count: Type.Optional(Type.Integer({ description: 'number of followers' })),
      followings_count: Type.Optional(Type.Integer({ description: 'number of followed users' })),
      full_name: Type.Optional(Type.String({ description: 'first and last name' })),
      id: Type.Optional(Type.Integer({ description: 'unique identifier' })),
      kind: Type.Optional(Type.String({ description: 'kind of resource' })),
      last_modified: Type.Optional(
        Type.String({ format: 'date-time', description: 'last modified datetime' }),
      ),
      last_name: Type.Optional(Type.String({ description: 'last name' })),
      myspace_name: Type.Optional(Type.String({ description: 'myspace name', deprecated: true })),
      permalink: Type.Optional(Type.String({ description: 'permalink of the resource' })),
      permalink_url: Type.Optional(Type.String({ description: 'URL to the SoundCloud.com page' })),
      plan: Type.Optional(Type.String({ description: 'subscription plan of the user' })),
      playlist_count: Type.Optional(Type.Integer({ description: 'number of public playlists' })),
      public_favorites_count: Type.Optional(
        Type.Integer({ description: 'number of favorited public tracks' }),
      ),
      reposts_count: Type.Optional(Type.Integer({ description: 'number of reposts from user' })),
      subscriptions: Type.Optional(
        Type.Any({
          description: 'a list subscriptions associated with the user',
          deprecated: true,
        }),
      ),
      track_count: Type.Optional(Type.Integer({ description: 'number of public tracks' })),
      uri: Type.Optional(Type.String({ description: 'API resource URL' })),
      username: Type.Optional(Type.String({ description: 'username' })),
      website: Type.Optional(Type.String({ description: 'a URL to the website' })),
      website_title: Type.Optional(Type.String({ description: 'a custom title for the website' })),
    },
    { description: 'SoundCloud User object' },
  ),
  { ref: 'UsersList', deprecated: true },
)

export type UsersList = Static<typeof UsersListSchema>

export const WebProfilesSchema = Type.Array(
  Type.Object({
    created_at: Type.Optional(
      Type.String({ description: 'Timestamp of when the link was added to the profile.' }),
    ),
    id: Type.Optional(Type.Integer({ description: 'Id' })),
    kind: Type.Optional(Type.String({ description: 'Kind' })),
    service: Type.Optional(Type.String({ description: 'Service or platform' })),
    title: Type.Optional(Type.String({ description: "Link's title" })),
    url: Type.Optional(Type.String({ description: 'URL of the external link' })),
    username: Type.Optional(
      Type.String({ description: 'Username extracted from the external link' }),
    ),
  }),
  { ref: 'WebProfiles', description: "User's links added to their profile" },
)

export type WebProfiles = Static<typeof WebProfilesSchema>

export const AccessParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([Type.Literal('playable'), Type.Literal('preview'), Type.Literal('blocked')]),
    ),
  ),
)
export const BpmParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Object({
      from: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      to: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
    }),
  ),
)
export const ClientIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CommentIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const ConnectionIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const CreatedAtParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Object({
      from: Type.Optional(
        Type.String({
          description: '(yyyy-mm-dd hh:mm:ss) return tracks created at this date or later',
          examples: ['2020-12-24T00:00:00.000Z'],
        }),
      ),
      to: Type.Optional(
        Type.String({
          description: '(yyyy-mm-dd hh:mm:ss) return tracks created at this date or earlier',
          examples: ['2020-12-26T00:00:00.000Z'],
        }),
      ),
    }),
  ),
)
export const DurationParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Object({
      from: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      to: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
    }),
  ),
)
export const FakePlaylistIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const FollowerIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const FollowingIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const GenresParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const IdsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const LimitParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 200,
          () => 'must be <= 200',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const LinkedPartitioningParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const OffsetParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const PlaylistIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const QParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const RedirectUriParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const RepostPlaylistIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const ResponseTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('code'), Type.Literal('token'), Type.Literal('code_and_token')]),
  ),
)
export const ScopeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SecretTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const StateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TagParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TagsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TestTrackIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const TrackIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const UrlParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UserIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const UserIdToFollowParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)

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
      schema: resolver(toStandardSchemaV1(ActivitiesSchema)),
    },
  },
  description: 'Success',
}
export const BadRequestResponse = {
  content: {
    'application/json; charset=utf-8': {
      examples: { default: { $ref: '#/components/examples/BadRequest' } },
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
    },
  },
  description: 'Bad Request',
}
export const CommentResponse = {
  content: {
    'application/json; charset=utf-8': {
      examples: { default: { $ref: '#/components/examples/Comment' } },
      schema: resolver(toStandardSchemaV1(CommentSchema)),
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
      schema: resolver(toStandardSchemaV1(Type.Union([CommentsSchema, CommentsListSchema]))),
    },
  },
  description: 'Success',
}
export const CommentsListResponse = {
  content: {
    'application/json; charset=utf-8': {
      examples: { default: { $ref: '#/components/examples/CommentsList' } },
      schema: resolver(toStandardSchemaV1(CommentsListSchema)),
    },
  },
  description: 'Success',
}
export const CompleteUserResponse = {
  content: {
    'application/json; charset=utf-8': {
      examples: { default: { $ref: '#/components/examples/CompleteUser' } },
      schema: resolver(toStandardSchemaV1(CompleteUserSchema)),
    },
  },
  description: 'Success',
}
export const ConnectionResponse = {
  content: {
    'application/json; charset=utf-8': {
      examples: { default: { $ref: '#/components/examples/Connection' } },
      schema: resolver(toStandardSchemaV1(ConnectionSchema)),
    },
  },
  description: 'Success',
}
export const ConnectionsResponse = {
  content: {
    'application/json; charset=utf-8': {
      examples: { default: { $ref: '#/components/examples/Connections' } },
      schema: resolver(toStandardSchemaV1(ConnectionsSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
    },
  },
  description: 'Forbidden',
}
export const FoundResponse = {
  content: {
    'application/json; charset=utf-8': { schema: resolver(toStandardSchemaV1(FoundSchema)) },
  },
  description: 'Found',
}
export const FoundHtmlResponse = {
  content: {
    'application/json; charset=utf-8': { schema: resolver(toStandardSchemaV1(Type.String())) },
  },
  description: 'Found',
}
export const LegacyPlaylistResponse = {
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            {
              artwork_url: Type.Optional(Type.String({ description: 'URL to a JPEG image.' })),
              created_at: Type.Optional(Type.String({ description: 'Created timestamp.' })),
              description: Type.Optional(Type.String({ description: 'Playlist description.' })),
              downloadable: Type.Optional(Type.Boolean({ description: 'is downloadable.' })),
              duration: Type.Optional(Type.Integer({ description: 'Playlist duration.' })),
              ean: Type.Optional(Type.String({ description: 'European Article Number.' })),
              embeddable_by: Type.Optional(Type.String({ description: 'Embeddable by.' })),
              genre: Type.Optional(Type.String({ description: 'Playlist genre.' })),
              id: Type.Optional(Type.Integer({ description: 'Playlist identifier.' })),
              kind: Type.Optional(
                Type.String({ description: 'Type of Soundcloud object (playlist).' }),
              ),
              label_id: Type.Optional(Type.Integer({ description: 'Label user identifier.' })),
              label_name: Type.Optional(Type.String({ description: 'Label name.' })),
              last_modified: Type.Optional(
                Type.String({ description: 'Last modified timestamp.' }),
              ),
              license: Type.Optional(Type.String({ description: 'License.' })),
              permalink: Type.Optional(Type.String({ description: 'Playlist permalink.' })),
              permalink_url: Type.Optional(Type.String({ description: 'Playlist permalink URL.' })),
              playlist_type: Type.Optional(Type.String({ description: 'Type of playlist.' })),
              purchase_title: Type.Optional(Type.String({ description: 'Purchase title.' })),
              purchase_url: Type.Optional(Type.String({ description: 'Purchase URL.' })),
              release: Type.Optional(Type.String({ description: 'Release.' })),
              release_day: Type.Optional(Type.Integer({ description: 'Day of release.' })),
              release_month: Type.Optional(Type.Integer({ description: 'Month of release.' })),
              release_year: Type.Optional(Type.Integer({ description: 'Year of release.' })),
              sharing: Type.Optional(
                Type.String({ description: 'Type of sharing (private/public).' }),
              ),
              streamable: Type.Optional(Type.Boolean({ description: 'Is streamable.' })),
              tag_list: Type.Optional(Type.String({ description: 'Tags.' })),
              title: Type.Optional(Type.String({ description: 'Playlist title.' })),
              track_count: Type.Optional(Type.Integer({ description: 'Count of tracks.' })),
              tracks: Type.Optional(
                Type.Array(
                  Type.Object(
                    {
                      artwork_url: Type.Optional(
                        Type.String({ description: 'URL to a JPEG image.' }),
                      ),
                      bpm: Type.Optional(Type.Integer({ description: 'Tempo.' })),
                      comment_count: Type.Optional(
                        Type.Integer({ description: 'Number of comments.' }),
                      ),
                      commentable: Type.Optional(Type.Boolean({ description: 'Is commentable.' })),
                      created_at: Type.Optional(Type.String({ description: 'Created timestamp.' })),
                      description: Type.Optional(
                        Type.String({ description: 'Track description.' }),
                      ),
                      download_count: Type.Optional(
                        Type.Integer({ description: 'NUmber of downloads.' }),
                      ),
                      downloadable: Type.Optional(Type.String({ description: 'Is downloadable.' })),
                      duration: Type.Optional(Type.Integer({ description: 'Track duration.' })),
                      embeddable_by: Type.Optional(
                        Type.String({ description: 'Embeddable by.', deprecated: true }),
                      ),
                      favoritings_count: Type.Optional(
                        Type.Integer({ description: 'Number of favoritings.' }),
                      ),
                      genre: Type.Optional(Type.String({ description: 'Genre' })),
                      id: Type.Optional(Type.Integer({ description: 'Track identifier.' })),
                      isrc: Type.Optional(Type.String({ description: 'ISRC code.' })),
                      key_signature: Type.Optional(Type.String({ description: 'Key signature.' })),
                      kind: Type.Optional(Type.String({ description: 'Type of object (track).' })),
                      label_name: Type.Optional(Type.String({ description: 'Label user name.' })),
                      license: Type.Optional(Type.String({ description: 'License' })),
                      permalink_url: Type.Optional(Type.String({ description: 'Permalink URL.' })),
                      playback_count: Type.Optional(
                        Type.Integer({ description: 'Number of plays.' }),
                      ),
                      purchase_title: Type.Optional(
                        Type.String({ description: 'Purchase title.' }),
                      ),
                      purchase_url: Type.Optional(Type.String({ description: 'Purchase URL.' })),
                      release: Type.Optional(Type.String({ description: 'Release.' })),
                      release_day: Type.Optional(Type.Integer({ description: 'Day of release.' })),
                      release_month: Type.Optional(
                        Type.Integer({ description: 'Month of release.' }),
                      ),
                      release_year: Type.Optional(
                        Type.Integer({ description: 'Year of release.' }),
                      ),
                      sharing: Type.Optional(
                        Type.String({ description: 'Type of sharing (public/private).' }),
                      ),
                      stream_url: Type.Optional(Type.String({ description: 'URL to stream.' })),
                      streamable: Type.Optional(Type.Boolean({ description: 'Is streamable.' })),
                      tag_list: Type.Optional(Type.String({ description: 'Tags.' })),
                      title: Type.Optional(Type.String({ description: 'Track title.' })),
                      uri: Type.Optional(Type.String({ description: 'Track URI.' })),
                      user: Type.Optional(MetaUserSchema),
                      user_favorite: Type.Optional(
                        Type.Boolean({ description: "Is user's favourite." }),
                      ),
                      user_playback_count: Type.Optional(
                        Type.Integer({ description: 'Number of plays by a user.' }),
                      ),
                      waveform_url: Type.Optional(Type.String({ description: 'Waveform URL.' })),
                    },
                    { description: 'Soundcloud Track object.' },
                  ),
                  { description: 'List of tracks.' },
                ),
              ),
              type: Type.Optional(Type.String({ description: 'Playlist type.' })),
              uri: Type.Optional(Type.String({ description: 'Playlist URI.' })),
              user: Type.Optional(MetaUserSchema),
              user_id: Type.Optional(Type.Integer({ description: 'User identifier.' })),
            },
            { description: 'Soundcloud Playlist Object' },
          ),
        ),
      ),
    },
  },
  description: 'Success',
}
export const MetaUserResponse = {
  content: {
    'application/json; charset=utf-8': {
      examples: { default: { $ref: '#/components/examples/UserOf' } },
      schema: resolver(toStandardSchemaV1(MetaUserSchema)),
    },
  },
  description: 'Success',
}
export const MetaUsersResponse = {
  content: {
    'application/json; charset=utf-8': {
      examples: { default: { $ref: '#/components/examples/MetaUsers' } },
      schema: resolver(toStandardSchemaV1(MetaUsersSchema)),
    },
  },
  description: 'Success',
}
export const NotFoundResponse = {
  content: {
    'application/json': {
      examples: { default: { $ref: '#/components/examples/NotFound' } },
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
    },
  },
  description: 'Not Found',
}
export const PlaylistResponse = {
  content: {
    'application/json; charset=utf-8': {
      examples: { default: { $ref: '#/components/examples/Playlist' } },
      schema: resolver(toStandardSchemaV1(PlaylistSchema)),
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
      schema: resolver(toStandardSchemaV1(Type.Union([PlaylistsSchema, PlaylistsArraySchema]))),
    },
  },
  description: 'Success',
}
export const PlaylistsArrayResponse = {
  content: {
    'application/json; charset=utf-8': {
      examples: { default: { $ref: '#/components/examples/PlaylistsArray' } },
      schema: resolver(toStandardSchemaV1(PlaylistsArraySchema)),
    },
  },
  description: 'Success',
}
export const StreamsResponse = {
  content: {
    'application/json; charset=utf-8': {
      examples: { default: { $ref: '#/components/examples/Streams' } },
      schema: resolver(toStandardSchemaV1(StreamsSchema)),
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
      schema: resolver(toStandardSchemaV1(TooManyRequestsSchema)),
    },
  },
  description: 'Too Many Requests',
}
export const TrackResponse = {
  content: {
    'application/json; charset=utf-8': {
      examples: { default: { $ref: '#/components/examples/Track' } },
      schema: resolver(toStandardSchemaV1(TrackSchema)),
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
      schema: resolver(toStandardSchemaV1(Type.Union([TracksSchema, TracksListSchema]))),
    },
  },
  description: 'Success',
}
export const TracksListResponse = {
  content: {
    'application/json; charset=utf-8': {
      examples: { default: { $ref: '#/components/examples/TracksList' } },
      schema: resolver(toStandardSchemaV1(TracksListSchema)),
    },
  },
  description: 'Success',
}
export const UnauthorizedResponse = {
  content: {
    'application/json; charset=utf-8': {
      examples: { default: { $ref: '#/components/examples/Unauthorized' } },
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
    },
  },
  description: 'Unauthorized',
}
export const UnprocessableEntityResponse = {
  content: {
    'application/json': {
      examples: { default: { $ref: '#/components/examples/UnprocessableEntity' } },
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
    },
  },
  description: 'Unprocessable Entity',
}
export const UserResponse = {
  content: {
    'application/json; charset=utf-8': {
      examples: { default: { $ref: '#/components/examples/User' } },
      schema: resolver(toStandardSchemaV1(UserSchema)),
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
      schema: resolver(toStandardSchemaV1(Type.Union([UsersSchema, UsersListSchema]))),
    },
  },
  description: 'Success',
}
export const UsersListResponse = {
  content: {
    'application/json; charset=utf-8': {
      examples: { default: { $ref: '#/components/examples/UsersList' } },
      schema: resolver(toStandardSchemaV1(UsersListSchema)),
    },
  },
  description: 'Success',
}
export const WebProfilesResponse = {
  content: {
    'application/json; charset=utf-8': {
      examples: { default: { $ref: '#/components/examples/WebProfiles' } },
      schema: resolver(toStandardSchemaV1(WebProfilesSchema)),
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
