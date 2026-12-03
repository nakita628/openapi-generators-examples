import { t } from 'elysia'

export const MetaUserSchema = t.Union([
  t.Object(
    {
      avatar_url: t.Optional(t.String({ description: 'URL to a JPEG image' })),
      created_at: t.Optional(t.Date({ description: 'profile creation datetime' })),
      id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'unique identifier' })),
      kind: t.Optional(t.String({ description: 'kind of resource' })),
      last_modified: t.Optional(t.Date({ description: 'last modified datetime' })),
      permalink: t.Optional(t.String({ description: 'permalink of the resource' })),
      permalink_url: t.Optional(t.String({ description: 'URL to the SoundCloud.com page' })),
      uri: t.Optional(t.String({ description: 'API resource URL' })),
      username: t.Optional(t.String({ description: 'username' })),
    },
    { description: 'SoundCloud User object.' },
  ),
  t.Null(),
])

export const TrackSchema = t.Object(
  {
    access: t.Optional(
      t.Union([
        t.Union([t.Literal('playable'), t.Literal('preview'), t.Literal('blocked'), t.Null()], {
          description:
            'Level of access the user (logged in or anonymous) has to the track.\n  * `playable` - user is allowed to listen to a full track.\n  * `preview` - user is allowed to preview a track, meaning a snippet is available\n  * `blocked` - user can only see the metadata of a track, no streaming is possible\n',
        }),
        t.Null(),
      ]),
    ),
    artwork_url: t.Optional(t.String({ description: 'URL to a JPEG image.' })),
    available_country_codes: t.Optional(
      t.String({ description: 'List of countries where track is available.' }),
    ),
    bpm: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Tempo.' })),
    comment_count: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of comments.' }),
    ),
    commentable: t.Optional(t.Boolean({ description: 'Is commentable.' })),
    created_at: t.Optional(t.String({ description: 'Created timestamp.' })),
    description: t.Optional(t.String({ description: 'Track description.' })),
    download_count: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'NUmber of downloads.' }),
    ),
    download_url: t.Optional(t.String({ description: 'URL to download a track.' })),
    downloadable: t.Optional(t.String({ description: 'Is downloadable.' })),
    duration: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Track duration.' })),
    embeddable_by: t.Optional(t.String({ description: 'Embeddable by.', deprecated: true })),
    favoritings_count: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of favoritings.' }),
    ),
    genre: t.Optional(t.String({ description: 'Genre' })),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Track identifier.' })),
    isrc: t.Optional(t.String({ description: 'ISRC code.' })),
    key_signature: t.Optional(t.String({ description: 'Key signature.' })),
    kind: t.Optional(t.String({ description: 'Type of object (track).' })),
    label_name: t.Optional(t.String({ description: 'Label user name.' })),
    license: t.Optional(t.String({ description: 'License' })),
    permalink_url: t.Optional(t.String({ description: 'Permalink URL.' })),
    playback_count: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of plays.' }),
    ),
    purchase_title: t.Optional(t.String({ description: 'Purchase title.' })),
    purchase_url: t.Optional(t.String({ description: 'Purchase URL.' })),
    release: t.Optional(t.String({ description: 'Release.' })),
    release_day: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Day of release.' }),
    ),
    release_month: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Month of release.' }),
    ),
    release_year: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Year of release.' }),
    ),
    reposts_count: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of reposts.' }),
    ),
    secret_uri: t.Optional(t.String({ description: 'Secret URL.' })),
    sharing: t.Optional(t.String({ description: 'Type of sharing (public/private).' })),
    stream_url: t.Optional(t.String({ description: 'URL to stream.' })),
    streamable: t.Optional(t.Boolean({ description: 'Is streamable.' })),
    tag_list: t.Optional(t.String({ description: 'Tags.' })),
    title: t.Optional(t.String({ description: 'Track title.' })),
    uri: t.Optional(t.String({ description: 'Track URI.' })),
    user: t.Optional(MetaUserSchema),
    user_favorite: t.Optional(t.Boolean({ description: "Is user's favourite." })),
    user_playback_count: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of plays by a user.' }),
    ),
    waveform_url: t.Optional(t.String({ description: 'Waveform URL.' })),
  },
  { description: 'Soundcloud Track object.' },
)

export const PlaylistSchema = t.Object(
  {
    artwork_url: t.Optional(t.String({ description: 'URL to a JPEG image.' })),
    created_at: t.Optional(t.String({ description: 'Created timestamp.' })),
    description: t.Optional(t.String({ description: 'Playlist description.' })),
    downloadable: t.Optional(t.Boolean({ description: 'is downloadable.' })),
    duration: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Playlist duration.' }),
    ),
    ean: t.Optional(t.String({ description: 'European Article Number.' })),
    embeddable_by: t.Optional(t.String({ description: 'Embeddable by.' })),
    genre: t.Optional(t.String({ description: 'Playlist genre.' })),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Playlist identifier.' })),
    kind: t.Optional(t.String({ description: 'Type of Soundcloud object (playlist).' })),
    label: t.Optional(MetaUserSchema),
    label_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Label user identifier.' }),
    ),
    label_name: t.Optional(t.String({ description: 'Label name.' })),
    last_modified: t.Optional(t.String({ description: 'Last modified timestamp.' })),
    license: t.Optional(t.String({ description: 'License.' })),
    likes_count: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Count of playlist likes.' }),
    ),
    permalink: t.Optional(t.String({ description: 'Playlist permalink.' })),
    permalink_url: t.Optional(t.String({ description: 'Playlist permalink URL.' })),
    playlist_type: t.Optional(t.String({ description: 'Type of playlist.' })),
    purchase_title: t.Optional(t.String({ description: 'Purchase title.' })),
    purchase_url: t.Optional(t.String({ description: 'Purchase URL.' })),
    release: t.Optional(t.String({ description: 'Release.' })),
    release_day: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Day of release.' }),
    ),
    release_month: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Month of release.' }),
    ),
    release_year: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Year of release.' }),
    ),
    sharing: t.Optional(t.String({ description: 'Type of sharing (private/public).' })),
    streamable: t.Optional(t.Boolean({ description: 'Is streamable.' })),
    tag_list: t.Optional(t.String({ description: 'Tags.' })),
    tags: t.Optional(t.Union([t.String({ description: 'Tags.' }), t.Null()])),
    title: t.Optional(t.String({ description: 'Playlist title.' })),
    track_count: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Count of tracks.' }),
    ),
    tracks: t.Optional(t.Array(TrackSchema, { description: 'List of tracks.' })),
    tracks_uri: t.Optional(t.Union([t.String({ description: 'tracks URI.' }), t.Null()])),
    type: t.Optional(t.String({ description: 'Playlist type.' })),
    uri: t.Optional(t.String({ description: 'Playlist URI.' })),
    user: t.Optional(MetaUserSchema),
    user_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'User identifier.' })),
  },
  { description: 'Soundcloud Playlist Object' },
)

export const ActivitiesSchema = t.Object(
  {
    collection: t.Optional(
      t.Array(
        t.Object({
          created_at: t.Optional(t.String({ description: 'Created timestamp.' })),
          origin: t.Optional(t.Union([TrackSchema, PlaylistSchema], { description: 'Origin.' })),
          type: t.Optional(t.String({ description: 'Type of activity (track).' })),
        }),
      ),
    ),
    future_href: t.Optional(t.String()),
    next_href: t.Optional(t.String()),
  },
  { description: "User's activities." },
)

export const AuthorizationCodeSchema = t.Object({
  authorization_code: t.Optional(t.String({ description: 'Authorization code' })),
  client_id: t.Optional(t.String({ description: 'Client ID' })),
  client_secret: t.Optional(t.String({ description: 'Client secret' })),
  grant_type: t.Optional(
    t.UnionEnum(['authorization_code', 'client_credentials'], { default: undefined }),
  ),
  redirect_uri: t.Optional(t.String({ description: 'Redirect URI' })),
})

export const CommentSchema = t.Object(
  {
    body: t.Optional(t.String({ description: 'Comment body.' })),
    created_at: t.Optional(t.String({ description: 'Created timestamp.' })),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Identifier.' })),
    kind: t.Optional(t.String({ description: 'Kind (comment).' })),
    timestamp: t.Optional(t.String({ description: 'Timestamp.' })),
    track_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: "Track's identifier." }),
    ),
    uri: t.Optional(t.String({ description: "Comment's URL." })),
    user: t.Optional(
      t.Object(
        {
          avatar_url: t.Optional(t.String({ description: 'URL to a JPEG image.' })),
          followers_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'number of followers.' }),
          ),
          followings_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'number of followed users.' }),
          ),
          id: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'unique identifier' }),
          ),
          kind: t.Optional(t.String({ description: 'kind of resource.' })),
          last_modified: t.Optional(t.String({ description: 'last modified timestamp.' })),
          permalink: t.Optional(t.String({ description: 'permalink of the resource.' })),
          permalink_url: t.Optional(t.String({ description: 'URL to the SoundCloud.com page.' })),
          reposts_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'number of reposts from user' }),
          ),
          uri: t.Optional(t.String({ description: 'API resource URL.' })),
          username: t.Optional(t.String({ description: 'username' })),
        },
        { description: 'SoundCloud User object' },
      ),
    ),
    user_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: "User's identifier." }),
    ),
  },
  { description: "User's Comment" },
)

export const CommentsSchema = t.Object({
  collection: t.Optional(t.Array(CommentSchema)),
  next_href: t.Optional(t.Union([t.String(), t.Null()])),
})

export const CommentsListSchema = t.Array(CommentSchema, { deprecated: true })

export const CompleteUserSchema = t.Object(
  {
    avatar_url: t.Optional(t.String({ description: 'URL to a JPEG image.' })),
    city: t.Optional(t.String({ description: 'city.' })),
    country: t.Optional(t.String({ description: 'country.' })),
    description: t.Optional(t.String({ description: 'description.' })),
    discogs_name: t.Optional(t.String({ description: 'discogs name.' })),
    first_name: t.Optional(t.String({ description: 'first name.' })),
    followers_count: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'number of followers.' }),
    ),
    followings_count: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'number of followed users.' }),
    ),
    full_name: t.Optional(t.String({ description: 'first and last name.' })),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'unique identifier' })),
    kind: t.Optional(t.String({ description: 'kind of resource.' })),
    last_modified: t.Optional(t.String({ description: 'last modified timestamp.' })),
    last_name: t.Optional(t.String({ description: 'last name.' })),
    locale: t.Optional(t.String({ description: 'locale.' })),
    myspace_name: t.Optional(t.String({ description: 'myspace name', deprecated: true })),
    permalink: t.Optional(t.String({ description: 'permalink of the resource.' })),
    permalink_url: t.Optional(t.String({ description: 'URL to the SoundCloud.com page.' })),
    plan: t.Optional(t.String({ description: 'subscription plan of the user.' })),
    playlist_count: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'number of public playlists.' }),
    ),
    primary_email_confirmed: t.Optional(
      t.Boolean({ description: 'boolean if email is confirmed.' }),
    ),
    private_playlists_count: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'number of private playlists.' }),
    ),
    private_tracks_count: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'number of private tracks.' }),
    ),
    public_favorites_count: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'number of favorited public tracks' }),
    ),
    quota: t.Optional(
      t.Object(
        {
          unlimited_upload_quota: t.Optional(t.Boolean({ description: 'unlimited upload quota.' })),
          upload_seconds_used: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'upload seconds used.' }),
          ),
        },
        { description: "user's upload quota" },
      ),
    ),
    reposts_count: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'number of reposts from user' }),
    ),
    subscriptions: t.Optional(
      t.Array(
        t.Object(
          {
            product: t.Optional(
              t.Object(
                {
                  id: t.Optional(t.String({ description: 'subscription id instance.' })),
                  name: t.Optional(t.String({ description: 'subscription name instance.' })),
                },
                { description: 'product' },
              ),
            ),
            recurring: t.Optional(
              t.Boolean({ description: 'if the subscription is recurring or not' }),
            ),
          },
          { description: 'subscription' },
        ),
        { description: 'a list subscriptions associated with the user' },
      ),
    ),
    track_count: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'number of public tracks.' }),
    ),
    uri: t.Optional(t.String({ description: 'API resource URL.' })),
    username: t.Optional(t.String({ description: 'username' })),
    website: t.Optional(t.String({ description: 'a URL to the website.' })),
    website_title: t.Optional(t.String({ description: 'a custom title for the website.' })),
  },
  { description: 'SoundCloud Complete User object' },
)

export const ConnectionSchema = t.Object({
  created_at: t.Optional(t.String({ description: 'Created timestamp.' })),
  display_name: t.Optional(t.String({ description: 'Full Name.' })),
  id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Unique identifier' })),
  kind: t.Optional(t.String({ description: 'Kind of resource.' })),
  post_favorite: t.Optional(t.Boolean({ deprecated: true })),
  post_publish: t.Optional(t.Boolean({ deprecated: true })),
  service: t.Optional(t.String({ description: 'Service.' })),
  type: t.Optional(t.String({ description: 'Type.' })),
  uri: t.Optional(t.String({ description: 'The external link URI.' })),
})

export const ConnectionsSchema = t.Array(ConnectionSchema)

export const CreateUpdatePlaylistRequestSchema = t.Object({
  playlist: t.Optional(
    t.Object({
      description: t.Optional(t.String({ description: 'Description of the playlist' })),
      sharing: t.Optional(
        t.UnionEnum(['public', 'private'], {
          description: 'public or private',
          default: undefined,
        }),
      ),
      title: t.Optional(t.String({ description: 'Title of the playlist' })),
      tracks: t.Optional(
        t.Array(t.Object({ id: t.String({ description: 'SoundCloud track id' }) }), {
          description: 'List of tracks to add to playlist',
        }),
      ),
    }),
  ),
})

export const ErrorSchema = t.Object({
  code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  error: t.Optional(t.Union([t.String({ deprecated: true }), t.Null()])),
  errors: t.Optional(t.Array(t.Unknown(), { deprecated: true })),
  link: t.Optional(t.String()),
  message: t.Optional(t.String()),
  status: t.Optional(t.String({ deprecated: true })),
})

export const FoundSchema = t.Object({
  location: t.Optional(t.String({ description: 'Location URL of the resource.' })),
  status: t.Optional(t.String({ description: 'Status code.' })),
})

export const MetaUsersSchema = t.Object({
  collection: t.Optional(t.Array(MetaUserSchema)),
  next_href: t.Optional(t.String()),
})

export const PasswordSchema = t.Object(
  {
    client_id: t.Optional(t.String({ description: 'Client ID' })),
    client_secret: t.Optional(t.String({ description: 'Client secret' })),
    grant_type: t.Optional(t.Literal('password')),
    password: t.Optional(t.String({ description: 'User password' })),
    redirect_uri: t.Optional(t.String({ description: 'Redirect URI' })),
    user_name: t.Optional(t.String({ description: 'User name' })),
  },
  { deprecated: true },
)

export const PlaylistsSchema = t.Object({
  collection: t.Optional(t.Array(PlaylistSchema)),
  next_href: t.Optional(t.String()),
})

export const PlaylistsArraySchema = t.Array(PlaylistSchema, { deprecated: true })

export const RefreshTokenSchema = t.Object({
  client_id: t.Optional(t.String({ description: 'Client ID' })),
  client_secret: t.Optional(t.String({ description: 'Client secret' })),
  grant_type: t.Optional(t.Literal('refresh_token')),
  redirect_uri: t.Optional(t.String({ description: 'Redirect URI' })),
  refresh_token: t.Optional(t.String({ description: 'Refresh token' })),
})

export const StreamsSchema = t.Object({
  hls_mp3_128_url: t.Optional(t.String()),
  hls_opus_64_url: t.Optional(t.String()),
  http_mp3_128_url: t.Optional(t.String()),
  preview_mp3_128_url: t.Optional(t.String()),
})

export const TooManyRequestsSchema = t.Intersect([
  ErrorSchema,
  t.Object({ spam_warning_urn: t.Optional(t.String()) }),
])

export const TrackDataRequestSchema = t.Object({
  'track[artwork_data]': t.Optional(t.File({ title: 'Only for uploading, for PRO users' })),
  'track[asset_data]': t.Optional(t.File({ title: 'Only for uploading' })),
  'track[commentable]': t.Optional(t.Boolean({ default: true })),
  'track[description]': t.Optional(t.String()),
  'track[downloadable]': t.Optional(t.Boolean({ default: true })),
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
  'track[streamable]': t.Optional(t.Boolean({ default: true })),
  'track[tag_list]': t.Optional(
    t.String({
      description:
        'The tag_list property contains a list of tags separated by spaces. Multiword tags are quoted in double quotes. We also support machine tags that follow the pattern NAMESPACE:KEY=VALUE. For example: geo:lat=43.555 camel:size=medium “machine:tag=with space” Machine tags are not revealed to the user on the track pages.',
    }),
  ),
  'track[title]': t.Optional(t.String()),
})

export const TrackMetadataRequestSchema = t.Object({
  track: t.Optional(
    t.Object({
      commentable: t.Optional(t.Boolean({ default: true })),
      description: t.Optional(t.String()),
      downloadable: t.Optional(t.Boolean({ default: true })),
      embeddable_by: t.Optional(
        t.UnionEnum(['all', 'me', 'none'], {
          description: 'who can embed this track "all", "me", or "none"',
          default: undefined,
        }),
      ),
      genre: t.Optional(t.String()),
      isrc: t.Optional(t.String()),
      label_name: t.Optional(t.String()),
      license: t.Optional(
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
      permalink: t.Optional(t.String()),
      purchase_url: t.Optional(t.String()),
      release: t.Optional(t.String()),
      release_date: t.Optional(
        t.String({
          title: 'write only!',
          description: 'string, formatted as yyyy-mm-dd, representing release date',
        }),
      ),
      sharing: t.Optional(t.UnionEnum(['public', 'private'], { default: 'public' })),
      streamable: t.Optional(t.Boolean({ default: true })),
      tag_list: t.Optional(
        t.String({
          description:
            'The tag_list property contains a list of tags separated by spaces. Multiword tags are quoted in double quotes. We also support machine tags that follow the pattern NAMESPACE:KEY=VALUE. For example: geo:lat=43.555 camel:size=medium “machine:tag=with space” Machine tags are not revealed to the user on the track pages.',
        }),
      ),
      title: t.Optional(t.String()),
    }),
  ),
})

export const TracksSchema = t.Object({
  collection: t.Optional(t.Array(TrackSchema)),
  next_href: t.Optional(t.String()),
})

export const TracksListSchema = t.Array(TrackSchema, { deprecated: true })

export const UserSchema = t.Object(
  {
    avatar_url: t.Optional(t.String({ description: 'URL to a JPEG image' })),
    city: t.Optional(t.String({ description: 'city' })),
    country: t.Optional(t.String({ description: 'country' })),
    created_at: t.Optional(t.Date({ description: 'profile creation datetime' })),
    description: t.Optional(t.String({ description: 'description' })),
    discogs_name: t.Optional(t.String({ description: 'discogs name' })),
    first_name: t.Optional(t.String({ description: 'first name' })),
    followers_count: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'number of followers' }),
    ),
    followings_count: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'number of followed users' }),
    ),
    full_name: t.Optional(t.String({ description: 'first and last name' })),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'unique identifier' })),
    kind: t.Optional(t.String({ description: 'kind of resource' })),
    last_modified: t.Optional(t.Date({ description: 'last modified datetime' })),
    last_name: t.Optional(t.String({ description: 'last name' })),
    myspace_name: t.Optional(t.String({ description: 'myspace name', deprecated: true })),
    permalink: t.Optional(t.String({ description: 'permalink of the resource' })),
    permalink_url: t.Optional(t.String({ description: 'URL to the SoundCloud.com page' })),
    plan: t.Optional(t.String({ description: 'subscription plan of the user' })),
    playlist_count: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'number of public playlists' }),
    ),
    public_favorites_count: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'number of favorited public tracks' }),
    ),
    reposts_count: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'number of reposts from user' }),
    ),
    subscriptions: t.Optional(
      t.Array(
        t.Object(
          {
            product: t.Optional(
              t.Object(
                {
                  id: t.Optional(t.String({ description: 'subscription id instance.' })),
                  name: t.Optional(t.String({ description: 'subscription name instance.' })),
                },
                { description: 'product' },
              ),
            ),
            recurring: t.Optional(
              t.Boolean({ description: 'if the subscription is recurring or not' }),
            ),
          },
          { description: 'subscription' },
        ),
        { description: 'a list subscriptions associated with the user', deprecated: true },
      ),
    ),
    track_count: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'number of public tracks' }),
    ),
    uri: t.Optional(t.String({ description: 'API resource URL' })),
    username: t.Optional(t.String({ description: 'username' })),
    website: t.Optional(t.String({ description: 'a URL to the website' })),
    website_title: t.Optional(t.String({ description: 'a custom title for the website' })),
  },
  { description: 'SoundCloud User object' },
)

export const UsersSchema = t.Object({
  collection: t.Optional(t.Array(UserSchema)),
  next_href: t.Optional(t.String()),
})

export const UsersListSchema = t.Array(
  t.Object(
    {
      avatar_url: t.Optional(t.String({ description: 'URL to a JPEG image' })),
      city: t.Optional(t.String({ description: 'city' })),
      country: t.Optional(t.String({ description: 'country' })),
      description: t.Optional(t.String({ description: 'description' })),
      discogs_name: t.Optional(t.String({ description: 'discogs name' })),
      first_name: t.Optional(t.String({ description: 'first name' })),
      followers_count: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'number of followers' }),
      ),
      followings_count: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'number of followed users' }),
      ),
      full_name: t.Optional(t.String({ description: 'first and last name' })),
      id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'unique identifier' })),
      kind: t.Optional(t.String({ description: 'kind of resource' })),
      last_modified: t.Optional(t.Date({ description: 'last modified datetime' })),
      last_name: t.Optional(t.String({ description: 'last name' })),
      myspace_name: t.Optional(t.String({ description: 'myspace name', deprecated: true })),
      permalink: t.Optional(t.String({ description: 'permalink of the resource' })),
      permalink_url: t.Optional(t.String({ description: 'URL to the SoundCloud.com page' })),
      plan: t.Optional(t.String({ description: 'subscription plan of the user' })),
      playlist_count: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'number of public playlists' }),
      ),
      public_favorites_count: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'number of favorited public tracks' }),
      ),
      reposts_count: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'number of reposts from user' }),
      ),
      subscriptions: t.Optional(
        t.Array(
          t.Object(
            {
              product: t.Optional(
                t.Object(
                  {
                    id: t.Optional(t.String({ description: 'subscription id instance.' })),
                    name: t.Optional(t.String({ description: 'subscription name instance.' })),
                  },
                  { description: 'product' },
                ),
              ),
              recurring: t.Optional(
                t.Boolean({ description: 'if the subscription is recurring or not' }),
              ),
            },
            { description: 'subscription' },
          ),
          { description: 'a list subscriptions associated with the user', deprecated: true },
        ),
      ),
      track_count: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'number of public tracks' }),
      ),
      uri: t.Optional(t.String({ description: 'API resource URL' })),
      username: t.Optional(t.String({ description: 'username' })),
      website: t.Optional(t.String({ description: 'a URL to the website' })),
      website_title: t.Optional(t.String({ description: 'a custom title for the website' })),
    },
    { description: 'SoundCloud User object' },
  ),
  { deprecated: true },
)

export const WebProfilesSchema = t.Array(
  t.Object({
    created_at: t.Optional(
      t.String({ description: 'Timestamp of when the link was added to the profile.' }),
    ),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Id' })),
    kind: t.Optional(t.String({ description: 'Kind' })),
    service: t.Optional(t.String({ description: 'Service or platform' })),
    title: t.Optional(t.String({ description: "Link's title" })),
    url: t.Optional(t.String({ description: 'URL of the external link' })),
    username: t.Optional(t.String({ description: 'Username extracted from the external link' })),
  }),
  { description: "User's links added to their profile" },
)
