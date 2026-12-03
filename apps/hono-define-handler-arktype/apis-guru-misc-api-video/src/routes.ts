import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const AccessTokenSchema = type({
  'access_token?': type('string').describe(
    'The access token containing security credentials allowing you to acccess the API. The token lasts for one hour.',
  ),
  'expires_in?': type('number.integer').describe(
    'Lists the time in seconds when your access token expires. It lasts for one hour.',
  ),
  'refresh_token?': type('string').describe(
    'A token you can use to get the next access token when your current access token expires.',
  ),
  'token_type?': type('string').describe('The type of token you have.'),
})

export type AccessToken = typeof AccessTokenSchema.infer

export const AccountSchema = type({
  'environment?': type('string').describe(
    'Deprecated. Whether you are using your production or sandbox API key will impact what environment is displayed here, as well as stats and features information. If you use your sandbox key, the environment is "sandbox." If you use your production key, the environment is "production."',
  ),
  'features?': type('string[]').describe(
    'Deprecated. What features are enabled for your account. Choices include: app.dynamic_metadata - the ability to dynamically tag videos to better segment and understand your audiences, app.event_log - the ability to create and retrieve a log detailing how your videos were interacted with, player.white_label - the ability to customise your player, stats.player_events - the ability to see statistics about how your player is being used, transcode.mp4_support - the ability to reformat content into mp4 using the H264 codec.',
  ),
  'quota?': type({
    'quotaRemaining?': type('number').describe('Deprecated'),
    'quotaTotal?': type('number').describe('Deprecated'),
    'quotaUsed?': type('number').describe('Deprecated'),
  }).describe('Deprecated'),
})

export type Account = typeof AccountSchema.infer

export const AuthenticatePayloadSchema = type({
  apiKey: type('string').describe(
    'Your account API key. You can use your sandbox API key, or you can use your production API key.',
  ),
})

export type AuthenticatePayload = typeof AuthenticatePayloadSchema.infer

export const BadRequestSchema = scope({
  BadRequestSchema: {
    'name?': 'string',
    'problems?': [
      'BadRequestSchema[]',
      ':',
      (data: unknown[], ctx) => new Set(data).size === data.length,
    ],
    'status?': 'number.integer',
    'title?': 'string',
    'type?': 'string',
  },
}).export().BadRequestSchema

export type BadRequest = typeof BadRequestSchema.infer

export const BytesRangeSchema = type({
  'from?': type('number.integer').describe(
    'The starting point for the range of bytes for a chunk of a video.',
  ),
  'to?': type('number.integer').describe(
    'The ending point for the range of bytes for a chunk of a video.',
  ),
  'total?': type('number.integer').describe('The total number of bytes in the provided range.'),
})

export type BytesRange = typeof BytesRangeSchema.infer

export const SubtitleSchema = type({
  'default?': type('boolean').describe(
    'Whether you will have subtitles or not. True for yes you will have subtitles, false for no you will not have subtitles.',
  ),
  'src?': 'string',
  'srclang?': 'string',
  'uri?': 'string',
})

export type Subtitle = typeof SubtitleSchema.infer

export const PaginationLinkSchema = type({
  'rel?': type('string').and(/^self$/),
  'uri?': 'string.url',
})

export type PaginationLink = typeof PaginationLinkSchema.infer

export const PaginationSchema = type({
  'currentPage?': type('number.integer').describe('The current page index.'),
  'currentPageItems?': type('number.integer').describe('The number of items on the current page.'),
  'itemsTotal?': type('number.integer').describe('Total number of items that exist.'),
  links: type(PaginationLinkSchema).array(),
  'pageSize?': type('number.integer').describe('Maximum number of item per page.'),
  'pagesTotal?': type('number.integer').describe('Number of items listed in the current page.'),
})

export type Pagination = typeof PaginationSchema.infer

export const CaptionsListResponseSchema = type({
  'data?': type(SubtitleSchema).array(),
  'pagination?': PaginationSchema,
})

export type CaptionsListResponse = typeof CaptionsListResponseSchema.infer

export const CaptionsUpdatePayloadSchema = type({ 'default?': 'boolean' })

export type CaptionsUpdatePayload = typeof CaptionsUpdatePayloadSchema.infer

export const CaptionsUploadPayloadSchema = type({
  file: type('File').describe('The video text track (VTT) you want to upload.'),
})

export type CaptionsUploadPayload = typeof CaptionsUploadPayloadSchema.infer

export const ChapterSchema = type({
  'language?': 'string',
  'src?': type('string').describe(
    'The link to your VTT file, which contains your chapters information for the video.',
  ),
  'uri?': 'string',
})

export type Chapter = typeof ChapterSchema.infer

export const ChaptersListResponseSchema = type({
  'data?': type(ChapterSchema).array(),
  'pagination?': PaginationSchema,
})

export type ChaptersListResponse = typeof ChaptersListResponseSchema.infer

export const ChaptersUpdatePayloadSchema = type({
  file: type('File').describe('The VTT file describing the chapters you want to upload.'),
})

export type ChaptersUpdatePayload = typeof ChaptersUpdatePayloadSchema.infer

export const LinkSchema = type({ 'rel?': 'string', 'uri?': 'string' })

export type Link = typeof LinkSchema.infer

export const LiveStreamAssetsSchema = type({
  'hls?': type('string.url').describe(
    'The http live streaming (HLS) link for your live video stream.',
  ),
  'iframe?': type('string').describe(
    'The embed code for the iframe containing your live video stream.',
  ),
  'player?': type('string.url').describe(
    'A link to the video player that is playing your live stream.',
  ),
  'thumbnail?': type('string.url').describe('A link to the thumbnail for your video.'),
})

export type LiveStreamAssets = typeof LiveStreamAssetsSchema.infer

export const LiveStreamSchema = type({
  'assets?': LiveStreamAssetsSchema,
  'broadcasting?': type('boolean').describe(
    'Whether or not you are broadcasting the live video you recorded for others to see. True means you are broadcasting to viewers, false means you are not.',
  ),
  'liveStreamId?': type('string').describe(
    'The unique identifier for the live stream. Live stream IDs begin with "li."',
  ),
  'name?': type('string').describe('The name of your live stream.'),
  'playerId?': type('string').describe('The unique identifier for the player.'),
  'public?': type('boolean').describe(
    'BETA FEATURE Please limit all public = false ("private") livestreams to 3,000 users. Whether your video can be viewed by everyone, or requires authentication to see it. A setting of false will require a unique token for each view.',
  ),
  'record?': type('boolean').describe('Whether you are recording or not.'),
  'streamKey?': type('string').describe(
    'The unique, private stream key that you use to begin streaming.',
  ),
})

export type LiveStream = typeof LiveStreamSchema.infer

export const LiveStreamCreatePayloadSchema = type({
  name: type('string').describe('Add a name for your live stream here.'),
  'playerId?': type('string').describe('The unique identifier for the player.'),
  'public?': type('boolean').describe(
    'BETA FEATURE Please limit all public = false ("private") livestreams to 3,000 users. Whether your video can be viewed by everyone, or requires authentication to see it. A setting of false will require a unique token for each view.',
  ),
  'record?': type('boolean').describe(
    'Whether you are recording or not. True for record, false for not record.',
  ),
})

export type LiveStreamCreatePayload = typeof LiveStreamCreatePayloadSchema.infer

export const LiveStreamListResponseSchema = type({
  data: type(LiveStreamSchema).array(),
  pagination: PaginationSchema,
})

export type LiveStreamListResponse = typeof LiveStreamListResponseSchema.infer

export const LiveStreamSessionClientSchema = type({
  'name?': type('string').describe('The name of the browser used to view the live stream session.'),
  'type?': type('string').describe('The type of client used to view the live stream session.'),
  'version?': type('string').describe(
    'The version of the browser used to view the live stream session.',
  ),
}).describe('What kind of browser the viewer is using for the live stream session.')

export type LiveStreamSessionClient = typeof LiveStreamSessionClientSchema.infer

export const LiveStreamSessionDeviceSchema = type({
  'model?': type('string').describe('The specific model of the device, if known.'),
  'type?': type('string').describe('What the type is like desktop, laptop, mobile.'),
  'vendor?': type('string').describe(
    'If known, what the brand of the device is, like Apple, Dell, etc.',
  ),
}).describe('What type of device the user is on when in the live stream session.')

export type LiveStreamSessionDevice = typeof LiveStreamSessionDeviceSchema.infer

export const LiveStreamSessionLocationSchema = type({
  'city?': type('string').describe('The city of the viewer of the live stream.'),
  'country?': type('string').describe('The country of the viewer of the live stream.'),
}).describe('The location of the viewer of the live stream.')

export type LiveStreamSessionLocation = typeof LiveStreamSessionLocationSchema.infer

export const VideoSessionOsSchema = type({
  'name?': type('string').describe('The name of the operating system.'),
  'shortname?': type('string').describe(
    'The nickname for the operating system, often representing the version.',
  ),
  'version?': type('string').describe('The version of the operating system.'),
}).describe('The operating system the viewer is on.')

export type VideoSessionOs = typeof VideoSessionOsSchema.infer

export const LiveStreamSessionReferrerSchema = type({
  'medium?': type('string').describe(
    'The type of search that brought the viewer to the live stream. Organic would be they found it on their own, paid would be they found it via an advertisement.',
  ),
  'searchTerm?': type('string').describe(
    'What term they searched for that led them to the live stream.',
  ),
  'source?': type('string').describe(
    'Where the viewer came from to see the live stream (usually where they searched from).',
  ),
  'url?': type('string').describe(
    'The website the viewer of the live stream was referred to in order to view the live stream.',
  ),
})

export type LiveStreamSessionReferrer = typeof LiveStreamSessionReferrerSchema.infer

export const LiveStreamSessionSessionSchema = type({
  'endedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the session ended, with the date and time presented in ISO-8601 format.'),
  'loadedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the session started, with the date and time presented in ISO-8601 format.'),
  'sessionId?': type('string').describe(
    'A unique identifier for your session. You can use this to track what happens during a specific session.',
  ),
})

export type LiveStreamSessionSession = typeof LiveStreamSessionSessionSchema.infer

export const LiveStreamSessionSchema = type({
  'client?': LiveStreamSessionClientSchema,
  'device?': LiveStreamSessionDeviceSchema,
  'location?': LiveStreamSessionLocationSchema,
  'os?': VideoSessionOsSchema,
  'referrer?': LiveStreamSessionReferrerSchema,
  'session?': LiveStreamSessionSessionSchema,
})

export type LiveStreamSession = typeof LiveStreamSessionSchema.infer

export const LiveStreamThumbnailUploadPayloadSchema = type({
  file: type('File').describe('The image to be added as a thumbnail.'),
})

export type LiveStreamThumbnailUploadPayload = typeof LiveStreamThumbnailUploadPayloadSchema.infer

export const LiveStreamUpdatePayloadSchema = type({
  'name?': type('string').describe('The name you want to use for your live stream.'),
  'playerId?': type('string').describe(
    'The unique ID for the player associated with a live stream that you want to update.',
  ),
  'public?': type('boolean').describe(
    'BETA FEATURE Please limit all public = false ("private") livestreams to 3,000 users. Whether your video can be viewed by everyone, or requires authentication to see it. A setting of false will require a unique token for each view.',
  ),
  'record?': type('boolean').describe(
    'Use this to indicate whether you want the recording on or off. On is true, off is false.',
  ),
})

export type LiveStreamUpdatePayload = typeof LiveStreamUpdatePayloadSchema.infer

export const MetadataSchema = type({
  'key?': type('string').describe('The constant that defines the data set.'),
  'value?': type('string').describe('A variable which belongs to the data set.'),
})

export type Metadata = typeof MetadataSchema.infer

export const NotFoundSchema = type({
  'name?': 'string',
  'status?': 'number.integer',
  'title?': 'string',
  'type?': 'string',
})

export type NotFound = typeof NotFoundSchema.infer

export const PlayerinputSchema = type({
  'backgroundBottom?': type('string').describe(
    'RGBA color: bottom 50% of background. Default: rgba(0, 0, 0, .7)',
  ),
  'backgroundText?': type('string').describe(
    'RGBA color for title text. Default: rgba(255, 255, 255, 1)',
  ),
  'backgroundTop?': type('string').describe(
    'RGBA color: top 50% of background. Default: rgba(0, 0, 0, .7)',
  ),
  'enableApi?': type('boolean').describe('enable/disable player SDK access. Default: true'),
  'enableControls?': type('boolean').describe('enable/disable player controls. Default: true'),
  'forceAutoplay?': type('boolean').describe('enable/disable player autoplay. Default: false'),
  'forceLoop?': type('boolean').describe('enable/disable looping. Default: false'),
  'hideTitle?': type('boolean').describe('enable/disable title. Default: false'),
  'link?': type('string').describe('RGBA color for all controls. Default: rgba(255, 255, 255, 1)'),
  'linkHover?': type('string').describe(
    'RGBA color for all controls when hovered. Default: rgba(255, 255, 255, 1)',
  ),
  'text?': type('string').describe('RGBA color for timer text. Default: rgba(255, 255, 255, 1)'),
  'trackBackground?': type('string').describe(
    'RGBA color playback bar: background. Default: rgba(255, 255, 255, .2)',
  ),
  'trackPlayed?': type('string').describe(
    'RGBA color playback bar: played content. Default: rgba(88, 131, 255, .95)',
  ),
  'trackUnplayed?': type('string').describe(
    'RGBA color playback bar: downloaded but unplayed (buffered) content. Default: rgba(255, 255, 255, .35)',
  ),
})

export type Playerinput = typeof PlayerinputSchema.infer

export const PlayerSchema = type(PlayerinputSchema).and(
  type({
    'assets?': type({
      'link?': type('string').describe('The path to the file containing your logo.'),
      'logo?': type('string').describe('The name of the file containing the logo you want to use.'),
    }),
    'createdAt?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('When the player was created, presented in ISO-8601 format.'),
    'linkActive?': type('string').describe('Deprecated'),
    'playerId?': 'string',
    'shapeAspect?': type('string').describe('Deprecated'),
    'shapeBackgroundBottom?': type('string').describe('Deprecated'),
    'shapeBackgroundTop?': type('string').describe('Deprecated'),
    'shapeMargin?': type('number.integer').describe('Deprecated'),
    'shapeRadius?': type('number.integer').describe('Deprecated'),
    'updatedAt?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('When the player was last updated, presented in ISO-8601 format.'),
  }),
)

export type Player = typeof PlayerSchema.infer

export const PlayerSessionEventSchema = type({
  'at?': 'number.integer',
  'emittedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When an event occurred, presented in ISO-8601 format.'),
  'from?': 'number.integer',
  'to?': 'number.integer',
  'type?': type('string').describe(
    'Possible values are: ready, play, pause, resume, seek.backward, seek.forward, end',
  ),
})

export type PlayerSessionEvent = typeof PlayerSessionEventSchema.infer

export const PlayerCreationPayloadSchema = PlayerinputSchema

export type PlayerCreationPayload = typeof PlayerCreationPayloadSchema.infer

export const PlayerUpdatePayloadSchema = PlayerinputSchema

export type PlayerUpdatePayload = typeof PlayerUpdatePayloadSchema.infer

export const PlayersListResponseSchema = type({
  'data?': type(PlayerSchema).array(),
  'pagination?': PaginationSchema,
})

export type PlayersListResponse = typeof PlayersListResponseSchema.infer

export const PlayersUploadLogoPayloadSchema = type({
  file: type('File').describe('The name of the file you want to use for your logo.'),
  link: type('string').describe('The path to the file you want to upload and use as a logo.'),
})

export type PlayersUploadLogoPayload = typeof PlayersUploadLogoPayloadSchema.infer

export const QualitySchema = type({
  'quality?': type("'240p' | '360p' | '480p' | '720p' | '1080p' | '2160p'").describe(
    'The quality of the video you have, in pixels. Choices include 360p, 480p, 720p, 1080p, and 2160p.',
  ),
  'status?': type("'waiting' | 'encoding' | 'encoded' | 'failed'").describe(
    'The status of your video. Statuses include waiting - the video is waiting to be encoded. encoding - the video is in the process of being encoded. encoded - the video was successfully encoded. failed - the video failed to be encoded.',
  ),
})

export type Quality = typeof QualitySchema.infer

export const RawStatisticsListLiveStreamAnalyticsResponseSchema = type({
  'data?': type(LiveStreamSessionSchema).array(),
  'pagination?': PaginationSchema,
})

export type RawStatisticsListLiveStreamAnalyticsResponse =
  typeof RawStatisticsListLiveStreamAnalyticsResponseSchema.infer

export const RawStatisticsListPlayerSessionEventsResponseSchema = type({
  'data?': type(PlayerSessionEventSchema).array(),
  'pagination?': PaginationSchema,
})

export type RawStatisticsListPlayerSessionEventsResponse =
  typeof RawStatisticsListPlayerSessionEventsResponseSchema.infer

export const VideoSessionClientSchema = type({
  'name?': type('string').describe('The name of the browser used to view the video session.'),
  'type?': type('string').describe('The type of client used to view the video session.'),
  'version?': type('string').describe('The version of the browser used to view the video session.'),
}).describe('What kind of browser the viewer is using for the video session.')

export type VideoSessionClient = typeof VideoSessionClientSchema.infer

export const VideoSessionDeviceSchema = type({
  'model?': type('string').describe('The specific model of the device, if known.'),
  'type?': type('string').describe('What the type is like desktop, laptop, mobile.'),
  'vendor?': type('string').describe(
    'If known, what the brand of the device is, like Apple, Dell, etc.',
  ),
}).describe('What type of device the user is on when in the video session.')

export type VideoSessionDevice = typeof VideoSessionDeviceSchema.infer

export const VideoSessionLocationSchema = type({
  'city?': type('string').describe('The city of the viewer.'),
  'country?': type('string').describe('The country of the viewer.'),
}).describe('The location of the viewer.')

export type VideoSessionLocation = typeof VideoSessionLocationSchema.infer

export const VideoSessionReferrerSchema = type({
  'medium?': type('string').describe(
    'How they arrived at the site, for example organic or paid. Organic meaning they found it themselves and paid meaning they followed a link from an advertisement.',
  ),
  'searchTerm?': type('string').describe(
    'The search term they typed to arrive at the video session.',
  ),
  'source?': type('string').describe(
    'The source the referrer came from to the video session. For example if they searched through google to find the stream.',
  ),
  'url?': type('string').describe('The link the viewer used to reach the video session.'),
})

export type VideoSessionReferrer = typeof VideoSessionReferrerSchema.infer

export const VideoSessionSessionSchema = type({
  'endedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the video session ended, presented in ISO-8601 format.'),
  'loadedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the video session started, presented in ISO-8601 format.'),
  'sessionId?': type('string').describe(
    'The unique identifier for the session that you can use to track what happens during it.',
  ),
})

export type VideoSessionSession = typeof VideoSessionSessionSchema.infer

export const VideoSessionSchema = type({
  'client?': VideoSessionClientSchema,
  'device?': VideoSessionDeviceSchema,
  'location?': VideoSessionLocationSchema,
  'os?': VideoSessionOsSchema,
  'referrer?': VideoSessionReferrerSchema,
  'session?': VideoSessionSessionSchema,
})

export type VideoSession = typeof VideoSessionSchema.infer

export const RawStatisticsListSessionsResponseSchema = type({
  'data?': type(VideoSessionSchema).array(),
  'pagination?': PaginationSchema,
})

export type RawStatisticsListSessionsResponse = typeof RawStatisticsListSessionsResponseSchema.infer

export const RefreshTokenPayloadSchema = type({
  refreshToken: type('string').describe(
    "The refresh token is either the first refresh token you received when you authenticated with the auth/api-key endpoint, or it's the refresh token from the last time you used the auth/refresh endpoint. Place this in the body of your request to obtain a new access token (which is valid for an hour) and a new refresh token.\n",
  ),
})

export type RefreshTokenPayload = typeof RefreshTokenPayloadSchema.infer

export const TokenCreatePayloadSchema = type({
  'ttl?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'Time in seconds that the token will be active. A value of 0 means that the token has no exipration date. The default is to have no expiration.',
  ),
})

export type TokenCreatePayload = typeof TokenCreatePayloadSchema.infer

export const UploadTokenSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the token was created, displayed in ISO-8601 format.'),
  'expiresAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the token expires, displayed in ISO-8601 format.'),
  'token?': type('string').describe(
    'The unique identifier for the token you will use to authenticate an upload.',
  ),
  'ttl?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'Time-to-live - how long the upload token is valid for.',
  ),
})

export type UploadToken = typeof UploadTokenSchema.infer

export const TokenListResponseSchema = type({
  data: type(UploadTokenSchema).array(),
  pagination: PaginationSchema,
})

export type TokenListResponse = typeof TokenListResponseSchema.infer

export const TokenUploadPayloadSchema = type({
  file: type('File').describe('The path to the video you want to upload.'),
  'videoId?': type('string').describe(
    'The video id returned by the first call to this endpoint in a large video upload scenario.',
  ),
})

export type TokenUploadPayload = typeof TokenUploadPayloadSchema.infer

export const VideoAssetsSchema = type({
  'hls?': type('string.url').describe(
    'This is the manifest URL. For HTTP Live Streaming (HLS), when a HLS video stream is initiated, the first file to download is the manifest. This file has the extension M3U8, and provides the video player with information about the various bitrates available for streaming.',
  ),
  'iframe?': type('string').describe('Code to use video from a third party website'),
  'mp4?': type('string.url').describe('Available only if mp4Support is enabled. Raw mp4 url.'),
  'player?': type('string.url').describe('Raw url of the player.'),
  'thumbnail?': type('string.url').describe('Poster of the video.'),
}).describe(
  'Collection of details about the video object that you can use to work with the video object.',
)

export type VideoAssets = typeof VideoAssetsSchema.infer

export const VideoSourceLiveStreamLinkSchema = type({ 'rel?': 'string', 'uri?': 'string' })

export type VideoSourceLiveStreamLink = typeof VideoSourceLiveStreamLinkSchema.infer

export const VideoSourceLiveStreamSchema = type({
  'links?': type(VideoSourceLiveStreamLinkSchema).array(),
  'liveStreamId?': type('string').describe('The unique identifier for the live stream.'),
}).describe('This appears if the video is from a Live Record.')

export type VideoSourceLiveStream = typeof VideoSourceLiveStreamSchema.infer

export const VideoSourceSchema = type({
  'liveStream?': VideoSourceLiveStreamSchema,
  'type?': 'string',
  'uri?': type('string').describe('The URL where the video is stored.'),
}).describe('Source information about the video.')

export type VideoSource = typeof VideoSourceSchema.infer

export const VideoSchema = type({
  'assets?': VideoAssetsSchema,
  'description?': type('string').describe('A description for the video content.\n'),
  'metadata?': type(MetadataSchema)
    .array()
    .describe(
      'Metadata you can use to categorise and filter videos. Metadata is a list of dictionaries, where each dictionary represents a key value pair for categorising a video. [Dynamic Metadata](https://api.video/blog/endpoints/dynamic-metadata) allows you to define a key that allows any value pair.\n',
    ),
  'mp4Support?': type('boolean').describe(
    'This lets you know whether mp4 is supported. If enabled, an mp4 URL will be provided in the response for the video.\n',
  ),
  'panoramic?': type('boolean').describe('Defines if video is panoramic.\n'),
  'playerId?': type('string').describe('The id of the player that will be applied on the video.\n'),
  'public?': type('boolean').describe(
    'Defines if the content is publicly reachable or if a unique token is needed for each play session. Default is true. Tutorials on [private videos](https://api.video/blog/endpoints/private-videos).\n',
  ),
  'publishedAt?': type('string').describe(
    'The date and time the API created the video. Date and time are provided using ISO-8601 UTC format.',
  ),
  'source?': VideoSourceSchema,
  'tags?': type('unknown[]').describe(
    'One array of tags (each tag is a string) in order to categorize a video. Tags may include spaces. \n',
  ),
  'title?': type('string').describe('The title of the video content.\n'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the video was updated. Date and time are provided using ISO-8601 UTC format.',
  ),
  'videoId?': type('string').describe('The unique identifier of the video object.'),
})

export type Video = typeof VideoSchema.infer

export const VideoCreatePayloadSchema = type({
  'description?': type('string').describe('A brief description of your video.'),
  'metadata?': type(MetadataSchema)
    .array()
    .describe(
      'A list of key value pairs that you use to provide metadata for your video. These pairs can be made dynamic, allowing you to segment your audience. Read more on [dynamic metadata](https://api.video/blog/endpoints/dynamic-metadata).',
    ),
  'mp4Support?': type('boolean').describe('Enables mp4 version in addition to streamed version.'),
  'panoramic?': type('boolean').describe('Indicates if your video is a 360/immersive video.'),
  'playerId?': type('string').describe('The unique identification number for your video player.'),
  'public?': type('boolean').describe(
    'Whether your video can be viewed by everyone, or requires authentication to see it. A setting of false will require a unique token for each view. Default is true. Tutorials on [private videos](https://api.video/blog/endpoints/private-videos).',
  ),
  'publishedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The API uses ISO-8601 format for time, and includes 3 places for milliseconds.'),
  'source?': type('string').describe(
    'If you add a video already on the web, this is where you enter the url for the video.',
  ),
  'tags?': type('string[]').describe('A list of tags you want to use to describe your video.'),
  title: type('string').describe('The title of your new video.'),
})

export type VideoCreatePayload = typeof VideoCreatePayloadSchema.infer

export const VideoThumbnailPickPayloadSchema = type({
  timecode: type('string')
    .and(/00:00:00.00/)
    .describe(
      'Frame in video to be used as a placeholder before the video plays. \nExample: \'"00:01:00.000" for 1 minute into the video.\'\nValid Patterns: \n"hh:mm:ss.ms"\n"hh:mm:ss:frameNumber"\n"124" (integer value is reported as seconds) \nIf selection is out of range, "00:00:00.00" will be chosen.',
    ),
})

export type VideoThumbnailPickPayload = typeof VideoThumbnailPickPayloadSchema.infer

export const VideoThumbnailUploadPayloadSchema = type({
  file: type('File').describe('The image to be added as a thumbnail.'),
})

export type VideoThumbnailUploadPayload = typeof VideoThumbnailUploadPayloadSchema.infer

export const VideoUpdatePayloadSchema = type({
  'description?': type('string').describe('A brief description of the video.'),
  'metadata?': type(MetadataSchema)
    .array()
    .describe(
      'A list (array) of dictionaries where each dictionary contains a key value pair that describes the video. As with tags, you must send the complete list of metadata you want as whatever you send here will overwrite the existing metadata for the video. [Dynamic Metadata](https://api.video/blog/endpoints/dynamic-metadata) allows you to define a key that allows any value pair.',
    ),
  'mp4Support?': type('boolean').describe('Whether the player supports the mp4 format.'),
  'panoramic?': type('boolean').describe('Whether the video is a 360 degree or immersive video.'),
  'playerId?': type('string').describe(
    'The unique ID for the player you want to associate with your video.',
  ),
  'public?': type('boolean').describe(
    'Whether the video is publicly available or not. False means it is set to private. Default is true. Tutorials on [private videos](https://api.video/blog/endpoints/private-videos).',
  ),
  'tags?': type('string[]').describe(
    'A list of terms or words you want to tag the video with. Make sure the list includes all the tags you want as whatever you send in this list will overwrite the existing list for the video.',
  ),
  'title?': type('string').describe('The title you want to use for your video.'),
})

export type VideoUpdatePayload = typeof VideoUpdatePayloadSchema.infer

export const VideoUploadPayloadSchema = type({
  file: type('File').describe(
    'The path to the video you would like to upload. The path must be local. If you want to use a video from an online source, you must use the "/videos" endpoint and add the "source" parameter when you create a new video.',
  ),
})

export type VideoUploadPayload = typeof VideoUploadPayloadSchema.infer

export const VideosListResponseSchema = type({
  data: type(VideoSchema).array(),
  pagination: PaginationSchema,
})

export type VideosListResponse = typeof VideosListResponseSchema.infer

export const VideostatusEncodingMetadataSchema = type({
  'aspectRatio?': 'string',
  'audioCodec?': type('string').describe(
    'The method used to compress and decompress digital audio for your video.',
  ),
  'bitrate?': type('number').describe('The number of bits processed per second.'),
  'duration?': type('number.integer').describe('The length of the video.'),
  'framerate?': type('number.integer').describe(
    'The frequency with which consecutive images or frames appear on a display. Shown in this API as frames per second (fps).',
  ),
  'height?': type('number.integer').describe('The height of the video in pixels.'),
  'samplerate?': type('number.integer').describe(
    'How many samples per second a digital audio system uses to record an audio signal. The higher the rate, the higher the frequencies that can be recorded. They are presented in this API using hertz.',
  ),
  'videoCodec?': type('string').describe(
    'The method used to compress and decompress digital video. API Video supports all codecs in the libavcodec library. ',
  ),
  'width?': type('number.integer').describe('The width of the video in pixels.'),
})

export type VideostatusEncodingMetadata = typeof VideostatusEncodingMetadataSchema.infer

export const VideostatusEncodingSchema = type({
  'metadata?': VideostatusEncodingMetadataSchema,
  'playable?': type('boolean').describe('Whether the video is playable or not.'),
  'qualities?': type(QualitySchema)
    .array()
    .describe('Available qualities the video can be viewed in.'),
})

export type VideostatusEncoding = typeof VideostatusEncodingSchema.infer

export const VideostatusIngestSchema = type({
  'filesize?': type('number.integer').describe('The size of your file in bytes.'),
  'receivedBytes?': type(BytesRangeSchema)
    .array()
    .describe('The total number of bytes received, listed for each chunk of the upload.'),
  'status?': type("'missing' | 'uploading' | 'uploaded'").describe(
    'There are three possible ingest statuses. missing - you are missing information required to ingest the video. uploading - the video is in the process of being uploaded. uploaded - the video is ready for use.',
  ),
}).describe(
  'Details about the capturing, transferring, and storing of your video for use immediately or in the future.',
)

export type VideostatusIngest = typeof VideostatusIngestSchema.infer

export const VideostatusSchema = type({
  'encoding?': VideostatusEncodingSchema,
  'ingest?': VideostatusIngestSchema,
})

export type Videostatus = typeof VideostatusSchema.infer

export const WebhookSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When an webhook was created, presented in ISO-8601 format.'),
  'events?': type('string[]').describe('A list of events that will trigger the webhook.'),
  'url?': type('string').describe('URL of the webhook'),
  'webhookId?': type('string').describe('Unique identifier of the webhook'),
})

export type Webhook = typeof WebhookSchema.infer

export const WebhooksCreatePayloadSchema = type({
  events: type('string[]').describe(
    'A list of the webhooks that you are subscribing to. There are Currently four webhook options:\n* ```video.encoding.quality.completed```  When a new video is uploaded into your account, it will be encoded into several different HLS sizes/bitrates.  When each version is encoded, your webhook will get a notification.  It will look like ```{ \\"type\\": \\"video.encoding.quality.completed\\", \\"emittedAt\\": \\"2021-01-29T16:46:25.217+01:00\\", \\"videoId\\": \\"viXXXXXXXX\\", \\"encoding\\": \\"hls\\", \\"quality\\": \\"720p\\"} ```. This request says that the 720p HLS encoding was completed.\n* ```live-stream.broadcast.started```  When a livestream begins broadcasting, the broadcasting parameter changes from false to true, and this webhook fires.\n* ```live-stream.broadcast.ended```  This event fores when the livestream has finished broadcasting, and the broadcasting parameter flips from false to true.\n* ```video.source.recorded```  This event is similar to ```video.encoding.quality.completed```, but tells you if a livestream has been recorded as a VOD.',
  ),
  url: type('string').describe(
    'The the url to which HTTP notifications are sent. It could be any http or https URL.',
  ),
})

export type WebhooksCreatePayload = typeof WebhooksCreatePayloadSchema.infer

export const WebhooksListResponseSchema = type({
  'data?': type(WebhookSchema).array(),
  'pagination?': PaginationSchema,
})

export type WebhooksListResponse = typeof WebhooksListResponseSchema.infer

export const CurrentPageParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const PageSizeParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})

export const BearerAuthSecurityScheme = { scheme: 'bearer', type: 'http' }

export const getAccountHandler = defineHandler({
  response: { '~standard': AccountSchema['~standard'] },
})

export const getAnalyticsLiveStreamsLiveStreamIdHandler = defineHandler({
  param: { '~standard': type({ liveStreamId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'period?': 'string',
      'currentPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': RawStatisticsListLiveStreamAnalyticsResponseSchema['~standard'] },
})

export const getAnalyticsSessionsSessionIdEventsHandler = defineHandler({
  param: { '~standard': type({ sessionId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'currentPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': RawStatisticsListPlayerSessionEventsResponseSchema['~standard'] },
})

export const getAnalyticsVideosVideoIdHandler = defineHandler({
  param: { '~standard': type({ videoId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'period?': 'string',
      'metadata?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'currentPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': RawStatisticsListSessionsResponseSchema['~standard'] },
})

export const postAuthApiKeyHandler = defineHandler({
  json: { '~standard': AuthenticatePayloadSchema['~standard'] },
  response: { '~standard': AccessTokenSchema['~standard'] },
})

export const postAuthRefreshHandler = defineHandler({
  json: { '~standard': RefreshTokenPayloadSchema['~standard'] },
  response: { '~standard': AccessTokenSchema['~standard'] },
})

export const getLiveStreamsHandler = defineHandler({
  query: {
    '~standard': type({
      'streamKey?': 'string',
      'name?': 'string',
      'sortBy?': 'string',
      'sortOrder?': "'asc' | 'desc'",
      'currentPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': LiveStreamListResponseSchema['~standard'] },
})

export const postLiveStreamsHandler = defineHandler({
  json: { '~standard': LiveStreamCreatePayloadSchema['~standard'] },
  response: { '~standard': LiveStreamSchema['~standard'] },
})

export const getLiveStreamsLiveStreamIdHandler = defineHandler({
  param: { '~standard': type({ liveStreamId: 'string' })['~standard'] },
  response: { '~standard': LiveStreamSchema['~standard'] },
})

export const deleteLiveStreamsLiveStreamIdHandler = defineHandler({
  param: { '~standard': type({ liveStreamId: 'string' })['~standard'] },
})

export const patchLiveStreamsLiveStreamIdHandler = defineHandler({
  param: { '~standard': type({ liveStreamId: 'string' })['~standard'] },
  json: { '~standard': LiveStreamUpdatePayloadSchema['~standard'] },
  response: { '~standard': LiveStreamSchema['~standard'] },
})

export const postLiveStreamsLiveStreamIdThumbnailHandler = defineHandler({
  param: { '~standard': type({ liveStreamId: 'string' })['~standard'] },
  form: { '~standard': LiveStreamThumbnailUploadPayloadSchema['~standard'] },
  response: { '~standard': LiveStreamSchema['~standard'] },
})

export const deleteLiveStreamsLiveStreamIdThumbnailHandler = defineHandler({
  param: { '~standard': type({ liveStreamId: 'string' })['~standard'] },
  response: { '~standard': LiveStreamSchema['~standard'] },
})

export const getPlayersHandler = defineHandler({
  query: {
    '~standard': type({
      'sortBy?': "'createdAt' | 'updatedAt'",
      'sortOrder?': "'asc' | 'desc'",
      'currentPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PlayersListResponseSchema['~standard'] },
})

export const postPlayersHandler = defineHandler({
  json: { '~standard': PlayerCreationPayloadSchema['~standard'] },
  response: { '~standard': PlayerSchema['~standard'] },
})

export const getPlayersPlayerIdHandler = defineHandler({
  param: { '~standard': type({ playerId: 'string' })['~standard'] },
  response: { '~standard': PlayerSchema['~standard'] },
})

export const deletePlayersPlayerIdHandler = defineHandler({
  param: { '~standard': type({ playerId: 'string' })['~standard'] },
})

export const patchPlayersPlayerIdHandler = defineHandler({
  param: { '~standard': type({ playerId: 'string' })['~standard'] },
  json: { '~standard': PlayerUpdatePayloadSchema['~standard'] },
  response: { '~standard': PlayerSchema['~standard'] },
})

export const postPlayersPlayerIdLogoHandler = defineHandler({
  param: { '~standard': type({ playerId: 'string' })['~standard'] },
  form: { '~standard': PlayersUploadLogoPayloadSchema['~standard'] },
  response: { '~standard': PlayerSchema['~standard'] },
})

export const deletePlayersPlayerIdLogoHandler = defineHandler({
  param: { '~standard': type({ playerId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postUploadHandler = defineHandler({
  query: { '~standard': type({ token: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'content-range?': type('string').and(/^bytes [0-9]*-[0-9]*\/[0-9]*$/) })[
      '~standard'
    ],
  },
  form: { '~standard': TokenUploadPayloadSchema['~standard'] },
  response: { '~standard': VideoSchema['~standard'] },
})

export const getUploadTokensHandler = defineHandler({
  query: {
    '~standard': type({
      'sortBy?': "'createdAt' | 'ttl'",
      'sortOrder?': "'asc' | 'desc'",
      'currentPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': TokenListResponseSchema['~standard'] },
})

export const postUploadTokensHandler = defineHandler({
  json: { '~standard': TokenCreatePayloadSchema['~standard'] },
  response: { '~standard': UploadTokenSchema['~standard'] },
})

export const getUploadTokensUploadTokenHandler = defineHandler({
  param: { '~standard': type({ uploadToken: 'string' })['~standard'] },
  response: { '~standard': UploadTokenSchema['~standard'] },
})

export const deleteUploadTokensUploadTokenHandler = defineHandler({
  param: { '~standard': type({ uploadToken: 'string' })['~standard'] },
})

export const getVideosHandler = defineHandler({
  query: {
    '~standard': type({
      'title?': 'string',
      'tags?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'metadata?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'description?': 'string',
      'liveStreamId?': 'string',
      'sortBy?': 'string',
      'sortOrder?': 'string',
      'currentPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': VideosListResponseSchema['~standard'] },
})

export const postVideosHandler = defineHandler({
  json: { '~standard': VideoCreatePayloadSchema['~standard'] },
  response: { '~standard': VideoSchema['~standard'] },
})

export const getVideosVideoIdHandler = defineHandler({
  param: { '~standard': type({ videoId: 'string' })['~standard'] },
  response: { '~standard': VideoSchema['~standard'] },
})

export const deleteVideosVideoIdHandler = defineHandler({
  param: { '~standard': type({ videoId: 'string' })['~standard'] },
})

export const patchVideosVideoIdHandler = defineHandler({
  param: { '~standard': type({ videoId: 'string' })['~standard'] },
  json: { '~standard': VideoUpdatePayloadSchema['~standard'] },
  response: { '~standard': VideoSchema['~standard'] },
})

export const getVideosVideoIdCaptionsHandler = defineHandler({
  param: { '~standard': type({ videoId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'currentPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CaptionsListResponseSchema['~standard'] },
})

export const getVideosVideoIdCaptionsLanguageHandler = defineHandler({
  param: { '~standard': type({ videoId: 'string', language: 'string' })['~standard'] },
  response: { '~standard': SubtitleSchema['~standard'] },
})

export const postVideosVideoIdCaptionsLanguageHandler = defineHandler({
  param: { '~standard': type({ videoId: 'string', language: 'string' })['~standard'] },
  form: { '~standard': CaptionsUploadPayloadSchema['~standard'] },
  response: { '~standard': SubtitleSchema['~standard'] },
})

export const deleteVideosVideoIdCaptionsLanguageHandler = defineHandler({
  param: { '~standard': type({ videoId: 'string', language: 'string' })['~standard'] },
})

export const patchVideosVideoIdCaptionsLanguageHandler = defineHandler({
  param: { '~standard': type({ videoId: 'string', language: 'string' })['~standard'] },
  json: { '~standard': CaptionsUpdatePayloadSchema['~standard'] },
  response: { '~standard': SubtitleSchema['~standard'] },
})

export const getVideosVideoIdChaptersHandler = defineHandler({
  param: { '~standard': type({ videoId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'currentPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ChaptersListResponseSchema['~standard'] },
})

export const getVideosVideoIdChaptersLanguageHandler = defineHandler({
  param: { '~standard': type({ videoId: 'string', language: 'string' })['~standard'] },
  response: { '~standard': ChapterSchema['~standard'] },
})

export const postVideosVideoIdChaptersLanguageHandler = defineHandler({
  param: { '~standard': type({ videoId: 'string', language: 'string' })['~standard'] },
  form: { '~standard': ChaptersUpdatePayloadSchema['~standard'] },
  response: { '~standard': ChapterSchema['~standard'] },
})

export const deleteVideosVideoIdChaptersLanguageHandler = defineHandler({
  param: { '~standard': type({ videoId: 'string', language: 'string' })['~standard'] },
})

export const postVideosVideoIdSourceHandler = defineHandler({
  param: { '~standard': type({ videoId: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'content-range?': type('string').and(/^bytes [0-9]*-[0-9]*\/[0-9]*$/) })[
      '~standard'
    ],
  },
  form: { '~standard': VideoUploadPayloadSchema['~standard'] },
  response: { '~standard': VideoSchema['~standard'] },
})

export const getVideosVideoIdStatusHandler = defineHandler({
  param: { '~standard': type({ videoId: 'string' })['~standard'] },
  response: { '~standard': VideostatusSchema['~standard'] },
})

export const postVideosVideoIdThumbnailHandler = defineHandler({
  param: { '~standard': type({ videoId: 'string' })['~standard'] },
  form: { '~standard': VideoThumbnailUploadPayloadSchema['~standard'] },
  response: { '~standard': VideoSchema['~standard'] },
})

export const patchVideosVideoIdThumbnailHandler = defineHandler({
  param: { '~standard': type({ videoId: 'string' })['~standard'] },
  json: { '~standard': VideoThumbnailPickPayloadSchema['~standard'] },
  response: { '~standard': VideoSchema['~standard'] },
})

export const getWebhooksHandler = defineHandler({
  query: {
    '~standard': type({
      'events?': 'string',
      'currentPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': WebhooksListResponseSchema['~standard'] },
})

export const postWebhooksHandler = defineHandler({
  json: { '~standard': WebhooksCreatePayloadSchema['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const getWebhooksWebhookIdHandler = defineHandler({
  param: { '~standard': type({ webhookId: 'string' })['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const deleteWebhooksWebhookIdHandler = defineHandler({
  param: { '~standard': type({ webhookId: 'string' })['~standard'] },
})
