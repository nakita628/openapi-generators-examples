import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const MetaUserSchema = type(
  type({
    'avatar_url?': type('string').describe('URL to a JPEG image'),
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('profile creation datetime'),
    'id?': type('number.integer').describe('unique identifier'),
    'kind?': type('string').describe('kind of resource'),
    'last_modified?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('last modified datetime'),
    'permalink?': type('string').describe('permalink of the resource'),
    'permalink_url?': type('string').describe('URL to the SoundCloud.com page'),
    'uri?': type('string').describe('API resource URL'),
    'username?': type('string').describe('username'),
  }),
)
  .or('null')
  .describe('SoundCloud User object.')

export type MetaUser = typeof MetaUserSchema.infer

export const TrackSchema = type({
  'access?': type("'playable' | 'preview' | 'blocked' | null").describe(
    'Level of access the user (logged in or anonymous) has to the track.\n  * `playable` - user is allowed to listen to a full track.\n  * `preview` - user is allowed to preview a track, meaning a snippet is available\n  * `blocked` - user can only see the metadata of a track, no streaming is possible\n',
  ),
  'artwork_url?': type('string').describe('URL to a JPEG image.'),
  'available_country_codes?': type('string').describe(
    'List of countries where track is available.',
  ),
  'bpm?': type('number.integer').describe('Tempo.'),
  'comment_count?': type('number.integer').describe('Number of comments.'),
  'commentable?': type('boolean').describe('Is commentable.'),
  'created_at?': type('string').describe('Created timestamp.'),
  'description?': type('string').describe('Track description.'),
  'download_count?': type('number.integer').describe('NUmber of downloads.'),
  'download_url?': type('string').describe('URL to download a track.'),
  'downloadable?': type('string').describe('Is downloadable.'),
  'duration?': type('number.integer').describe('Track duration.'),
  'embeddable_by?': type('string').describe('Embeddable by.'),
  'favoritings_count?': type('number.integer').describe('Number of favoritings.'),
  'genre?': type('string').describe('Genre'),
  'id?': type('number.integer').describe('Track identifier.'),
  'isrc?': type('string').describe('ISRC code.'),
  'key_signature?': type('string').describe('Key signature.'),
  'kind?': type('string').describe('Type of object (track).'),
  'label_name?': type('string').describe('Label user name.'),
  'license?': type('string').describe('License'),
  'permalink_url?': type('string').describe('Permalink URL.'),
  'playback_count?': type('number.integer').describe('Number of plays.'),
  'purchase_title?': type('string').describe('Purchase title.'),
  'purchase_url?': type('string').describe('Purchase URL.'),
  'release?': type('string').describe('Release.'),
  'release_day?': type('number.integer').describe('Day of release.'),
  'release_month?': type('number.integer').describe('Month of release.'),
  'release_year?': type('number.integer').describe('Year of release.'),
  'reposts_count?': type('number.integer').describe('Number of reposts.'),
  'secret_uri?': type('string').describe('Secret URL.'),
  'sharing?': type('string').describe('Type of sharing (public/private).'),
  'stream_url?': type('string').describe('URL to stream.'),
  'streamable?': type('boolean').describe('Is streamable.'),
  'tag_list?': type('string').describe('Tags.'),
  'title?': type('string').describe('Track title.'),
  'uri?': type('string').describe('Track URI.'),
  'user?': MetaUserSchema.describe('User who uploaded a track'),
  'user_favorite?': type('boolean').describe("Is user's favourite."),
  'user_playback_count?': type('number.integer').describe('Number of plays by a user.'),
  'waveform_url?': type('string').describe('Waveform URL.'),
}).describe('Soundcloud Track object.')

export type Track = typeof TrackSchema.infer

export const PlaylistSchema = type({
  'artwork_url?': type('string').describe('URL to a JPEG image.'),
  'created_at?': type('string').describe('Created timestamp.'),
  'description?': type('string').describe('Playlist description.'),
  'downloadable?': type('boolean').describe('is downloadable.'),
  'duration?': type('number.integer').describe('Playlist duration.'),
  'ean?': type('string').describe('European Article Number.'),
  'embeddable_by?': type('string').describe('Embeddable by.'),
  'genre?': type('string').describe('Playlist genre.'),
  'id?': type('number.integer').describe('Playlist identifier.'),
  'kind?': type('string').describe('Type of Soundcloud object (playlist).'),
  'label?': MetaUserSchema,
  'label_id?': type('number.integer').describe('Label user identifier.'),
  'label_name?': type('string').describe('Label name.'),
  'last_modified?': type('string').describe('Last modified timestamp.'),
  'license?': type('string').describe('License.'),
  'likes_count?': type('number.integer').describe('Count of playlist likes.'),
  'permalink?': type('string').describe('Playlist permalink.'),
  'permalink_url?': type('string').describe('Playlist permalink URL.'),
  'playlist_type?': type('string').describe('Type of playlist.'),
  'purchase_title?': type('string').describe('Purchase title.'),
  'purchase_url?': type('string').describe('Purchase URL.'),
  'release?': type('string').describe('Release.'),
  'release_day?': type('number.integer').describe('Day of release.'),
  'release_month?': type('number.integer').describe('Month of release.'),
  'release_year?': type('number.integer').describe('Year of release.'),
  'sharing?': type('string').describe('Type of sharing (private/public).'),
  'streamable?': type('boolean').describe('Is streamable.'),
  'tag_list?': type('string').describe('Tags.'),
  'tags?': type('string | null').describe('Tags.'),
  'title?': type('string').describe('Playlist title.'),
  'track_count?': type('number.integer').describe('Count of tracks.'),
  'tracks?': type(TrackSchema).array().describe('List of tracks.'),
  'tracks_uri?': type('string | null').describe('tracks URI.'),
  'type?': type('string').describe('Playlist type.'),
  'uri?': type('string').describe('Playlist URI.'),
  'user?': MetaUserSchema,
  'user_id?': type('number.integer').describe('User identifier.'),
}).describe('Soundcloud Playlist Object')

export type Playlist = typeof PlaylistSchema.infer

export const ActivitiesSchema = type({
  'collection?': type(
    type({
      'created_at?': type('string').describe('Created timestamp.'),
      'origin?': type(TrackSchema).or(PlaylistSchema).describe('Origin.'),
      'type?': type('string').describe('Type of activity (track).'),
    }),
  ).array(),
  'future_href?': 'string',
  'next_href?': 'string',
}).describe("User's activities.")

export type Activities = typeof ActivitiesSchema.infer

export const AuthorizationCodeSchema = type({
  'authorization_code?': type('string').describe('Authorization code'),
  'client_id?': type('string').describe('Client ID'),
  'client_secret?': type('string').describe('Client secret'),
  'grant_type?': "'authorization_code' | 'client_credentials'",
  'redirect_uri?': type('string').describe('Redirect URI'),
})

export type AuthorizationCode = typeof AuthorizationCodeSchema.infer

export const CommentSchema = type({
  'body?': type('string').describe('Comment body.'),
  'created_at?': type('string').describe('Created timestamp.'),
  'id?': type('number.integer').describe('Identifier.'),
  'kind?': type('string').describe('Kind (comment).'),
  'timestamp?': type('string').describe('Timestamp.'),
  'track_id?': type('number.integer').describe("Track's identifier."),
  'uri?': type('string').describe("Comment's URL."),
  'user?': type({
    'avatar_url?': type('string').describe('URL to a JPEG image.'),
    'followers_count?': type('number.integer').describe('number of followers.'),
    'followings_count?': type('number.integer').describe('number of followed users.'),
    'id?': type('number.integer').describe('unique identifier'),
    'kind?': type('string').describe('kind of resource.'),
    'last_modified?': type('string').describe('last modified timestamp.'),
    'permalink?': type('string').describe('permalink of the resource.'),
    'permalink_url?': type('string').describe('URL to the SoundCloud.com page.'),
    'reposts_count?': type('number.integer').describe('number of reposts from user'),
    'uri?': type('string').describe('API resource URL.'),
    'username?': type('string').describe('username'),
  }).describe('SoundCloud User object'),
  'user_id?': type('number.integer').describe("User's identifier."),
}).describe("User's Comment")

export type Comment = typeof CommentSchema.infer

export const CommentsSchema = type({
  'collection?': type(CommentSchema).array(),
  'next_href?': 'string | null',
})

export type Comments = typeof CommentsSchema.infer

export const CommentsListSchema = type(CommentSchema).array()

export type CommentsList = typeof CommentsListSchema.infer

export const CompleteUserSchema = type({
  'avatar_url?': type('string').describe('URL to a JPEG image.'),
  'city?': type('string').describe('city.'),
  'country?': type('string').describe('country.'),
  'description?': type('string').describe('description.'),
  'discogs_name?': type('string').describe('discogs name.'),
  'first_name?': type('string').describe('first name.'),
  'followers_count?': type('number.integer').describe('number of followers.'),
  'followings_count?': type('number.integer').describe('number of followed users.'),
  'full_name?': type('string').describe('first and last name.'),
  'id?': type('number.integer').describe('unique identifier'),
  'kind?': type('string').describe('kind of resource.'),
  'last_modified?': type('string').describe('last modified timestamp.'),
  'last_name?': type('string').describe('last name.'),
  'locale?': type('string').describe('locale.'),
  'myspace_name?': type('string').describe('myspace name'),
  'permalink?': type('string').describe('permalink of the resource.'),
  'permalink_url?': type('string').describe('URL to the SoundCloud.com page.'),
  'plan?': type('string').describe('subscription plan of the user.'),
  'playlist_count?': type('number.integer').describe('number of public playlists.'),
  'primary_email_confirmed?': type('boolean').describe('boolean if email is confirmed.'),
  'private_playlists_count?': type('number.integer').describe('number of private playlists.'),
  'private_tracks_count?': type('number.integer').describe('number of private tracks.'),
  'public_favorites_count?': type('number.integer').describe('number of favorited public tracks'),
  'quota?': type({
    'unlimited_upload_quota?': type('boolean').describe('unlimited upload quota.'),
    'upload_seconds_used?': type('number.integer').describe('upload seconds used.'),
  }).describe("user's upload quota"),
  'reposts_count?': type('number.integer').describe('number of reposts from user'),
  'subscriptions?': type('unknown').describe('a list subscriptions associated with the user'),
  'track_count?': type('number.integer').describe('number of public tracks.'),
  'uri?': type('string').describe('API resource URL.'),
  'username?': type('string').describe('username'),
  'website?': type('string').describe('a URL to the website.'),
  'website_title?': type('string').describe('a custom title for the website.'),
}).describe('SoundCloud Complete User object')

export type CompleteUser = typeof CompleteUserSchema.infer

export const ConnectionSchema = type({
  'created_at?': type('string').describe('Created timestamp.'),
  'display_name?': type('string').describe('Full Name.'),
  'id?': type('number.integer').describe('Unique identifier'),
  'kind?': type('string').describe('Kind of resource.'),
  'post_favorite?': 'boolean',
  'post_publish?': 'boolean',
  'service?': type('string').describe('Service.'),
  'type?': type('string').describe('Type.'),
  'uri?': type('string').describe('The external link URI.'),
})

export type Connection = typeof ConnectionSchema.infer

export const ConnectionsSchema = type(ConnectionSchema).array()

export type Connections = typeof ConnectionsSchema.infer

export const CreateUpdatePlaylistRequestSchema = type({
  'playlist?': type({
    'description?': type('string').describe('Description of the playlist'),
    'sharing?': type("'public' | 'private'").describe('public or private'),
    'title?': type('string').describe('Title of the playlist'),
    'tracks?': type(type({ id: type('string').describe('SoundCloud track id') }))
      .array()
      .describe('List of tracks to add to playlist'),
  }),
})

export type CreateUpdatePlaylistRequest = typeof CreateUpdatePlaylistRequestSchema.infer

export const ErrorSchema = type({
  'code?': 'number.integer',
  'error?': 'string | null',
  'errors?': 'unknown[]',
  'link?': 'string',
  'message?': 'string',
  'status?': 'string',
})

export type Error = typeof ErrorSchema.infer

export const FoundSchema = type({
  'location?': type('string').describe('Location URL of the resource.'),
  'status?': type('string').describe('Status code.'),
})

export type Found = typeof FoundSchema.infer

export const MetaUsersSchema = type({
  'collection?': type(MetaUserSchema).array(),
  'next_href?': 'string',
})

export type MetaUsers = typeof MetaUsersSchema.infer

export const PasswordSchema = type({
  'client_id?': type('string').describe('Client ID'),
  'client_secret?': type('string').describe('Client secret'),
  'grant_type?': "'password'",
  'password?': type('string').describe('User password'),
  'redirect_uri?': type('string').describe('Redirect URI'),
  'user_name?': type('string').describe('User name'),
})

export type Password = typeof PasswordSchema.infer

export const PlaylistsSchema = type({
  'collection?': type(PlaylistSchema).array(),
  'next_href?': 'string',
})

export type Playlists = typeof PlaylistsSchema.infer

export const PlaylistsArraySchema = type(PlaylistSchema).array()

export type PlaylistsArray = typeof PlaylistsArraySchema.infer

export const RefreshTokenSchema = type({
  'client_id?': type('string').describe('Client ID'),
  'client_secret?': type('string').describe('Client secret'),
  'grant_type?': "'refresh_token'",
  'redirect_uri?': type('string').describe('Redirect URI'),
  'refresh_token?': type('string').describe('Refresh token'),
})

export type RefreshToken = typeof RefreshTokenSchema.infer

export const StreamsSchema = type({
  'hls_mp3_128_url?': 'string',
  'hls_opus_64_url?': 'string',
  'http_mp3_128_url?': 'string',
  'preview_mp3_128_url?': 'string',
})

export type Streams = typeof StreamsSchema.infer

export const TooManyRequestsSchema = type(ErrorSchema).and(type({ 'spam_warning_urn?': 'string' }))

export type TooManyRequests = typeof TooManyRequestsSchema.infer

export const TrackDataRequestSchema = type({
  'track[artwork_data]?': 'File',
  'track[asset_data]?': 'File',
  'track[commentable]?': 'boolean',
  'track[description]?': 'string',
  'track[downloadable]?': 'boolean',
  'track[embeddable_by]?': type("'all' | 'me' | 'none'").describe(
    'who can embed this track "all", "me", or "none"',
  ),
  'track[genre]?': 'string',
  'track[isrc]?': 'string',
  'track[label_name]?': 'string',
  'track[license]?': type(
    "'no-rights-reserved' | 'all-rights-reserved' | 'cc-by' | 'cc-by-nc' | 'cc-by-nd' | 'cc-by-sa' | 'cc-by-nc-nd' | 'cc-by-nc-sa'",
  ).describe(
    'Possible values: no-rights-reserved, all-rights-reserved, cc-by, cc-by-nc, cc-by-nd, cc-by-sa, cc-by-nc-nd, cc-by-nc-sa',
  ),
  'track[permalink]?': 'string',
  'track[purchase_url]?': 'string',
  'track[release]?': 'string',
  'track[release_date]?': type('string').describe(
    'string, formatted as yyyy-mm-dd, representing release date',
  ),
  'track[sharing]?': "'public' | 'private'",
  'track[streamable]?': 'boolean',
  'track[tag_list]?': type('string').describe(
    'The tag_list property contains a list of tags separated by spaces. Multiword tags are quoted in double quotes. We also support machine tags that follow the pattern NAMESPACE:KEY=VALUE. For example: geo:lat=43.555 camel:size=medium “machine:tag=with space” Machine tags are not revealed to the user on the track pages.',
  ),
  'track[title]?': 'string',
})

export type TrackDataRequest = typeof TrackDataRequestSchema.infer

export const TrackMetadataRequestSchema = type({
  'track?': type({
    'commentable?': 'boolean',
    'description?': 'string',
    'downloadable?': 'boolean',
    'embeddable_by?': type("'all' | 'me' | 'none'").describe(
      'who can embed this track "all", "me", or "none"',
    ),
    'genre?': 'string',
    'isrc?': 'string',
    'label_name?': 'string',
    'license?': type(
      "'no-rights-reserved' | 'all-rights-reserved' | 'cc-by' | 'cc-by-nc' | 'cc-by-nd' | 'cc-by-sa' | 'cc-by-nc-nd' | 'cc-by-nc-sa'",
    ).describe(
      'Possible values: no-rights-reserved, all-rights-reserved, cc-by, cc-by-nc, cc-by-nd, cc-by-sa, cc-by-nc-nd, cc-by-nc-sa',
    ),
    'permalink?': 'string',
    'purchase_url?': 'string',
    'release?': 'string',
    'release_date?': type('string').describe(
      'string, formatted as yyyy-mm-dd, representing release date',
    ),
    'sharing?': "'public' | 'private'",
    'streamable?': 'boolean',
    'tag_list?': type('string').describe(
      'The tag_list property contains a list of tags separated by spaces. Multiword tags are quoted in double quotes. We also support machine tags that follow the pattern NAMESPACE:KEY=VALUE. For example: geo:lat=43.555 camel:size=medium “machine:tag=with space” Machine tags are not revealed to the user on the track pages.',
    ),
    'title?': 'string',
  }),
})

export type TrackMetadataRequest = typeof TrackMetadataRequestSchema.infer

export const TracksSchema = type({
  'collection?': type(TrackSchema).array(),
  'next_href?': 'string',
})

export type Tracks = typeof TracksSchema.infer

export const TracksListSchema = type(TrackSchema).array()

export type TracksList = typeof TracksListSchema.infer

export const UserSchema = type({
  'avatar_url?': type('string').describe('URL to a JPEG image'),
  'city?': type('string').describe('city'),
  'country?': type('string').describe('country'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('profile creation datetime'),
  'description?': type('string').describe('description'),
  'discogs_name?': type('string').describe('discogs name'),
  'first_name?': type('string').describe('first name'),
  'followers_count?': type('number.integer').describe('number of followers'),
  'followings_count?': type('number.integer').describe('number of followed users'),
  'full_name?': type('string').describe('first and last name'),
  'id?': type('number.integer').describe('unique identifier'),
  'kind?': type('string').describe('kind of resource'),
  'last_modified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('last modified datetime'),
  'last_name?': type('string').describe('last name'),
  'myspace_name?': type('string').describe('myspace name'),
  'permalink?': type('string').describe('permalink of the resource'),
  'permalink_url?': type('string').describe('URL to the SoundCloud.com page'),
  'plan?': type('string').describe('subscription plan of the user'),
  'playlist_count?': type('number.integer').describe('number of public playlists'),
  'public_favorites_count?': type('number.integer').describe('number of favorited public tracks'),
  'reposts_count?': type('number.integer').describe('number of reposts from user'),
  'subscriptions?': type('unknown').describe('a list subscriptions associated with the user'),
  'track_count?': type('number.integer').describe('number of public tracks'),
  'uri?': type('string').describe('API resource URL'),
  'username?': type('string').describe('username'),
  'website?': type('string').describe('a URL to the website'),
  'website_title?': type('string').describe('a custom title for the website'),
}).describe('SoundCloud User object')

export type User = typeof UserSchema.infer

export const UsersSchema = type({ 'collection?': type(UserSchema).array(), 'next_href?': 'string' })

export type Users = typeof UsersSchema.infer

export const UsersListSchema = type(
  type({
    'avatar_url?': type('string').describe('URL to a JPEG image'),
    'city?': type('string').describe('city'),
    'country?': type('string').describe('country'),
    'description?': type('string').describe('description'),
    'discogs_name?': type('string').describe('discogs name'),
    'first_name?': type('string').describe('first name'),
    'followers_count?': type('number.integer').describe('number of followers'),
    'followings_count?': type('number.integer').describe('number of followed users'),
    'full_name?': type('string').describe('first and last name'),
    'id?': type('number.integer').describe('unique identifier'),
    'kind?': type('string').describe('kind of resource'),
    'last_modified?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('last modified datetime'),
    'last_name?': type('string').describe('last name'),
    'myspace_name?': type('string').describe('myspace name'),
    'permalink?': type('string').describe('permalink of the resource'),
    'permalink_url?': type('string').describe('URL to the SoundCloud.com page'),
    'plan?': type('string').describe('subscription plan of the user'),
    'playlist_count?': type('number.integer').describe('number of public playlists'),
    'public_favorites_count?': type('number.integer').describe('number of favorited public tracks'),
    'reposts_count?': type('number.integer').describe('number of reposts from user'),
    'subscriptions?': type('unknown').describe('a list subscriptions associated with the user'),
    'track_count?': type('number.integer').describe('number of public tracks'),
    'uri?': type('string').describe('API resource URL'),
    'username?': type('string').describe('username'),
    'website?': type('string').describe('a URL to the website'),
    'website_title?': type('string').describe('a custom title for the website'),
  }).describe('SoundCloud User object'),
).array()

export type UsersList = typeof UsersListSchema.infer

export const WebProfilesSchema = type(
  type({
    'created_at?': type('string').describe('Timestamp of when the link was added to the profile.'),
    'id?': type('number.integer').describe('Id'),
    'kind?': type('string').describe('Kind'),
    'service?': type('string').describe('Service or platform'),
    'title?': type('string').describe("Link's title"),
    'url?': type('string').describe('URL of the external link'),
    'username?': type('string').describe('Username extracted from the external link'),
  }),
)
  .array()
  .describe("User's links added to their profile")

export type WebProfiles = typeof WebProfilesSchema.infer

export const AccessParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type("'playable' | 'preview' | 'blocked'").array(),
  ),
)
export const BpmParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
    const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
      const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
      return name === undefined ? acc : { ...acc, [name]: value }
    }, {})
    return Object.keys(out).length > 0 ? out : data
  },
  type({
    'from?': type('string')
      .pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      })
      .describe('Return tracks with at least this bpm value'),
    'to?': type('string')
      .pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      })
      .describe('Return tracks with at most this bpm value'),
  }),
)
export const ClientIdParamsSchema = type('string')
export const CommentIdParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const ConnectionIdParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const CreatedAtParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
    const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
      const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
      return name === undefined ? acc : { ...acc, [name]: value }
    }, {})
    return Object.keys(out).length > 0 ? out : data
  },
  type({
    'from?': type('string').describe(
      '(yyyy-mm-dd hh:mm:ss) return tracks created at this date or later',
    ),
    'to?': type('string').describe(
      '(yyyy-mm-dd hh:mm:ss) return tracks created at this date or earlier',
    ),
  }),
)
export const DurationParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
    const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
      const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
      return name === undefined ? acc : { ...acc, [name]: value }
    }, {})
    return Object.keys(out).length > 0 ? out : data
  },
  type({
    'from?': type('string')
      .pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      })
      .describe('Return tracks with at least this duration value'),
    'to?': type('string')
      .pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      })
      .describe('Return tracks with at most this duration value'),
  }),
)
export const FakePlaylistIdParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const FollowerIdParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const FollowingIdParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const GenresParamsSchema = type('string')
export const IdsParamsSchema = type('string')
export const LimitParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1 & number.integer <= 200')
export const LinkedPartitioningParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const OffsetParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const PlaylistIdParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const QParamsSchema = type('string')
export const RedirectUriParamsSchema = type('string')
export const RepostPlaylistIdParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const ResponseTypeParamsSchema = type("'code' | 'token' | 'code_and_token'")
export const ScopeParamsSchema = type('string')
export const SecretTokenParamsSchema = type('string')
export const StateParamsSchema = type('string')
export const TagParamsSchema = type('string')
export const TagsParamsSchema = type('string')
export const TestTrackIdParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const TrackIdParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const UrlParamsSchema = type('string')
export const UserIdParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const UserIdToFollowParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})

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
      schema: type(CommentsSchema).or(CommentsListSchema),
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
  content: { 'application/json; charset=utf-8': { schema: type('string') } },
  description: 'Found',
}
export const LegacyPlaylistResponse = {
  content: {
    'application/json; charset=utf-8': {
      schema: type({
        'artwork_url?': type('string').describe('URL to a JPEG image.'),
        'created_at?': type('string').describe('Created timestamp.'),
        'description?': type('string').describe('Playlist description.'),
        'downloadable?': type('boolean').describe('is downloadable.'),
        'duration?': type('number.integer').describe('Playlist duration.'),
        'ean?': type('string').describe('European Article Number.'),
        'embeddable_by?': type('string').describe('Embeddable by.'),
        'genre?': type('string').describe('Playlist genre.'),
        'id?': type('number.integer').describe('Playlist identifier.'),
        'kind?': type('string').describe('Type of Soundcloud object (playlist).'),
        'label_id?': type('number.integer').describe('Label user identifier.'),
        'label_name?': type('string').describe('Label name.'),
        'last_modified?': type('string').describe('Last modified timestamp.'),
        'license?': type('string').describe('License.'),
        'permalink?': type('string').describe('Playlist permalink.'),
        'permalink_url?': type('string').describe('Playlist permalink URL.'),
        'playlist_type?': type('string').describe('Type of playlist.'),
        'purchase_title?': type('string').describe('Purchase title.'),
        'purchase_url?': type('string').describe('Purchase URL.'),
        'release?': type('string').describe('Release.'),
        'release_day?': type('number.integer').describe('Day of release.'),
        'release_month?': type('number.integer').describe('Month of release.'),
        'release_year?': type('number.integer').describe('Year of release.'),
        'sharing?': type('string').describe('Type of sharing (private/public).'),
        'streamable?': type('boolean').describe('Is streamable.'),
        'tag_list?': type('string').describe('Tags.'),
        'title?': type('string').describe('Playlist title.'),
        'track_count?': type('number.integer').describe('Count of tracks.'),
        'tracks?': type(
          type({
            'artwork_url?': type('string').describe('URL to a JPEG image.'),
            'bpm?': type('number.integer').describe('Tempo.'),
            'comment_count?': type('number.integer').describe('Number of comments.'),
            'commentable?': type('boolean').describe('Is commentable.'),
            'created_at?': type('string').describe('Created timestamp.'),
            'description?': type('string').describe('Track description.'),
            'download_count?': type('number.integer').describe('NUmber of downloads.'),
            'downloadable?': type('string').describe('Is downloadable.'),
            'duration?': type('number.integer').describe('Track duration.'),
            'embeddable_by?': type('string').describe('Embeddable by.'),
            'favoritings_count?': type('number.integer').describe('Number of favoritings.'),
            'genre?': type('string').describe('Genre'),
            'id?': type('number.integer').describe('Track identifier.'),
            'isrc?': type('string').describe('ISRC code.'),
            'key_signature?': type('string').describe('Key signature.'),
            'kind?': type('string').describe('Type of object (track).'),
            'label_name?': type('string').describe('Label user name.'),
            'license?': type('string').describe('License'),
            'permalink_url?': type('string').describe('Permalink URL.'),
            'playback_count?': type('number.integer').describe('Number of plays.'),
            'purchase_title?': type('string').describe('Purchase title.'),
            'purchase_url?': type('string').describe('Purchase URL.'),
            'release?': type('string').describe('Release.'),
            'release_day?': type('number.integer').describe('Day of release.'),
            'release_month?': type('number.integer').describe('Month of release.'),
            'release_year?': type('number.integer').describe('Year of release.'),
            'sharing?': type('string').describe('Type of sharing (public/private).'),
            'stream_url?': type('string').describe('URL to stream.'),
            'streamable?': type('boolean').describe('Is streamable.'),
            'tag_list?': type('string').describe('Tags.'),
            'title?': type('string').describe('Track title.'),
            'uri?': type('string').describe('Track URI.'),
            'user?': MetaUserSchema.describe('User who uploaded a track'),
            'user_favorite?': type('boolean').describe("Is user's favourite."),
            'user_playback_count?': type('number.integer').describe('Number of plays by a user.'),
            'waveform_url?': type('string').describe('Waveform URL.'),
          }).describe('Soundcloud Track object.'),
        )
          .array()
          .describe('List of tracks.'),
        'type?': type('string').describe('Playlist type.'),
        'uri?': type('string').describe('Playlist URI.'),
        'user?': MetaUserSchema,
        'user_id?': type('number.integer').describe('User identifier.'),
      }).describe('Soundcloud Playlist Object'),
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
      schema: type(PlaylistsSchema).or(PlaylistsArraySchema),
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
      schema: type(TracksSchema).or(TracksListSchema),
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
      schema: type(UsersSchema).or(UsersListSchema),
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
  query: {
    '~standard': type({
      client_id: 'string',
      redirect_uri: 'string',
      response_type: "'code' | 'token' | 'code_and_token'",
      scope: 'string',
      'state?': 'string',
    })['~standard'],
  },
})

export const postLikesPlaylistsPlaylistIdHandler = defineHandler({
  param: {
    '~standard': type({
      playlist_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const deleteLikesPlaylistsPlaylistIdHandler = defineHandler({
  param: {
    '~standard': type({
      playlist_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const postLikesTracksTrackIdHandler = defineHandler({
  param: {
    '~standard': type({
      track_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const deleteLikesTracksTrackIdHandler = defineHandler({
  param: {
    '~standard': type({
      track_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getMeHandler = defineHandler({})

export const getMeActivitiesHandler = defineHandler({
  query: {
    '~standard': type({
      'access?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'playable' | 'preview' | 'blocked'").array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
    })['~standard'],
  },
})

export const getMeActivitiesAllOwnHandler = defineHandler({
  query: {
    '~standard': type({
      'access?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'playable' | 'preview' | 'blocked'").array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
    })['~standard'],
  },
})

export const getMeActivitiesTracksHandler = defineHandler({
  query: {
    '~standard': type({
      'access?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'playable' | 'preview' | 'blocked'").array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
    })['~standard'],
  },
})

export const getMeConnectionsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getMeConnectionsConnectionIdHandler = defineHandler({
  param: {
    '~standard': type({
      connection_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getMeFavoritesIdsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
    })['~standard'],
  },
})

export const getMeFollowersHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
    })['~standard'],
  },
})

export const getMeFollowersFollowerIdHandler = defineHandler({
  param: {
    '~standard': type({
      follower_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getMeFollowingsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getMeFollowingsTracksHandler = defineHandler({
  query: {
    '~standard': type({
      'access?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'playable' | 'preview' | 'blocked'").array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getMeFollowingsUserIdHandler = defineHandler({
  param: {
    '~standard': type({
      user_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const putMeFollowingsUserIdHandler = defineHandler({
  param: {
    '~standard': type({
      user_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const deleteMeFollowingsUserIdHandler = defineHandler({
  param: {
    '~standard': type({
      user_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getMeLikesTracksHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'linked_partitioning?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getMePlaylistsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
    })['~standard'],
  },
})

export const getMePlaylistsPlaylistIdHandler = defineHandler({
  param: {
    '~standard': type({
      playlist_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getMeTracksHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'linked_partitioning?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getMeTracksTrackIdHandler = defineHandler({
  param: {
    '~standard': type({
      track_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const postOauth2TokenHandler = defineHandler({
  form: {
    '~standard': type(type(AuthorizationCodeSchema).or(RefreshTokenSchema)).or(PasswordSchema)[
      '~standard'
    ],
  },
})

export const getPlaylistsHandler = defineHandler({
  query: {
    '~standard': type({
      q: 'string',
      'access?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'playable' | 'preview' | 'blocked'").array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'linked_partitioning?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postPlaylistsHandler = defineHandler({
  json: { '~standard': CreateUpdatePlaylistRequestSchema['~standard'] },
})

export const getPlaylistsPlaylistIdHandler = defineHandler({
  param: {
    '~standard': type({
      playlist_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'secret_token?': 'string',
      'access?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'playable' | 'preview' | 'blocked'").array(),
      ),
    })['~standard'],
  },
})

export const putPlaylistsPlaylistIdHandler = defineHandler({
  param: {
    '~standard': type({
      playlist_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': CreateUpdatePlaylistRequestSchema['~standard'] },
})

export const deletePlaylistsPlaylistIdHandler = defineHandler({
  param: {
    '~standard': type({
      playlist_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getPlaylistsPlaylistIdRepostersHandler = defineHandler({
  param: {
    '~standard': type({
      playlist_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
    })['~standard'],
  },
})

export const getPlaylistsPlaylistIdTracksHandler = defineHandler({
  param: {
    '~standard': type({
      playlist_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'secret_token?': 'string',
      'access?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'playable' | 'preview' | 'blocked'").array(),
      ),
      'linked_partitioning?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postRepostsPlaylistsPlaylistIdHandler = defineHandler({
  param: {
    '~standard': type({
      playlist_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const deleteRepostsPlaylistsPlaylistIdHandler = defineHandler({
  param: {
    '~standard': type({
      playlist_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const postRepostsTracksTrackIdHandler = defineHandler({
  param: {
    '~standard': type({
      track_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const deleteRepostsTracksTrackIdHandler = defineHandler({
  param: {
    '~standard': type({
      track_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getResolveHandler = defineHandler({
  query: { '~standard': type({ url: 'string' })['~standard'] },
})

export const getTracksHandler = defineHandler({
  query: {
    '~standard': type({
      q: 'string',
      'ids?': 'string',
      'genres?': 'string',
      'tags?': 'string',
      'bpm?': type({
        'from?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Return tracks with at least this bpm value'),
        'to?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Return tracks with at most this bpm value'),
      }),
      'duration?': type({
        'from?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Return tracks with at least this duration value'),
        'to?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Return tracks with at most this duration value'),
      }),
      'created_at?': type({
        'from?': type('string').describe(
          '(yyyy-mm-dd hh:mm:ss) return tracks created at this date or later',
        ),
        'to?': type('string').describe(
          '(yyyy-mm-dd hh:mm:ss) return tracks created at this date or earlier',
        ),
      }),
      'access?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'playable' | 'preview' | 'blocked'").array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'linked_partitioning?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postTracksHandler = defineHandler({
  form: {
    '~standard': type({
      'track[artwork_data]?': 'File',
      'track[asset_data]': 'File',
      'track[commentable]?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'track[description]?': 'string',
      'track[downloadable]?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'track[embeddable_by]?': type("'all' | 'me' | 'none'").describe(
        'who can embed this track "all", "me", or "none"',
      ),
      'track[genre]?': 'string',
      'track[isrc]?': 'string',
      'track[label_name]?': 'string',
      'track[license]?': type(
        "'no-rights-reserved' | 'all-rights-reserved' | 'cc-by' | 'cc-by-nc' | 'cc-by-nd' | 'cc-by-sa' | 'cc-by-nc-nd' | 'cc-by-nc-sa'",
      ).describe(
        'Possible values: no-rights-reserved, all-rights-reserved, cc-by, cc-by-nc, cc-by-nd, cc-by-sa, cc-by-nc-nd, cc-by-nc-sa',
      ),
      'track[permalink]?': 'string',
      'track[purchase_url]?': 'string',
      'track[release]?': 'string',
      'track[release_date]?': type('string').describe(
        'string, formatted as yyyy-mm-dd, representing release date',
      ),
      'track[sharing]?': "'public' | 'private'",
      'track[streamable]?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'track[tag_list]?': type('string').describe(
        'The tag_list property contains a list of tags separated by spaces. Multiword tags are quoted in double quotes. We also support machine tags that follow the pattern NAMESPACE:KEY=VALUE. For example: geo:lat=43.555 camel:size=medium “machine:tag=with space” Machine tags are not revealed to the user on the track pages.',
      ),
      'track[title]': 'string',
    })['~standard'],
  },
})

export const getTracksTrackIdHandler = defineHandler({
  param: {
    '~standard': type({
      track_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'secret_token?': 'string' })['~standard'] },
})

export const putTracksTrackIdHandler = defineHandler({
  param: {
    '~standard': type({
      track_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'track[artwork_data]?': 'File',
      'track[asset_data]?': 'File',
      'track[commentable]?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'track[description]?': 'string',
      'track[downloadable]?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'track[embeddable_by]?': type("'all' | 'me' | 'none'").describe(
        'who can embed this track "all", "me", or "none"',
      ),
      'track[genre]?': 'string',
      'track[isrc]?': 'string',
      'track[label_name]?': 'string',
      'track[license]?': type(
        "'no-rights-reserved' | 'all-rights-reserved' | 'cc-by' | 'cc-by-nc' | 'cc-by-nd' | 'cc-by-sa' | 'cc-by-nc-nd' | 'cc-by-nc-sa'",
      ).describe(
        'Possible values: no-rights-reserved, all-rights-reserved, cc-by, cc-by-nc, cc-by-nd, cc-by-sa, cc-by-nc-nd, cc-by-nc-sa',
      ),
      'track[permalink]?': 'string',
      'track[purchase_url]?': 'string',
      'track[release]?': 'string',
      'track[release_date]?': type('string').describe(
        'string, formatted as yyyy-mm-dd, representing release date',
      ),
      'track[sharing]?': "'public' | 'private'",
      'track[streamable]?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'track[tag_list]?': type('string').describe(
        'The tag_list property contains a list of tags separated by spaces. Multiword tags are quoted in double quotes. We also support machine tags that follow the pattern NAMESPACE:KEY=VALUE. For example: geo:lat=43.555 camel:size=medium “machine:tag=with space” Machine tags are not revealed to the user on the track pages.',
      ),
      'track[title]?': 'string',
    })['~standard'],
  },
  json: { '~standard': TrackMetadataRequestSchema['~standard'] },
})

export const deleteTracksTrackIdHandler = defineHandler({
  param: {
    '~standard': type({
      track_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getTracksTrackIdCommentsHandler = defineHandler({
  param: {
    '~standard': type({
      track_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'linked_partitioning?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postTracksTrackIdCommentsHandler = defineHandler({
  param: {
    '~standard': type({
      track_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getTracksTrackIdFavoritersHandler = defineHandler({
  param: {
    '~standard': type({
      track_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getTracksTrackIdRelatedHandler = defineHandler({
  param: {
    '~standard': type({
      track_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'access?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'playable' | 'preview' | 'blocked'").array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'linked_partitioning?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getTracksTrackIdRepostersHandler = defineHandler({
  param: {
    '~standard': type({
      track_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
    })['~standard'],
  },
})

export const getTracksTrackIdStreamsHandler = defineHandler({
  param: {
    '~standard': type({
      track_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'secret_token?': 'string' })['~standard'] },
})

export const getUsersHandler = defineHandler({
  query: {
    '~standard': type({
      q: 'string',
      'ids?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'linked_partitioning?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getUsersUserIdHandler = defineHandler({
  param: {
    '~standard': type({
      user_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getUsersUserIdCommentsHandler = defineHandler({
  param: {
    '~standard': type({
      user_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getUsersUserIdFavoritesHandler = defineHandler({
  param: {
    '~standard': type({
      user_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'linked_partitioning?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getUsersUserIdFollowersHandler = defineHandler({
  param: {
    '~standard': type({
      user_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
    })['~standard'],
  },
})

export const getUsersUserIdFollowingsHandler = defineHandler({
  param: {
    '~standard': type({
      user_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
    })['~standard'],
  },
})

export const getUsersUserIdFollowingsFollowingIdHandler = defineHandler({
  param: {
    '~standard': type({
      user_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      following_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getUsersUserIdLikesTracksHandler = defineHandler({
  param: {
    '~standard': type({
      user_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'access?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'playable' | 'preview' | 'blocked'").array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'linked_partitioning?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getUsersUserIdPlaylistsHandler = defineHandler({
  param: {
    '~standard': type({
      user_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'access?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'playable' | 'preview' | 'blocked'").array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'linked_partitioning?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getUsersUserIdTracksHandler = defineHandler({
  param: {
    '~standard': type({
      user_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'access?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'playable' | 'preview' | 'blocked'").array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'linked_partitioning?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getUsersUserIdWebProfilesHandler = defineHandler({
  param: {
    '~standard': type({
      user_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
    })['~standard'],
  },
})
