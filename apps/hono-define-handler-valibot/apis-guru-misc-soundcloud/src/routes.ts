import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const MetaUserSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        avatar_url: v.pipe(v.string(), v.description('URL to a JPEG image')),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('profile creation datetime'),
        ),
        id: v.pipe(v.pipe(v.number(), v.integer()), v.description('unique identifier')),
        kind: v.pipe(v.string(), v.description('kind of resource')),
        last_modified: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('last modified datetime'),
        ),
        permalink: v.pipe(v.string(), v.description('permalink of the resource')),
        permalink_url: v.pipe(v.string(), v.description('URL to the SoundCloud.com page')),
        uri: v.pipe(v.string(), v.description('API resource URL')),
        username: v.pipe(v.string(), v.description('username')),
      }),
    ),
  ),
  v.description('SoundCloud User object.'),
)

export type MetaUser = v.InferOutput<typeof MetaUserSchema>

export const TrackSchema = v.pipe(
  v.partial(
    v.object({
      access: v.pipe(
        v.nullable(v.picklist(['playable', 'preview', 'blocked'])),
        v.description(
          'Level of access the user (logged in or anonymous) has to the track.\n  * `playable` - user is allowed to listen to a full track.\n  * `preview` - user is allowed to preview a track, meaning a snippet is available\n  * `blocked` - user can only see the metadata of a track, no streaming is possible\n',
        ),
      ),
      artwork_url: v.pipe(v.string(), v.description('URL to a JPEG image.')),
      available_country_codes: v.pipe(
        v.string(),
        v.description('List of countries where track is available.'),
      ),
      bpm: v.pipe(v.pipe(v.number(), v.integer()), v.description('Tempo.')),
      comment_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of comments.')),
      commentable: v.pipe(v.boolean(), v.description('Is commentable.')),
      created_at: v.pipe(v.string(), v.description('Created timestamp.')),
      description: v.pipe(v.string(), v.description('Track description.')),
      download_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('NUmber of downloads.'),
      ),
      download_url: v.pipe(v.string(), v.description('URL to download a track.')),
      downloadable: v.pipe(v.string(), v.description('Is downloadable.')),
      duration: v.pipe(v.pipe(v.number(), v.integer()), v.description('Track duration.')),
      embeddable_by: v.pipe(
        v.string(),
        v.description('Embeddable by.'),
        v.metadata({ deprecated: true }),
      ),
      favoritings_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of favoritings.'),
      ),
      genre: v.pipe(v.string(), v.description('Genre')),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Track identifier.')),
      isrc: v.pipe(v.string(), v.description('ISRC code.')),
      key_signature: v.pipe(v.string(), v.description('Key signature.')),
      kind: v.pipe(v.string(), v.description('Type of object (track).')),
      label_name: v.pipe(v.string(), v.description('Label user name.')),
      license: v.pipe(v.string(), v.description('License')),
      permalink_url: v.pipe(v.string(), v.description('Permalink URL.')),
      playback_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of plays.')),
      purchase_title: v.pipe(v.string(), v.description('Purchase title.')),
      purchase_url: v.pipe(v.string(), v.description('Purchase URL.')),
      release: v.pipe(v.string(), v.description('Release.')),
      release_day: v.pipe(v.pipe(v.number(), v.integer()), v.description('Day of release.')),
      release_month: v.pipe(v.pipe(v.number(), v.integer()), v.description('Month of release.')),
      release_year: v.pipe(v.pipe(v.number(), v.integer()), v.description('Year of release.')),
      reposts_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of reposts.')),
      secret_uri: v.pipe(v.string(), v.description('Secret URL.')),
      sharing: v.pipe(v.string(), v.description('Type of sharing (public/private).')),
      stream_url: v.pipe(v.string(), v.description('URL to stream.')),
      streamable: v.pipe(v.boolean(), v.description('Is streamable.')),
      tag_list: v.pipe(v.string(), v.description('Tags.')),
      title: v.pipe(v.string(), v.description('Track title.')),
      uri: v.pipe(v.string(), v.description('Track URI.')),
      user: v.pipe(MetaUserSchema, v.description('User who uploaded a track')),
      user_favorite: v.pipe(v.boolean(), v.description("Is user's favourite.")),
      user_playback_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of plays by a user.'),
      ),
      waveform_url: v.pipe(v.string(), v.description('Waveform URL.')),
    }),
  ),
  v.description('Soundcloud Track object.'),
)

export type Track = v.InferOutput<typeof TrackSchema>

export const PlaylistSchema = v.pipe(
  v.partial(
    v.object({
      artwork_url: v.pipe(v.string(), v.description('URL to a JPEG image.')),
      created_at: v.pipe(v.string(), v.description('Created timestamp.')),
      description: v.pipe(v.string(), v.description('Playlist description.')),
      downloadable: v.pipe(v.boolean(), v.description('is downloadable.')),
      duration: v.pipe(v.pipe(v.number(), v.integer()), v.description('Playlist duration.')),
      ean: v.pipe(v.string(), v.description('European Article Number.')),
      embeddable_by: v.pipe(v.string(), v.description('Embeddable by.')),
      genre: v.pipe(v.string(), v.description('Playlist genre.')),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Playlist identifier.')),
      kind: v.pipe(v.string(), v.description('Type of Soundcloud object (playlist).')),
      label: MetaUserSchema,
      label_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Label user identifier.')),
      label_name: v.pipe(v.string(), v.description('Label name.')),
      last_modified: v.pipe(v.string(), v.description('Last modified timestamp.')),
      license: v.pipe(v.string(), v.description('License.')),
      likes_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Count of playlist likes.'),
      ),
      permalink: v.pipe(v.string(), v.description('Playlist permalink.')),
      permalink_url: v.pipe(v.string(), v.description('Playlist permalink URL.')),
      playlist_type: v.pipe(v.string(), v.description('Type of playlist.')),
      purchase_title: v.pipe(v.string(), v.description('Purchase title.')),
      purchase_url: v.pipe(v.string(), v.description('Purchase URL.')),
      release: v.pipe(v.string(), v.description('Release.')),
      release_day: v.pipe(v.pipe(v.number(), v.integer()), v.description('Day of release.')),
      release_month: v.pipe(v.pipe(v.number(), v.integer()), v.description('Month of release.')),
      release_year: v.pipe(v.pipe(v.number(), v.integer()), v.description('Year of release.')),
      sharing: v.pipe(v.string(), v.description('Type of sharing (private/public).')),
      streamable: v.pipe(v.boolean(), v.description('Is streamable.')),
      tag_list: v.pipe(v.string(), v.description('Tags.')),
      tags: v.pipe(v.nullable(v.string()), v.description('Tags.')),
      title: v.pipe(v.string(), v.description('Playlist title.')),
      track_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Count of tracks.')),
      tracks: v.pipe(v.array(TrackSchema), v.description('List of tracks.')),
      tracks_uri: v.pipe(v.nullable(v.string()), v.description('tracks URI.')),
      type: v.pipe(v.string(), v.description('Playlist type.')),
      uri: v.pipe(v.string(), v.description('Playlist URI.')),
      user: MetaUserSchema,
      user_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('User identifier.')),
    }),
  ),
  v.description('Soundcloud Playlist Object'),
)

export type Playlist = v.InferOutput<typeof PlaylistSchema>

export const ActivitiesSchema = v.pipe(
  v.partial(
    v.object({
      collection: v.array(
        v.partial(
          v.object({
            created_at: v.pipe(v.string(), v.description('Created timestamp.')),
            origin: v.pipe(v.union([TrackSchema, PlaylistSchema]), v.description('Origin.')),
            type: v.pipe(v.string(), v.description('Type of activity (track).')),
          }),
        ),
      ),
      future_href: v.string(),
      next_href: v.string(),
    }),
  ),
  v.description("User's activities."),
)

export type Activities = v.InferOutput<typeof ActivitiesSchema>

export const AuthorizationCodeSchema = v.partial(
  v.object({
    authorization_code: v.pipe(v.string(), v.description('Authorization code')),
    client_id: v.pipe(v.string(), v.description('Client ID')),
    client_secret: v.pipe(v.string(), v.description('Client secret')),
    grant_type: v.picklist(['authorization_code', 'client_credentials']),
    redirect_uri: v.pipe(v.string(), v.description('Redirect URI')),
  }),
)

export type AuthorizationCode = v.InferOutput<typeof AuthorizationCodeSchema>

export const CommentSchema = v.pipe(
  v.partial(
    v.object({
      body: v.pipe(v.string(), v.description('Comment body.')),
      created_at: v.pipe(v.string(), v.description('Created timestamp.')),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Identifier.')),
      kind: v.pipe(v.string(), v.description('Kind (comment).')),
      timestamp: v.pipe(v.string(), v.description('Timestamp.')),
      track_id: v.pipe(v.pipe(v.number(), v.integer()), v.description("Track's identifier.")),
      uri: v.pipe(v.string(), v.description("Comment's URL.")),
      user: v.pipe(
        v.partial(
          v.object({
            avatar_url: v.pipe(v.string(), v.description('URL to a JPEG image.')),
            followers_count: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('number of followers.'),
            ),
            followings_count: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('number of followed users.'),
            ),
            id: v.pipe(v.pipe(v.number(), v.integer()), v.description('unique identifier')),
            kind: v.pipe(v.string(), v.description('kind of resource.')),
            last_modified: v.pipe(v.string(), v.description('last modified timestamp.')),
            permalink: v.pipe(v.string(), v.description('permalink of the resource.')),
            permalink_url: v.pipe(v.string(), v.description('URL to the SoundCloud.com page.')),
            reposts_count: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('number of reposts from user'),
            ),
            uri: v.pipe(v.string(), v.description('API resource URL.')),
            username: v.pipe(v.string(), v.description('username')),
          }),
        ),
        v.description('SoundCloud User object'),
      ),
      user_id: v.pipe(v.pipe(v.number(), v.integer()), v.description("User's identifier.")),
    }),
  ),
  v.description("User's Comment"),
)

export type Comment = v.InferOutput<typeof CommentSchema>

export const CommentsSchema = v.partial(
  v.object({ collection: v.array(CommentSchema), next_href: v.nullable(v.string()) }),
)

export type Comments = v.InferOutput<typeof CommentsSchema>

export const CommentsListSchema = v.pipe(v.array(CommentSchema), v.metadata({ deprecated: true }))

export type CommentsList = v.InferOutput<typeof CommentsListSchema>

export const CompleteUserSchema = v.pipe(
  v.partial(
    v.object({
      avatar_url: v.pipe(v.string(), v.description('URL to a JPEG image.')),
      city: v.pipe(v.string(), v.description('city.')),
      country: v.pipe(v.string(), v.description('country.')),
      description: v.pipe(v.string(), v.description('description.')),
      discogs_name: v.pipe(v.string(), v.description('discogs name.')),
      first_name: v.pipe(v.string(), v.description('first name.')),
      followers_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('number of followers.'),
      ),
      followings_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('number of followed users.'),
      ),
      full_name: v.pipe(v.string(), v.description('first and last name.')),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('unique identifier')),
      kind: v.pipe(v.string(), v.description('kind of resource.')),
      last_modified: v.pipe(v.string(), v.description('last modified timestamp.')),
      last_name: v.pipe(v.string(), v.description('last name.')),
      locale: v.pipe(v.string(), v.description('locale.')),
      myspace_name: v.pipe(
        v.string(),
        v.description('myspace name'),
        v.metadata({ deprecated: true }),
      ),
      permalink: v.pipe(v.string(), v.description('permalink of the resource.')),
      permalink_url: v.pipe(v.string(), v.description('URL to the SoundCloud.com page.')),
      plan: v.pipe(v.string(), v.description('subscription plan of the user.')),
      playlist_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('number of public playlists.'),
      ),
      primary_email_confirmed: v.pipe(v.boolean(), v.description('boolean if email is confirmed.')),
      private_playlists_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('number of private playlists.'),
      ),
      private_tracks_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('number of private tracks.'),
      ),
      public_favorites_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('number of favorited public tracks'),
      ),
      quota: v.pipe(
        v.partial(
          v.object({
            unlimited_upload_quota: v.pipe(v.boolean(), v.description('unlimited upload quota.')),
            upload_seconds_used: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('upload seconds used.'),
            ),
          }),
        ),
        v.description("user's upload quota"),
      ),
      reposts_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('number of reposts from user'),
      ),
      subscriptions: v.pipe(
        v.any(),
        v.description('a list subscriptions associated with the user'),
      ),
      track_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('number of public tracks.'),
      ),
      uri: v.pipe(v.string(), v.description('API resource URL.')),
      username: v.pipe(v.string(), v.description('username')),
      website: v.pipe(v.string(), v.description('a URL to the website.')),
      website_title: v.pipe(v.string(), v.description('a custom title for the website.')),
    }),
  ),
  v.description('SoundCloud Complete User object'),
)

export type CompleteUser = v.InferOutput<typeof CompleteUserSchema>

export const ConnectionSchema = v.partial(
  v.object({
    created_at: v.pipe(v.string(), v.description('Created timestamp.')),
    display_name: v.pipe(v.string(), v.description('Full Name.')),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Unique identifier')),
    kind: v.pipe(v.string(), v.description('Kind of resource.')),
    post_favorite: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
    post_publish: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
    service: v.pipe(v.string(), v.description('Service.')),
    type: v.pipe(v.string(), v.description('Type.')),
    uri: v.pipe(v.string(), v.description('The external link URI.')),
  }),
)

export type Connection = v.InferOutput<typeof ConnectionSchema>

export const ConnectionsSchema = v.array(ConnectionSchema)

export type Connections = v.InferOutput<typeof ConnectionsSchema>

export const CreateUpdatePlaylistRequestSchema = v.partial(
  v.object({
    playlist: v.partial(
      v.object({
        description: v.pipe(v.string(), v.description('Description of the playlist')),
        sharing: v.pipe(v.picklist(['public', 'private']), v.description('public or private')),
        title: v.pipe(v.string(), v.description('Title of the playlist')),
        tracks: v.pipe(
          v.array(v.object({ id: v.pipe(v.string(), v.description('SoundCloud track id')) })),
          v.description('List of tracks to add to playlist'),
        ),
      }),
    ),
  }),
)

export type CreateUpdatePlaylistRequest = v.InferOutput<typeof CreateUpdatePlaylistRequestSchema>

export const ErrorSchema = v.partial(
  v.object({
    code: v.pipe(v.number(), v.integer()),
    error: v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true })),
    errors: v.pipe(v.array(v.any()), v.metadata({ deprecated: true })),
    link: v.string(),
    message: v.string(),
    status: v.pipe(v.string(), v.metadata({ deprecated: true })),
  }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const FoundSchema = v.partial(
  v.object({
    location: v.pipe(v.string(), v.description('Location URL of the resource.')),
    status: v.pipe(v.string(), v.description('Status code.')),
  }),
)

export type Found = v.InferOutput<typeof FoundSchema>

export const MetaUsersSchema = v.partial(
  v.object({ collection: v.array(MetaUserSchema), next_href: v.string() }),
)

export type MetaUsers = v.InferOutput<typeof MetaUsersSchema>

export const PasswordSchema = v.pipe(
  v.partial(
    v.object({
      client_id: v.pipe(v.string(), v.description('Client ID')),
      client_secret: v.pipe(v.string(), v.description('Client secret')),
      grant_type: v.literal('password'),
      password: v.pipe(v.string(), v.description('User password')),
      redirect_uri: v.pipe(v.string(), v.description('Redirect URI')),
      user_name: v.pipe(v.string(), v.description('User name')),
    }),
  ),
  v.metadata({ deprecated: true }),
)

export type Password = v.InferOutput<typeof PasswordSchema>

export const PlaylistsSchema = v.partial(
  v.object({ collection: v.array(PlaylistSchema), next_href: v.string() }),
)

export type Playlists = v.InferOutput<typeof PlaylistsSchema>

export const PlaylistsArraySchema = v.pipe(
  v.array(PlaylistSchema),
  v.metadata({ deprecated: true }),
)

export type PlaylistsArray = v.InferOutput<typeof PlaylistsArraySchema>

export const RefreshTokenSchema = v.partial(
  v.object({
    client_id: v.pipe(v.string(), v.description('Client ID')),
    client_secret: v.pipe(v.string(), v.description('Client secret')),
    grant_type: v.literal('refresh_token'),
    redirect_uri: v.pipe(v.string(), v.description('Redirect URI')),
    refresh_token: v.pipe(v.string(), v.description('Refresh token')),
  }),
)

export type RefreshToken = v.InferOutput<typeof RefreshTokenSchema>

export const StreamsSchema = v.partial(
  v.object({
    hls_mp3_128_url: v.string(),
    hls_opus_64_url: v.string(),
    http_mp3_128_url: v.string(),
    preview_mp3_128_url: v.string(),
  }),
)

export type Streams = v.InferOutput<typeof StreamsSchema>

export const TooManyRequestsSchema = v.intersect([
  ErrorSchema,
  v.partial(v.object({ spam_warning_urn: v.string() })),
])

export type TooManyRequests = v.InferOutput<typeof TooManyRequestsSchema>

export const TrackDataRequestSchema = v.object({
  'track[artwork_data]': v.optional(v.file()),
  'track[asset_data]': v.optional(v.file()),
  'track[commentable]': v.optional(v.boolean(), true),
  'track[description]': v.optional(v.string()),
  'track[downloadable]': v.optional(v.boolean(), true),
  'track[embeddable_by]': v.optional(
    v.pipe(
      v.picklist(['all', 'me', 'none']),
      v.description('who can embed this track "all", "me", or "none"'),
    ),
  ),
  'track[genre]': v.optional(v.string()),
  'track[isrc]': v.optional(v.string()),
  'track[label_name]': v.optional(v.string()),
  'track[license]': v.optional(
    v.pipe(
      v.picklist([
        'no-rights-reserved',
        'all-rights-reserved',
        'cc-by',
        'cc-by-nc',
        'cc-by-nd',
        'cc-by-sa',
        'cc-by-nc-nd',
        'cc-by-nc-sa',
      ]),
      v.description(
        'Possible values: no-rights-reserved, all-rights-reserved, cc-by, cc-by-nc, cc-by-nd, cc-by-sa, cc-by-nc-nd, cc-by-nc-sa',
      ),
    ),
  ),
  'track[permalink]': v.optional(v.string()),
  'track[purchase_url]': v.optional(v.string()),
  'track[release]': v.optional(v.string()),
  'track[release_date]': v.optional(
    v.pipe(v.string(), v.description('string, formatted as yyyy-mm-dd, representing release date')),
  ),
  'track[sharing]': v.optional(v.picklist(['public', 'private']), 'public'),
  'track[streamable]': v.optional(v.boolean(), true),
  'track[tag_list]': v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The tag_list property contains a list of tags separated by spaces. Multiword tags are quoted in double quotes. We also support machine tags that follow the pattern NAMESPACE:KEY=VALUE. For example: geo:lat=43.555 camel:size=medium “machine:tag=with space” Machine tags are not revealed to the user on the track pages.',
      ),
    ),
  ),
  'track[title]': v.optional(v.string()),
})

export type TrackDataRequest = v.InferOutput<typeof TrackDataRequestSchema>

export const TrackMetadataRequestSchema = v.partial(
  v.object({
    track: v.object({
      commentable: v.optional(v.boolean(), true),
      description: v.optional(v.string()),
      downloadable: v.optional(v.boolean(), true),
      embeddable_by: v.optional(
        v.pipe(
          v.picklist(['all', 'me', 'none']),
          v.description('who can embed this track "all", "me", or "none"'),
        ),
      ),
      genre: v.optional(v.string()),
      isrc: v.optional(v.string()),
      label_name: v.optional(v.string()),
      license: v.optional(
        v.pipe(
          v.picklist([
            'no-rights-reserved',
            'all-rights-reserved',
            'cc-by',
            'cc-by-nc',
            'cc-by-nd',
            'cc-by-sa',
            'cc-by-nc-nd',
            'cc-by-nc-sa',
          ]),
          v.description(
            'Possible values: no-rights-reserved, all-rights-reserved, cc-by, cc-by-nc, cc-by-nd, cc-by-sa, cc-by-nc-nd, cc-by-nc-sa',
          ),
        ),
      ),
      permalink: v.optional(v.string()),
      purchase_url: v.optional(v.string()),
      release: v.optional(v.string()),
      release_date: v.optional(
        v.pipe(
          v.string(),
          v.description('string, formatted as yyyy-mm-dd, representing release date'),
        ),
      ),
      sharing: v.optional(v.picklist(['public', 'private']), 'public'),
      streamable: v.optional(v.boolean(), true),
      tag_list: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The tag_list property contains a list of tags separated by spaces. Multiword tags are quoted in double quotes. We also support machine tags that follow the pattern NAMESPACE:KEY=VALUE. For example: geo:lat=43.555 camel:size=medium “machine:tag=with space” Machine tags are not revealed to the user on the track pages.',
          ),
        ),
      ),
      title: v.optional(v.string()),
    }),
  }),
)

export type TrackMetadataRequest = v.InferOutput<typeof TrackMetadataRequestSchema>

export const TracksSchema = v.partial(
  v.object({ collection: v.array(TrackSchema), next_href: v.string() }),
)

export type Tracks = v.InferOutput<typeof TracksSchema>

export const TracksListSchema = v.pipe(v.array(TrackSchema), v.metadata({ deprecated: true }))

export type TracksList = v.InferOutput<typeof TracksListSchema>

export const UserSchema = v.pipe(
  v.partial(
    v.object({
      avatar_url: v.pipe(v.string(), v.description('URL to a JPEG image')),
      city: v.pipe(v.string(), v.description('city')),
      country: v.pipe(v.string(), v.description('country')),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('profile creation datetime'),
      ),
      description: v.pipe(v.string(), v.description('description')),
      discogs_name: v.pipe(v.string(), v.description('discogs name')),
      first_name: v.pipe(v.string(), v.description('first name')),
      followers_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('number of followers'),
      ),
      followings_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('number of followed users'),
      ),
      full_name: v.pipe(v.string(), v.description('first and last name')),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('unique identifier')),
      kind: v.pipe(v.string(), v.description('kind of resource')),
      last_modified: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('last modified datetime'),
      ),
      last_name: v.pipe(v.string(), v.description('last name')),
      myspace_name: v.pipe(
        v.string(),
        v.description('myspace name'),
        v.metadata({ deprecated: true }),
      ),
      permalink: v.pipe(v.string(), v.description('permalink of the resource')),
      permalink_url: v.pipe(v.string(), v.description('URL to the SoundCloud.com page')),
      plan: v.pipe(v.string(), v.description('subscription plan of the user')),
      playlist_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('number of public playlists'),
      ),
      public_favorites_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('number of favorited public tracks'),
      ),
      reposts_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('number of reposts from user'),
      ),
      subscriptions: v.pipe(
        v.any(),
        v.description('a list subscriptions associated with the user'),
        v.metadata({ deprecated: true }),
      ),
      track_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('number of public tracks'),
      ),
      uri: v.pipe(v.string(), v.description('API resource URL')),
      username: v.pipe(v.string(), v.description('username')),
      website: v.pipe(v.string(), v.description('a URL to the website')),
      website_title: v.pipe(v.string(), v.description('a custom title for the website')),
    }),
  ),
  v.description('SoundCloud User object'),
)

export type User = v.InferOutput<typeof UserSchema>

export const UsersSchema = v.partial(
  v.object({ collection: v.array(UserSchema), next_href: v.string() }),
)

export type Users = v.InferOutput<typeof UsersSchema>

export const UsersListSchema = v.pipe(
  v.array(
    v.pipe(
      v.partial(
        v.object({
          avatar_url: v.pipe(v.string(), v.description('URL to a JPEG image')),
          city: v.pipe(v.string(), v.description('city')),
          country: v.pipe(v.string(), v.description('country')),
          description: v.pipe(v.string(), v.description('description')),
          discogs_name: v.pipe(v.string(), v.description('discogs name')),
          first_name: v.pipe(v.string(), v.description('first name')),
          followers_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('number of followers'),
          ),
          followings_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('number of followed users'),
          ),
          full_name: v.pipe(v.string(), v.description('first and last name')),
          id: v.pipe(v.pipe(v.number(), v.integer()), v.description('unique identifier')),
          kind: v.pipe(v.string(), v.description('kind of resource')),
          last_modified: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('last modified datetime'),
          ),
          last_name: v.pipe(v.string(), v.description('last name')),
          myspace_name: v.pipe(
            v.string(),
            v.description('myspace name'),
            v.metadata({ deprecated: true }),
          ),
          permalink: v.pipe(v.string(), v.description('permalink of the resource')),
          permalink_url: v.pipe(v.string(), v.description('URL to the SoundCloud.com page')),
          plan: v.pipe(v.string(), v.description('subscription plan of the user')),
          playlist_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('number of public playlists'),
          ),
          public_favorites_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('number of favorited public tracks'),
          ),
          reposts_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('number of reposts from user'),
          ),
          subscriptions: v.pipe(
            v.any(),
            v.description('a list subscriptions associated with the user'),
            v.metadata({ deprecated: true }),
          ),
          track_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('number of public tracks'),
          ),
          uri: v.pipe(v.string(), v.description('API resource URL')),
          username: v.pipe(v.string(), v.description('username')),
          website: v.pipe(v.string(), v.description('a URL to the website')),
          website_title: v.pipe(v.string(), v.description('a custom title for the website')),
        }),
      ),
      v.description('SoundCloud User object'),
    ),
  ),
  v.metadata({ deprecated: true }),
)

export type UsersList = v.InferOutput<typeof UsersListSchema>

export const WebProfilesSchema = v.pipe(
  v.array(
    v.partial(
      v.object({
        created_at: v.pipe(
          v.string(),
          v.description('Timestamp of when the link was added to the profile.'),
        ),
        id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Id')),
        kind: v.pipe(v.string(), v.description('Kind')),
        service: v.pipe(v.string(), v.description('Service or platform')),
        title: v.pipe(v.string(), v.description("Link's title")),
        url: v.pipe(v.string(), v.description('URL of the external link')),
        username: v.pipe(v.string(), v.description('Username extracted from the external link')),
      }),
    ),
  ),
  v.description("User's links added to their profile"),
)

export type WebProfiles = v.InferOutput<typeof WebProfilesSchema>

export const AccessParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.picklist(['playable', 'preview', 'blocked'])),
)
export const BpmParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
    const out = Object.entries(input).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
      const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
      return name === undefined ? acc : { ...acc, [name]: value }
    }, {})
    return Object.keys(out).length > 0 ? out : input
  }),
  v.partial(
    v.object({
      from: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Return tracks with at least this bpm value'),
        v.metadata({ examples: [123] }),
      ),
      to: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Return tracks with at most this bpm value'),
        v.metadata({ examples: [456] }),
      ),
    }),
  ),
)
export const ClientIdParamsSchema = v.string()
export const CommentIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const ConnectionIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const CreatedAtParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
    const out = Object.entries(input).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
      const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
      return name === undefined ? acc : { ...acc, [name]: value }
    }, {})
    return Object.keys(out).length > 0 ? out : input
  }),
  v.partial(
    v.object({
      from: v.pipe(
        v.string(),
        v.description('(yyyy-mm-dd hh:mm:ss) return tracks created at this date or later'),
        v.metadata({ examples: ['2020-12-24T00:00:00.000Z'] }),
      ),
      to: v.pipe(
        v.string(),
        v.description('(yyyy-mm-dd hh:mm:ss) return tracks created at this date or earlier'),
        v.metadata({ examples: ['2020-12-26T00:00:00.000Z'] }),
      ),
    }),
  ),
)
export const DurationParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
    const out = Object.entries(input).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
      const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
      return name === undefined ? acc : { ...acc, [name]: value }
    }, {})
    return Object.keys(out).length > 0 ? out : input
  }),
  v.partial(
    v.object({
      from: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Return tracks with at least this duration value'),
        v.metadata({ examples: [123456] }),
      ),
      to: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Return tracks with at most this duration value'),
        v.metadata({ examples: [456789] }),
      ),
    }),
  ),
)
export const FakePlaylistIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const FollowerIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const FollowingIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const GenresParamsSchema = v.string()
export const IdsParamsSchema = v.string()
export const LimitParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(200),
    ),
    '50',
  ),
  v.metadata({ default: 50 }),
)
export const LinkedPartitioningParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const OffsetParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    '0',
  ),
  v.metadata({ default: 0 }),
)
export const PlaylistIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const QParamsSchema = v.string()
export const RedirectUriParamsSchema = v.string()
export const RepostPlaylistIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const ResponseTypeParamsSchema = v.picklist(['code', 'token', 'code_and_token'])
export const ScopeParamsSchema = v.string()
export const SecretTokenParamsSchema = v.string()
export const StateParamsSchema = v.string()
export const TagParamsSchema = v.string()
export const TagsParamsSchema = v.string()
export const TestTrackIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const TrackIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const UrlParamsSchema = v.string()
export const UserIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const UserIdToFollowParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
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
      schema: v.union([CommentsSchema, CommentsListSchema]),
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
  content: { 'application/json; charset=utf-8': { schema: v.string() } },
  description: 'Found',
}
export const LegacyPlaylistResponse = {
  content: {
    'application/json; charset=utf-8': {
      schema: v.pipe(
        v.partial(
          v.object({
            artwork_url: v.pipe(v.string(), v.description('URL to a JPEG image.')),
            created_at: v.pipe(v.string(), v.description('Created timestamp.')),
            description: v.pipe(v.string(), v.description('Playlist description.')),
            downloadable: v.pipe(v.boolean(), v.description('is downloadable.')),
            duration: v.pipe(v.pipe(v.number(), v.integer()), v.description('Playlist duration.')),
            ean: v.pipe(v.string(), v.description('European Article Number.')),
            embeddable_by: v.pipe(v.string(), v.description('Embeddable by.')),
            genre: v.pipe(v.string(), v.description('Playlist genre.')),
            id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Playlist identifier.')),
            kind: v.pipe(v.string(), v.description('Type of Soundcloud object (playlist).')),
            label_id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Label user identifier.'),
            ),
            label_name: v.pipe(v.string(), v.description('Label name.')),
            last_modified: v.pipe(v.string(), v.description('Last modified timestamp.')),
            license: v.pipe(v.string(), v.description('License.')),
            permalink: v.pipe(v.string(), v.description('Playlist permalink.')),
            permalink_url: v.pipe(v.string(), v.description('Playlist permalink URL.')),
            playlist_type: v.pipe(v.string(), v.description('Type of playlist.')),
            purchase_title: v.pipe(v.string(), v.description('Purchase title.')),
            purchase_url: v.pipe(v.string(), v.description('Purchase URL.')),
            release: v.pipe(v.string(), v.description('Release.')),
            release_day: v.pipe(v.pipe(v.number(), v.integer()), v.description('Day of release.')),
            release_month: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Month of release.'),
            ),
            release_year: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Year of release.'),
            ),
            sharing: v.pipe(v.string(), v.description('Type of sharing (private/public).')),
            streamable: v.pipe(v.boolean(), v.description('Is streamable.')),
            tag_list: v.pipe(v.string(), v.description('Tags.')),
            title: v.pipe(v.string(), v.description('Playlist title.')),
            track_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Count of tracks.')),
            tracks: v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.object({
                      artwork_url: v.pipe(v.string(), v.description('URL to a JPEG image.')),
                      bpm: v.pipe(v.pipe(v.number(), v.integer()), v.description('Tempo.')),
                      comment_count: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Number of comments.'),
                      ),
                      commentable: v.pipe(v.boolean(), v.description('Is commentable.')),
                      created_at: v.pipe(v.string(), v.description('Created timestamp.')),
                      description: v.pipe(v.string(), v.description('Track description.')),
                      download_count: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('NUmber of downloads.'),
                      ),
                      downloadable: v.pipe(v.string(), v.description('Is downloadable.')),
                      duration: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Track duration.'),
                      ),
                      embeddable_by: v.pipe(
                        v.string(),
                        v.description('Embeddable by.'),
                        v.metadata({ deprecated: true }),
                      ),
                      favoritings_count: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Number of favoritings.'),
                      ),
                      genre: v.pipe(v.string(), v.description('Genre')),
                      id: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Track identifier.'),
                      ),
                      isrc: v.pipe(v.string(), v.description('ISRC code.')),
                      key_signature: v.pipe(v.string(), v.description('Key signature.')),
                      kind: v.pipe(v.string(), v.description('Type of object (track).')),
                      label_name: v.pipe(v.string(), v.description('Label user name.')),
                      license: v.pipe(v.string(), v.description('License')),
                      permalink_url: v.pipe(v.string(), v.description('Permalink URL.')),
                      playback_count: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Number of plays.'),
                      ),
                      purchase_title: v.pipe(v.string(), v.description('Purchase title.')),
                      purchase_url: v.pipe(v.string(), v.description('Purchase URL.')),
                      release: v.pipe(v.string(), v.description('Release.')),
                      release_day: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Day of release.'),
                      ),
                      release_month: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Month of release.'),
                      ),
                      release_year: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Year of release.'),
                      ),
                      sharing: v.pipe(
                        v.string(),
                        v.description('Type of sharing (public/private).'),
                      ),
                      stream_url: v.pipe(v.string(), v.description('URL to stream.')),
                      streamable: v.pipe(v.boolean(), v.description('Is streamable.')),
                      tag_list: v.pipe(v.string(), v.description('Tags.')),
                      title: v.pipe(v.string(), v.description('Track title.')),
                      uri: v.pipe(v.string(), v.description('Track URI.')),
                      user: v.pipe(MetaUserSchema, v.description('User who uploaded a track')),
                      user_favorite: v.pipe(v.boolean(), v.description("Is user's favourite.")),
                      user_playback_count: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Number of plays by a user.'),
                      ),
                      waveform_url: v.pipe(v.string(), v.description('Waveform URL.')),
                    }),
                  ),
                  v.description('Soundcloud Track object.'),
                ),
              ),
              v.description('List of tracks.'),
            ),
            type: v.pipe(v.string(), v.description('Playlist type.')),
            uri: v.pipe(v.string(), v.description('Playlist URI.')),
            user: MetaUserSchema,
            user_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('User identifier.')),
          }),
        ),
        v.description('Soundcloud Playlist Object'),
      ),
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
      schema: v.union([PlaylistsSchema, PlaylistsArraySchema]),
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
      schema: v.union([TracksSchema, TracksListSchema]),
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
      schema: v.union([UsersSchema, UsersListSchema]),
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
  query: v.object({
    client_id: v.string(),
    redirect_uri: v.string(),
    response_type: v.picklist(['code', 'token', 'code_and_token']),
    scope: v.string(),
    state: v.optional(v.string()),
  }),
})

export const postLikesPlaylistsPlaylistIdHandler = defineHandler({
  param: v.object({
    playlist_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const deleteLikesPlaylistsPlaylistIdHandler = defineHandler({
  param: v.object({
    playlist_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const postLikesTracksTrackIdHandler = defineHandler({
  param: v.object({
    track_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const deleteLikesTracksTrackIdHandler = defineHandler({
  param: v.object({
    track_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getMeHandler = defineHandler({})

export const getMeActivitiesHandler = defineHandler({
  query: v.object({
    access: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['playable', 'preview', 'blocked'])),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
})

export const getMeActivitiesAllOwnHandler = defineHandler({
  query: v.object({
    access: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['playable', 'preview', 'blocked'])),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
})

export const getMeActivitiesTracksHandler = defineHandler({
  query: v.object({
    access: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['playable', 'preview', 'blocked'])),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
})

export const getMeConnectionsHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
})

export const getMeConnectionsConnectionIdHandler = defineHandler({
  param: v.object({
    connection_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getMeFavoritesIdsHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
})

export const getMeFollowersHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
})

export const getMeFollowersFollowerIdHandler = defineHandler({
  param: v.object({
    follower_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getMeFollowingsHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
})

export const getMeFollowingsTracksHandler = defineHandler({
  query: v.object({
    access: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['playable', 'preview', 'blocked'])),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
})

export const getMeFollowingsUserIdHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const putMeFollowingsUserIdHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const deleteMeFollowingsUserIdHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getMeLikesTracksHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    linked_partitioning: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
})

export const getMePlaylistsHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
})

export const getMePlaylistsPlaylistIdHandler = defineHandler({
  param: v.object({
    playlist_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getMeTracksHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    linked_partitioning: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
})

export const getMeTracksTrackIdHandler = defineHandler({
  param: v.object({
    track_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const postOauth2TokenHandler = defineHandler({
  form: v.union([AuthorizationCodeSchema, RefreshTokenSchema, PasswordSchema]),
})

export const getPlaylistsHandler = defineHandler({
  query: v.object({
    q: v.string(),
    access: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['playable', 'preview', 'blocked'])),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    linked_partitioning: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
})

export const postPlaylistsHandler = defineHandler({ json: CreateUpdatePlaylistRequestSchema })

export const getPlaylistsPlaylistIdHandler = defineHandler({
  param: v.object({
    playlist_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      secret_token: v.string(),
      access: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['playable', 'preview', 'blocked'])),
      ),
    }),
  ),
})

export const putPlaylistsPlaylistIdHandler = defineHandler({
  param: v.object({
    playlist_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: CreateUpdatePlaylistRequestSchema,
})

export const deletePlaylistsPlaylistIdHandler = defineHandler({
  param: v.object({
    playlist_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getPlaylistsPlaylistIdRepostersHandler = defineHandler({
  param: v.object({
    playlist_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
})

export const getPlaylistsPlaylistIdTracksHandler = defineHandler({
  param: v.object({
    playlist_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      secret_token: v.string(),
      access: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['playable', 'preview', 'blocked'])),
      ),
      linked_partitioning: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const postRepostsPlaylistsPlaylistIdHandler = defineHandler({
  param: v.object({
    playlist_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const deleteRepostsPlaylistsPlaylistIdHandler = defineHandler({
  param: v.object({
    playlist_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const postRepostsTracksTrackIdHandler = defineHandler({
  param: v.object({
    track_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const deleteRepostsTracksTrackIdHandler = defineHandler({
  param: v.object({
    track_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getResolveHandler = defineHandler({ query: v.object({ url: v.string() }) })

export const getTracksHandler = defineHandler({
  query: v.object({
    q: v.string(),
    ids: v.optional(v.string()),
    genres: v.optional(v.string()),
    tags: v.optional(v.string()),
    bpm: v.optional(
      v.partial(
        v.object({
          from: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Return tracks with at least this bpm value'),
            v.metadata({ examples: [123] }),
          ),
          to: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Return tracks with at most this bpm value'),
            v.metadata({ examples: [456] }),
          ),
        }),
      ),
    ),
    duration: v.optional(
      v.partial(
        v.object({
          from: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Return tracks with at least this duration value'),
            v.metadata({ examples: [123456] }),
          ),
          to: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Return tracks with at most this duration value'),
            v.metadata({ examples: [456789] }),
          ),
        }),
      ),
    ),
    created_at: v.optional(
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description('(yyyy-mm-dd hh:mm:ss) return tracks created at this date or later'),
            v.metadata({ examples: ['2020-12-24T00:00:00.000Z'] }),
          ),
          to: v.pipe(
            v.string(),
            v.description('(yyyy-mm-dd hh:mm:ss) return tracks created at this date or earlier'),
            v.metadata({ examples: ['2020-12-26T00:00:00.000Z'] }),
          ),
        }),
      ),
    ),
    access: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['playable', 'preview', 'blocked'])),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    linked_partitioning: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
})

export const postTracksHandler = defineHandler({
  form: v.object({
    'track[artwork_data]': v.optional(v.file()),
    'track[asset_data]': v.file(),
    'track[commentable]': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    'track[description]': v.optional(v.string()),
    'track[downloadable]': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    'track[embeddable_by]': v.optional(
      v.pipe(
        v.picklist(['all', 'me', 'none']),
        v.description('who can embed this track "all", "me", or "none"'),
      ),
    ),
    'track[genre]': v.optional(v.string()),
    'track[isrc]': v.optional(v.string()),
    'track[label_name]': v.optional(v.string()),
    'track[license]': v.optional(
      v.pipe(
        v.picklist([
          'no-rights-reserved',
          'all-rights-reserved',
          'cc-by',
          'cc-by-nc',
          'cc-by-nd',
          'cc-by-sa',
          'cc-by-nc-nd',
          'cc-by-nc-sa',
        ]),
        v.description(
          'Possible values: no-rights-reserved, all-rights-reserved, cc-by, cc-by-nc, cc-by-nd, cc-by-sa, cc-by-nc-nd, cc-by-nc-sa',
        ),
      ),
    ),
    'track[permalink]': v.optional(v.string()),
    'track[purchase_url]': v.optional(v.string()),
    'track[release]': v.optional(v.string()),
    'track[release_date]': v.optional(
      v.pipe(
        v.string(),
        v.description('string, formatted as yyyy-mm-dd, representing release date'),
      ),
    ),
    'track[sharing]': v.optional(v.picklist(['public', 'private']), 'public'),
    'track[streamable]': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    'track[tag_list]': v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The tag_list property contains a list of tags separated by spaces. Multiword tags are quoted in double quotes. We also support machine tags that follow the pattern NAMESPACE:KEY=VALUE. For example: geo:lat=43.555 camel:size=medium “machine:tag=with space” Machine tags are not revealed to the user on the track pages.',
        ),
      ),
    ),
    'track[title]': v.string(),
  }),
})

export const getTracksTrackIdHandler = defineHandler({
  param: v.object({
    track_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(v.object({ secret_token: v.string() })),
})

export const putTracksTrackIdHandler = defineHandler({
  param: v.object({
    track_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  form: v.object({
    'track[artwork_data]': v.optional(v.file()),
    'track[asset_data]': v.optional(v.file()),
    'track[commentable]': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    'track[description]': v.optional(v.string()),
    'track[downloadable]': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    'track[embeddable_by]': v.optional(
      v.pipe(
        v.picklist(['all', 'me', 'none']),
        v.description('who can embed this track "all", "me", or "none"'),
      ),
    ),
    'track[genre]': v.optional(v.string()),
    'track[isrc]': v.optional(v.string()),
    'track[label_name]': v.optional(v.string()),
    'track[license]': v.optional(
      v.pipe(
        v.picklist([
          'no-rights-reserved',
          'all-rights-reserved',
          'cc-by',
          'cc-by-nc',
          'cc-by-nd',
          'cc-by-sa',
          'cc-by-nc-nd',
          'cc-by-nc-sa',
        ]),
        v.description(
          'Possible values: no-rights-reserved, all-rights-reserved, cc-by, cc-by-nc, cc-by-nd, cc-by-sa, cc-by-nc-nd, cc-by-nc-sa',
        ),
      ),
    ),
    'track[permalink]': v.optional(v.string()),
    'track[purchase_url]': v.optional(v.string()),
    'track[release]': v.optional(v.string()),
    'track[release_date]': v.optional(
      v.pipe(
        v.string(),
        v.description('string, formatted as yyyy-mm-dd, representing release date'),
      ),
    ),
    'track[sharing]': v.optional(v.picklist(['public', 'private']), 'public'),
    'track[streamable]': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    'track[tag_list]': v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The tag_list property contains a list of tags separated by spaces. Multiword tags are quoted in double quotes. We also support machine tags that follow the pattern NAMESPACE:KEY=VALUE. For example: geo:lat=43.555 camel:size=medium “machine:tag=with space” Machine tags are not revealed to the user on the track pages.',
        ),
      ),
    ),
    'track[title]': v.optional(v.string()),
  }),
  json: TrackMetadataRequestSchema,
})

export const deleteTracksTrackIdHandler = defineHandler({
  param: v.object({
    track_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getTracksTrackIdCommentsHandler = defineHandler({
  param: v.object({
    track_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    linked_partitioning: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
})

export const postTracksTrackIdCommentsHandler = defineHandler({
  param: v.object({
    track_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getTracksTrackIdFavoritersHandler = defineHandler({
  param: v.object({
    track_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
})

export const getTracksTrackIdRelatedHandler = defineHandler({
  param: v.object({
    track_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    access: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['playable', 'preview', 'blocked'])),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    linked_partitioning: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
})

export const getTracksTrackIdRepostersHandler = defineHandler({
  param: v.object({
    track_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
})

export const getTracksTrackIdStreamsHandler = defineHandler({
  param: v.object({
    track_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(v.object({ secret_token: v.string() })),
})

export const getUsersHandler = defineHandler({
  query: v.object({
    q: v.string(),
    ids: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    linked_partitioning: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
})

export const getUsersUserIdHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getUsersUserIdCommentsHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
})

export const getUsersUserIdFavoritesHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    linked_partitioning: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
})

export const getUsersUserIdFollowersHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
})

export const getUsersUserIdFollowingsHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
})

export const getUsersUserIdFollowingsFollowingIdHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    following_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getUsersUserIdLikesTracksHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    access: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['playable', 'preview', 'blocked'])),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    linked_partitioning: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
})

export const getUsersUserIdPlaylistsHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    access: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['playable', 'preview', 'blocked'])),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    linked_partitioning: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
})

export const getUsersUserIdTracksHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    access: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['playable', 'preview', 'blocked'])),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    linked_partitioning: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
})

export const getUsersUserIdWebProfilesHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
})
