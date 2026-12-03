import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AccessTokenSchema = v.pipe(
  v.object({
    access_token: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The access token containing security credentials allowing you to acccess the API. The token lasts for one hour.',
        ),
        v.metadata({
          examples: [
            'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImp0aSI6IjUyZWM4NWUyMjFkODZjOWI0NDQ5NzBhMjQwMzUyOWQ4MDQyNGQ3ZmJjYjFlYWM2MjVlM2VkMjI2YWRlNTcxMDY2NDUyZDc0NjdhN2E4NjI0In0.eyJhdWQiOiJsaWJjYXN0IiwianRpIjoiNTJlYzg1ZTIyMWQ4NmM5YjQ0NDk3MGEyNDAzNTI5ZDgwNDI0ZDdmYmNiMWVhYzYyNWUzZWQyMjZhZGU1NzEwNjY0NTJkNzQ2N2E3YTg2MjQiLCJpYXQiOjE1MjUyNzYxNDcsIm5iZiI6MTUyNTI3NjE0NywiZXhwIjoxNTI1Mjc5NzQ3LCJzdWIiOiJ1c01vbml0b3IiLCJzY29wZXMiOlsibW9uaXRvci5saWJjYXN0LmNvbSJdLCJjb250ZXh0Ijp7InVzZXIiOiJ1c01vbml0b3IiLCJwcm9qZWN0IjoicHJNb25pdG9yIiwibWVtYmVyIjoibWVNb25pdG9yIn19.rUvishDNyJLNlI4W5VmguNecm5KD2uZgPkKJQbaqw-cJbSrVxkSbiKYtk_E3cz3WT7-IS2yFTsYN3uIo5Rbit8_HftweyEp2bdBRI8yjR6oZZ1sNJJXswISN1i2kk4r-aaxu7Xxf_LtsjOMUj_YZsvcc2nqBXPKjHbJCJryx3DDJaIcymOqao7nhQaCCQyrQooAXNTYs4E9fWN1dC_x2O-zok5TuG-xhEW-umwxfSUMWNgSTkz38ACceQ0PCJSgB3jqjDH4MwC7B3ppEPZuK5E6JhKeyRlalswRyYq3UQPnVeMTam7YQHsuTgbehF6WySW8i44o7V_MCe9hjPdp-WA',
          ],
        }),
      ),
    ),
    expires_in: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Lists the time in seconds when your access token expires. It lasts for one hour.',
        ),
      ),
    ),
    refresh_token: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A token you can use to get the next access token when your current access token expires.',
        ),
        v.metadata({
          examples: [
            'def50200a28d88fb9aaa921be78eeb5604b071101a334899a7d5fc7492cf8ea752962ddc8961fe5c126101d4ecacd980396eb2fd494995b812dffcb98256c4277f790d1f658fc2d2e34f350740544e5232d69d68d34c648271d706c5e7049adac0b1832d0fdf71809715cc7e97fa63f65966deadb501a55ff469b0fd23a637cb6acbe9d9b8594a17f09efc2efeed82984764a0065d5e29c950c7b081a61ba2aaa192be3085c400ee37eac50fa9320ce2cfe8916c8165418d23e9f91b6a5c8515e1d74ee193a5a1ca01954fbff27361c20184240be2359e0afbed0bf1c762cf872450b5e8b5d4704f4fd9583e4470adc98409dd42965709712806bd9019378a72eea0b4912ce684ffd833db5806ab84174f905db2a75380071d004615c944bb8f8c4045cce7234c2be9a2330522cf7f067b8e58f57cffb6edb4b7ef91313e12bcde47e5e76ceee7fa52990132288f345d33ed917ae4fd54b7284f8964d898e97e1ee3bc4157f75d7fee63976e4be66ac1ec32ef74afa533f0eb593523f226cbec57d196ac8962',
          ],
        }),
      ),
    ),
    token_type: v.pipe(
      v.optional(v.string(), 'bearer'),
      v.description('The type of token you have.'),
    ),
  }),
  v.metadata({
    examples: [
      { access_token: 'est', expires_in: 3600, refresh_token: 'cillum', token_type: 'qui nulla l' },
    ],
  }),
)

export type AccessToken = v.InferOutput<typeof AccessTokenSchema>

export const AccountSchema = v.pipe(
  v.partial(
    v.object({
      environment: v.pipe(
        v.string(),
        v.description(
          'Deprecated. Whether you are using your production or sandbox API key will impact what environment is displayed here, as well as stats and features information. If you use your sandbox key, the environment is "sandbox." If you use your production key, the environment is "production."',
        ),
      ),
      features: v.pipe(
        v.array(v.string()),
        v.description(
          'Deprecated. What features are enabled for your account. Choices include: app.dynamic_metadata - the ability to dynamically tag videos to better segment and understand your audiences, app.event_log - the ability to create and retrieve a log detailing how your videos were interacted with, player.white_label - the ability to customise your player, stats.player_events - the ability to see statistics about how your player is being used, transcode.mp4_support - the ability to reformat content into mp4 using the H264 codec.',
        ),
        v.metadata({ examples: ['["app.dynamic_metadata, app.event_log"]'] }),
      ),
      quota: v.pipe(
        v.partial(
          v.object({
            quotaRemaining: v.pipe(v.number(), v.description('Deprecated')),
            quotaTotal: v.pipe(v.number(), v.description('Deprecated')),
            quotaUsed: v.pipe(v.number(), v.description('Deprecated')),
          }),
        ),
        v.description('Deprecated'),
      ),
    }),
  ),
  v.metadata({ deprecated: true }),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const AuthenticatePayloadSchema = v.pipe(
  v.object({
    apiKey: v.pipe(
      v.string(),
      v.description(
        'Your account API key. You can use your sandbox API key, or you can use your production API key.',
      ),
    ),
  }),
  v.metadata({ examples: [{ apiKey: '9VxMaPgsaFg7EBqmuspSzF7' }] }),
)

export type AuthenticatePayload = v.InferOutput<typeof AuthenticatePayloadSchema>

type BadRequestType = {
  name?: string | undefined
  problems?: BadRequestType[] | undefined
  status?: number | undefined
  title?: string | undefined
  type?: string | undefined
}

export const BadRequestSchema: v.GenericSchema<BadRequestType> = v.partial(
  v.object({
    name: v.string(),
    problems: v.pipe(
      v.array(v.lazy(() => BadRequestSchema)),
      v.check((input) => new Set(input).size === input.length),
    ),
    status: v.pipe(v.number(), v.integer()),
    title: v.string(),
    type: v.string(),
  }),
)

export type BadRequest = v.InferOutput<typeof BadRequestSchema>

export const BytesRangeSchema = v.partial(
  v.object({
    from: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The starting point for the range of bytes for a chunk of a video.'),
      v.metadata({ examples: [0] }),
    ),
    to: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ending point for the range of bytes for a chunk of a video.'),
      v.metadata({ examples: [9999] }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total number of bytes in the provided range.'),
      v.metadata({ examples: [10000] }),
    ),
  }),
)

export type BytesRange = v.InferOutput<typeof BytesRangeSchema>

export const SubtitleSchema = v.object({
  default: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Whether you will have subtitles or not. True for yes you will have subtitles, false for no you will not have subtitles.',
    ),
    v.metadata({ examples: [false] }),
  ),
  src: v.optional(v.string()),
  srclang: v.optional(v.string()),
  uri: v.optional(v.string()),
})

export type Subtitle = v.InferOutput<typeof SubtitleSchema>

export const PaginationLinkSchema = v.partial(
  v.object({ rel: v.pipe(v.string(), v.regex(/^self$/)), uri: v.pipe(v.string(), v.url()) }),
)

export type PaginationLink = v.InferOutput<typeof PaginationLinkSchema>

export const PaginationSchema = v.pipe(
  v.object({
    currentPage: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The current page index.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    currentPageItems: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of items on the current page.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    itemsTotal: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of items that exist.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    links: v.array(PaginationLinkSchema),
    pageSize: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Maximum number of item per page.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    pagesTotal: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of items listed in the current page.'),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.metadata({
    examples: [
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
  }),
)

export type Pagination = v.InferOutput<typeof PaginationSchema>

export const CaptionsListResponseSchema = v.partial(
  v.object({ data: v.array(SubtitleSchema), pagination: PaginationSchema }),
)

export type CaptionsListResponse = v.InferOutput<typeof CaptionsListResponseSchema>

export const CaptionsUpdatePayloadSchema = v.partial(v.object({ default: v.boolean() }))

export type CaptionsUpdatePayload = v.InferOutput<typeof CaptionsUpdatePayloadSchema>

export const CaptionsUploadPayloadSchema = v.object({
  file: v.pipe(
    v.file(),
    v.description('The video text track (VTT) you want to upload.'),
    v.metadata({
      examples: ['https://cdn.api.video/vod/vi3N6cDinStg3oBbN79GklWS/captions/en.vtt'],
    }),
  ),
})

export type CaptionsUploadPayload = v.InferOutput<typeof CaptionsUploadPayloadSchema>

export const ChapterSchema = v.partial(
  v.object({
    language: v.string(),
    src: v.pipe(
      v.string(),
      v.description(
        'The link to your VTT file, which contains your chapters information for the video.',
      ),
      v.metadata({
        examples: ['https://cdn.api.video/vod/vi3N6cDinStg3oBbN79GklWS/chapters/fr.vtt'],
      }),
    ),
    uri: v.string(),
  }),
)

export type Chapter = v.InferOutput<typeof ChapterSchema>

export const ChaptersListResponseSchema = v.partial(
  v.object({ data: v.array(ChapterSchema), pagination: PaginationSchema }),
)

export type ChaptersListResponse = v.InferOutput<typeof ChaptersListResponseSchema>

export const ChaptersUpdatePayloadSchema = v.object({
  file: v.pipe(v.file(), v.description('The VTT file describing the chapters you want to upload.')),
})

export type ChaptersUpdatePayload = v.InferOutput<typeof ChaptersUpdatePayloadSchema>

export const LinkSchema = v.partial(v.object({ rel: v.string(), uri: v.string() }))

export type Link = v.InferOutput<typeof LinkSchema>

export const LiveStreamAssetsSchema = v.partial(
  v.object({
    hls: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('The http live streaming (HLS) link for your live video stream.'),
      v.metadata({ examples: ['https://live.api.video/li4pqNqGUkhKfWcBGpZVLRY5.m3u8'] }),
    ),
    iframe: v.pipe(
      v.string(),
      v.description('The embed code for the iframe containing your live video stream.'),
      v.metadata({
        examples: [
          '<iframe src=\\"https://embed.api.video/live/li4pqNqGUkhKfWcBGpZVLRY5\\" width=\\"100%\\" height=\\"100%\\" frameborder=\\"0\\" scrolling=\\"no\\" allowfullscreen=\\"\\"></iframe>',
        ],
      }),
    ),
    player: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('A link to the video player that is playing your live stream.'),
      v.metadata({ examples: ['https://embed.api.video/live/li400mYKSgQ6xs7taUeSaEKr'] }),
    ),
    thumbnail: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('A link to the thumbnail for your video.'),
      v.metadata({
        examples: ['https://cdn.api.video/live/li400mYKSgQ6xs7taUeSaEKr/thumbnail.jpg'],
      }),
    ),
  }),
)

export type LiveStreamAssets = v.InferOutput<typeof LiveStreamAssetsSchema>

export const LiveStreamSchema = v.partial(
  v.object({
    assets: LiveStreamAssetsSchema,
    broadcasting: v.pipe(
      v.boolean(),
      v.description(
        'Whether or not you are broadcasting the live video you recorded for others to see. True means you are broadcasting to viewers, false means you are not.',
      ),
      v.metadata({ examples: [true] }),
    ),
    liveStreamId: v.pipe(
      v.string(),
      v.description('The unique identifier for the live stream. Live stream IDs begin with "li."'),
      v.metadata({ examples: ['li400mYKSgQ6xs7taUeSaEKr'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of your live stream.'),
      v.metadata({ examples: ['My Live Stream'] }),
    ),
    playerId: v.pipe(
      v.string(),
      v.description('The unique identifier for the player.'),
      v.metadata({ examples: ['pl45d5vFFGrfdsdsd156dGhh'] }),
    ),
    public: v.pipe(
      v.boolean(),
      v.description(
        'BETA FEATURE Please limit all public = false ("private") livestreams to 3,000 users. Whether your video can be viewed by everyone, or requires authentication to see it. A setting of false will require a unique token for each view.',
      ),
      v.metadata({ examples: [true] }),
    ),
    record: v.pipe(
      v.boolean(),
      v.description('Whether you are recording or not.'),
      v.metadata({ examples: [true] }),
    ),
    streamKey: v.pipe(
      v.string(),
      v.description('The unique, private stream key that you use to begin streaming.'),
      v.metadata({ examples: ['cc1b4df0-d1c5-4064-a8f9-9f0368385135'] }),
    ),
  }),
)

export type LiveStream = v.InferOutput<typeof LiveStreamSchema>

export const LiveStreamCreatePayloadSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('Add a name for your live stream here.'),
      v.metadata({ examples: ['My Live Stream Video'] }),
    ),
    playerId: v.optional(
      v.pipe(
        v.string(),
        v.description('The unique identifier for the player.'),
        v.metadata({ examples: ['pl4f4ferf5erfr5zed4fsdd'] }),
      ),
    ),
    public: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'BETA FEATURE Please limit all public = false ("private") livestreams to 3,000 users. Whether your video can be viewed by everyone, or requires authentication to see it. A setting of false will require a unique token for each view.',
        ),
      ),
    ),
    record: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether you are recording or not. True for record, false for not record.'),
      v.metadata({ examples: [true] }),
    ),
  }),
  v.metadata({
    examples: [{ name: 'Test live', playerId: 'pl4f4ferf5erfr5zed4fsdd', record: true }],
  }),
)

export type LiveStreamCreatePayload = v.InferOutput<typeof LiveStreamCreatePayloadSchema>

export const LiveStreamListResponseSchema = v.object({
  data: v.array(LiveStreamSchema),
  pagination: PaginationSchema,
})

export type LiveStreamListResponse = v.InferOutput<typeof LiveStreamListResponseSchema>

export const LiveStreamSessionClientSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The name of the browser used to view the live stream session.'),
        v.metadata({ examples: ['Firefox'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type of client used to view the live stream session.'),
        v.metadata({ examples: ['browser'] }),
      ),
      version: v.pipe(
        v.string(),
        v.description('The version of the browser used to view the live stream session.'),
        v.metadata({ examples: ['67.0'] }),
      ),
    }),
  ),
  v.description('What kind of browser the viewer is using for the live stream session.'),
)

export type LiveStreamSessionClient = v.InferOutput<typeof LiveStreamSessionClientSchema>

export const LiveStreamSessionDeviceSchema = v.pipe(
  v.partial(
    v.object({
      model: v.pipe(
        v.string(),
        v.description('The specific model of the device, if known.'),
        v.metadata({ examples: ['unknown'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('What the type is like desktop, laptop, mobile.'),
        v.metadata({ examples: ['desktop'] }),
      ),
      vendor: v.pipe(
        v.string(),
        v.description('If known, what the brand of the device is, like Apple, Dell, etc.'),
        v.metadata({ examples: ['Dell'] }),
      ),
    }),
  ),
  v.description('What type of device the user is on when in the live stream session.'),
)

export type LiveStreamSessionDevice = v.InferOutput<typeof LiveStreamSessionDeviceSchema>

export const LiveStreamSessionLocationSchema = v.pipe(
  v.partial(
    v.object({
      city: v.pipe(
        v.string(),
        v.description('The city of the viewer of the live stream.'),
        v.metadata({ examples: ['Paris'] }),
      ),
      country: v.pipe(
        v.string(),
        v.description('The country of the viewer of the live stream.'),
        v.metadata({ examples: ['France'] }),
      ),
    }),
  ),
  v.description('The location of the viewer of the live stream.'),
)

export type LiveStreamSessionLocation = v.InferOutput<typeof LiveStreamSessionLocationSchema>

export const VideoSessionOsSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The name of the operating system.'),
        v.metadata({ examples: ['Microsoft Windows'] }),
      ),
      shortname: v.pipe(
        v.string(),
        v.description('The nickname for the operating system, often representing the version.'),
        v.metadata({ examples: ['W10'] }),
      ),
      version: v.pipe(
        v.string(),
        v.description('The version of the operating system.'),
        v.metadata({ examples: ['Windows 10'] }),
      ),
    }),
  ),
  v.description('The operating system the viewer is on.'),
)

export type VideoSessionOs = v.InferOutput<typeof VideoSessionOsSchema>

export const LiveStreamSessionReferrerSchema = v.partial(
  v.object({
    medium: v.pipe(
      v.string(),
      v.description(
        'The type of search that brought the viewer to the live stream. Organic would be they found it on their own, paid would be they found it via an advertisement.',
      ),
      v.metadata({ examples: ['organic'] }),
    ),
    searchTerm: v.pipe(
      v.string(),
      v.description('What term they searched for that led them to the live stream.'),
      v.metadata({ examples: ['video stream'] }),
    ),
    source: v.pipe(
      v.string(),
      v.description(
        'Where the viewer came from to see the live stream (usually where they searched from).',
      ),
      v.metadata({ examples: ['https://google.com'] }),
    ),
    url: v.pipe(
      v.string(),
      v.description(
        'The website the viewer of the live stream was referred to in order to view the live stream.',
      ),
      v.metadata({ examples: ['https://api.video'] }),
    ),
  }),
)

export type LiveStreamSessionReferrer = v.InferOutput<typeof LiveStreamSessionReferrerSchema>

export const LiveStreamSessionSessionSchema = v.partial(
  v.object({
    endedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the session ended, with the date and time presented in ISO-8601 format.'),
      v.metadata({ examples: ['2019-06-24T12:45:01.109+00'] }),
    ),
    loadedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'When the session started, with the date and time presented in ISO-8601 format.',
      ),
      v.metadata({ examples: ['2019-06-24T11:45:01.109+00'] }),
    ),
    sessionId: v.pipe(
      v.string(),
      v.description(
        'A unique identifier for your session. You can use this to track what happens during a specific session.',
      ),
    ),
  }),
)

export type LiveStreamSessionSession = v.InferOutput<typeof LiveStreamSessionSessionSchema>

export const LiveStreamSessionSchema = v.partial(
  v.object({
    client: LiveStreamSessionClientSchema,
    device: LiveStreamSessionDeviceSchema,
    location: LiveStreamSessionLocationSchema,
    os: VideoSessionOsSchema,
    referrer: LiveStreamSessionReferrerSchema,
    session: LiveStreamSessionSessionSchema,
  }),
)

export type LiveStreamSession = v.InferOutput<typeof LiveStreamSessionSchema>

export const LiveStreamThumbnailUploadPayloadSchema = v.object({
  file: v.pipe(v.file(), v.description('The image to be added as a thumbnail.')),
})

export type LiveStreamThumbnailUploadPayload = v.InferOutput<
  typeof LiveStreamThumbnailUploadPayloadSchema
>

export const LiveStreamUpdatePayloadSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('The name you want to use for your live stream.'),
      v.metadata({ examples: ['My Live Stream Video'] }),
    ),
    playerId: v.pipe(
      v.string(),
      v.description(
        'The unique ID for the player associated with a live stream that you want to update.',
      ),
      v.metadata({ examples: ['pl45KFKdlddgk654dspkze'] }),
    ),
    public: v.pipe(
      v.boolean(),
      v.description(
        'BETA FEATURE Please limit all public = false ("private") livestreams to 3,000 users. Whether your video can be viewed by everyone, or requires authentication to see it. A setting of false will require a unique token for each view.',
      ),
    ),
    record: v.pipe(
      v.boolean(),
      v.description(
        'Use this to indicate whether you want the recording on or off. On is true, off is false.',
      ),
      v.metadata({ examples: [true] }),
    ),
  }),
)

export type LiveStreamUpdatePayload = v.InferOutput<typeof LiveStreamUpdatePayloadSchema>

export const MetadataSchema = v.partial(
  v.object({
    key: v.pipe(
      v.string(),
      v.description('The constant that defines the data set.'),
      v.metadata({ examples: ['Color'] }),
    ),
    value: v.pipe(
      v.string(),
      v.description('A variable which belongs to the data set.'),
      v.metadata({ examples: ['Green'] }),
    ),
  }),
)

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const NotFoundSchema = v.partial(
  v.object({
    name: v.string(),
    status: v.pipe(v.number(), v.integer()),
    title: v.string(),
    type: v.string(),
  }),
)

export type NotFound = v.InferOutput<typeof NotFoundSchema>

export const PlayerinputSchema = v.pipe(
  v.object({
    backgroundBottom: v.optional(
      v.pipe(
        v.string(),
        v.description('RGBA color: bottom 50% of background. Default: rgba(0, 0, 0, .7)'),
      ),
    ),
    backgroundText: v.optional(
      v.pipe(
        v.string(),
        v.description('RGBA color for title text. Default: rgba(255, 255, 255, 1)'),
      ),
    ),
    backgroundTop: v.optional(
      v.pipe(
        v.string(),
        v.description('RGBA color: top 50% of background. Default: rgba(0, 0, 0, .7)'),
      ),
    ),
    enableApi: v.pipe(
      v.optional(v.boolean(), true),
      v.description('enable/disable player SDK access. Default: true'),
    ),
    enableControls: v.pipe(
      v.optional(v.boolean(), true),
      v.description('enable/disable player controls. Default: true'),
    ),
    forceAutoplay: v.pipe(
      v.optional(v.boolean(), false),
      v.description('enable/disable player autoplay. Default: false'),
    ),
    forceLoop: v.pipe(
      v.optional(v.boolean(), false),
      v.description('enable/disable looping. Default: false'),
    ),
    hideTitle: v.pipe(
      v.optional(v.boolean(), false),
      v.description('enable/disable title. Default: false'),
    ),
    link: v.optional(
      v.pipe(
        v.string(),
        v.description('RGBA color for all controls. Default: rgba(255, 255, 255, 1)'),
      ),
    ),
    linkHover: v.optional(
      v.pipe(
        v.string(),
        v.description('RGBA color for all controls when hovered. Default: rgba(255, 255, 255, 1)'),
      ),
    ),
    text: v.optional(
      v.pipe(
        v.string(),
        v.description('RGBA color for timer text. Default: rgba(255, 255, 255, 1)'),
      ),
    ),
    trackBackground: v.optional(
      v.pipe(
        v.string(),
        v.description('RGBA color playback bar: background. Default: rgba(255, 255, 255, .2)'),
      ),
    ),
    trackPlayed: v.optional(
      v.pipe(
        v.string(),
        v.description('RGBA color playback bar: played content. Default: rgba(88, 131, 255, .95)'),
      ),
    ),
    trackUnplayed: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'RGBA color playback bar: downloaded but unplayed (buffered) content. Default: rgba(255, 255, 255, .35)',
        ),
      ),
    ),
  }),
  v.metadata({
    examples: [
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
  }),
)

export type Playerinput = v.InferOutput<typeof PlayerinputSchema>

export const PlayerSchema = v.intersect([
  PlayerinputSchema,
  v.partial(
    v.object({
      assets: v.partial(
        v.object({
          link: v.pipe(
            v.string(),
            v.description('The path to the file containing your logo.'),
            v.metadata({ examples: ['path/to/my/logo/mylogo.jpg'] }),
          ),
          logo: v.pipe(
            v.string(),
            v.description('The name of the file containing the logo you want to use.'),
            v.metadata({ examples: ['mylogo.jpg'] }),
          ),
        }),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the player was created, presented in ISO-8601 format.'),
        v.metadata({ examples: ['2020-01-31T10:17:47+00:00'] }),
      ),
      linkActive: v.pipe(v.string(), v.description('Deprecated')),
      playerId: v.pipe(v.string(), v.metadata({ examples: ['pl45KFKdlddgk654dspkze'] })),
      shapeAspect: v.pipe(v.string(), v.description('Deprecated')),
      shapeBackgroundBottom: v.pipe(v.string(), v.description('Deprecated')),
      shapeBackgroundTop: v.pipe(v.string(), v.description('Deprecated')),
      shapeMargin: v.pipe(v.pipe(v.number(), v.integer()), v.description('Deprecated')),
      shapeRadius: v.pipe(v.pipe(v.number(), v.integer()), v.description('Deprecated')),
      updatedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the player was last updated, presented in ISO-8601 format.'),
        v.metadata({ examples: ['2020-01-31T10:18:47+00:00'] }),
      ),
    }),
  ),
])

export type Player = v.InferOutput<typeof PlayerSchema>

export const PlayerSessionEventSchema = v.partial(
  v.object({
    at: v.pipe(v.number(), v.integer()),
    emittedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When an event occurred, presented in ISO-8601 format.'),
      v.metadata({ examples: ['2019-06-24T11:45:01.109+00'] }),
    ),
    from: v.pipe(v.number(), v.integer()),
    to: v.pipe(v.number(), v.integer()),
    type: v.pipe(
      v.string(),
      v.description(
        'Possible values are: ready, play, pause, resume, seek.backward, seek.forward, end',
      ),
      v.metadata({ examples: ['play'] }),
    ),
  }),
)

export type PlayerSessionEvent = v.InferOutput<typeof PlayerSessionEventSchema>

export const PlayerCreationPayloadSchema = PlayerinputSchema

export type PlayerCreationPayload = v.InferOutput<typeof PlayerCreationPayloadSchema>

export const PlayerUpdatePayloadSchema = PlayerinputSchema

export type PlayerUpdatePayload = v.InferOutput<typeof PlayerUpdatePayloadSchema>

export const PlayersListResponseSchema = v.partial(
  v.object({ data: v.array(PlayerSchema), pagination: PaginationSchema }),
)

export type PlayersListResponse = v.InferOutput<typeof PlayersListResponseSchema>

export const PlayersUploadLogoPayloadSchema = v.object({
  file: v.pipe(
    v.file(),
    v.description('The name of the file you want to use for your logo.'),
    v.metadata({ examples: ['mylogo.jpg'] }),
  ),
  link: v.pipe(
    v.string(),
    v.description('The path to the file you want to upload and use as a logo.'),
    v.metadata({ examples: ['path/to/my/logo/mylogo.jpg'] }),
  ),
})

export type PlayersUploadLogoPayload = v.InferOutput<typeof PlayersUploadLogoPayloadSchema>

export const QualitySchema = v.partial(
  v.object({
    quality: v.pipe(
      v.picklist(['240p', '360p', '480p', '720p', '1080p', '2160p']),
      v.description(
        'The quality of the video you have, in pixels. Choices include 360p, 480p, 720p, 1080p, and 2160p.',
      ),
      v.metadata({ examples: ['720p'] }),
    ),
    status: v.pipe(
      v.picklist(['waiting', 'encoding', 'encoded', 'failed']),
      v.description(
        'The status of your video. Statuses include waiting - the video is waiting to be encoded. encoding - the video is in the process of being encoded. encoded - the video was successfully encoded. failed - the video failed to be encoded.',
      ),
    ),
  }),
)

export type Quality = v.InferOutput<typeof QualitySchema>

export const RawStatisticsListLiveStreamAnalyticsResponseSchema = v.partial(
  v.object({ data: v.array(LiveStreamSessionSchema), pagination: PaginationSchema }),
)

export type RawStatisticsListLiveStreamAnalyticsResponse = v.InferOutput<
  typeof RawStatisticsListLiveStreamAnalyticsResponseSchema
>

export const RawStatisticsListPlayerSessionEventsResponseSchema = v.partial(
  v.object({ data: v.array(PlayerSessionEventSchema), pagination: PaginationSchema }),
)

export type RawStatisticsListPlayerSessionEventsResponse = v.InferOutput<
  typeof RawStatisticsListPlayerSessionEventsResponseSchema
>

export const VideoSessionClientSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The name of the browser used to view the video session.'),
        v.metadata({ examples: ['Firefox'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type of client used to view the video session.'),
        v.metadata({ examples: ['browser'] }),
      ),
      version: v.pipe(
        v.string(),
        v.description('The version of the browser used to view the video session.'),
        v.metadata({ examples: ['67.0'] }),
      ),
    }),
  ),
  v.description('What kind of browser the viewer is using for the video session.'),
)

export type VideoSessionClient = v.InferOutput<typeof VideoSessionClientSchema>

export const VideoSessionDeviceSchema = v.pipe(
  v.partial(
    v.object({
      model: v.pipe(
        v.string(),
        v.description('The specific model of the device, if known.'),
        v.metadata({ examples: ['unknown'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('What the type is like desktop, laptop, mobile.'),
        v.metadata({ examples: ['desktop'] }),
      ),
      vendor: v.pipe(
        v.string(),
        v.description('If known, what the brand of the device is, like Apple, Dell, etc.'),
        v.metadata({ examples: ['Dell'] }),
      ),
    }),
  ),
  v.description('What type of device the user is on when in the video session.'),
)

export type VideoSessionDevice = v.InferOutput<typeof VideoSessionDeviceSchema>

export const VideoSessionLocationSchema = v.pipe(
  v.partial(
    v.object({
      city: v.pipe(
        v.string(),
        v.description('The city of the viewer.'),
        v.metadata({ examples: ['Paris'] }),
      ),
      country: v.pipe(
        v.string(),
        v.description('The country of the viewer.'),
        v.metadata({ examples: ['France'] }),
      ),
    }),
  ),
  v.description('The location of the viewer.'),
)

export type VideoSessionLocation = v.InferOutput<typeof VideoSessionLocationSchema>

export const VideoSessionReferrerSchema = v.partial(
  v.object({
    medium: v.pipe(
      v.string(),
      v.description(
        'How they arrived at the site, for example organic or paid. Organic meaning they found it themselves and paid meaning they followed a link from an advertisement.',
      ),
      v.metadata({ examples: ['organic'] }),
    ),
    searchTerm: v.pipe(
      v.string(),
      v.description('The search term they typed to arrive at the video session.'),
    ),
    source: v.pipe(
      v.string(),
      v.description(
        'The source the referrer came from to the video session. For example if they searched through google to find the stream.',
      ),
      v.metadata({ examples: ['https://google.com'] }),
    ),
    url: v.pipe(
      v.string(),
      v.description('The link the viewer used to reach the video session.'),
      v.metadata({ examples: ['https://api.video'] }),
    ),
  }),
)

export type VideoSessionReferrer = v.InferOutput<typeof VideoSessionReferrerSchema>

export const VideoSessionSessionSchema = v.partial(
  v.object({
    endedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the video session ended, presented in ISO-8601 format.'),
      v.metadata({ examples: ['2019-06-24T12:45:01.109+00'] }),
    ),
    loadedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the video session started, presented in ISO-8601 format.'),
      v.metadata({ examples: ['2019-06-24T11:45:01.109+00'] }),
    ),
    sessionId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier for the session that you can use to track what happens during it.',
      ),
      v.metadata({ examples: ['psEmFwGQUAXR2lFHj5nDOpy'] }),
    ),
  }),
)

export type VideoSessionSession = v.InferOutput<typeof VideoSessionSessionSchema>

export const VideoSessionSchema = v.pipe(
  v.partial(
    v.object({
      client: VideoSessionClientSchema,
      device: VideoSessionDeviceSchema,
      location: VideoSessionLocationSchema,
      os: VideoSessionOsSchema,
      referrer: VideoSessionReferrerSchema,
      session: VideoSessionSessionSchema,
    }),
  ),
  v.metadata({
    examples: [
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
  }),
)

export type VideoSession = v.InferOutput<typeof VideoSessionSchema>

export const RawStatisticsListSessionsResponseSchema = v.partial(
  v.object({ data: v.array(VideoSessionSchema), pagination: PaginationSchema }),
)

export type RawStatisticsListSessionsResponse = v.InferOutput<
  typeof RawStatisticsListSessionsResponseSchema
>

export const RefreshTokenPayloadSchema = v.pipe(
  v.object({
    refreshToken: v.pipe(
      v.string(),
      v.description(
        "The refresh token is either the first refresh token you received when you authenticated with the auth/api-key endpoint, or it's the refresh token from the last time you used the auth/refresh endpoint. Place this in the body of your request to obtain a new access token (which is valid for an hour) and a new refresh token.\n",
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        refreshToken:
          'def502005346d9cc2bd79a7793ab5bdabfefcaabfbb8c253f14733f1262077e1a3f38c4751d6d20f590c3784e531a82adc11f05fc1949aa46d5575aaa99cb84b9334ba66ac773576b5d7a418937ae337de62811d086dd42ad1164b12f87d67be6ffea18f2d50be9b95697b21c4d3c4372849bdb2287259cb80541570e913691a08b2fa33c85885930de15cebea627fc09f0255562ab3d39d87d4ff8fc02b00e252afcd480421dec7de9d1411176bcf669c527762e22294b453bc9ea06e9fa8ba5b873feb2ee14ce0a6a6ddd4b78c580631e210e9b9387265dc2bec9478a66a09dcdce1c40d2f856689e9d81742c9628a0b87b359e0b218ea1f07427eef89f999e47af89792f598e05847bd008fddc32ee63f4a601ffb4cd2ad08977f1c854ec358238322c918f05aa5a41f8a171dee497218408abc8283473f6112aeed7310815416a0fa36c63667e0ed014fa40b8992891bf58bae400d901c01450101c88f4978938ad138adc19cfe5698d60fd82cb27c586f6a8f70f4393c7c9e579df8739d46d249fb76d7',
      },
    ],
  }),
)

export type RefreshTokenPayload = v.InferOutput<typeof RefreshTokenPayloadSchema>

export const TokenCreatePayloadSchema = v.pipe(
  v.object({
    ttl: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)), 0),
      v.description(
        'Time in seconds that the token will be active. A value of 0 means that the token has no exipration date. The default is to have no expiration.',
      ),
    ),
  }),
  v.metadata({ examples: [{ ttl: 3600 }] }),
)

export type TokenCreatePayload = v.InferOutput<typeof TokenCreatePayloadSchema>

export const UploadTokenSchema = v.partial(
  v.object({
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the token was created, displayed in ISO-8601 format.'),
      v.metadata({ examples: ['2019-12-16T08:25:51+00:00'] }),
    ),
    expiresAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the token expires, displayed in ISO-8601 format.'),
      v.metadata({ examples: ['2019-12-16T09:25:51+00:00'] }),
    ),
    token: v.pipe(
      v.string(),
      v.description('The unique identifier for the token you will use to authenticate an upload.'),
      v.metadata({ examples: ['to1tcmSFHeYY5KzyhOqVKMKb'] }),
    ),
    ttl: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      v.description('Time-to-live - how long the upload token is valid for.'),
    ),
  }),
)

export type UploadToken = v.InferOutput<typeof UploadTokenSchema>

export const TokenListResponseSchema = v.object({
  data: v.array(UploadTokenSchema),
  pagination: PaginationSchema,
})

export type TokenListResponse = v.InferOutput<typeof TokenListResponseSchema>

export const TokenUploadPayloadSchema = v.object({
  file: v.pipe(
    v.file(),
    v.description('The path to the video you want to upload.'),
    v.metadata({ examples: ['path/to/video/video.mp4'] }),
  ),
  videoId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The video id returned by the first call to this endpoint in a large video upload scenario.',
      ),
    ),
  ),
})

export type TokenUploadPayload = v.InferOutput<typeof TokenUploadPayloadSchema>

export const VideoAssetsSchema = v.pipe(
  v.partial(
    v.object({
      hls: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'This is the manifest URL. For HTTP Live Streaming (HLS), when a HLS video stream is initiated, the first file to download is the manifest. This file has the extension M3U8, and provides the video player with information about the various bitrates available for streaming.',
        ),
      ),
      iframe: v.pipe(
        v.string(),
        v.description('Code to use video from a third party website'),
        v.metadata({
          examples: [
            '<iframe src="//embed.api.video/c188ed58-3403-46a2-b91b-44603d10b2c9?token=831a9bd9-9f50-464c-a369-8e9d914371ae" width="100%" height="100%" frameborder="0" scrolling="no" allowfullscreen=""></iframe>',
          ],
        }),
      ),
      mp4: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('Available only if mp4Support is enabled. Raw mp4 url.'),
        v.metadata({
          examples: [
            'https://cdn.api.video/vod/vi4k0jvEUuaTdRAEjQ4Jfrgz/token/8fd70443-d9f0-45d2-b01c-12c8cfc707c9/mp4/720/source.mp4',
          ],
        }),
      ),
      player: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('Raw url of the player.'),
        v.metadata({
          examples: [
            'https://embed.api.video/1b9d6ae8-8f57-4b6d-8552-d636926b4f5f?token=831a9bd9-9f50-464c-a369-8e9d914371ae',
          ],
        }),
      ),
      thumbnail: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('Poster of the video.'),
        v.metadata({
          examples: [
            'https://cdn.api.video/stream/831a9bd9-9f50-464c-a369-8e9d914371ae/thumbnail.jpg',
          ],
        }),
      ),
    }),
  ),
  v.description(
    'Collection of details about the video object that you can use to work with the video object.',
  ),
)

export type VideoAssets = v.InferOutput<typeof VideoAssetsSchema>

export const VideoSourceLiveStreamLinkSchema = v.partial(
  v.object({ rel: v.string(), uri: v.string() }),
)

export type VideoSourceLiveStreamLink = v.InferOutput<typeof VideoSourceLiveStreamLinkSchema>

export const VideoSourceLiveStreamSchema = v.pipe(
  v.partial(
    v.object({
      links: v.array(VideoSourceLiveStreamLinkSchema),
      liveStreamId: v.pipe(
        v.string(),
        v.description('The unique identifier for the live stream.'),
        v.metadata({ examples: ['li400mYKSgQ6xs7taUeSaEKr'] }),
      ),
    }),
  ),
  v.description('This appears if the video is from a Live Record.'),
)

export type VideoSourceLiveStream = v.InferOutput<typeof VideoSourceLiveStreamSchema>

export const VideoSourceSchema = v.pipe(
  v.partial(
    v.object({
      liveStream: VideoSourceLiveStreamSchema,
      type: v.string(),
      uri: v.pipe(
        v.string(),
        v.description('The URL where the video is stored.'),
        v.metadata({ examples: ['/videos/vi4k0jvEUuaTdRAEjQ4Prklg/source'] }),
      ),
    }),
  ),
  v.description('Source information about the video.'),
)

export type VideoSource = v.InferOutput<typeof VideoSourceSchema>

export const VideoSchema = v.pipe(
  v.partial(
    v.object({
      assets: VideoAssetsSchema,
      description: v.pipe(
        v.string(),
        v.description('A description for the video content.\n'),
        v.metadata({ examples: ['An amazing video explaining string theory.'] }),
      ),
      metadata: v.pipe(
        v.array(MetadataSchema),
        v.description(
          'Metadata you can use to categorise and filter videos. Metadata is a list of dictionaries, where each dictionary represents a key value pair for categorising a video. [Dynamic Metadata](https://api.video/blog/endpoints/dynamic-metadata) allows you to define a key that allows any value pair.\n',
        ),
        v.metadata({
          examples: [
            '[{"key":"Author", "value":"John Doe"}, {"key":"Format", "value":"Tutorial"}]',
          ],
        }),
      ),
      mp4Support: v.pipe(
        v.boolean(),
        v.description(
          'This lets you know whether mp4 is supported. If enabled, an mp4 URL will be provided in the response for the video.\n',
        ),
        v.metadata({ examples: [true] }),
      ),
      panoramic: v.pipe(
        v.boolean(),
        v.description('Defines if video is panoramic.\n'),
        v.metadata({ examples: [false] }),
      ),
      playerId: v.pipe(
        v.string(),
        v.description('The id of the player that will be applied on the video.\n'),
        v.metadata({ examples: ['pl45KFKdlddgk654dspkze'] }),
      ),
      public: v.pipe(
        v.boolean(),
        v.description(
          'Defines if the content is publicly reachable or if a unique token is needed for each play session. Default is true. Tutorials on [private videos](https://api.video/blog/endpoints/private-videos).\n',
        ),
        v.metadata({ examples: [false] }),
      ),
      publishedAt: v.pipe(
        v.string(),
        v.description(
          'The date and time the API created the video. Date and time are provided using ISO-8601 UTC format.',
        ),
        v.metadata({ examples: ['2019-12-16T08:25:51+00:00'] }),
      ),
      source: VideoSourceSchema,
      tags: v.pipe(
        v.array(v.any()),
        v.description(
          'One array of tags (each tag is a string) in order to categorize a video. Tags may include spaces. \n',
        ),
        v.metadata({ examples: ['"tags": ["maths", "string theory", "video"]'] }),
      ),
      title: v.pipe(
        v.string(),
        v.description('The title of the video content.\n'),
        v.metadata({ examples: ['Maths video'] }),
      ),
      updatedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time the video was updated. Date and time are provided using ISO-8601 UTC format.',
        ),
        v.metadata({ examples: ['2019-12-16T08:25:51+00:10'] }),
      ),
      videoId: v.pipe(
        v.string(),
        v.description('The unique identifier of the video object.'),
        v.metadata({ examples: ['vi4k0jvEUuaTdRAEjQ4Prklg'] }),
      ),
    }),
  ),
  v.metadata({
    examples: [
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
  }),
)

export type Video = v.InferOutput<typeof VideoSchema>

export const VideoCreatePayloadSchema = v.pipe(
  v.object({
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('A brief description of your video.'),
        v.metadata({ examples: ['A video about string theory.'] }),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.array(MetadataSchema),
        v.description(
          'A list of key value pairs that you use to provide metadata for your video. These pairs can be made dynamic, allowing you to segment your audience. Read more on [dynamic metadata](https://api.video/blog/endpoints/dynamic-metadata).',
        ),
        v.metadata({ examples: ['[{"key": "Author", "value": "John Doe"}]'] }),
      ),
    ),
    mp4Support: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Enables mp4 version in addition to streamed version.'),
      v.metadata({ examples: [true] }),
    ),
    panoramic: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Indicates if your video is a 360/immersive video.'),
      v.metadata({ examples: [false] }),
    ),
    playerId: v.optional(
      v.pipe(
        v.string(),
        v.description('The unique identification number for your video player.'),
        v.metadata({ examples: ['pl45KFKdlddgk654dspkze'] }),
      ),
    ),
    public: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Whether your video can be viewed by everyone, or requires authentication to see it. A setting of false will require a unique token for each view. Default is true. Tutorials on [private videos](https://api.video/blog/endpoints/private-videos).',
      ),
      v.metadata({ examples: [true] }),
    ),
    publishedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The API uses ISO-8601 format for time, and includes 3 places for milliseconds.',
        ),
        v.metadata({ examples: ['2020-07-14T23:36:18.598Z'] }),
      ),
    ),
    source: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'If you add a video already on the web, this is where you enter the url for the video.',
        ),
        v.metadata({ examples: ['https://www.myvideo.url.com/video.mp4'] }),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('A list of tags you want to use to describe your video.'),
        v.metadata({ examples: ['["maths", "string theory", "video"]'] }),
      ),
    ),
    title: v.pipe(
      v.string(),
      v.description('The title of your new video.'),
      v.metadata({ examples: ['Maths video'] }),
    ),
  }),
  v.metadata({
    examples: [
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
  }),
)

export type VideoCreatePayload = v.InferOutput<typeof VideoCreatePayloadSchema>

export const VideoThumbnailPickPayloadSchema = v.pipe(
  v.object({
    timecode: v.pipe(
      v.pipe(v.string(), v.regex(/00:00:00.00/)),
      v.description(
        'Frame in video to be used as a placeholder before the video plays. \nExample: \'"00:01:00.000" for 1 minute into the video.\'\nValid Patterns: \n"hh:mm:ss.ms"\n"hh:mm:ss:frameNumber"\n"124" (integer value is reported as seconds) \nIf selection is out of range, "00:00:00.00" will be chosen.',
      ),
    ),
  }),
  v.metadata({ examples: [{ timecode: '00:00:00.000' }] }),
)

export type VideoThumbnailPickPayload = v.InferOutput<typeof VideoThumbnailPickPayloadSchema>

export const VideoThumbnailUploadPayloadSchema = v.object({
  file: v.pipe(v.file(), v.description('The image to be added as a thumbnail.')),
})

export type VideoThumbnailUploadPayload = v.InferOutput<typeof VideoThumbnailUploadPayloadSchema>

export const VideoUpdatePayloadSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description('A brief description of the video.'),
        v.metadata({ examples: ['A film about good books.'] }),
      ),
      metadata: v.pipe(
        v.array(MetadataSchema),
        v.description(
          'A list (array) of dictionaries where each dictionary contains a key value pair that describes the video. As with tags, you must send the complete list of metadata you want as whatever you send here will overwrite the existing metadata for the video. [Dynamic Metadata](https://api.video/blog/endpoints/dynamic-metadata) allows you to define a key that allows any value pair.',
        ),
      ),
      mp4Support: v.pipe(
        v.boolean(),
        v.description('Whether the player supports the mp4 format.'),
        v.metadata({ examples: [true] }),
      ),
      panoramic: v.pipe(
        v.boolean(),
        v.description('Whether the video is a 360 degree or immersive video.'),
        v.metadata({ examples: [false] }),
      ),
      playerId: v.pipe(
        v.string(),
        v.description('The unique ID for the player you want to associate with your video.'),
        v.metadata({ examples: ['pl4k0jvEUuaTdRAEjQ4Jfrgz'] }),
      ),
      public: v.pipe(
        v.boolean(),
        v.description(
          'Whether the video is publicly available or not. False means it is set to private. Default is true. Tutorials on [private videos](https://api.video/blog/endpoints/private-videos).',
        ),
        v.metadata({ examples: [true] }),
      ),
      tags: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of terms or words you want to tag the video with. Make sure the list includes all the tags you want as whatever you send in this list will overwrite the existing list for the video.',
        ),
        v.metadata({ examples: ['["maths", "string theory", "video"]'] }),
      ),
      title: v.pipe(v.string(), v.description('The title you want to use for your video.')),
    }),
  ),
  v.metadata({
    examples: [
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
  }),
)

export type VideoUpdatePayload = v.InferOutput<typeof VideoUpdatePayloadSchema>

export const VideoUploadPayloadSchema = v.object({
  file: v.pipe(
    v.file(),
    v.description(
      'The path to the video you would like to upload. The path must be local. If you want to use a video from an online source, you must use the "/videos" endpoint and add the "source" parameter when you create a new video.',
    ),
    v.metadata({ examples: ['@/path/to/video.mp4'] }),
  ),
})

export type VideoUploadPayload = v.InferOutput<typeof VideoUploadPayloadSchema>

export const VideosListResponseSchema = v.object({
  data: v.array(VideoSchema),
  pagination: PaginationSchema,
})

export type VideosListResponse = v.InferOutput<typeof VideosListResponseSchema>

export const VideostatusEncodingMetadataSchema = v.partial(
  v.object({
    aspectRatio: v.string(),
    audioCodec: v.pipe(
      v.string(),
      v.description('The method used to compress and decompress digital audio for your video.'),
    ),
    bitrate: v.pipe(v.number(), v.description('The number of bits processed per second.')),
    duration: v.pipe(v.pipe(v.number(), v.integer()), v.description('The length of the video.')),
    framerate: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The frequency with which consecutive images or frames appear on a display. Shown in this API as frames per second (fps).',
      ),
      v.metadata({ examples: [60] }),
    ),
    height: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The height of the video in pixels.'),
    ),
    samplerate: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'How many samples per second a digital audio system uses to record an audio signal. The higher the rate, the higher the frequencies that can be recorded. They are presented in this API using hertz.',
      ),
      v.metadata({ examples: [48000] }),
    ),
    videoCodec: v.pipe(
      v.string(),
      v.description(
        'The method used to compress and decompress digital video. API Video supports all codecs in the libavcodec library. ',
      ),
    ),
    width: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The width of the video in pixels.'),
    ),
  }),
)

export type VideostatusEncodingMetadata = v.InferOutput<typeof VideostatusEncodingMetadataSchema>

export const VideostatusEncodingSchema = v.partial(
  v.object({
    metadata: VideostatusEncodingMetadataSchema,
    playable: v.pipe(
      v.boolean(),
      v.description('Whether the video is playable or not.'),
      v.metadata({ examples: [true] }),
    ),
    qualities: v.pipe(
      v.array(QualitySchema),
      v.description('Available qualities the video can be viewed in.'),
    ),
  }),
)

export type VideostatusEncoding = v.InferOutput<typeof VideostatusEncodingSchema>

export const VideostatusIngestSchema = v.pipe(
  v.partial(
    v.object({
      filesize: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The size of your file in bytes.'),
        v.metadata({ examples: [200000] }),
      ),
      receivedBytes: v.pipe(
        v.array(BytesRangeSchema),
        v.description('The total number of bytes received, listed for each chunk of the upload.'),
      ),
      status: v.pipe(
        v.picklist(['missing', 'uploading', 'uploaded']),
        v.description(
          'There are three possible ingest statuses. missing - you are missing information required to ingest the video. uploading - the video is in the process of being uploaded. uploaded - the video is ready for use.',
        ),
        v.metadata({ examples: ['uploaded'] }),
      ),
    }),
  ),
  v.description(
    'Details about the capturing, transferring, and storing of your video for use immediately or in the future.',
  ),
)

export type VideostatusIngest = v.InferOutput<typeof VideostatusIngestSchema>

export const VideostatusSchema = v.pipe(
  v.partial(v.object({ encoding: VideostatusEncodingSchema, ingest: VideostatusIngestSchema })),
  v.metadata({
    examples: [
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
  }),
)

export type Videostatus = v.InferOutput<typeof VideostatusSchema>

export const WebhookSchema = v.partial(
  v.object({
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When an webhook was created, presented in ISO-8601 format.'),
      v.metadata({ examples: ['2019-06-24T11:45:01.109+00'] }),
    ),
    events: v.pipe(
      v.array(v.string()),
      v.description('A list of events that will trigger the webhook.'),
      v.metadata({ examples: ['["video.encoding.quality.completed"]'] }),
    ),
    url: v.pipe(
      v.string(),
      v.description('URL of the webhook'),
      v.metadata({ examples: ['http://clientnotificationserver.com/notif?myquery=query'] }),
    ),
    webhookId: v.pipe(
      v.string(),
      v.description('Unique identifier of the webhook'),
      v.metadata({ examples: ['webhook_XXXXXXXXXXXXXXX'] }),
    ),
  }),
)

export type Webhook = v.InferOutput<typeof WebhookSchema>

export const WebhooksCreatePayloadSchema = v.pipe(
  v.object({
    events: v.pipe(
      v.array(v.string()),
      v.description(
        'A list of the webhooks that you are subscribing to. There are Currently four webhook options:\n* ```video.encoding.quality.completed```  When a new video is uploaded into your account, it will be encoded into several different HLS sizes/bitrates.  When each version is encoded, your webhook will get a notification.  It will look like ```{ \\"type\\": \\"video.encoding.quality.completed\\", \\"emittedAt\\": \\"2021-01-29T16:46:25.217+01:00\\", \\"videoId\\": \\"viXXXXXXXX\\", \\"encoding\\": \\"hls\\", \\"quality\\": \\"720p\\"} ```. This request says that the 720p HLS encoding was completed.\n* ```live-stream.broadcast.started```  When a livestream begins broadcasting, the broadcasting parameter changes from false to true, and this webhook fires.\n* ```live-stream.broadcast.ended```  This event fores when the livestream has finished broadcasting, and the broadcasting parameter flips from false to true.\n* ```video.source.recorded```  This event is similar to ```video.encoding.quality.completed```, but tells you if a livestream has been recorded as a VOD.',
      ),
      v.metadata({ examples: ['video.encoding.quality.completed'] }),
    ),
    url: v.pipe(
      v.string(),
      v.description(
        'The the url to which HTTP notifications are sent. It could be any http or https URL.',
      ),
      v.metadata({ examples: ['https://example.com/webhooks'] }),
    ),
  }),
  v.metadata({
    examples: [
      {
        events: ['video.encoding.quality.completed'],
        url: 'http://clientnotificationserver.com/notif?myquery=query',
      },
    ],
  }),
)

export type WebhooksCreatePayload = v.InferOutput<typeof WebhooksCreatePayloadSchema>

export const WebhooksListResponseSchema = v.partial(
  v.object({ data: v.array(WebhookSchema), pagination: PaginationSchema }),
)

export type WebhooksListResponse = v.InferOutput<typeof WebhooksListResponseSchema>

export const CurrentPageParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    '1',
  ),
  v.metadata({ default: 1 }),
)
export const PageSizeParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    '25',
  ),
  v.metadata({ default: 25 }),
)

export const BearerAuthSecurityScheme = { scheme: 'bearer', type: 'http' }

export const getAccountHandler = defineHandler({ response: AccountSchema })

export const getAnalyticsLiveStreamsLiveStreamIdHandler = defineHandler({
  param: v.object({ liveStreamId: v.string() }),
  query: v.object({
    period: v.optional(v.string()),
    currentPage: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
  }),
  response: RawStatisticsListLiveStreamAnalyticsResponseSchema,
})

export const getAnalyticsSessionsSessionIdEventsHandler = defineHandler({
  param: v.object({ sessionId: v.string() }),
  query: v.object({
    currentPage: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
  }),
  response: RawStatisticsListPlayerSessionEventsResponseSchema,
})

export const getAnalyticsVideosVideoIdHandler = defineHandler({
  param: v.object({ videoId: v.string() }),
  query: v.object({
    period: v.optional(v.string()),
    metadata: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    currentPage: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
  }),
  response: RawStatisticsListSessionsResponseSchema,
})

export const postAuthApiKeyHandler = defineHandler({
  json: AuthenticatePayloadSchema,
  response: AccessTokenSchema,
})

export const postAuthRefreshHandler = defineHandler({
  json: RefreshTokenPayloadSchema,
  response: AccessTokenSchema,
})

export const getLiveStreamsHandler = defineHandler({
  query: v.object({
    streamKey: v.optional(v.string()),
    name: v.optional(v.string()),
    sortBy: v.optional(v.string()),
    sortOrder: v.optional(v.picklist(['asc', 'desc'])),
    currentPage: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
  }),
  response: LiveStreamListResponseSchema,
})

export const postLiveStreamsHandler = defineHandler({
  json: LiveStreamCreatePayloadSchema,
  response: LiveStreamSchema,
})

export const getLiveStreamsLiveStreamIdHandler = defineHandler({
  param: v.object({ liveStreamId: v.string() }),
  response: LiveStreamSchema,
})

export const deleteLiveStreamsLiveStreamIdHandler = defineHandler({
  param: v.object({ liveStreamId: v.string() }),
})

export const patchLiveStreamsLiveStreamIdHandler = defineHandler({
  param: v.object({ liveStreamId: v.string() }),
  json: LiveStreamUpdatePayloadSchema,
  response: LiveStreamSchema,
})

export const postLiveStreamsLiveStreamIdThumbnailHandler = defineHandler({
  param: v.object({ liveStreamId: v.string() }),
  form: LiveStreamThumbnailUploadPayloadSchema,
  response: LiveStreamSchema,
})

export const deleteLiveStreamsLiveStreamIdThumbnailHandler = defineHandler({
  param: v.object({ liveStreamId: v.string() }),
  response: LiveStreamSchema,
})

export const getPlayersHandler = defineHandler({
  query: v.object({
    sortBy: v.optional(v.picklist(['createdAt', 'updatedAt'])),
    sortOrder: v.optional(v.picklist(['asc', 'desc'])),
    currentPage: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
  }),
  response: PlayersListResponseSchema,
})

export const postPlayersHandler = defineHandler({
  json: PlayerCreationPayloadSchema,
  response: PlayerSchema,
})

export const getPlayersPlayerIdHandler = defineHandler({
  param: v.object({ playerId: v.string() }),
  response: PlayerSchema,
})

export const deletePlayersPlayerIdHandler = defineHandler({
  param: v.object({ playerId: v.string() }),
})

export const patchPlayersPlayerIdHandler = defineHandler({
  param: v.object({ playerId: v.string() }),
  json: PlayerUpdatePayloadSchema,
  response: PlayerSchema,
})

export const postPlayersPlayerIdLogoHandler = defineHandler({
  param: v.object({ playerId: v.string() }),
  form: PlayersUploadLogoPayloadSchema,
  response: PlayerSchema,
})

export const deletePlayersPlayerIdLogoHandler = defineHandler({
  param: v.object({ playerId: v.string() }),
  response: v.object({}),
})

export const postUploadHandler = defineHandler({
  query: v.object({ token: v.string() }),
  header: v.partial(
    v.object({ 'content-range': v.pipe(v.string(), v.regex(/^bytes [0-9]*-[0-9]*\/[0-9]*$/)) }),
  ),
  form: TokenUploadPayloadSchema,
  response: VideoSchema,
})

export const getUploadTokensHandler = defineHandler({
  query: v.object({
    sortBy: v.optional(v.picklist(['createdAt', 'ttl'])),
    sortOrder: v.optional(v.picklist(['asc', 'desc'])),
    currentPage: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
  }),
  response: TokenListResponseSchema,
})

export const postUploadTokensHandler = defineHandler({
  json: TokenCreatePayloadSchema,
  response: UploadTokenSchema,
})

export const getUploadTokensUploadTokenHandler = defineHandler({
  param: v.object({ uploadToken: v.string() }),
  response: UploadTokenSchema,
})

export const deleteUploadTokensUploadTokenHandler = defineHandler({
  param: v.object({ uploadToken: v.string() }),
})

export const getVideosHandler = defineHandler({
  query: v.object({
    title: v.optional(v.string()),
    tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    description: v.optional(v.string()),
    liveStreamId: v.optional(v.string()),
    sortBy: v.optional(v.string()),
    sortOrder: v.optional(v.string()),
    currentPage: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
  }),
  response: VideosListResponseSchema,
})

export const postVideosHandler = defineHandler({
  json: VideoCreatePayloadSchema,
  response: VideoSchema,
})

export const getVideosVideoIdHandler = defineHandler({
  param: v.object({ videoId: v.string() }),
  response: VideoSchema,
})

export const deleteVideosVideoIdHandler = defineHandler({
  param: v.object({ videoId: v.string() }),
})

export const patchVideosVideoIdHandler = defineHandler({
  param: v.object({ videoId: v.string() }),
  json: VideoUpdatePayloadSchema,
  response: VideoSchema,
})

export const getVideosVideoIdCaptionsHandler = defineHandler({
  param: v.object({ videoId: v.string() }),
  query: v.object({
    currentPage: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
  }),
  response: CaptionsListResponseSchema,
})

export const getVideosVideoIdCaptionsLanguageHandler = defineHandler({
  param: v.object({ videoId: v.string(), language: v.string() }),
  response: SubtitleSchema,
})

export const postVideosVideoIdCaptionsLanguageHandler = defineHandler({
  param: v.object({ videoId: v.string(), language: v.string() }),
  form: CaptionsUploadPayloadSchema,
  response: SubtitleSchema,
})

export const deleteVideosVideoIdCaptionsLanguageHandler = defineHandler({
  param: v.object({ videoId: v.string(), language: v.string() }),
})

export const patchVideosVideoIdCaptionsLanguageHandler = defineHandler({
  param: v.object({ videoId: v.string(), language: v.string() }),
  json: CaptionsUpdatePayloadSchema,
  response: SubtitleSchema,
})

export const getVideosVideoIdChaptersHandler = defineHandler({
  param: v.object({ videoId: v.string() }),
  query: v.object({
    currentPage: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
  }),
  response: ChaptersListResponseSchema,
})

export const getVideosVideoIdChaptersLanguageHandler = defineHandler({
  param: v.object({ videoId: v.string(), language: v.string() }),
  response: ChapterSchema,
})

export const postVideosVideoIdChaptersLanguageHandler = defineHandler({
  param: v.object({ videoId: v.string(), language: v.string() }),
  form: ChaptersUpdatePayloadSchema,
  response: ChapterSchema,
})

export const deleteVideosVideoIdChaptersLanguageHandler = defineHandler({
  param: v.object({ videoId: v.string(), language: v.string() }),
})

export const postVideosVideoIdSourceHandler = defineHandler({
  param: v.object({ videoId: v.string() }),
  header: v.partial(
    v.object({ 'content-range': v.pipe(v.string(), v.regex(/^bytes [0-9]*-[0-9]*\/[0-9]*$/)) }),
  ),
  form: VideoUploadPayloadSchema,
  response: VideoSchema,
})

export const getVideosVideoIdStatusHandler = defineHandler({
  param: v.object({ videoId: v.string() }),
  response: VideostatusSchema,
})

export const postVideosVideoIdThumbnailHandler = defineHandler({
  param: v.object({ videoId: v.string() }),
  form: VideoThumbnailUploadPayloadSchema,
  response: VideoSchema,
})

export const patchVideosVideoIdThumbnailHandler = defineHandler({
  param: v.object({ videoId: v.string() }),
  json: VideoThumbnailPickPayloadSchema,
  response: VideoSchema,
})

export const getWebhooksHandler = defineHandler({
  query: v.object({
    events: v.optional(v.string()),
    currentPage: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
  }),
  response: WebhooksListResponseSchema,
})

export const postWebhooksHandler = defineHandler({
  json: WebhooksCreatePayloadSchema,
  response: WebhookSchema,
})

export const getWebhooksWebhookIdHandler = defineHandler({
  param: v.object({ webhookId: v.string() }),
  response: WebhookSchema,
})

export const deleteWebhooksWebhookIdHandler = defineHandler({
  param: v.object({ webhookId: v.string() }),
})
