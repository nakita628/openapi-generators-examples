import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const MetaUserSchema = z
  .object({
    avatar_url: z.string().meta({ description: 'URL to a JPEG image' }).exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'profile creation datetime' })
      .exactOptional(),
    id: z.int().meta({ description: 'unique identifier' }).exactOptional(),
    kind: z.string().meta({ description: 'kind of resource' }).exactOptional(),
    last_modified: z.iso
      .datetime({ offset: true })
      .meta({ description: 'last modified datetime' })
      .exactOptional(),
    permalink: z.string().meta({ description: 'permalink of the resource' }).exactOptional(),
    permalink_url: z
      .string()
      .meta({ description: 'URL to the SoundCloud.com page' })
      .exactOptional(),
    uri: z.string().meta({ description: 'API resource URL' }).exactOptional(),
    username: z.string().meta({ description: 'username' }).exactOptional(),
  })
  .nullable()
  .meta({ description: 'SoundCloud User object.' })

export type MetaUser = z.infer<typeof MetaUserSchema>

export const TrackSchema = z
  .object({
    access: z
      .enum(['playable', 'preview', 'blocked'])
      .nullable()
      .meta({
        description:
          'Level of access the user (logged in or anonymous) has to the track.\n  * `playable` - user is allowed to listen to a full track.\n  * `preview` - user is allowed to preview a track, meaning a snippet is available\n  * `blocked` - user can only see the metadata of a track, no streaming is possible\n',
      })
      .exactOptional(),
    artwork_url: z.string().meta({ description: 'URL to a JPEG image.' }).exactOptional(),
    available_country_codes: z
      .string()
      .meta({ description: 'List of countries where track is available.' })
      .exactOptional(),
    bpm: z.int().meta({ description: 'Tempo.' }).exactOptional(),
    comment_count: z.int().meta({ description: 'Number of comments.' }).exactOptional(),
    commentable: z.boolean().meta({ description: 'Is commentable.' }).exactOptional(),
    created_at: z.string().meta({ description: 'Created timestamp.' }).exactOptional(),
    description: z.string().meta({ description: 'Track description.' }).exactOptional(),
    download_count: z.int().meta({ description: 'NUmber of downloads.' }).exactOptional(),
    download_url: z.string().meta({ description: 'URL to download a track.' }).exactOptional(),
    downloadable: z.string().meta({ description: 'Is downloadable.' }).exactOptional(),
    duration: z.int().meta({ description: 'Track duration.' }).exactOptional(),
    embeddable_by: z
      .string()
      .meta({ description: 'Embeddable by.', deprecated: true })
      .exactOptional(),
    favoritings_count: z.int().meta({ description: 'Number of favoritings.' }).exactOptional(),
    genre: z.string().meta({ description: 'Genre' }).exactOptional(),
    id: z.int().meta({ description: 'Track identifier.' }).exactOptional(),
    isrc: z.string().meta({ description: 'ISRC code.' }).exactOptional(),
    key_signature: z.string().meta({ description: 'Key signature.' }).exactOptional(),
    kind: z.string().meta({ description: 'Type of object (track).' }).exactOptional(),
    label_name: z.string().meta({ description: 'Label user name.' }).exactOptional(),
    license: z.string().meta({ description: 'License' }).exactOptional(),
    permalink_url: z.string().meta({ description: 'Permalink URL.' }).exactOptional(),
    playback_count: z.int().meta({ description: 'Number of plays.' }).exactOptional(),
    purchase_title: z.string().meta({ description: 'Purchase title.' }).exactOptional(),
    purchase_url: z.string().meta({ description: 'Purchase URL.' }).exactOptional(),
    release: z.string().meta({ description: 'Release.' }).exactOptional(),
    release_day: z.int().meta({ description: 'Day of release.' }).exactOptional(),
    release_month: z.int().meta({ description: 'Month of release.' }).exactOptional(),
    release_year: z.int().meta({ description: 'Year of release.' }).exactOptional(),
    reposts_count: z.int().meta({ description: 'Number of reposts.' }).exactOptional(),
    secret_uri: z.string().meta({ description: 'Secret URL.' }).exactOptional(),
    sharing: z.string().meta({ description: 'Type of sharing (public/private).' }).exactOptional(),
    stream_url: z.string().meta({ description: 'URL to stream.' }).exactOptional(),
    streamable: z.boolean().meta({ description: 'Is streamable.' }).exactOptional(),
    tag_list: z.string().meta({ description: 'Tags.' }).exactOptional(),
    title: z.string().meta({ description: 'Track title.' }).exactOptional(),
    uri: z.string().meta({ description: 'Track URI.' }).exactOptional(),
    user: MetaUserSchema.meta({ description: 'User who uploaded a track' }).exactOptional(),
    user_favorite: z.boolean().meta({ description: "Is user's favourite." }).exactOptional(),
    user_playback_count: z
      .int()
      .meta({ description: 'Number of plays by a user.' })
      .exactOptional(),
    waveform_url: z.string().meta({ description: 'Waveform URL.' }).exactOptional(),
  })
  .meta({ description: 'Soundcloud Track object.' })

export type Track = z.infer<typeof TrackSchema>

export const PlaylistSchema = z
  .object({
    artwork_url: z.string().meta({ description: 'URL to a JPEG image.' }).exactOptional(),
    created_at: z.string().meta({ description: 'Created timestamp.' }).exactOptional(),
    description: z.string().meta({ description: 'Playlist description.' }).exactOptional(),
    downloadable: z.boolean().meta({ description: 'is downloadable.' }).exactOptional(),
    duration: z.int().meta({ description: 'Playlist duration.' }).exactOptional(),
    ean: z.string().meta({ description: 'European Article Number.' }).exactOptional(),
    embeddable_by: z.string().meta({ description: 'Embeddable by.' }).exactOptional(),
    genre: z.string().meta({ description: 'Playlist genre.' }).exactOptional(),
    id: z.int().meta({ description: 'Playlist identifier.' }).exactOptional(),
    kind: z.string().meta({ description: 'Type of Soundcloud object (playlist).' }).exactOptional(),
    label: MetaUserSchema.exactOptional(),
    label_id: z.int().meta({ description: 'Label user identifier.' }).exactOptional(),
    label_name: z.string().meta({ description: 'Label name.' }).exactOptional(),
    last_modified: z.string().meta({ description: 'Last modified timestamp.' }).exactOptional(),
    license: z.string().meta({ description: 'License.' }).exactOptional(),
    likes_count: z.int().meta({ description: 'Count of playlist likes.' }).exactOptional(),
    permalink: z.string().meta({ description: 'Playlist permalink.' }).exactOptional(),
    permalink_url: z.string().meta({ description: 'Playlist permalink URL.' }).exactOptional(),
    playlist_type: z.string().meta({ description: 'Type of playlist.' }).exactOptional(),
    purchase_title: z.string().meta({ description: 'Purchase title.' }).exactOptional(),
    purchase_url: z.string().meta({ description: 'Purchase URL.' }).exactOptional(),
    release: z.string().meta({ description: 'Release.' }).exactOptional(),
    release_day: z.int().meta({ description: 'Day of release.' }).exactOptional(),
    release_month: z.int().meta({ description: 'Month of release.' }).exactOptional(),
    release_year: z.int().meta({ description: 'Year of release.' }).exactOptional(),
    sharing: z.string().meta({ description: 'Type of sharing (private/public).' }).exactOptional(),
    streamable: z.boolean().meta({ description: 'Is streamable.' }).exactOptional(),
    tag_list: z.string().meta({ description: 'Tags.' }).exactOptional(),
    tags: z.string().nullable().meta({ description: 'Tags.' }).exactOptional(),
    title: z.string().meta({ description: 'Playlist title.' }).exactOptional(),
    track_count: z.int().meta({ description: 'Count of tracks.' }).exactOptional(),
    tracks: z.array(TrackSchema).meta({ description: 'List of tracks.' }).exactOptional(),
    tracks_uri: z.string().nullable().meta({ description: 'tracks URI.' }).exactOptional(),
    type: z.string().meta({ description: 'Playlist type.' }).exactOptional(),
    uri: z.string().meta({ description: 'Playlist URI.' }).exactOptional(),
    user: MetaUserSchema.exactOptional(),
    user_id: z.int().meta({ description: 'User identifier.' }).exactOptional(),
  })
  .meta({ description: 'Soundcloud Playlist Object' })

export type Playlist = z.infer<typeof PlaylistSchema>

export const ActivitiesSchema = z
  .object({
    collection: z
      .array(
        z.object({
          created_at: z.string().meta({ description: 'Created timestamp.' }).exactOptional(),
          origin: z
            .union([TrackSchema, PlaylistSchema])
            .meta({ description: 'Origin.' })
            .exactOptional(),
          type: z.string().meta({ description: 'Type of activity (track).' }).exactOptional(),
        }),
      )
      .exactOptional(),
    future_href: z.string().exactOptional(),
    next_href: z.string().exactOptional(),
  })
  .meta({ description: "User's activities." })

export type Activities = z.infer<typeof ActivitiesSchema>

export const AuthorizationCodeSchema = z.object({
  authorization_code: z.string().meta({ description: 'Authorization code' }).exactOptional(),
  client_id: z.string().meta({ description: 'Client ID' }).exactOptional(),
  client_secret: z.string().meta({ description: 'Client secret' }).exactOptional(),
  grant_type: z.enum(['authorization_code', 'client_credentials']).exactOptional(),
  redirect_uri: z.string().meta({ description: 'Redirect URI' }).exactOptional(),
})

export type AuthorizationCode = z.infer<typeof AuthorizationCodeSchema>

export const CommentSchema = z
  .object({
    body: z.string().meta({ description: 'Comment body.' }).exactOptional(),
    created_at: z.string().meta({ description: 'Created timestamp.' }).exactOptional(),
    id: z.int().meta({ description: 'Identifier.' }).exactOptional(),
    kind: z.string().meta({ description: 'Kind (comment).' }).exactOptional(),
    timestamp: z.string().meta({ description: 'Timestamp.' }).exactOptional(),
    track_id: z.int().meta({ description: "Track's identifier." }).exactOptional(),
    uri: z.string().meta({ description: "Comment's URL." }).exactOptional(),
    user: z
      .object({
        avatar_url: z.string().meta({ description: 'URL to a JPEG image.' }).exactOptional(),
        followers_count: z.int().meta({ description: 'number of followers.' }).exactOptional(),
        followings_count: z
          .int()
          .meta({ description: 'number of followed users.' })
          .exactOptional(),
        id: z.int().meta({ description: 'unique identifier' }).exactOptional(),
        kind: z.string().meta({ description: 'kind of resource.' }).exactOptional(),
        last_modified: z.string().meta({ description: 'last modified timestamp.' }).exactOptional(),
        permalink: z.string().meta({ description: 'permalink of the resource.' }).exactOptional(),
        permalink_url: z
          .string()
          .meta({ description: 'URL to the SoundCloud.com page.' })
          .exactOptional(),
        reposts_count: z.int().meta({ description: 'number of reposts from user' }).exactOptional(),
        uri: z.string().meta({ description: 'API resource URL.' }).exactOptional(),
        username: z.string().meta({ description: 'username' }).exactOptional(),
      })
      .meta({ description: 'SoundCloud User object' })
      .exactOptional(),
    user_id: z.int().meta({ description: "User's identifier." }).exactOptional(),
  })
  .meta({ description: "User's Comment" })

export type Comment = z.infer<typeof CommentSchema>

export const CommentsSchema = z.object({
  collection: z.array(CommentSchema).exactOptional(),
  next_href: z.string().nullable().exactOptional(),
})

export type Comments = z.infer<typeof CommentsSchema>

export const CommentsListSchema = z.array(CommentSchema).meta({ deprecated: true })

export type CommentsList = z.infer<typeof CommentsListSchema>

export const CompleteUserSchema = z
  .object({
    avatar_url: z.string().meta({ description: 'URL to a JPEG image.' }).exactOptional(),
    city: z.string().meta({ description: 'city.' }).exactOptional(),
    country: z.string().meta({ description: 'country.' }).exactOptional(),
    description: z.string().meta({ description: 'description.' }).exactOptional(),
    discogs_name: z.string().meta({ description: 'discogs name.' }).exactOptional(),
    first_name: z.string().meta({ description: 'first name.' }).exactOptional(),
    followers_count: z.int().meta({ description: 'number of followers.' }).exactOptional(),
    followings_count: z.int().meta({ description: 'number of followed users.' }).exactOptional(),
    full_name: z.string().meta({ description: 'first and last name.' }).exactOptional(),
    id: z.int().meta({ description: 'unique identifier' }).exactOptional(),
    kind: z.string().meta({ description: 'kind of resource.' }).exactOptional(),
    last_modified: z.string().meta({ description: 'last modified timestamp.' }).exactOptional(),
    last_name: z.string().meta({ description: 'last name.' }).exactOptional(),
    locale: z.string().meta({ description: 'locale.' }).exactOptional(),
    myspace_name: z
      .string()
      .meta({ description: 'myspace name', deprecated: true })
      .exactOptional(),
    permalink: z.string().meta({ description: 'permalink of the resource.' }).exactOptional(),
    permalink_url: z
      .string()
      .meta({ description: 'URL to the SoundCloud.com page.' })
      .exactOptional(),
    plan: z.string().meta({ description: 'subscription plan of the user.' }).exactOptional(),
    playlist_count: z.int().meta({ description: 'number of public playlists.' }).exactOptional(),
    primary_email_confirmed: z
      .boolean()
      .meta({ description: 'boolean if email is confirmed.' })
      .exactOptional(),
    private_playlists_count: z
      .int()
      .meta({ description: 'number of private playlists.' })
      .exactOptional(),
    private_tracks_count: z
      .int()
      .meta({ description: 'number of private tracks.' })
      .exactOptional(),
    public_favorites_count: z
      .int()
      .meta({ description: 'number of favorited public tracks' })
      .exactOptional(),
    quota: z
      .object({
        unlimited_upload_quota: z
          .boolean()
          .meta({ description: 'unlimited upload quota.' })
          .exactOptional(),
        upload_seconds_used: z.int().meta({ description: 'upload seconds used.' }).exactOptional(),
      })
      .meta({ description: "user's upload quota" })
      .exactOptional(),
    reposts_count: z.int().meta({ description: 'number of reposts from user' }).exactOptional(),
    subscriptions: z
      .any()
      .meta({ description: 'a list subscriptions associated with the user' })
      .exactOptional(),
    track_count: z.int().meta({ description: 'number of public tracks.' }).exactOptional(),
    uri: z.string().meta({ description: 'API resource URL.' }).exactOptional(),
    username: z.string().meta({ description: 'username' }).exactOptional(),
    website: z.string().meta({ description: 'a URL to the website.' }).exactOptional(),
    website_title: z
      .string()
      .meta({ description: 'a custom title for the website.' })
      .exactOptional(),
  })
  .meta({ description: 'SoundCloud Complete User object' })

export type CompleteUser = z.infer<typeof CompleteUserSchema>

export const ConnectionSchema = z.object({
  created_at: z.string().meta({ description: 'Created timestamp.' }).exactOptional(),
  display_name: z.string().meta({ description: 'Full Name.' }).exactOptional(),
  id: z.int().meta({ description: 'Unique identifier' }).exactOptional(),
  kind: z.string().meta({ description: 'Kind of resource.' }).exactOptional(),
  post_favorite: z.boolean().meta({ deprecated: true }).exactOptional(),
  post_publish: z.boolean().meta({ deprecated: true }).exactOptional(),
  service: z.string().meta({ description: 'Service.' }).exactOptional(),
  type: z.string().meta({ description: 'Type.' }).exactOptional(),
  uri: z.string().meta({ description: 'The external link URI.' }).exactOptional(),
})

export type Connection = z.infer<typeof ConnectionSchema>

export const ConnectionsSchema = z.array(ConnectionSchema)

export type Connections = z.infer<typeof ConnectionsSchema>

export const CreateUpdatePlaylistRequestSchema = z.object({
  playlist: z
    .object({
      description: z.string().meta({ description: 'Description of the playlist' }).exactOptional(),
      sharing: z
        .enum(['public', 'private'])
        .meta({ description: 'public or private' })
        .exactOptional(),
      title: z.string().meta({ description: 'Title of the playlist' }).exactOptional(),
      tracks: z
        .array(z.object({ id: z.string().meta({ description: 'SoundCloud track id' }) }))
        .meta({ description: 'List of tracks to add to playlist' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type CreateUpdatePlaylistRequest = z.infer<typeof CreateUpdatePlaylistRequestSchema>

export const ErrorSchema = z.object({
  code: z.int().exactOptional(),
  error: z.string().nullable().meta({ deprecated: true }).exactOptional(),
  errors: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
  link: z.string().exactOptional(),
  message: z.string().exactOptional(),
  status: z.string().meta({ deprecated: true }).exactOptional(),
})

export type Error = z.infer<typeof ErrorSchema>

export const FoundSchema = z.object({
  location: z.string().meta({ description: 'Location URL of the resource.' }).exactOptional(),
  status: z.string().meta({ description: 'Status code.' }).exactOptional(),
})

export type Found = z.infer<typeof FoundSchema>

export const MetaUsersSchema = z.object({
  collection: z.array(MetaUserSchema).exactOptional(),
  next_href: z.string().exactOptional(),
})

export type MetaUsers = z.infer<typeof MetaUsersSchema>

export const PasswordSchema = z
  .object({
    client_id: z.string().meta({ description: 'Client ID' }).exactOptional(),
    client_secret: z.string().meta({ description: 'Client secret' }).exactOptional(),
    grant_type: z.literal('password').exactOptional(),
    password: z.string().meta({ description: 'User password' }).exactOptional(),
    redirect_uri: z.string().meta({ description: 'Redirect URI' }).exactOptional(),
    user_name: z.string().meta({ description: 'User name' }).exactOptional(),
  })
  .meta({ deprecated: true })

export type Password = z.infer<typeof PasswordSchema>

export const PlaylistsSchema = z.object({
  collection: z.array(PlaylistSchema).exactOptional(),
  next_href: z.string().exactOptional(),
})

export type Playlists = z.infer<typeof PlaylistsSchema>

export const PlaylistsArraySchema = z.array(PlaylistSchema).meta({ deprecated: true })

export type PlaylistsArray = z.infer<typeof PlaylistsArraySchema>

export const RefreshTokenSchema = z.object({
  client_id: z.string().meta({ description: 'Client ID' }).exactOptional(),
  client_secret: z.string().meta({ description: 'Client secret' }).exactOptional(),
  grant_type: z.literal('refresh_token').exactOptional(),
  redirect_uri: z.string().meta({ description: 'Redirect URI' }).exactOptional(),
  refresh_token: z.string().meta({ description: 'Refresh token' }).exactOptional(),
})

export type RefreshToken = z.infer<typeof RefreshTokenSchema>

export const StreamsSchema = z.object({
  hls_mp3_128_url: z.string().exactOptional(),
  hls_opus_64_url: z.string().exactOptional(),
  http_mp3_128_url: z.string().exactOptional(),
  preview_mp3_128_url: z.string().exactOptional(),
})

export type Streams = z.infer<typeof StreamsSchema>

export const TooManyRequestsSchema = z.intersection(
  ErrorSchema,
  z.object({ spam_warning_urn: z.string().exactOptional() }),
)

export type TooManyRequests = z.infer<typeof TooManyRequestsSchema>

export const TrackDataRequestSchema = z.object({
  'track[artwork_data]': z.file().exactOptional(),
  'track[asset_data]': z.file().exactOptional(),
  'track[commentable]': z.boolean().default(true).exactOptional(),
  'track[description]': z.string().exactOptional(),
  'track[downloadable]': z.boolean().default(true).exactOptional(),
  'track[embeddable_by]': z
    .enum(['all', 'me', 'none'])
    .meta({ description: 'who can embed this track "all", "me", or "none"' })
    .exactOptional(),
  'track[genre]': z.string().exactOptional(),
  'track[isrc]': z.string().exactOptional(),
  'track[label_name]': z.string().exactOptional(),
  'track[license]': z
    .enum([
      'no-rights-reserved',
      'all-rights-reserved',
      'cc-by',
      'cc-by-nc',
      'cc-by-nd',
      'cc-by-sa',
      'cc-by-nc-nd',
      'cc-by-nc-sa',
    ])
    .meta({
      description:
        'Possible values: no-rights-reserved, all-rights-reserved, cc-by, cc-by-nc, cc-by-nd, cc-by-sa, cc-by-nc-nd, cc-by-nc-sa',
    })
    .exactOptional(),
  'track[permalink]': z.string().exactOptional(),
  'track[purchase_url]': z.string().exactOptional(),
  'track[release]': z.string().exactOptional(),
  'track[release_date]': z
    .string()
    .meta({ description: 'string, formatted as yyyy-mm-dd, representing release date' })
    .exactOptional(),
  'track[sharing]': z.enum(['public', 'private']).default('public').exactOptional(),
  'track[streamable]': z.boolean().default(true).exactOptional(),
  'track[tag_list]': z
    .string()
    .meta({
      description:
        'The tag_list property contains a list of tags separated by spaces. Multiword tags are quoted in double quotes. We also support machine tags that follow the pattern NAMESPACE:KEY=VALUE. For example: geo:lat=43.555 camel:size=medium “machine:tag=with space” Machine tags are not revealed to the user on the track pages.',
    })
    .exactOptional(),
  'track[title]': z.string().exactOptional(),
})

export type TrackDataRequest = z.infer<typeof TrackDataRequestSchema>

export const TrackMetadataRequestSchema = z.object({
  track: z
    .object({
      commentable: z.boolean().default(true).exactOptional(),
      description: z.string().exactOptional(),
      downloadable: z.boolean().default(true).exactOptional(),
      embeddable_by: z
        .enum(['all', 'me', 'none'])
        .meta({ description: 'who can embed this track "all", "me", or "none"' })
        .exactOptional(),
      genre: z.string().exactOptional(),
      isrc: z.string().exactOptional(),
      label_name: z.string().exactOptional(),
      license: z
        .enum([
          'no-rights-reserved',
          'all-rights-reserved',
          'cc-by',
          'cc-by-nc',
          'cc-by-nd',
          'cc-by-sa',
          'cc-by-nc-nd',
          'cc-by-nc-sa',
        ])
        .meta({
          description:
            'Possible values: no-rights-reserved, all-rights-reserved, cc-by, cc-by-nc, cc-by-nd, cc-by-sa, cc-by-nc-nd, cc-by-nc-sa',
        })
        .exactOptional(),
      permalink: z.string().exactOptional(),
      purchase_url: z.string().exactOptional(),
      release: z.string().exactOptional(),
      release_date: z
        .string()
        .meta({ description: 'string, formatted as yyyy-mm-dd, representing release date' })
        .exactOptional(),
      sharing: z.enum(['public', 'private']).default('public').exactOptional(),
      streamable: z.boolean().default(true).exactOptional(),
      tag_list: z
        .string()
        .meta({
          description:
            'The tag_list property contains a list of tags separated by spaces. Multiword tags are quoted in double quotes. We also support machine tags that follow the pattern NAMESPACE:KEY=VALUE. For example: geo:lat=43.555 camel:size=medium “machine:tag=with space” Machine tags are not revealed to the user on the track pages.',
        })
        .exactOptional(),
      title: z.string().exactOptional(),
    })
    .exactOptional(),
})

export type TrackMetadataRequest = z.infer<typeof TrackMetadataRequestSchema>

export const TracksSchema = z.object({
  collection: z.array(TrackSchema).exactOptional(),
  next_href: z.string().exactOptional(),
})

export type Tracks = z.infer<typeof TracksSchema>

export const TracksListSchema = z.array(TrackSchema).meta({ deprecated: true })

export type TracksList = z.infer<typeof TracksListSchema>

export const UserSchema = z
  .object({
    avatar_url: z.string().meta({ description: 'URL to a JPEG image' }).exactOptional(),
    city: z.string().meta({ description: 'city' }).exactOptional(),
    country: z.string().meta({ description: 'country' }).exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'profile creation datetime' })
      .exactOptional(),
    description: z.string().meta({ description: 'description' }).exactOptional(),
    discogs_name: z.string().meta({ description: 'discogs name' }).exactOptional(),
    first_name: z.string().meta({ description: 'first name' }).exactOptional(),
    followers_count: z.int().meta({ description: 'number of followers' }).exactOptional(),
    followings_count: z.int().meta({ description: 'number of followed users' }).exactOptional(),
    full_name: z.string().meta({ description: 'first and last name' }).exactOptional(),
    id: z.int().meta({ description: 'unique identifier' }).exactOptional(),
    kind: z.string().meta({ description: 'kind of resource' }).exactOptional(),
    last_modified: z.iso
      .datetime({ offset: true })
      .meta({ description: 'last modified datetime' })
      .exactOptional(),
    last_name: z.string().meta({ description: 'last name' }).exactOptional(),
    myspace_name: z
      .string()
      .meta({ description: 'myspace name', deprecated: true })
      .exactOptional(),
    permalink: z.string().meta({ description: 'permalink of the resource' }).exactOptional(),
    permalink_url: z
      .string()
      .meta({ description: 'URL to the SoundCloud.com page' })
      .exactOptional(),
    plan: z.string().meta({ description: 'subscription plan of the user' }).exactOptional(),
    playlist_count: z.int().meta({ description: 'number of public playlists' }).exactOptional(),
    public_favorites_count: z
      .int()
      .meta({ description: 'number of favorited public tracks' })
      .exactOptional(),
    reposts_count: z.int().meta({ description: 'number of reposts from user' }).exactOptional(),
    subscriptions: z
      .any()
      .meta({ description: 'a list subscriptions associated with the user', deprecated: true })
      .exactOptional(),
    track_count: z.int().meta({ description: 'number of public tracks' }).exactOptional(),
    uri: z.string().meta({ description: 'API resource URL' }).exactOptional(),
    username: z.string().meta({ description: 'username' }).exactOptional(),
    website: z.string().meta({ description: 'a URL to the website' }).exactOptional(),
    website_title: z
      .string()
      .meta({ description: 'a custom title for the website' })
      .exactOptional(),
  })
  .meta({ description: 'SoundCloud User object' })

export type User = z.infer<typeof UserSchema>

export const UsersSchema = z.object({
  collection: z.array(UserSchema).exactOptional(),
  next_href: z.string().exactOptional(),
})

export type Users = z.infer<typeof UsersSchema>

export const UsersListSchema = z
  .array(
    z
      .object({
        avatar_url: z.string().meta({ description: 'URL to a JPEG image' }).exactOptional(),
        city: z.string().meta({ description: 'city' }).exactOptional(),
        country: z.string().meta({ description: 'country' }).exactOptional(),
        description: z.string().meta({ description: 'description' }).exactOptional(),
        discogs_name: z.string().meta({ description: 'discogs name' }).exactOptional(),
        first_name: z.string().meta({ description: 'first name' }).exactOptional(),
        followers_count: z.int().meta({ description: 'number of followers' }).exactOptional(),
        followings_count: z.int().meta({ description: 'number of followed users' }).exactOptional(),
        full_name: z.string().meta({ description: 'first and last name' }).exactOptional(),
        id: z.int().meta({ description: 'unique identifier' }).exactOptional(),
        kind: z.string().meta({ description: 'kind of resource' }).exactOptional(),
        last_modified: z.iso
          .datetime({ offset: true })
          .meta({ description: 'last modified datetime' })
          .exactOptional(),
        last_name: z.string().meta({ description: 'last name' }).exactOptional(),
        myspace_name: z
          .string()
          .meta({ description: 'myspace name', deprecated: true })
          .exactOptional(),
        permalink: z.string().meta({ description: 'permalink of the resource' }).exactOptional(),
        permalink_url: z
          .string()
          .meta({ description: 'URL to the SoundCloud.com page' })
          .exactOptional(),
        plan: z.string().meta({ description: 'subscription plan of the user' }).exactOptional(),
        playlist_count: z.int().meta({ description: 'number of public playlists' }).exactOptional(),
        public_favorites_count: z
          .int()
          .meta({ description: 'number of favorited public tracks' })
          .exactOptional(),
        reposts_count: z.int().meta({ description: 'number of reposts from user' }).exactOptional(),
        subscriptions: z
          .any()
          .meta({ description: 'a list subscriptions associated with the user', deprecated: true })
          .exactOptional(),
        track_count: z.int().meta({ description: 'number of public tracks' }).exactOptional(),
        uri: z.string().meta({ description: 'API resource URL' }).exactOptional(),
        username: z.string().meta({ description: 'username' }).exactOptional(),
        website: z.string().meta({ description: 'a URL to the website' }).exactOptional(),
        website_title: z
          .string()
          .meta({ description: 'a custom title for the website' })
          .exactOptional(),
      })
      .meta({ description: 'SoundCloud User object' }),
  )
  .meta({ deprecated: true })

export type UsersList = z.infer<typeof UsersListSchema>

export const WebProfilesSchema = z
  .array(
    z.object({
      created_at: z
        .string()
        .meta({ description: 'Timestamp of when the link was added to the profile.' })
        .exactOptional(),
      id: z.int().meta({ description: 'Id' }).exactOptional(),
      kind: z.string().meta({ description: 'Kind' }).exactOptional(),
      service: z.string().meta({ description: 'Service or platform' }).exactOptional(),
      title: z.string().meta({ description: "Link's title" }).exactOptional(),
      url: z.string().meta({ description: 'URL of the external link' }).exactOptional(),
      username: z
        .string()
        .meta({ description: 'Username extracted from the external link' })
        .exactOptional(),
    }),
  )
  .meta({ description: "User's links added to their profile" })

export type WebProfiles = z.infer<typeof WebProfilesSchema>

export const AccessParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.enum(['playable', 'preview', 'blocked'])),
  ),
)
export const BpmParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
    const out = Object.entries(val).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
      const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
      return name === undefined ? acc : { ...acc, [name]: value }
    }, {})
    return Object.keys(out).length > 0 ? out : val
  },
  z.object({
    from: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Return tracks with at least this bpm value', examples: [123] })
      .exactOptional(),
    to: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Return tracks with at most this bpm value', examples: [456] })
      .exactOptional(),
  }),
)
export const ClientIdParamsSchema = z.string()
export const CommentIdParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const ConnectionIdParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const CreatedAtParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
    const out = Object.entries(val).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
      const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
      return name === undefined ? acc : { ...acc, [name]: value }
    }, {})
    return Object.keys(out).length > 0 ? out : val
  },
  z.object({
    from: z
      .string()
      .meta({
        description: '(yyyy-mm-dd hh:mm:ss) return tracks created at this date or later',
        examples: ['2020-12-24T00:00:00.000Z'],
      })
      .exactOptional(),
    to: z
      .string()
      .meta({
        description: '(yyyy-mm-dd hh:mm:ss) return tracks created at this date or earlier',
        examples: ['2020-12-26T00:00:00.000Z'],
      })
      .exactOptional(),
  }),
)
export const DurationParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
    const out = Object.entries(val).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
      const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
      return name === undefined ? acc : { ...acc, [name]: value }
    }, {})
    return Object.keys(out).length > 0 ? out : val
  },
  z.object({
    from: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Return tracks with at least this duration value', examples: [123456] })
      .exactOptional(),
    to: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Return tracks with at most this duration value', examples: [456789] })
      .exactOptional(),
  }),
)
export const FakePlaylistIdParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const FollowerIdParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const FollowingIdParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const GenresParamsSchema = z.string()
export const IdsParamsSchema = z.string()
export const LimitParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(200),
  )
  .default(50)
export const LinkedPartitioningParamsSchema = z.stringbool()
export const OffsetParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .default(0)
export const PlaylistIdParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const QParamsSchema = z.string()
export const RedirectUriParamsSchema = z.string()
export const RepostPlaylistIdParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const ResponseTypeParamsSchema = z.enum(['code', 'token', 'code_and_token'])
export const ScopeParamsSchema = z.string()
export const SecretTokenParamsSchema = z.string()
export const StateParamsSchema = z.string()
export const TagParamsSchema = z.string()
export const TagsParamsSchema = z.string()
export const TestTrackIdParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const TrackIdParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const UrlParamsSchema = z.string()
export const UserIdParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const UserIdToFollowParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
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
      schema: z.xor([CommentsSchema, CommentsListSchema]),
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
  content: { 'application/json; charset=utf-8': { schema: z.string() } },
  description: 'Found',
}
export const LegacyPlaylistResponse = {
  content: {
    'application/json; charset=utf-8': {
      schema: z
        .object({
          artwork_url: z.string().meta({ description: 'URL to a JPEG image.' }).exactOptional(),
          created_at: z.string().meta({ description: 'Created timestamp.' }).exactOptional(),
          description: z.string().meta({ description: 'Playlist description.' }).exactOptional(),
          downloadable: z.boolean().meta({ description: 'is downloadable.' }).exactOptional(),
          duration: z.int().meta({ description: 'Playlist duration.' }).exactOptional(),
          ean: z.string().meta({ description: 'European Article Number.' }).exactOptional(),
          embeddable_by: z.string().meta({ description: 'Embeddable by.' }).exactOptional(),
          genre: z.string().meta({ description: 'Playlist genre.' }).exactOptional(),
          id: z.int().meta({ description: 'Playlist identifier.' }).exactOptional(),
          kind: z
            .string()
            .meta({ description: 'Type of Soundcloud object (playlist).' })
            .exactOptional(),
          label_id: z.int().meta({ description: 'Label user identifier.' }).exactOptional(),
          label_name: z.string().meta({ description: 'Label name.' }).exactOptional(),
          last_modified: z
            .string()
            .meta({ description: 'Last modified timestamp.' })
            .exactOptional(),
          license: z.string().meta({ description: 'License.' }).exactOptional(),
          permalink: z.string().meta({ description: 'Playlist permalink.' }).exactOptional(),
          permalink_url: z
            .string()
            .meta({ description: 'Playlist permalink URL.' })
            .exactOptional(),
          playlist_type: z.string().meta({ description: 'Type of playlist.' }).exactOptional(),
          purchase_title: z.string().meta({ description: 'Purchase title.' }).exactOptional(),
          purchase_url: z.string().meta({ description: 'Purchase URL.' }).exactOptional(),
          release: z.string().meta({ description: 'Release.' }).exactOptional(),
          release_day: z.int().meta({ description: 'Day of release.' }).exactOptional(),
          release_month: z.int().meta({ description: 'Month of release.' }).exactOptional(),
          release_year: z.int().meta({ description: 'Year of release.' }).exactOptional(),
          sharing: z
            .string()
            .meta({ description: 'Type of sharing (private/public).' })
            .exactOptional(),
          streamable: z.boolean().meta({ description: 'Is streamable.' }).exactOptional(),
          tag_list: z.string().meta({ description: 'Tags.' }).exactOptional(),
          title: z.string().meta({ description: 'Playlist title.' }).exactOptional(),
          track_count: z.int().meta({ description: 'Count of tracks.' }).exactOptional(),
          tracks: z
            .array(
              z
                .object({
                  artwork_url: z
                    .string()
                    .meta({ description: 'URL to a JPEG image.' })
                    .exactOptional(),
                  bpm: z.int().meta({ description: 'Tempo.' }).exactOptional(),
                  comment_count: z
                    .int()
                    .meta({ description: 'Number of comments.' })
                    .exactOptional(),
                  commentable: z.boolean().meta({ description: 'Is commentable.' }).exactOptional(),
                  created_at: z
                    .string()
                    .meta({ description: 'Created timestamp.' })
                    .exactOptional(),
                  description: z
                    .string()
                    .meta({ description: 'Track description.' })
                    .exactOptional(),
                  download_count: z
                    .int()
                    .meta({ description: 'NUmber of downloads.' })
                    .exactOptional(),
                  downloadable: z
                    .string()
                    .meta({ description: 'Is downloadable.' })
                    .exactOptional(),
                  duration: z.int().meta({ description: 'Track duration.' }).exactOptional(),
                  embeddable_by: z
                    .string()
                    .meta({ description: 'Embeddable by.', deprecated: true })
                    .exactOptional(),
                  favoritings_count: z
                    .int()
                    .meta({ description: 'Number of favoritings.' })
                    .exactOptional(),
                  genre: z.string().meta({ description: 'Genre' }).exactOptional(),
                  id: z.int().meta({ description: 'Track identifier.' }).exactOptional(),
                  isrc: z.string().meta({ description: 'ISRC code.' }).exactOptional(),
                  key_signature: z.string().meta({ description: 'Key signature.' }).exactOptional(),
                  kind: z.string().meta({ description: 'Type of object (track).' }).exactOptional(),
                  label_name: z.string().meta({ description: 'Label user name.' }).exactOptional(),
                  license: z.string().meta({ description: 'License' }).exactOptional(),
                  permalink_url: z.string().meta({ description: 'Permalink URL.' }).exactOptional(),
                  playback_count: z.int().meta({ description: 'Number of plays.' }).exactOptional(),
                  purchase_title: z
                    .string()
                    .meta({ description: 'Purchase title.' })
                    .exactOptional(),
                  purchase_url: z.string().meta({ description: 'Purchase URL.' }).exactOptional(),
                  release: z.string().meta({ description: 'Release.' }).exactOptional(),
                  release_day: z.int().meta({ description: 'Day of release.' }).exactOptional(),
                  release_month: z.int().meta({ description: 'Month of release.' }).exactOptional(),
                  release_year: z.int().meta({ description: 'Year of release.' }).exactOptional(),
                  sharing: z
                    .string()
                    .meta({ description: 'Type of sharing (public/private).' })
                    .exactOptional(),
                  stream_url: z.string().meta({ description: 'URL to stream.' }).exactOptional(),
                  streamable: z.boolean().meta({ description: 'Is streamable.' }).exactOptional(),
                  tag_list: z.string().meta({ description: 'Tags.' }).exactOptional(),
                  title: z.string().meta({ description: 'Track title.' }).exactOptional(),
                  uri: z.string().meta({ description: 'Track URI.' }).exactOptional(),
                  user: MetaUserSchema.meta({
                    description: 'User who uploaded a track',
                  }).exactOptional(),
                  user_favorite: z
                    .boolean()
                    .meta({ description: "Is user's favourite." })
                    .exactOptional(),
                  user_playback_count: z
                    .int()
                    .meta({ description: 'Number of plays by a user.' })
                    .exactOptional(),
                  waveform_url: z.string().meta({ description: 'Waveform URL.' }).exactOptional(),
                })
                .meta({ description: 'Soundcloud Track object.' }),
            )
            .meta({ description: 'List of tracks.' })
            .exactOptional(),
          type: z.string().meta({ description: 'Playlist type.' }).exactOptional(),
          uri: z.string().meta({ description: 'Playlist URI.' }).exactOptional(),
          user: MetaUserSchema.exactOptional(),
          user_id: z.int().meta({ description: 'User identifier.' }).exactOptional(),
        })
        .meta({ description: 'Soundcloud Playlist Object' }),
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
      schema: z.xor([PlaylistsSchema, PlaylistsArraySchema]),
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
      schema: z.xor([TracksSchema, TracksListSchema]),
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
      schema: z.xor([UsersSchema, UsersListSchema]),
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
  query: z.object({
    client_id: z.string(),
    redirect_uri: z.string(),
    response_type: z.enum(['code', 'token', 'code_and_token']),
    scope: z.string(),
    state: z.string().exactOptional(),
  }),
})

export const postLikesPlaylistsPlaylistIdHandler = defineHandler({
  param: z.object({
    playlist_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const deleteLikesPlaylistsPlaylistIdHandler = defineHandler({
  param: z.object({
    playlist_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const postLikesTracksTrackIdHandler = defineHandler({
  param: z.object({
    track_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const deleteLikesTracksTrackIdHandler = defineHandler({
  param: z.object({
    track_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getMeHandler = defineHandler({})

export const getMeActivitiesHandler = defineHandler({
  query: z.object({
    access: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['playable', 'preview', 'blocked'])),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(50)
      .exactOptional(),
  }),
})

export const getMeActivitiesAllOwnHandler = defineHandler({
  query: z.object({
    access: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['playable', 'preview', 'blocked'])),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(50)
      .exactOptional(),
  }),
})

export const getMeActivitiesTracksHandler = defineHandler({
  query: z.object({
    access: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['playable', 'preview', 'blocked'])),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(50)
      .exactOptional(),
  }),
})

export const getMeConnectionsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
  }),
})

export const getMeConnectionsConnectionIdHandler = defineHandler({
  param: z.object({
    connection_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getMeFavoritesIdsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(50)
      .exactOptional(),
  }),
})

export const getMeFollowersHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(50)
      .exactOptional(),
  }),
})

export const getMeFollowersFollowerIdHandler = defineHandler({
  param: z.object({
    follower_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getMeFollowingsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
  }),
})

export const getMeFollowingsTracksHandler = defineHandler({
  query: z.object({
    access: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['playable', 'preview', 'blocked'])),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
  }),
})

export const getMeFollowingsUserIdHandler = defineHandler({
  param: z.object({
    user_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const putMeFollowingsUserIdHandler = defineHandler({
  param: z.object({
    user_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const deleteMeFollowingsUserIdHandler = defineHandler({
  param: z.object({
    user_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getMeLikesTracksHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(50)
      .exactOptional(),
    linked_partitioning: z.stringbool().exactOptional(),
  }),
})

export const getMePlaylistsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(50)
      .exactOptional(),
  }),
})

export const getMePlaylistsPlaylistIdHandler = defineHandler({
  param: z.object({
    playlist_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getMeTracksHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(50)
      .exactOptional(),
    linked_partitioning: z.stringbool().exactOptional(),
  }),
})

export const getMeTracksTrackIdHandler = defineHandler({
  param: z.object({
    track_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const postOauth2TokenHandler = defineHandler({
  form: z.union([AuthorizationCodeSchema, RefreshTokenSchema, PasswordSchema]),
})

export const getPlaylistsHandler = defineHandler({
  query: z.object({
    q: z.string(),
    access: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['playable', 'preview', 'blocked'])),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    linked_partitioning: z.stringbool().exactOptional(),
  }),
})

export const postPlaylistsHandler = defineHandler({ json: CreateUpdatePlaylistRequestSchema })

export const getPlaylistsPlaylistIdHandler = defineHandler({
  param: z.object({
    playlist_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    secret_token: z.string().exactOptional(),
    access: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['playable', 'preview', 'blocked'])),
      )
      .exactOptional(),
  }),
})

export const putPlaylistsPlaylistIdHandler = defineHandler({
  param: z.object({
    playlist_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: CreateUpdatePlaylistRequestSchema,
})

export const deletePlaylistsPlaylistIdHandler = defineHandler({
  param: z.object({
    playlist_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getPlaylistsPlaylistIdRepostersHandler = defineHandler({
  param: z.object({
    playlist_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(50)
      .exactOptional(),
  }),
})

export const getPlaylistsPlaylistIdTracksHandler = defineHandler({
  param: z.object({
    playlist_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    secret_token: z.string().exactOptional(),
    access: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['playable', 'preview', 'blocked'])),
      )
      .exactOptional(),
    linked_partitioning: z.stringbool().exactOptional(),
  }),
})

export const postRepostsPlaylistsPlaylistIdHandler = defineHandler({
  param: z.object({
    playlist_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const deleteRepostsPlaylistsPlaylistIdHandler = defineHandler({
  param: z.object({
    playlist_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const postRepostsTracksTrackIdHandler = defineHandler({
  param: z.object({
    track_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const deleteRepostsTracksTrackIdHandler = defineHandler({
  param: z.object({
    track_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getResolveHandler = defineHandler({ query: z.object({ url: z.string() }) })

export const getTracksHandler = defineHandler({
  query: z.object({
    q: z.string(),
    ids: z.string().exactOptional(),
    genres: z.string().exactOptional(),
    tags: z.string().exactOptional(),
    bpm: z
      .object({
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Return tracks with at least this bpm value', examples: [123] })
          .exactOptional(),
        to: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Return tracks with at most this bpm value', examples: [456] })
          .exactOptional(),
      })
      .exactOptional(),
    duration: z
      .object({
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description: 'Return tracks with at least this duration value',
            examples: [123456],
          })
          .exactOptional(),
        to: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description: 'Return tracks with at most this duration value',
            examples: [456789],
          })
          .exactOptional(),
      })
      .exactOptional(),
    created_at: z
      .object({
        from: z
          .string()
          .meta({
            description: '(yyyy-mm-dd hh:mm:ss) return tracks created at this date or later',
            examples: ['2020-12-24T00:00:00.000Z'],
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description: '(yyyy-mm-dd hh:mm:ss) return tracks created at this date or earlier',
            examples: ['2020-12-26T00:00:00.000Z'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    access: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['playable', 'preview', 'blocked'])),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    linked_partitioning: z.stringbool().exactOptional(),
  }),
})

export const postTracksHandler = defineHandler({
  form: z.object({
    'track[artwork_data]': z.file().exactOptional(),
    'track[asset_data]': z.file(),
    'track[commentable]': z.stringbool().default(true).exactOptional(),
    'track[description]': z.string().exactOptional(),
    'track[downloadable]': z.stringbool().default(true).exactOptional(),
    'track[embeddable_by]': z
      .enum(['all', 'me', 'none'])
      .meta({ description: 'who can embed this track "all", "me", or "none"' })
      .exactOptional(),
    'track[genre]': z.string().exactOptional(),
    'track[isrc]': z.string().exactOptional(),
    'track[label_name]': z.string().exactOptional(),
    'track[license]': z
      .enum([
        'no-rights-reserved',
        'all-rights-reserved',
        'cc-by',
        'cc-by-nc',
        'cc-by-nd',
        'cc-by-sa',
        'cc-by-nc-nd',
        'cc-by-nc-sa',
      ])
      .meta({
        description:
          'Possible values: no-rights-reserved, all-rights-reserved, cc-by, cc-by-nc, cc-by-nd, cc-by-sa, cc-by-nc-nd, cc-by-nc-sa',
      })
      .exactOptional(),
    'track[permalink]': z.string().exactOptional(),
    'track[purchase_url]': z.string().exactOptional(),
    'track[release]': z.string().exactOptional(),
    'track[release_date]': z
      .string()
      .meta({ description: 'string, formatted as yyyy-mm-dd, representing release date' })
      .exactOptional(),
    'track[sharing]': z.enum(['public', 'private']).default('public').exactOptional(),
    'track[streamable]': z.stringbool().default(true).exactOptional(),
    'track[tag_list]': z
      .string()
      .meta({
        description:
          'The tag_list property contains a list of tags separated by spaces. Multiword tags are quoted in double quotes. We also support machine tags that follow the pattern NAMESPACE:KEY=VALUE. For example: geo:lat=43.555 camel:size=medium “machine:tag=with space” Machine tags are not revealed to the user on the track pages.',
      })
      .exactOptional(),
    'track[title]': z.string(),
  }),
})

export const getTracksTrackIdHandler = defineHandler({
  param: z.object({
    track_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ secret_token: z.string().exactOptional() }),
})

export const putTracksTrackIdHandler = defineHandler({
  param: z.object({
    track_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  form: z.object({
    'track[artwork_data]': z.file().exactOptional(),
    'track[asset_data]': z.file().exactOptional(),
    'track[commentable]': z.stringbool().default(true).exactOptional(),
    'track[description]': z.string().exactOptional(),
    'track[downloadable]': z.stringbool().default(true).exactOptional(),
    'track[embeddable_by]': z
      .enum(['all', 'me', 'none'])
      .meta({ description: 'who can embed this track "all", "me", or "none"' })
      .exactOptional(),
    'track[genre]': z.string().exactOptional(),
    'track[isrc]': z.string().exactOptional(),
    'track[label_name]': z.string().exactOptional(),
    'track[license]': z
      .enum([
        'no-rights-reserved',
        'all-rights-reserved',
        'cc-by',
        'cc-by-nc',
        'cc-by-nd',
        'cc-by-sa',
        'cc-by-nc-nd',
        'cc-by-nc-sa',
      ])
      .meta({
        description:
          'Possible values: no-rights-reserved, all-rights-reserved, cc-by, cc-by-nc, cc-by-nd, cc-by-sa, cc-by-nc-nd, cc-by-nc-sa',
      })
      .exactOptional(),
    'track[permalink]': z.string().exactOptional(),
    'track[purchase_url]': z.string().exactOptional(),
    'track[release]': z.string().exactOptional(),
    'track[release_date]': z
      .string()
      .meta({ description: 'string, formatted as yyyy-mm-dd, representing release date' })
      .exactOptional(),
    'track[sharing]': z.enum(['public', 'private']).default('public').exactOptional(),
    'track[streamable]': z.stringbool().default(true).exactOptional(),
    'track[tag_list]': z
      .string()
      .meta({
        description:
          'The tag_list property contains a list of tags separated by spaces. Multiword tags are quoted in double quotes. We also support machine tags that follow the pattern NAMESPACE:KEY=VALUE. For example: geo:lat=43.555 camel:size=medium “machine:tag=with space” Machine tags are not revealed to the user on the track pages.',
      })
      .exactOptional(),
    'track[title]': z.string().exactOptional(),
  }),
  json: TrackMetadataRequestSchema,
})

export const deleteTracksTrackIdHandler = defineHandler({
  param: z.object({
    track_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getTracksTrackIdCommentsHandler = defineHandler({
  param: z.object({
    track_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    linked_partitioning: z.stringbool().exactOptional(),
  }),
})

export const postTracksTrackIdCommentsHandler = defineHandler({
  param: z.object({
    track_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getTracksTrackIdFavoritersHandler = defineHandler({
  param: z.object({
    track_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
  }),
})

export const getTracksTrackIdRelatedHandler = defineHandler({
  param: z.object({
    track_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    access: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['playable', 'preview', 'blocked'])),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    linked_partitioning: z.stringbool().exactOptional(),
  }),
})

export const getTracksTrackIdRepostersHandler = defineHandler({
  param: z.object({
    track_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(50)
      .exactOptional(),
  }),
})

export const getTracksTrackIdStreamsHandler = defineHandler({
  param: z.object({
    track_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ secret_token: z.string().exactOptional() }),
})

export const getUsersHandler = defineHandler({
  query: z.object({
    q: z.string(),
    ids: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    linked_partitioning: z.stringbool().exactOptional(),
  }),
})

export const getUsersUserIdHandler = defineHandler({
  param: z.object({
    user_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getUsersUserIdCommentsHandler = defineHandler({
  param: z.object({
    user_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
  }),
})

export const getUsersUserIdFavoritesHandler = defineHandler({
  param: z.object({
    user_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(50)
      .exactOptional(),
    linked_partitioning: z.stringbool().exactOptional(),
  }),
})

export const getUsersUserIdFollowersHandler = defineHandler({
  param: z.object({
    user_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(50)
      .exactOptional(),
  }),
})

export const getUsersUserIdFollowingsHandler = defineHandler({
  param: z.object({
    user_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(50)
      .exactOptional(),
  }),
})

export const getUsersUserIdFollowingsFollowingIdHandler = defineHandler({
  param: z.object({
    user_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    following_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getUsersUserIdLikesTracksHandler = defineHandler({
  param: z.object({
    user_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    access: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['playable', 'preview', 'blocked'])),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(50)
      .exactOptional(),
    linked_partitioning: z.stringbool().exactOptional(),
  }),
})

export const getUsersUserIdPlaylistsHandler = defineHandler({
  param: z.object({
    user_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    access: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['playable', 'preview', 'blocked'])),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(50)
      .exactOptional(),
    linked_partitioning: z.stringbool().exactOptional(),
  }),
})

export const getUsersUserIdTracksHandler = defineHandler({
  param: z.object({
    user_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    access: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['playable', 'preview', 'blocked'])),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(50)
      .exactOptional(),
    linked_partitioning: z.stringbool().exactOptional(),
  }),
})

export const getUsersUserIdWebProfilesHandler = defineHandler({
  param: z.object({
    user_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(50)
      .exactOptional(),
  }),
})
