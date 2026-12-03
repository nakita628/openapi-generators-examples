import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AccessTokenSchema = Schema.Struct({
  access_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The access token containing security credentials allowing you to acccess the API. The token lasts for one hour.',
      jsonSchemaExamples: [
        'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImp0aSI6IjUyZWM4NWUyMjFkODZjOWI0NDQ5NzBhMjQwMzUyOWQ4MDQyNGQ3ZmJjYjFlYWM2MjVlM2VkMjI2YWRlNTcxMDY2NDUyZDc0NjdhN2E4NjI0In0.eyJhdWQiOiJsaWJjYXN0IiwianRpIjoiNTJlYzg1ZTIyMWQ4NmM5YjQ0NDk3MGEyNDAzNTI5ZDgwNDI0ZDdmYmNiMWVhYzYyNWUzZWQyMjZhZGU1NzEwNjY0NTJkNzQ2N2E3YTg2MjQiLCJpYXQiOjE1MjUyNzYxNDcsIm5iZiI6MTUyNTI3NjE0NywiZXhwIjoxNTI1Mjc5NzQ3LCJzdWIiOiJ1c01vbml0b3IiLCJzY29wZXMiOlsibW9uaXRvci5saWJjYXN0LmNvbSJdLCJjb250ZXh0Ijp7InVzZXIiOiJ1c01vbml0b3IiLCJwcm9qZWN0IjoicHJNb25pdG9yIiwibWVtYmVyIjoibWVNb25pdG9yIn19.rUvishDNyJLNlI4W5VmguNecm5KD2uZgPkKJQbaqw-cJbSrVxkSbiKYtk_E3cz3WT7-IS2yFTsYN3uIo5Rbit8_HftweyEp2bdBRI8yjR6oZZ1sNJJXswISN1i2kk4r-aaxu7Xxf_LtsjOMUj_YZsvcc2nqBXPKjHbJCJryx3DDJaIcymOqao7nhQaCCQyrQooAXNTYs4E9fWN1dC_x2O-zok5TuG-xhEW-umwxfSUMWNgSTkz38ACceQ0PCJSgB3jqjDH4MwC7B3ppEPZuK5E6JhKeyRlalswRyYq3UQPnVeMTam7YQHsuTgbehF6WySW8i44o7V_MCe9hjPdp-WA',
      ],
    }),
  ),
  expires_in: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Lists the time in seconds when your access token expires. It lasts for one hour.',
    }),
  ),
  refresh_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token you can use to get the next access token when your current access token expires.',
      jsonSchemaExamples: [
        'def50200a28d88fb9aaa921be78eeb5604b071101a334899a7d5fc7492cf8ea752962ddc8961fe5c126101d4ecacd980396eb2fd494995b812dffcb98256c4277f790d1f658fc2d2e34f350740544e5232d69d68d34c648271d706c5e7049adac0b1832d0fdf71809715cc7e97fa63f65966deadb501a55ff469b0fd23a637cb6acbe9d9b8594a17f09efc2efeed82984764a0065d5e29c950c7b081a61ba2aaa192be3085c400ee37eac50fa9320ce2cfe8916c8165418d23e9f91b6a5c8515e1d74ee193a5a1ca01954fbff27361c20184240be2359e0afbed0bf1c762cf872450b5e8b5d4704f4fd9583e4470adc98409dd42965709712806bd9019378a72eea0b4912ce684ffd833db5806ab84174f905db2a75380071d004615c944bb8f8c4045cce7234c2be9a2330522cf7f067b8e58f57cffb6edb4b7ef91313e12bcde47e5e76ceee7fa52990132288f345d33ed917ae4fd54b7284f8964d898e97e1ee3bc4157f75d7fee63976e4be66ac1ec32ef74afa533f0eb593523f226cbec57d196ac8962',
      ],
    }),
  ),
  token_type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('bearer'))).annotate({
    description: 'The type of token you have.',
  }),
}).annotate({
  jsonSchemaExamples: [
    { access_token: 'est', expires_in: 3600, refresh_token: 'cillum', token_type: 'qui nulla l' },
  ],
})

export type AccessToken = Schema.Schema.Type<typeof AccessTokenSchema>

export const AccountSchema = Schema.Struct({
  environment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Deprecated. Whether you are using your production or sandbox API key will impact what environment is displayed here, as well as stats and features information. If you use your sandbox key, the environment is "sandbox." If you use your production key, the environment is "production."',
    }),
  ),
  features: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Deprecated. What features are enabled for your account. Choices include: app.dynamic_metadata - the ability to dynamically tag videos to better segment and understand your audiences, app.event_log - the ability to create and retrieve a log detailing how your videos were interacted with, player.white_label - the ability to customise your player, stats.player_events - the ability to see statistics about how your player is being used, transcode.mp4_support - the ability to reformat content into mp4 using the H264 codec.',
      jsonSchemaExamples: ['["app.dynamic_metadata, app.event_log"]'],
    }),
  ),
  quota: Schema.optionalKey(
    Schema.Struct({
      quotaRemaining: Schema.optionalKey(Schema.Number.annotate({ description: 'Deprecated' })),
      quotaTotal: Schema.optionalKey(Schema.Number.annotate({ description: 'Deprecated' })),
      quotaUsed: Schema.optionalKey(Schema.Number.annotate({ description: 'Deprecated' })),
    }).annotate({ description: 'Deprecated' }),
  ),
}).annotate({ jsonSchemaDeprecated: true })

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const AuthenticatePayloadSchema = Schema.Struct({
  apiKey: Schema.String.annotate({
    description:
      'Your account API key. You can use your sandbox API key, or you can use your production API key.',
  }),
}).annotate({ jsonSchemaExamples: [{ apiKey: '9VxMaPgsaFg7EBqmuspSzF7' }] })

export type AuthenticatePayload = Schema.Schema.Type<typeof AuthenticatePayloadSchema>

type BadRequestType = {
  name?: string
  problems?: readonly BadRequestType[]
  status?: number
  title?: string
  type?: string
}

export const BadRequestSchema: Schema.Codec<BadRequestType, unknown> = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  problems: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => BadRequestSchema)).check(Schema.isUnique()),
  ),
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
})

export type BadRequest = Schema.Schema.Type<typeof BadRequestSchema>

export const BytesRangeSchema = Schema.Struct({
  from: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The starting point for the range of bytes for a chunk of a video.',
      jsonSchemaExamples: [0],
    }),
  ),
  to: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ending point for the range of bytes for a chunk of a video.',
      jsonSchemaExamples: [9999],
    }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of bytes in the provided range.',
      jsonSchemaExamples: [10000],
    }),
  ),
})

export type BytesRange = Schema.Schema.Type<typeof BytesRangeSchema>

export const SubtitleSchema = Schema.Struct({
  default: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether you will have subtitles or not. True for yes you will have subtitles, false for no you will not have subtitles.',
    jsonSchemaExamples: [false],
  }),
  src: Schema.optionalKey(Schema.String),
  srclang: Schema.optionalKey(Schema.String),
  uri: Schema.optionalKey(Schema.String),
})

export type Subtitle = Schema.Schema.Type<typeof SubtitleSchema>

export const PaginationLinkSchema = Schema.Struct({
  rel: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^self$/))),
  uri: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
})

export type PaginationLink = Schema.Schema.Type<typeof PaginationLinkSchema>

export const PaginationSchema = Schema.Struct({
  currentPage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The current page index.',
      readOnly: true,
    }),
  ),
  currentPageItems: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of items on the current page.',
      readOnly: true,
    }),
  ),
  itemsTotal: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of items that exist.',
      readOnly: true,
    }),
  ),
  links: Schema.Array(PaginationLinkSchema),
  pageSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Maximum number of item per page.',
      readOnly: true,
    }),
  ),
  pagesTotal: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of items listed in the current page.',
      readOnly: true,
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      currentPage: 3,
      currentPageItems: 20,
      itemsTotal: 123,
      links: {
        first: { rel: 'first', uri: '/videos/search?currentPage=1&pageSize=20' },
        last: { rel: 'last', uri: '/videos/search?currentPage=6&pageSize=20' },
        next: { rel: 'next', uri: '/videos/search?currentPage=4&pageSize=20' },
        previous: { rel: 'previous', uri: '/videos/search?currentPage=2&pageSize=20' },
      },
      pageSize: 20,
      pagesTotal: 7,
    },
  ],
})

export type Pagination = Schema.Schema.Type<typeof PaginationSchema>

export const CaptionsListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(SubtitleSchema)),
  pagination: Schema.optionalKey(PaginationSchema),
})

export type CaptionsListResponse = Schema.Schema.Type<typeof CaptionsListResponseSchema>

export const CaptionsUpdatePayloadSchema = Schema.Struct({
  default: Schema.optionalKey(Schema.Boolean),
})

export type CaptionsUpdatePayload = Schema.Schema.Type<typeof CaptionsUpdatePayloadSchema>

export const CaptionsUploadPayloadSchema = Schema.Struct({
  file: Schema.instanceOf(File).annotate({
    description: 'The video text track (VTT) you want to upload.',
    jsonSchemaExamples: ['https://cdn.api.video/vod/vi3N6cDinStg3oBbN79GklWS/captions/en.vtt'],
  }),
})

export type CaptionsUploadPayload = Schema.Schema.Type<typeof CaptionsUploadPayloadSchema>

export const ChapterSchema = Schema.Struct({
  language: Schema.optionalKey(Schema.String),
  src: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The link to your VTT file, which contains your chapters information for the video.',
      jsonSchemaExamples: ['https://cdn.api.video/vod/vi3N6cDinStg3oBbN79GklWS/chapters/fr.vtt'],
    }),
  ),
  uri: Schema.optionalKey(Schema.String),
})

export type Chapter = Schema.Schema.Type<typeof ChapterSchema>

export const ChaptersListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ChapterSchema)),
  pagination: Schema.optionalKey(PaginationSchema),
})

export type ChaptersListResponse = Schema.Schema.Type<typeof ChaptersListResponseSchema>

export const ChaptersUpdatePayloadSchema = Schema.Struct({
  file: Schema.instanceOf(File).annotate({
    description: 'The VTT file describing the chapters you want to upload.',
  }),
})

export type ChaptersUpdatePayload = Schema.Schema.Type<typeof ChaptersUpdatePayloadSchema>

export const LinkSchema = Schema.Struct({
  rel: Schema.optionalKey(Schema.String),
  uri: Schema.optionalKey(Schema.String),
})

export type Link = Schema.Schema.Type<typeof LinkSchema>

export const LiveStreamAssetsSchema = Schema.Struct({
  hls: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The http live streaming (HLS) link for your live video stream.',
      jsonSchemaExamples: ['https://live.api.video/li4pqNqGUkhKfWcBGpZVLRY5.m3u8'],
    }),
  ),
  iframe: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The embed code for the iframe containing your live video stream.',
      jsonSchemaExamples: [
        '<iframe src=\\"https://embed.api.video/live/li4pqNqGUkhKfWcBGpZVLRY5\\" width=\\"100%\\" height=\\"100%\\" frameborder=\\"0\\" scrolling=\\"no\\" allowfullscreen=\\"\\"></iframe>',
      ],
    }),
  ),
  player: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'A link to the video player that is playing your live stream.',
      jsonSchemaExamples: ['https://embed.api.video/live/li400mYKSgQ6xs7taUeSaEKr'],
    }),
  ),
  thumbnail: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'A link to the thumbnail for your video.',
      jsonSchemaExamples: ['https://cdn.api.video/live/li400mYKSgQ6xs7taUeSaEKr/thumbnail.jpg'],
    }),
  ),
})

export type LiveStreamAssets = Schema.Schema.Type<typeof LiveStreamAssetsSchema>

export const LiveStreamSchema = Schema.Struct({
  assets: Schema.optionalKey(LiveStreamAssetsSchema),
  broadcasting: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether or not you are broadcasting the live video you recorded for others to see. True means you are broadcasting to viewers, false means you are not.',
      jsonSchemaExamples: [true],
    }),
  ),
  liveStreamId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the live stream. Live stream IDs begin with "li."',
      jsonSchemaExamples: ['li400mYKSgQ6xs7taUeSaEKr'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of your live stream.',
      jsonSchemaExamples: ['My Live Stream'],
    }),
  ),
  playerId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the player.',
      jsonSchemaExamples: ['pl45d5vFFGrfdsdsd156dGhh'],
    }),
  ),
  public: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'BETA FEATURE Please limit all public = false ("private") livestreams to 3,000 users. Whether your video can be viewed by everyone, or requires authentication to see it. A setting of false will require a unique token for each view.',
      jsonSchemaExamples: [true],
    }),
  ),
  record: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether you are recording or not.',
      jsonSchemaExamples: [true],
    }),
  ),
  streamKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique, private stream key that you use to begin streaming.',
      jsonSchemaExamples: ['cc1b4df0-d1c5-4064-a8f9-9f0368385135'],
    }),
  ),
})

export type LiveStream = Schema.Schema.Type<typeof LiveStreamSchema>

export const LiveStreamCreatePayloadSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Add a name for your live stream here.',
    jsonSchemaExamples: ['My Live Stream Video'],
  }),
  playerId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the player.',
      jsonSchemaExamples: ['pl4f4ferf5erfr5zed4fsdd'],
    }),
  ),
  public: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'BETA FEATURE Please limit all public = false ("private") livestreams to 3,000 users. Whether your video can be viewed by everyone, or requires authentication to see it. A setting of false will require a unique token for each view.',
    }),
  ),
  record: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether you are recording or not. True for record, false for not record.',
    jsonSchemaExamples: [true],
  }),
}).annotate({
  jsonSchemaExamples: [{ name: 'Test live', playerId: 'pl4f4ferf5erfr5zed4fsdd', record: true }],
})

export type LiveStreamCreatePayload = Schema.Schema.Type<typeof LiveStreamCreatePayloadSchema>

export const LiveStreamListResponseSchema = Schema.Struct({
  data: Schema.Array(LiveStreamSchema),
  pagination: PaginationSchema,
})

export type LiveStreamListResponse = Schema.Schema.Type<typeof LiveStreamListResponseSchema>

export const LiveStreamSessionClientSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the browser used to view the live stream session.',
      jsonSchemaExamples: ['Firefox'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of client used to view the live stream session.',
      jsonSchemaExamples: ['browser'],
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The version of the browser used to view the live stream session.',
      jsonSchemaExamples: ['67.0'],
    }),
  ),
}).annotate({
  description: 'What kind of browser the viewer is using for the live stream session.',
})

export type LiveStreamSessionClient = Schema.Schema.Type<typeof LiveStreamSessionClientSchema>

export const LiveStreamSessionDeviceSchema = Schema.Struct({
  model: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The specific model of the device, if known.',
      jsonSchemaExamples: ['unknown'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'What the type is like desktop, laptop, mobile.',
      jsonSchemaExamples: ['desktop'],
    }),
  ),
  vendor: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If known, what the brand of the device is, like Apple, Dell, etc.',
      jsonSchemaExamples: ['Dell'],
    }),
  ),
}).annotate({ description: 'What type of device the user is on when in the live stream session.' })

export type LiveStreamSessionDevice = Schema.Schema.Type<typeof LiveStreamSessionDeviceSchema>

export const LiveStreamSessionLocationSchema = Schema.Struct({
  city: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The city of the viewer of the live stream.',
      jsonSchemaExamples: ['Paris'],
    }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The country of the viewer of the live stream.',
      jsonSchemaExamples: ['France'],
    }),
  ),
}).annotate({ description: 'The location of the viewer of the live stream.' })

export type LiveStreamSessionLocation = Schema.Schema.Type<typeof LiveStreamSessionLocationSchema>

export const VideoSessionOsSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the operating system.',
      jsonSchemaExamples: ['Microsoft Windows'],
    }),
  ),
  shortname: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The nickname for the operating system, often representing the version.',
      jsonSchemaExamples: ['W10'],
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The version of the operating system.',
      jsonSchemaExamples: ['Windows 10'],
    }),
  ),
}).annotate({ description: 'The operating system the viewer is on.' })

export type VideoSessionOs = Schema.Schema.Type<typeof VideoSessionOsSchema>

export const LiveStreamSessionReferrerSchema = Schema.Struct({
  medium: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of search that brought the viewer to the live stream. Organic would be they found it on their own, paid would be they found it via an advertisement.',
      jsonSchemaExamples: ['organic'],
    }),
  ),
  searchTerm: Schema.optionalKey(
    Schema.String.annotate({
      description: 'What term they searched for that led them to the live stream.',
      jsonSchemaExamples: ['video stream'],
    }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Where the viewer came from to see the live stream (usually where they searched from).',
      jsonSchemaExamples: ['https://google.com'],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The website the viewer of the live stream was referred to in order to view the live stream.',
      jsonSchemaExamples: ['https://api.video'],
    }),
  ),
})

export type LiveStreamSessionReferrer = Schema.Schema.Type<typeof LiveStreamSessionReferrerSchema>

export const LiveStreamSessionSessionSchema = Schema.Struct({
  endedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the session ended, with the date and time presented in ISO-8601 format.',
      jsonSchemaExamples: ['2019-06-24T12:45:01.109+00'],
    }),
  ),
  loadedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the session started, with the date and time presented in ISO-8601 format.',
      jsonSchemaExamples: ['2019-06-24T11:45:01.109+00'],
    }),
  ),
  sessionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique identifier for your session. You can use this to track what happens during a specific session.',
    }),
  ),
})

export type LiveStreamSessionSession = Schema.Schema.Type<typeof LiveStreamSessionSessionSchema>

export const LiveStreamSessionSchema = Schema.Struct({
  client: Schema.optionalKey(LiveStreamSessionClientSchema),
  device: Schema.optionalKey(LiveStreamSessionDeviceSchema),
  location: Schema.optionalKey(LiveStreamSessionLocationSchema),
  os: Schema.optionalKey(VideoSessionOsSchema),
  referrer: Schema.optionalKey(LiveStreamSessionReferrerSchema),
  session: Schema.optionalKey(LiveStreamSessionSessionSchema),
})

export type LiveStreamSession = Schema.Schema.Type<typeof LiveStreamSessionSchema>

export const LiveStreamThumbnailUploadPayloadSchema = Schema.Struct({
  file: Schema.instanceOf(File).annotate({ description: 'The image to be added as a thumbnail.' }),
})

export type LiveStreamThumbnailUploadPayload = Schema.Schema.Type<
  typeof LiveStreamThumbnailUploadPayloadSchema
>

export const LiveStreamUpdatePayloadSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name you want to use for your live stream.',
      jsonSchemaExamples: ['My Live Stream Video'],
    }),
  ),
  playerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique ID for the player associated with a live stream that you want to update.',
      jsonSchemaExamples: ['pl45KFKdlddgk654dspkze'],
    }),
  ),
  public: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'BETA FEATURE Please limit all public = false ("private") livestreams to 3,000 users. Whether your video can be viewed by everyone, or requires authentication to see it. A setting of false will require a unique token for each view.',
    }),
  ),
  record: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Use this to indicate whether you want the recording on or off. On is true, off is false.',
      jsonSchemaExamples: [true],
    }),
  ),
})

export type LiveStreamUpdatePayload = Schema.Schema.Type<typeof LiveStreamUpdatePayloadSchema>

export const MetadataSchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The constant that defines the data set.',
      jsonSchemaExamples: ['Color'],
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A variable which belongs to the data set.',
      jsonSchemaExamples: ['Green'],
    }),
  ),
})

export type Metadata = Schema.Schema.Type<typeof MetadataSchema>

export const NotFoundSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
})

export type NotFound = Schema.Schema.Type<typeof NotFoundSchema>

export const PlayerinputSchema = Schema.Struct({
  backgroundBottom: Schema.optionalKey(
    Schema.String.annotate({
      description: 'RGBA color: bottom 50% of background. Default: rgba(0, 0, 0, .7)',
    }),
  ),
  backgroundText: Schema.optionalKey(
    Schema.String.annotate({
      description: 'RGBA color for title text. Default: rgba(255, 255, 255, 1)',
    }),
  ),
  backgroundTop: Schema.optionalKey(
    Schema.String.annotate({
      description: 'RGBA color: top 50% of background. Default: rgba(0, 0, 0, .7)',
    }),
  ),
  enableApi: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'enable/disable player SDK access. Default: true',
  }),
  enableControls: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'enable/disable player controls. Default: true',
  }),
  forceAutoplay: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'enable/disable player autoplay. Default: false',
  }),
  forceLoop: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'enable/disable looping. Default: false',
  }),
  hideTitle: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'enable/disable title. Default: false',
  }),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'RGBA color for all controls. Default: rgba(255, 255, 255, 1)',
    }),
  ),
  linkHover: Schema.optionalKey(
    Schema.String.annotate({
      description: 'RGBA color for all controls when hovered. Default: rgba(255, 255, 255, 1)',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'RGBA color for timer text. Default: rgba(255, 255, 255, 1)',
    }),
  ),
  trackBackground: Schema.optionalKey(
    Schema.String.annotate({
      description: 'RGBA color playback bar: background. Default: rgba(255, 255, 255, .2)',
    }),
  ),
  trackPlayed: Schema.optionalKey(
    Schema.String.annotate({
      description: 'RGBA color playback bar: played content. Default: rgba(88, 131, 255, .95)',
    }),
  ),
  trackUnplayed: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'RGBA color playback bar: downloaded but unplayed (buffered) content. Default: rgba(255, 255, 255, .35)',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      assets: {
        link: 'https://api.video',
        logo: 'https://cdn.api.video/player/pl14Db6oMJRH6SRVoOwORacK/logo.png',
      },
      backgroundBottom: 'rgba(94, 95, 89, 1)',
      backgroundText: 'rgba(255, 255, 255, .95)',
      backgroundTop: 'rgba(72, 4, 45, 1)',
      enableApi: true,
      enableControls: true,
      forceAutoplay: false,
      forceLoop: false,
      hideTitle: false,
      language: 'en',
      link: 'rgba(255, 0, 0, .95)',
      linkActive: 'rgba(255, 0, 0, .75)',
      linkHover: 'rgba(255, 255, 255, .75)',
      shapeAspect: 'flat',
      shapeBackgroundBottom: 'rgba(50, 50, 50, .8)',
      shapeBackgroundTop: 'rgba(50, 50, 50, .7)',
      shapeMargin: 10,
      shapeRadius: 3,
      text: 'rgba(255, 255, 255, .95)',
      trackBackground: 'rgba(0, 0, 0, 0)',
      trackPlayed: 'rgba(255, 255, 255, .95)',
      trackUnplayed: 'rgba(255, 255, 255, .1)',
    },
  ],
})

export type Playerinput = Schema.Schema.Type<typeof PlayerinputSchema>

export const PlayerSchema = (() => {
  const M0 = PlayerinputSchema
  const M1 = Schema.Struct({
    assets: Schema.optionalKey(
      Schema.Struct({
        link: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The path to the file containing your logo.',
            jsonSchemaExamples: ['path/to/my/logo/mylogo.jpg'],
          }),
        ),
        logo: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The name of the file containing the logo you want to use.',
            jsonSchemaExamples: ['mylogo.jpg'],
          }),
        ),
      }),
    ),
    createdAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'When the player was created, presented in ISO-8601 format.',
        jsonSchemaExamples: ['2020-01-31T10:17:47+00:00'],
      }),
    ),
    linkActive: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
    playerId: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['pl45KFKdlddgk654dspkze'] }),
    ),
    shapeAspect: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
    shapeBackgroundBottom: Schema.optionalKey(
      Schema.String.annotate({ description: 'Deprecated' }),
    ),
    shapeBackgroundTop: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
    shapeMargin: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Deprecated' }),
    ),
    shapeRadius: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Deprecated' }),
    ),
    updatedAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'When the player was last updated, presented in ISO-8601 format.',
        jsonSchemaExamples: ['2020-01-31T10:18:47+00:00'],
      }),
    ),
  })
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

export type Player = Schema.Schema.Type<typeof PlayerSchema>

export const PlayerSessionEventSchema = Schema.Struct({
  at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  emittedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When an event occurred, presented in ISO-8601 format.',
      jsonSchemaExamples: ['2019-06-24T11:45:01.109+00'],
    }),
  ),
  from: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  to: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Possible values are: ready, play, pause, resume, seek.backward, seek.forward, end',
      jsonSchemaExamples: ['play'],
    }),
  ),
})

export type PlayerSessionEvent = Schema.Schema.Type<typeof PlayerSessionEventSchema>

export const PlayerCreationPayloadSchema = PlayerinputSchema

export type PlayerCreationPayload = Schema.Schema.Type<typeof PlayerCreationPayloadSchema>

export const PlayerUpdatePayloadSchema = PlayerinputSchema

export type PlayerUpdatePayload = Schema.Schema.Type<typeof PlayerUpdatePayloadSchema>

export const PlayersListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(PlayerSchema)),
  pagination: Schema.optionalKey(PaginationSchema),
})

export type PlayersListResponse = Schema.Schema.Type<typeof PlayersListResponseSchema>

export const PlayersUploadLogoPayloadSchema = Schema.Struct({
  file: Schema.instanceOf(File).annotate({
    description: 'The name of the file you want to use for your logo.',
    jsonSchemaExamples: ['mylogo.jpg'],
  }),
  link: Schema.String.annotate({
    description: 'The path to the file you want to upload and use as a logo.',
    jsonSchemaExamples: ['path/to/my/logo/mylogo.jpg'],
  }),
})

export type PlayersUploadLogoPayload = Schema.Schema.Type<typeof PlayersUploadLogoPayloadSchema>

export const QualitySchema = Schema.Struct({
  quality: Schema.optionalKey(
    Schema.Literals(['240p', '360p', '480p', '720p', '1080p', '2160p']).annotate({
      description:
        'The quality of the video you have, in pixels. Choices include 360p, 480p, 720p, 1080p, and 2160p.',
      jsonSchemaExamples: ['720p'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['waiting', 'encoding', 'encoded', 'failed']).annotate({
      description:
        'The status of your video. Statuses include waiting - the video is waiting to be encoded. encoding - the video is in the process of being encoded. encoded - the video was successfully encoded. failed - the video failed to be encoded.',
    }),
  ),
})

export type Quality = Schema.Schema.Type<typeof QualitySchema>

export const RawStatisticsListLiveStreamAnalyticsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(LiveStreamSessionSchema)),
  pagination: Schema.optionalKey(PaginationSchema),
})

export type RawStatisticsListLiveStreamAnalyticsResponse = Schema.Schema.Type<
  typeof RawStatisticsListLiveStreamAnalyticsResponseSchema
>

export const RawStatisticsListPlayerSessionEventsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(PlayerSessionEventSchema)),
  pagination: Schema.optionalKey(PaginationSchema),
})

export type RawStatisticsListPlayerSessionEventsResponse = Schema.Schema.Type<
  typeof RawStatisticsListPlayerSessionEventsResponseSchema
>

export const VideoSessionClientSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the browser used to view the video session.',
      jsonSchemaExamples: ['Firefox'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of client used to view the video session.',
      jsonSchemaExamples: ['browser'],
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The version of the browser used to view the video session.',
      jsonSchemaExamples: ['67.0'],
    }),
  ),
}).annotate({ description: 'What kind of browser the viewer is using for the video session.' })

export type VideoSessionClient = Schema.Schema.Type<typeof VideoSessionClientSchema>

export const VideoSessionDeviceSchema = Schema.Struct({
  model: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The specific model of the device, if known.',
      jsonSchemaExamples: ['unknown'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'What the type is like desktop, laptop, mobile.',
      jsonSchemaExamples: ['desktop'],
    }),
  ),
  vendor: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If known, what the brand of the device is, like Apple, Dell, etc.',
      jsonSchemaExamples: ['Dell'],
    }),
  ),
}).annotate({ description: 'What type of device the user is on when in the video session.' })

export type VideoSessionDevice = Schema.Schema.Type<typeof VideoSessionDeviceSchema>

export const VideoSessionLocationSchema = Schema.Struct({
  city: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The city of the viewer.',
      jsonSchemaExamples: ['Paris'],
    }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The country of the viewer.',
      jsonSchemaExamples: ['France'],
    }),
  ),
}).annotate({ description: 'The location of the viewer.' })

export type VideoSessionLocation = Schema.Schema.Type<typeof VideoSessionLocationSchema>

export const VideoSessionReferrerSchema = Schema.Struct({
  medium: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'How they arrived at the site, for example organic or paid. Organic meaning they found it themselves and paid meaning they followed a link from an advertisement.',
      jsonSchemaExamples: ['organic'],
    }),
  ),
  searchTerm: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The search term they typed to arrive at the video session.',
    }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The source the referrer came from to the video session. For example if they searched through google to find the stream.',
      jsonSchemaExamples: ['https://google.com'],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The link the viewer used to reach the video session.',
      jsonSchemaExamples: ['https://api.video'],
    }),
  ),
})

export type VideoSessionReferrer = Schema.Schema.Type<typeof VideoSessionReferrerSchema>

export const VideoSessionSessionSchema = Schema.Struct({
  endedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the video session ended, presented in ISO-8601 format.',
      jsonSchemaExamples: ['2019-06-24T12:45:01.109+00'],
    }),
  ),
  loadedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the video session started, presented in ISO-8601 format.',
      jsonSchemaExamples: ['2019-06-24T11:45:01.109+00'],
    }),
  ),
  sessionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier for the session that you can use to track what happens during it.',
      jsonSchemaExamples: ['psEmFwGQUAXR2lFHj5nDOpy'],
    }),
  ),
})

export type VideoSessionSession = Schema.Schema.Type<typeof VideoSessionSessionSchema>

export const VideoSessionSchema = Schema.Struct({
  client: Schema.optionalKey(VideoSessionClientSchema),
  device: Schema.optionalKey(VideoSessionDeviceSchema),
  location: Schema.optionalKey(VideoSessionLocationSchema),
  os: Schema.optionalKey(VideoSessionOsSchema),
  referrer: Schema.optionalKey(VideoSessionReferrerSchema),
  session: Schema.optionalKey(VideoSessionSessionSchema),
}).annotate({
  jsonSchemaExamples: [
    {
      client: { name: 'Firefox', type: 'browser', version: '67.0' },
      device: { model: 'unknown', type: 'desktop', vendor: 'Dell' },
      location: { city: 'Paris', country: 'France' },
      os: { name: 'Microsoft Windows', shortname: 'W10', version: 'Windows10' },
      referrer: {
        medium: 'organic',
        searchTerm: 'video encoding hosting and delivery',
        source: 'https://google.com',
        url: 'https://api.video',
      },
      session: {
        endedAt: '2019-06-24T11:49:19.243+00',
        loadedAt: '2019-06-24T11:45:01.109+00',
        sessionId: 'psEmFwGQUAXR2lFHj5nDOpy',
      },
    },
  ],
})

export type VideoSession = Schema.Schema.Type<typeof VideoSessionSchema>

export const RawStatisticsListSessionsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(VideoSessionSchema)),
  pagination: Schema.optionalKey(PaginationSchema),
})

export type RawStatisticsListSessionsResponse = Schema.Schema.Type<
  typeof RawStatisticsListSessionsResponseSchema
>

export const RefreshTokenPayloadSchema = Schema.Struct({
  refreshToken: Schema.String.annotate({
    description:
      "The refresh token is either the first refresh token you received when you authenticated with the auth/api-key endpoint, or it's the refresh token from the last time you used the auth/refresh endpoint. Place this in the body of your request to obtain a new access token (which is valid for an hour) and a new refresh token.\n",
  }),
}).annotate({
  jsonSchemaExamples: [
    {
      refreshToken:
        'def502005346d9cc2bd79a7793ab5bdabfefcaabfbb8c253f14733f1262077e1a3f38c4751d6d20f590c3784e531a82adc11f05fc1949aa46d5575aaa99cb84b9334ba66ac773576b5d7a418937ae337de62811d086dd42ad1164b12f87d67be6ffea18f2d50be9b95697b21c4d3c4372849bdb2287259cb80541570e913691a08b2fa33c85885930de15cebea627fc09f0255562ab3d39d87d4ff8fc02b00e252afcd480421dec7de9d1411176bcf669c527762e22294b453bc9ea06e9fa8ba5b873feb2ee14ce0a6a6ddd4b78c580631e210e9b9387265dc2bec9478a66a09dcdce1c40d2f856689e9d81742c9628a0b87b359e0b218ea1f07427eef89f999e47af89792f598e05847bd008fddc32ee63f4a601ffb4cd2ad08977f1c854ec358238322c918f05aa5a41f8a171dee497218408abc8283473f6112aeed7310815416a0fa36c63667e0ed014fa40b8992891bf58bae400d901c01450101c88f4978938ad138adc19cfe5698d60fd82cb27c586f6a8f70f4393c7c9e579df8739d46d249fb76d7',
    },
  ],
})

export type RefreshTokenPayload = Schema.Schema.Type<typeof RefreshTokenPayloadSchema>

export const TokenCreatePayloadSchema = Schema.Struct({
  ttl: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(2147483647),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({
      description:
        'Time in seconds that the token will be active. A value of 0 means that the token has no exipration date. The default is to have no expiration.',
    }),
}).annotate({ jsonSchemaExamples: [{ ttl: 3600 }] })

export type TokenCreatePayload = Schema.Schema.Type<typeof TokenCreatePayloadSchema>

export const UploadTokenSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the token was created, displayed in ISO-8601 format.',
      jsonSchemaExamples: ['2019-12-16T08:25:51+00:00'],
    }),
  ),
  expiresAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the token expires, displayed in ISO-8601 format.',
      jsonSchemaExamples: ['2019-12-16T09:25:51+00:00'],
    }),
  ),
  token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the token you will use to authenticate an upload.',
      jsonSchemaExamples: ['to1tcmSFHeYY5KzyhOqVKMKb'],
    }),
  ),
  ttl: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({ description: 'Time-to-live - how long the upload token is valid for.' }),
  ),
})

export type UploadToken = Schema.Schema.Type<typeof UploadTokenSchema>

export const TokenListResponseSchema = Schema.Struct({
  data: Schema.Array(UploadTokenSchema),
  pagination: PaginationSchema,
})

export type TokenListResponse = Schema.Schema.Type<typeof TokenListResponseSchema>

export const TokenUploadPayloadSchema = Schema.Struct({
  file: Schema.instanceOf(File).annotate({
    description: 'The path to the video you want to upload.',
    jsonSchemaExamples: ['path/to/video/video.mp4'],
  }),
  videoId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The video id returned by the first call to this endpoint in a large video upload scenario.',
    }),
  ),
})

export type TokenUploadPayload = Schema.Schema.Type<typeof TokenUploadPayloadSchema>

export const VideoAssetsSchema = Schema.Struct({
  hls: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'This is the manifest URL. For HTTP Live Streaming (HLS), when a HLS video stream is initiated, the first file to download is the manifest. This file has the extension M3U8, and provides the video player with information about the various bitrates available for streaming.',
    }),
  ),
  iframe: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Code to use video from a third party website',
      jsonSchemaExamples: [
        '<iframe src="//embed.api.video/c188ed58-3403-46a2-b91b-44603d10b2c9?token=831a9bd9-9f50-464c-a369-8e9d914371ae" width="100%" height="100%" frameborder="0" scrolling="no" allowfullscreen=""></iframe>',
      ],
    }),
  ),
  mp4: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Available only if mp4Support is enabled. Raw mp4 url.',
      jsonSchemaExamples: [
        'https://cdn.api.video/vod/vi4k0jvEUuaTdRAEjQ4Jfrgz/token/8fd70443-d9f0-45d2-b01c-12c8cfc707c9/mp4/720/source.mp4',
      ],
    }),
  ),
  player: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Raw url of the player.',
      jsonSchemaExamples: [
        'https://embed.api.video/1b9d6ae8-8f57-4b6d-8552-d636926b4f5f?token=831a9bd9-9f50-464c-a369-8e9d914371ae',
      ],
    }),
  ),
  thumbnail: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Poster of the video.',
      jsonSchemaExamples: [
        'https://cdn.api.video/stream/831a9bd9-9f50-464c-a369-8e9d914371ae/thumbnail.jpg',
      ],
    }),
  ),
}).annotate({
  description:
    'Collection of details about the video object that you can use to work with the video object.',
})

export type VideoAssets = Schema.Schema.Type<typeof VideoAssetsSchema>

export const VideoSourceLiveStreamLinkSchema = Schema.Struct({
  rel: Schema.optionalKey(Schema.String),
  uri: Schema.optionalKey(Schema.String),
})

export type VideoSourceLiveStreamLink = Schema.Schema.Type<typeof VideoSourceLiveStreamLinkSchema>

export const VideoSourceLiveStreamSchema = Schema.Struct({
  links: Schema.optionalKey(Schema.Array(VideoSourceLiveStreamLinkSchema)),
  liveStreamId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the live stream.',
      jsonSchemaExamples: ['li400mYKSgQ6xs7taUeSaEKr'],
    }),
  ),
}).annotate({ description: 'This appears if the video is from a Live Record.' })

export type VideoSourceLiveStream = Schema.Schema.Type<typeof VideoSourceLiveStreamSchema>

export const VideoSourceSchema = Schema.Struct({
  liveStream: Schema.optionalKey(VideoSourceLiveStreamSchema),
  type: Schema.optionalKey(Schema.String),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL where the video is stored.',
      jsonSchemaExamples: ['/videos/vi4k0jvEUuaTdRAEjQ4Prklg/source'],
    }),
  ),
}).annotate({ description: 'Source information about the video.' })

export type VideoSource = Schema.Schema.Type<typeof VideoSourceSchema>

export const VideoSchema = Schema.Struct({
  assets: Schema.optionalKey(VideoAssetsSchema),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description for the video content.\n',
      jsonSchemaExamples: ['An amazing video explaining string theory.'],
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Array(MetadataSchema).annotate({
      description:
        'Metadata you can use to categorise and filter videos. Metadata is a list of dictionaries, where each dictionary represents a key value pair for categorising a video. [Dynamic Metadata](https://api.video/blog/endpoints/dynamic-metadata) allows you to define a key that allows any value pair.\n',
      jsonSchemaExamples: [
        '[{"key":"Author", "value":"John Doe"}, {"key":"Format", "value":"Tutorial"}]',
      ],
    }),
  ),
  mp4Support: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'This lets you know whether mp4 is supported. If enabled, an mp4 URL will be provided in the response for the video.\n',
      jsonSchemaExamples: [true],
    }),
  ),
  panoramic: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Defines if video is panoramic.\n',
      jsonSchemaExamples: [false],
    }),
  ),
  playerId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the player that will be applied on the video.\n',
      jsonSchemaExamples: ['pl45KFKdlddgk654dspkze'],
    }),
  ),
  public: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Defines if the content is publicly reachable or if a unique token is needed for each play session. Default is true. Tutorials on [private videos](https://api.video/blog/endpoints/private-videos).\n',
      jsonSchemaExamples: [false],
    }),
  ),
  publishedAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date and time the API created the video. Date and time are provided using ISO-8601 UTC format.',
      jsonSchemaExamples: ['2019-12-16T08:25:51+00:00'],
    }),
  ),
  source: Schema.optionalKey(VideoSourceSchema),
  tags: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({
      description:
        'One array of tags (each tag is a string) in order to categorize a video. Tags may include spaces. \n',
      jsonSchemaExamples: ['"tags": ["maths", "string theory", "video"]'],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The title of the video content.\n',
      jsonSchemaExamples: ['Maths video'],
    }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time the video was updated. Date and time are provided using ISO-8601 UTC format.',
      jsonSchemaExamples: ['2019-12-16T08:25:51+00:10'],
    }),
  ),
  videoId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the video object.',
      jsonSchemaExamples: ['vi4k0jvEUuaTdRAEjQ4Prklg'],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      actions: ['video_delete', 'video_download', 'video_update'],
      description: 'An amazing video explaining the string theory',
      metadata: [
        { key: 'Author', value: 'John Doe' },
        { key: 'Format', value: 'Tutorial' },
      ],
      publishedAt: '4665-07-14T23:36:18.598Z',
      scheduledAt: '4251-03-03T12:52:03.085Z',
      tags: ['maths', 'string theory', 'video'],
      title: 'Maths video',
      videoId: 'vi4k0jvEUuaTdRAEjQ4Jfrgz',
    },
  ],
})

export type Video = Schema.Schema.Type<typeof VideoSchema>

export const VideoCreatePayloadSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A brief description of your video.',
      jsonSchemaExamples: ['A video about string theory.'],
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Array(MetadataSchema).annotate({
      description:
        'A list of key value pairs that you use to provide metadata for your video. These pairs can be made dynamic, allowing you to segment your audience. Read more on [dynamic metadata](https://api.video/blog/endpoints/dynamic-metadata).',
      jsonSchemaExamples: ['[{"key": "Author", "value": "John Doe"}]'],
    }),
  ),
  mp4Support: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Enables mp4 version in addition to streamed version.',
    jsonSchemaExamples: [true],
  }),
  panoramic: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Indicates if your video is a 360/immersive video.',
    jsonSchemaExamples: [false],
  }),
  playerId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identification number for your video player.',
      jsonSchemaExamples: ['pl45KFKdlddgk654dspkze'],
    }),
  ),
  public: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      'Whether your video can be viewed by everyone, or requires authentication to see it. A setting of false will require a unique token for each view. Default is true. Tutorials on [private videos](https://api.video/blog/endpoints/private-videos).',
    jsonSchemaExamples: [true],
  }),
  publishedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The API uses ISO-8601 format for time, and includes 3 places for milliseconds.',
      jsonSchemaExamples: ['2020-07-14T23:36:18.598Z'],
    }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If you add a video already on the web, this is where you enter the url for the video.',
      jsonSchemaExamples: ['https://www.myvideo.url.com/video.mp4'],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of tags you want to use to describe your video.',
      jsonSchemaExamples: ['["maths", "string theory", "video"]'],
    }),
  ),
  title: Schema.String.annotate({
    description: 'The title of your new video.',
    jsonSchemaExamples: ['Maths video'],
  }),
}).annotate({
  jsonSchemaExamples: [
    {
      description: 'An amazing video explaining string theory.',
      metadata: [
        { key: 'Author', value: 'John Doe' },
        { key: 'Format', value: 'Tutorial' },
      ],
      mp4Support: true,
      panoramic: false,
      playerId: 'pl45KFKdlddgk654dspkze',
      public: false,
      tags: ['maths', 'string theory', 'video'],
      title: 'Maths video',
    },
  ],
})

export type VideoCreatePayload = Schema.Schema.Type<typeof VideoCreatePayloadSchema>

export const VideoThumbnailPickPayloadSchema = Schema.Struct({
  timecode: Schema.String.check(Schema.isPattern(/00:00:00.00/)).annotate({
    description:
      'Frame in video to be used as a placeholder before the video plays. \nExample: \'"00:01:00.000" for 1 minute into the video.\'\nValid Patterns: \n"hh:mm:ss.ms"\n"hh:mm:ss:frameNumber"\n"124" (integer value is reported as seconds) \nIf selection is out of range, "00:00:00.00" will be chosen.',
  }),
}).annotate({ jsonSchemaExamples: [{ timecode: '00:00:00.000' }] })

export type VideoThumbnailPickPayload = Schema.Schema.Type<typeof VideoThumbnailPickPayloadSchema>

export const VideoThumbnailUploadPayloadSchema = Schema.Struct({
  file: Schema.instanceOf(File).annotate({ description: 'The image to be added as a thumbnail.' }),
})

export type VideoThumbnailUploadPayload = Schema.Schema.Type<
  typeof VideoThumbnailUploadPayloadSchema
>

export const VideoUpdatePayloadSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A brief description of the video.',
      jsonSchemaExamples: ['A film about good books.'],
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Array(MetadataSchema).annotate({
      description:
        'A list (array) of dictionaries where each dictionary contains a key value pair that describes the video. As with tags, you must send the complete list of metadata you want as whatever you send here will overwrite the existing metadata for the video. [Dynamic Metadata](https://api.video/blog/endpoints/dynamic-metadata) allows you to define a key that allows any value pair.',
    }),
  ),
  mp4Support: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the player supports the mp4 format.',
      jsonSchemaExamples: [true],
    }),
  ),
  panoramic: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the video is a 360 degree or immersive video.',
      jsonSchemaExamples: [false],
    }),
  ),
  playerId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique ID for the player you want to associate with your video.',
      jsonSchemaExamples: ['pl4k0jvEUuaTdRAEjQ4Jfrgz'],
    }),
  ),
  public: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the video is publicly available or not. False means it is set to private. Default is true. Tutorials on [private videos](https://api.video/blog/endpoints/private-videos).',
      jsonSchemaExamples: [true],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of terms or words you want to tag the video with. Make sure the list includes all the tags you want as whatever you send in this list will overwrite the existing list for the video.',
      jsonSchemaExamples: ['["maths", "string theory", "video"]'],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'The title you want to use for your video.' }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      description: 'An amazing video explaining the string theory',
      metadata: [
        { key: 'Author', value: 'John Doe' },
        { key: 'Format', value: 'Tutorial' },
      ],
      mp4Support: true,
      panoramic: false,
      playerId: 'pl45KFKdlddgk654dspkze',
      public: false,
      tags: ['maths', 'string theory', 'video'],
      title: 'String theory',
    },
  ],
})

export type VideoUpdatePayload = Schema.Schema.Type<typeof VideoUpdatePayloadSchema>

export const VideoUploadPayloadSchema = Schema.Struct({
  file: Schema.instanceOf(File).annotate({
    description:
      'The path to the video you would like to upload. The path must be local. If you want to use a video from an online source, you must use the "/videos" endpoint and add the "source" parameter when you create a new video.',
    jsonSchemaExamples: ['@/path/to/video.mp4'],
  }),
})

export type VideoUploadPayload = Schema.Schema.Type<typeof VideoUploadPayloadSchema>

export const VideosListResponseSchema = Schema.Struct({
  data: Schema.Array(VideoSchema),
  pagination: PaginationSchema,
})

export type VideosListResponse = Schema.Schema.Type<typeof VideosListResponseSchema>

export const VideostatusEncodingMetadataSchema = Schema.Struct({
  aspectRatio: Schema.optionalKey(Schema.String),
  audioCodec: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The method used to compress and decompress digital audio for your video.',
    }),
  ),
  bitrate: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The number of bits processed per second.' }),
  ),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The length of the video.' }),
  ),
  framerate: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The frequency with which consecutive images or frames appear on a display. Shown in this API as frames per second (fps).',
      jsonSchemaExamples: [60],
    }),
  ),
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The height of the video in pixels.',
    }),
  ),
  samplerate: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'How many samples per second a digital audio system uses to record an audio signal. The higher the rate, the higher the frequencies that can be recorded. They are presented in this API using hertz.',
      jsonSchemaExamples: [48000],
    }),
  ),
  videoCodec: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The method used to compress and decompress digital video. API Video supports all codecs in the libavcodec library. ',
    }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The width of the video in pixels.',
    }),
  ),
})

export type VideostatusEncodingMetadata = Schema.Schema.Type<
  typeof VideostatusEncodingMetadataSchema
>

export const VideostatusEncodingSchema = Schema.Struct({
  metadata: Schema.optionalKey(VideostatusEncodingMetadataSchema),
  playable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the video is playable or not.',
      jsonSchemaExamples: [true],
    }),
  ),
  qualities: Schema.optionalKey(
    Schema.Array(QualitySchema).annotate({
      description: 'Available qualities the video can be viewed in.',
    }),
  ),
})

export type VideostatusEncoding = Schema.Schema.Type<typeof VideostatusEncodingSchema>

export const VideostatusIngestSchema = Schema.Struct({
  filesize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The size of your file in bytes.',
      jsonSchemaExamples: [200000],
    }),
  ),
  receivedBytes: Schema.optionalKey(
    Schema.Array(BytesRangeSchema).annotate({
      description: 'The total number of bytes received, listed for each chunk of the upload.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['missing', 'uploading', 'uploaded']).annotate({
      description:
        'There are three possible ingest statuses. missing - you are missing information required to ingest the video. uploading - the video is in the process of being uploaded. uploaded - the video is ready for use.',
      jsonSchemaExamples: ['uploaded'],
    }),
  ),
}).annotate({
  description:
    'Details about the capturing, transferring, and storing of your video for use immediately or in the future.',
})

export type VideostatusIngest = Schema.Schema.Type<typeof VideostatusIngestSchema>

export const VideostatusSchema = Schema.Struct({
  encoding: Schema.optionalKey(VideostatusEncodingSchema),
  ingest: Schema.optionalKey(VideostatusIngestSchema),
}).annotate({
  jsonSchemaExamples: [
    {
      encoding: {
        metadata: {
          aspectRatio: '16/9',
          audioCodec: 'aac',
          bitrate: 411.218,
          duration: 4176,
          framerate: 24,
          height: 240,
          samplerate: 48000,
          videoCodec: 'h264',
          width: 424,
        },
        playable: true,
        qualities: [
          { quality: '240p', status: 'encoded' },
          { quality: '360p', status: 'encoded' },
          { quality: '480p', status: 'encoded' },
          { quality: '720p', status: 'encoded' },
          { quality: '1080p', status: 'encoding' },
          { quality: '2160p', status: 'waiting' },
        ],
      },
      ingest: {
        filesize: 273579401,
        receivedBytes: [
          { from: 0, to: 134217727, total: 273579401 },
          { from: 134217728, to: 268435455, total: 273579401 },
          { from: 268435456, to: 273579400, total: 273579401 },
        ],
        status: 'uploaded',
      },
    },
  ],
})

export type Videostatus = Schema.Schema.Type<typeof VideostatusSchema>

export const WebhookSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When an webhook was created, presented in ISO-8601 format.',
      jsonSchemaExamples: ['2019-06-24T11:45:01.109+00'],
    }),
  ),
  events: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of events that will trigger the webhook.',
      jsonSchemaExamples: ['["video.encoding.quality.completed"]'],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL of the webhook',
      jsonSchemaExamples: ['http://clientnotificationserver.com/notif?myquery=query'],
    }),
  ),
  webhookId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier of the webhook',
      jsonSchemaExamples: ['webhook_XXXXXXXXXXXXXXX'],
    }),
  ),
})

export type Webhook = Schema.Schema.Type<typeof WebhookSchema>

export const WebhooksCreatePayloadSchema = Schema.Struct({
  events: Schema.Array(Schema.String).annotate({
    description:
      'A list of the webhooks that you are subscribing to. There are Currently four webhook options:\n* ```video.encoding.quality.completed```  When a new video is uploaded into your account, it will be encoded into several different HLS sizes/bitrates.  When each version is encoded, your webhook will get a notification.  It will look like ```{ \\"type\\": \\"video.encoding.quality.completed\\", \\"emittedAt\\": \\"2021-01-29T16:46:25.217+01:00\\", \\"videoId\\": \\"viXXXXXXXX\\", \\"encoding\\": \\"hls\\", \\"quality\\": \\"720p\\"} ```. This request says that the 720p HLS encoding was completed.\n* ```live-stream.broadcast.started```  When a livestream begins broadcasting, the broadcasting parameter changes from false to true, and this webhook fires.\n* ```live-stream.broadcast.ended```  This event fores when the livestream has finished broadcasting, and the broadcasting parameter flips from false to true.\n* ```video.source.recorded```  This event is similar to ```video.encoding.quality.completed```, but tells you if a livestream has been recorded as a VOD.',
    jsonSchemaExamples: ['video.encoding.quality.completed'],
  }),
  url: Schema.String.annotate({
    description:
      'The the url to which HTTP notifications are sent. It could be any http or https URL.',
    jsonSchemaExamples: ['https://example.com/webhooks'],
  }),
}).annotate({
  jsonSchemaExamples: [
    {
      events: ['video.encoding.quality.completed'],
      url: 'http://clientnotificationserver.com/notif?myquery=query',
    },
  ],
})

export type WebhooksCreatePayload = Schema.Schema.Type<typeof WebhooksCreatePayloadSchema>

export const WebhooksListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(WebhookSchema)),
  pagination: Schema.optionalKey(PaginationSchema),
})

export type WebhooksListResponse = Schema.Schema.Type<typeof WebhooksListResponseSchema>

export const CurrentPageParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
export const PageSizeParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(25)))

export const BearerAuthSecurityScheme = { scheme: 'bearer', type: 'http' }

export const getAccountHandler = defineHandler({
  response: Schema.toStandardSchemaV1(AccountSchema),
})

export const getAnalyticsLiveStreamsLiveStreamIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ liveStreamId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      period: Schema.optionalKey(Schema.String),
      currentPage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
    }),
  ),
  response: Schema.toStandardSchemaV1(RawStatisticsListLiveStreamAnalyticsResponseSchema),
})

export const getAnalyticsSessionsSessionIdEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sessionId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      currentPage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
    }),
  ),
  response: Schema.toStandardSchemaV1(RawStatisticsListPlayerSessionEventsResponseSchema),
})

export const getAnalyticsVideosVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      period: Schema.optionalKey(Schema.String),
      metadata: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      currentPage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
    }),
  ),
  response: Schema.toStandardSchemaV1(RawStatisticsListSessionsResponseSchema),
})

export const postAuthApiKeyHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AuthenticatePayloadSchema),
  response: Schema.toStandardSchemaV1(AccessTokenSchema),
})

export const postAuthRefreshHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RefreshTokenPayloadSchema),
  response: Schema.toStandardSchemaV1(AccessTokenSchema),
})

export const getLiveStreamsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      streamKey: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      sortBy: Schema.optionalKey(Schema.String),
      sortOrder: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
      currentPage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
    }),
  ),
  response: Schema.toStandardSchemaV1(LiveStreamListResponseSchema),
})

export const postLiveStreamsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(LiveStreamCreatePayloadSchema),
  response: Schema.toStandardSchemaV1(LiveStreamSchema),
})

export const getLiveStreamsLiveStreamIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ liveStreamId: Schema.String })),
  response: Schema.toStandardSchemaV1(LiveStreamSchema),
})

export const deleteLiveStreamsLiveStreamIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ liveStreamId: Schema.String })),
})

export const patchLiveStreamsLiveStreamIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ liveStreamId: Schema.String })),
  json: Schema.toStandardSchemaV1(LiveStreamUpdatePayloadSchema),
  response: Schema.toStandardSchemaV1(LiveStreamSchema),
})

export const postLiveStreamsLiveStreamIdThumbnailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ liveStreamId: Schema.String })),
  form: Schema.toStandardSchemaV1(LiveStreamThumbnailUploadPayloadSchema),
  response: Schema.toStandardSchemaV1(LiveStreamSchema),
})

export const deleteLiveStreamsLiveStreamIdThumbnailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ liveStreamId: Schema.String })),
  response: Schema.toStandardSchemaV1(LiveStreamSchema),
})

export const getPlayersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sortBy: Schema.optionalKey(Schema.Literals(['createdAt', 'updatedAt'])),
      sortOrder: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
      currentPage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
    }),
  ),
  response: Schema.toStandardSchemaV1(PlayersListResponseSchema),
})

export const postPlayersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PlayerCreationPayloadSchema),
  response: Schema.toStandardSchemaV1(PlayerSchema),
})

export const getPlayersPlayerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ playerId: Schema.String })),
  response: Schema.toStandardSchemaV1(PlayerSchema),
})

export const deletePlayersPlayerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ playerId: Schema.String })),
})

export const patchPlayersPlayerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ playerId: Schema.String })),
  json: Schema.toStandardSchemaV1(PlayerUpdatePayloadSchema),
  response: Schema.toStandardSchemaV1(PlayerSchema),
})

export const postPlayersPlayerIdLogoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ playerId: Schema.String })),
  form: Schema.toStandardSchemaV1(PlayersUploadLogoPayloadSchema),
  response: Schema.toStandardSchemaV1(PlayerSchema),
})

export const deletePlayersPlayerIdLogoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ playerId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postUploadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-range': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^bytes [0-9]*-[0-9]*\/[0-9]*$/)),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(TokenUploadPayloadSchema),
  response: Schema.toStandardSchemaV1(VideoSchema),
})

export const getUploadTokensHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sortBy: Schema.optionalKey(Schema.Literals(['createdAt', 'ttl'])),
      sortOrder: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
      currentPage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TokenListResponseSchema),
})

export const postUploadTokensHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TokenCreatePayloadSchema),
  response: Schema.toStandardSchemaV1(UploadTokenSchema),
})

export const getUploadTokensUploadTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ uploadToken: Schema.String })),
  response: Schema.toStandardSchemaV1(UploadTokenSchema),
})

export const deleteUploadTokensUploadTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ uploadToken: Schema.String })),
})

export const getVideosHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      title: Schema.optionalKey(Schema.String),
      tags: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      metadata: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      description: Schema.optionalKey(Schema.String),
      liveStreamId: Schema.optionalKey(Schema.String),
      sortBy: Schema.optionalKey(Schema.String),
      sortOrder: Schema.optionalKey(Schema.String),
      currentPage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideosListResponseSchema),
})

export const postVideosHandler = defineHandler({
  json: Schema.toStandardSchemaV1(VideoCreatePayloadSchema),
  response: Schema.toStandardSchemaV1(VideoSchema),
})

export const getVideosVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String })),
  response: Schema.toStandardSchemaV1(VideoSchema),
})

export const deleteVideosVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String })),
})

export const patchVideosVideoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String })),
  json: Schema.toStandardSchemaV1(VideoUpdatePayloadSchema),
  response: Schema.toStandardSchemaV1(VideoSchema),
})

export const getVideosVideoIdCaptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      currentPage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
    }),
  ),
  response: Schema.toStandardSchemaV1(CaptionsListResponseSchema),
})

export const getVideosVideoIdCaptionsLanguageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ videoId: Schema.String, language: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(SubtitleSchema),
})

export const postVideosVideoIdCaptionsLanguageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ videoId: Schema.String, language: Schema.String }),
  ),
  form: Schema.toStandardSchemaV1(CaptionsUploadPayloadSchema),
  response: Schema.toStandardSchemaV1(SubtitleSchema),
})

export const deleteVideosVideoIdCaptionsLanguageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ videoId: Schema.String, language: Schema.String }),
  ),
})

export const patchVideosVideoIdCaptionsLanguageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ videoId: Schema.String, language: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(CaptionsUpdatePayloadSchema),
  response: Schema.toStandardSchemaV1(SubtitleSchema),
})

export const getVideosVideoIdChaptersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      currentPage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ChaptersListResponseSchema),
})

export const getVideosVideoIdChaptersLanguageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ videoId: Schema.String, language: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ChapterSchema),
})

export const postVideosVideoIdChaptersLanguageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ videoId: Schema.String, language: Schema.String }),
  ),
  form: Schema.toStandardSchemaV1(ChaptersUpdatePayloadSchema),
  response: Schema.toStandardSchemaV1(ChapterSchema),
})

export const deleteVideosVideoIdChaptersLanguageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ videoId: Schema.String, language: Schema.String }),
  ),
})

export const postVideosVideoIdSourceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-range': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^bytes [0-9]*-[0-9]*\/[0-9]*$/)),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(VideoUploadPayloadSchema),
  response: Schema.toStandardSchemaV1(VideoSchema),
})

export const getVideosVideoIdStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String })),
  response: Schema.toStandardSchemaV1(VideostatusSchema),
})

export const postVideosVideoIdThumbnailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String })),
  form: Schema.toStandardSchemaV1(VideoThumbnailUploadPayloadSchema),
  response: Schema.toStandardSchemaV1(VideoSchema),
})

export const patchVideosVideoIdThumbnailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String })),
  json: Schema.toStandardSchemaV1(VideoThumbnailPickPayloadSchema),
  response: Schema.toStandardSchemaV1(VideoSchema),
})

export const getWebhooksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      events: Schema.optionalKey(Schema.String),
      currentPage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
    }),
  ),
  response: Schema.toStandardSchemaV1(WebhooksListResponseSchema),
})

export const postWebhooksHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WebhooksCreatePayloadSchema),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const getWebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webhookId: Schema.String })),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const deleteWebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webhookId: Schema.String })),
})
