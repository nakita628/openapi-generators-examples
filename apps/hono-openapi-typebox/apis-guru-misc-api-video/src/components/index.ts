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

export const AccessTokenSchema = Type.Object(
  {
    access_token: Type.Optional(
      Type.String({
        description:
          'The access token containing security credentials allowing you to acccess the API. The token lasts for one hour.',
        examples: [
          'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImp0aSI6IjUyZWM4NWUyMjFkODZjOWI0NDQ5NzBhMjQwMzUyOWQ4MDQyNGQ3ZmJjYjFlYWM2MjVlM2VkMjI2YWRlNTcxMDY2NDUyZDc0NjdhN2E4NjI0In0.eyJhdWQiOiJsaWJjYXN0IiwianRpIjoiNTJlYzg1ZTIyMWQ4NmM5YjQ0NDk3MGEyNDAzNTI5ZDgwNDI0ZDdmYmNiMWVhYzYyNWUzZWQyMjZhZGU1NzEwNjY0NTJkNzQ2N2E3YTg2MjQiLCJpYXQiOjE1MjUyNzYxNDcsIm5iZiI6MTUyNTI3NjE0NywiZXhwIjoxNTI1Mjc5NzQ3LCJzdWIiOiJ1c01vbml0b3IiLCJzY29wZXMiOlsibW9uaXRvci5saWJjYXN0LmNvbSJdLCJjb250ZXh0Ijp7InVzZXIiOiJ1c01vbml0b3IiLCJwcm9qZWN0IjoicHJNb25pdG9yIiwibWVtYmVyIjoibWVNb25pdG9yIn19.rUvishDNyJLNlI4W5VmguNecm5KD2uZgPkKJQbaqw-cJbSrVxkSbiKYtk_E3cz3WT7-IS2yFTsYN3uIo5Rbit8_HftweyEp2bdBRI8yjR6oZZ1sNJJXswISN1i2kk4r-aaxu7Xxf_LtsjOMUj_YZsvcc2nqBXPKjHbJCJryx3DDJaIcymOqao7nhQaCCQyrQooAXNTYs4E9fWN1dC_x2O-zok5TuG-xhEW-umwxfSUMWNgSTkz38ACceQ0PCJSgB3jqjDH4MwC7B3ppEPZuK5E6JhKeyRlalswRyYq3UQPnVeMTam7YQHsuTgbehF6WySW8i44o7V_MCe9hjPdp-WA',
        ],
      }),
    ),
    expires_in: Type.Optional(
      Type.Integer({
        description:
          'Lists the time in seconds when your access token expires. It lasts for one hour.',
      }),
    ),
    refresh_token: Type.Optional(
      Type.String({
        description:
          'A token you can use to get the next access token when your current access token expires.',
        examples: [
          'def50200a28d88fb9aaa921be78eeb5604b071101a334899a7d5fc7492cf8ea752962ddc8961fe5c126101d4ecacd980396eb2fd494995b812dffcb98256c4277f790d1f658fc2d2e34f350740544e5232d69d68d34c648271d706c5e7049adac0b1832d0fdf71809715cc7e97fa63f65966deadb501a55ff469b0fd23a637cb6acbe9d9b8594a17f09efc2efeed82984764a0065d5e29c950c7b081a61ba2aaa192be3085c400ee37eac50fa9320ce2cfe8916c8165418d23e9f91b6a5c8515e1d74ee193a5a1ca01954fbff27361c20184240be2359e0afbed0bf1c762cf872450b5e8b5d4704f4fd9583e4470adc98409dd42965709712806bd9019378a72eea0b4912ce684ffd833db5806ab84174f905db2a75380071d004615c944bb8f8c4045cce7234c2be9a2330522cf7f067b8e58f57cffb6edb4b7ef91313e12bcde47e5e76ceee7fa52990132288f345d33ed917ae4fd54b7284f8964d898e97e1ee3bc4157f75d7fee63976e4be66ac1ec32ef74afa533f0eb593523f226cbec57d196ac8962',
        ],
      }),
    ),
    token_type: Type.Optional(
      Type.String({ description: 'The type of token you have.', default: 'bearer' }),
    ),
  },
  {
    ref: 'access-token',
    examples: [
      { access_token: 'est', expires_in: 3600, refresh_token: 'cillum', token_type: 'qui nulla l' },
    ],
  },
)

export type AccessToken = Static<typeof AccessTokenSchema>

export const AccountSchema = Type.Object(
  {
    environment: Type.Optional(
      Type.String({
        description:
          'Deprecated. Whether you are using your production or sandbox API key will impact what environment is displayed here, as well as stats and features information. If you use your sandbox key, the environment is "sandbox." If you use your production key, the environment is "production."',
      }),
    ),
    features: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Deprecated. What features are enabled for your account. Choices include: app.dynamic_metadata - the ability to dynamically tag videos to better segment and understand your audiences, app.event_log - the ability to create and retrieve a log detailing how your videos were interacted with, player.white_label - the ability to customise your player, stats.player_events - the ability to see statistics about how your player is being used, transcode.mp4_support - the ability to reformat content into mp4 using the H264 codec.',
        examples: ['["app.dynamic_metadata, app.event_log"]'],
      }),
    ),
    quota: Type.Optional(
      Type.Object(
        {
          quotaRemaining: Type.Optional(Type.Number({ description: 'Deprecated' })),
          quotaTotal: Type.Optional(Type.Number({ description: 'Deprecated' })),
          quotaUsed: Type.Optional(Type.Number({ description: 'Deprecated' })),
        },
        { description: 'Deprecated' },
      ),
    ),
  },
  { ref: 'account', deprecated: true },
)

export type Account = Static<typeof AccountSchema>

export const AuthenticatePayloadSchema = Type.Object(
  {
    apiKey: Type.String({
      description:
        'Your account API key. You can use your sandbox API key, or you can use your production API key.',
    }),
  },
  { ref: 'authenticate-payload', examples: [{ apiKey: '9VxMaPgsaFg7EBqmuspSzF7' }] },
)

export type AuthenticatePayload = Static<typeof AuthenticatePayloadSchema>

export const BadRequestSchema = Type.Cyclic(
  {
    BadRequestSchema: Type.Object({
      name: Type.Optional(Type.String()),
      problems: Type.Optional(Type.Array(Type.Ref('BadRequestSchema'), { uniqueItems: true })),
      status: Type.Optional(Type.Integer()),
      title: Type.Optional(Type.String()),
      type: Type.Optional(Type.String()),
    }),
  },
  'BadRequestSchema',
  { ref: 'bad-request' },
)

export type BadRequest = Static<typeof BadRequestSchema>

export const BytesRangeSchema = Type.Object(
  {
    from: Type.Optional(
      Type.Integer({
        description: 'The starting point for the range of bytes for a chunk of a video.',
        examples: [0],
      }),
    ),
    to: Type.Optional(
      Type.Integer({
        description: 'The ending point for the range of bytes for a chunk of a video.',
        examples: [9999],
      }),
    ),
    total: Type.Optional(
      Type.Integer({
        description: 'The total number of bytes in the provided range.',
        examples: [10000],
      }),
    ),
  },
  { ref: 'bytes_range' },
)

export type BytesRange = Static<typeof BytesRangeSchema>

export const SubtitleSchema = Type.Object(
  {
    default: Type.Optional(
      Type.Boolean({
        description:
          'Whether you will have subtitles or not. True for yes you will have subtitles, false for no you will not have subtitles.',
        examples: [false],
        default: false,
      }),
    ),
    src: Type.Optional(Type.String()),
    srclang: Type.Optional(Type.String()),
    uri: Type.Optional(Type.String()),
  },
  { ref: 'subtitle' },
)

export type Subtitle = Static<typeof SubtitleSchema>

export const PaginationLinkSchema = Type.Object(
  {
    rel: Type.Optional(Type.String({ pattern: '^self$' })),
    uri: Type.Optional(Type.String({ format: 'uri' })),
  },
  { ref: 'pagination_link' },
)

export type PaginationLink = Static<typeof PaginationLinkSchema>

export const PaginationSchema = Type.Object(
  {
    currentPage: Type.Optional(
      Type.Integer({ description: 'The current page index.', readOnly: true }),
    ),
    currentPageItems: Type.Optional(
      Type.Integer({ description: 'The number of items on the current page.', readOnly: true }),
    ),
    itemsTotal: Type.Optional(
      Type.Integer({ description: 'Total number of items that exist.', readOnly: true }),
    ),
    links: Type.Array(PaginationLinkSchema),
    pageSize: Type.Optional(
      Type.Integer({ description: 'Maximum number of item per page.', readOnly: true }),
    ),
    pagesTotal: Type.Optional(
      Type.Integer({ description: 'Number of items listed in the current page.', readOnly: true }),
    ),
  },
  {
    ref: 'pagination',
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
  },
)

export type Pagination = Static<typeof PaginationSchema>

export const CaptionsListResponseSchema = Type.Object(
  { data: Type.Optional(Type.Array(SubtitleSchema)), pagination: Type.Optional(PaginationSchema) },
  { ref: 'captions-list-response' },
)

export type CaptionsListResponse = Static<typeof CaptionsListResponseSchema>

export const CaptionsUpdatePayloadSchema = Type.Object(
  { default: Type.Optional(Type.Boolean()) },
  { ref: 'captions-update-payload' },
)

export type CaptionsUpdatePayload = Static<typeof CaptionsUpdatePayloadSchema>

export const CaptionsUploadPayloadSchema = Type.Object(
  {
    file: Type.String({
      description: 'The video text track (VTT) you want to upload.',
      examples: ['https://cdn.api.video/vod/vi3N6cDinStg3oBbN79GklWS/captions/en.vtt'],
    }),
  },
  { ref: 'captions-upload-payload' },
)

export type CaptionsUploadPayload = Static<typeof CaptionsUploadPayloadSchema>

export const ChapterSchema = Type.Object(
  {
    language: Type.Optional(Type.String()),
    src: Type.Optional(
      Type.String({
        description:
          'The link to your VTT file, which contains your chapters information for the video.',
        examples: ['https://cdn.api.video/vod/vi3N6cDinStg3oBbN79GklWS/chapters/fr.vtt'],
      }),
    ),
    uri: Type.Optional(Type.String()),
  },
  { ref: 'chapter' },
)

export type Chapter = Static<typeof ChapterSchema>

export const ChaptersListResponseSchema = Type.Object(
  { data: Type.Optional(Type.Array(ChapterSchema)), pagination: Type.Optional(PaginationSchema) },
  { ref: 'chapters-list-response' },
)

export type ChaptersListResponse = Static<typeof ChaptersListResponseSchema>

export const ChaptersUpdatePayloadSchema = Type.Object(
  {
    file: Type.String({ description: 'The VTT file describing the chapters you want to upload.' }),
  },
  { ref: 'chapters-update-payload' },
)

export type ChaptersUpdatePayload = Static<typeof ChaptersUpdatePayloadSchema>

export const LinkSchema = Type.Object(
  { rel: Type.Optional(Type.String()), uri: Type.Optional(Type.String()) },
  { ref: 'link' },
)

export type Link = Static<typeof LinkSchema>

export const LiveStreamAssetsSchema = Type.Object(
  {
    hls: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'The http live streaming (HLS) link for your live video stream.',
        examples: ['https://live.api.video/li4pqNqGUkhKfWcBGpZVLRY5.m3u8'],
      }),
    ),
    iframe: Type.Optional(
      Type.String({
        description: 'The embed code for the iframe containing your live video stream.',
        examples: [
          '<iframe src=\\"https://embed.api.video/live/li4pqNqGUkhKfWcBGpZVLRY5\\" width=\\"100%\\" height=\\"100%\\" frameborder=\\"0\\" scrolling=\\"no\\" allowfullscreen=\\"\\"></iframe>',
        ],
      }),
    ),
    player: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'A link to the video player that is playing your live stream.',
        examples: ['https://embed.api.video/live/li400mYKSgQ6xs7taUeSaEKr'],
      }),
    ),
    thumbnail: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'A link to the thumbnail for your video.',
        examples: ['https://cdn.api.video/live/li400mYKSgQ6xs7taUeSaEKr/thumbnail.jpg'],
      }),
    ),
  },
  { ref: 'live_stream_assets' },
)

export type LiveStreamAssets = Static<typeof LiveStreamAssetsSchema>

export const LiveStreamSchema = Type.Object(
  {
    assets: Type.Optional(LiveStreamAssetsSchema),
    broadcasting: Type.Optional(
      Type.Boolean({
        description:
          'Whether or not you are broadcasting the live video you recorded for others to see. True means you are broadcasting to viewers, false means you are not.',
        examples: [true],
      }),
    ),
    liveStreamId: Type.Optional(
      Type.String({
        description: 'The unique identifier for the live stream. Live stream IDs begin with "li."',
        examples: ['li400mYKSgQ6xs7taUeSaEKr'],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of your live stream.', examples: ['My Live Stream'] }),
    ),
    playerId: Type.Optional(
      Type.String({
        description: 'The unique identifier for the player.',
        examples: ['pl45d5vFFGrfdsdsd156dGhh'],
      }),
    ),
    public: Type.Optional(
      Type.Boolean({
        description:
          'BETA FEATURE Please limit all public = false ("private") livestreams to 3,000 users. Whether your video can be viewed by everyone, or requires authentication to see it. A setting of false will require a unique token for each view.',
        examples: [true],
      }),
    ),
    record: Type.Optional(
      Type.Boolean({ description: 'Whether you are recording or not.', examples: [true] }),
    ),
    streamKey: Type.Optional(
      Type.String({
        description: 'The unique, private stream key that you use to begin streaming.',
        examples: ['cc1b4df0-d1c5-4064-a8f9-9f0368385135'],
      }),
    ),
  },
  { ref: 'live-stream' },
)

export type LiveStream = Static<typeof LiveStreamSchema>

export const LiveStreamCreatePayloadSchema = Type.Object(
  {
    name: Type.String({
      description: 'Add a name for your live stream here.',
      examples: ['My Live Stream Video'],
    }),
    playerId: Type.Optional(
      Type.String({
        description: 'The unique identifier for the player.',
        examples: ['pl4f4ferf5erfr5zed4fsdd'],
      }),
    ),
    public: Type.Optional(
      Type.Boolean({
        description:
          'BETA FEATURE Please limit all public = false ("private") livestreams to 3,000 users. Whether your video can be viewed by everyone, or requires authentication to see it. A setting of false will require a unique token for each view.',
      }),
    ),
    record: Type.Optional(
      Type.Boolean({
        description: 'Whether you are recording or not. True for record, false for not record.',
        examples: [true],
        default: false,
      }),
    ),
  },
  {
    ref: 'live-stream-create-payload',
    examples: [{ name: 'Test live', playerId: 'pl4f4ferf5erfr5zed4fsdd', record: true }],
  },
)

export type LiveStreamCreatePayload = Static<typeof LiveStreamCreatePayloadSchema>

export const LiveStreamListResponseSchema = Type.Object(
  { data: Type.Array(LiveStreamSchema), pagination: PaginationSchema },
  { ref: 'live-stream-list-response' },
)

export type LiveStreamListResponse = Static<typeof LiveStreamListResponseSchema>

export const LiveStreamSessionClientSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description: 'The name of the browser used to view the live stream session.',
        examples: ['Firefox'],
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The type of client used to view the live stream session.',
        examples: ['browser'],
      }),
    ),
    version: Type.Optional(
      Type.String({
        description: 'The version of the browser used to view the live stream session.',
        examples: ['67.0'],
      }),
    ),
  },
  {
    ref: 'live_stream_session_client',
    description: 'What kind of browser the viewer is using for the live stream session.',
  },
)

export type LiveStreamSessionClient = Static<typeof LiveStreamSessionClientSchema>

export const LiveStreamSessionDeviceSchema = Type.Object(
  {
    model: Type.Optional(
      Type.String({
        description: 'The specific model of the device, if known.',
        examples: ['unknown'],
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'What the type is like desktop, laptop, mobile.',
        examples: ['desktop'],
      }),
    ),
    vendor: Type.Optional(
      Type.String({
        description: 'If known, what the brand of the device is, like Apple, Dell, etc.',
        examples: ['Dell'],
      }),
    ),
  },
  {
    ref: 'live_stream_session_device',
    description: 'What type of device the user is on when in the live stream session.',
  },
)

export type LiveStreamSessionDevice = Static<typeof LiveStreamSessionDeviceSchema>

export const LiveStreamSessionLocationSchema = Type.Object(
  {
    city: Type.Optional(
      Type.String({
        description: 'The city of the viewer of the live stream.',
        examples: ['Paris'],
      }),
    ),
    country: Type.Optional(
      Type.String({
        description: 'The country of the viewer of the live stream.',
        examples: ['France'],
      }),
    ),
  },
  {
    ref: 'live_stream_session_location',
    description: 'The location of the viewer of the live stream.',
  },
)

export type LiveStreamSessionLocation = Static<typeof LiveStreamSessionLocationSchema>

export const VideoSessionOsSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description: 'The name of the operating system.',
        examples: ['Microsoft Windows'],
      }),
    ),
    shortname: Type.Optional(
      Type.String({
        description: 'The nickname for the operating system, often representing the version.',
        examples: ['W10'],
      }),
    ),
    version: Type.Optional(
      Type.String({
        description: 'The version of the operating system.',
        examples: ['Windows 10'],
      }),
    ),
  },
  { ref: 'video_session_os', description: 'The operating system the viewer is on.' },
)

export type VideoSessionOs = Static<typeof VideoSessionOsSchema>

export const LiveStreamSessionReferrerSchema = Type.Object(
  {
    medium: Type.Optional(
      Type.String({
        description:
          'The type of search that brought the viewer to the live stream. Organic would be they found it on their own, paid would be they found it via an advertisement.',
        examples: ['organic'],
      }),
    ),
    searchTerm: Type.Optional(
      Type.String({
        description: 'What term they searched for that led them to the live stream.',
        examples: ['video stream'],
      }),
    ),
    source: Type.Optional(
      Type.String({
        description:
          'Where the viewer came from to see the live stream (usually where they searched from).',
        examples: ['https://google.com'],
      }),
    ),
    url: Type.Optional(
      Type.String({
        description:
          'The website the viewer of the live stream was referred to in order to view the live stream.',
        examples: ['https://api.video'],
      }),
    ),
  },
  { ref: 'live_stream_session_referrer' },
)

export type LiveStreamSessionReferrer = Static<typeof LiveStreamSessionReferrerSchema>

export const LiveStreamSessionSessionSchema = Type.Object(
  {
    endedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the session ended, with the date and time presented in ISO-8601 format.',
        examples: ['2019-06-24T12:45:01.109+00'],
      }),
    ),
    loadedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the session started, with the date and time presented in ISO-8601 format.',
        examples: ['2019-06-24T11:45:01.109+00'],
      }),
    ),
    sessionId: Type.Optional(
      Type.String({
        description:
          'A unique identifier for your session. You can use this to track what happens during a specific session.',
      }),
    ),
  },
  { ref: 'live_stream_session_session' },
)

export type LiveStreamSessionSession = Static<typeof LiveStreamSessionSessionSchema>

export const LiveStreamSessionSchema = Type.Object(
  {
    client: Type.Optional(LiveStreamSessionClientSchema),
    device: Type.Optional(LiveStreamSessionDeviceSchema),
    location: Type.Optional(LiveStreamSessionLocationSchema),
    os: Type.Optional(VideoSessionOsSchema),
    referrer: Type.Optional(LiveStreamSessionReferrerSchema),
    session: Type.Optional(LiveStreamSessionSessionSchema),
  },
  { ref: 'live-stream-session' },
)

export type LiveStreamSession = Static<typeof LiveStreamSessionSchema>

export const LiveStreamThumbnailUploadPayloadSchema = Type.Object(
  { file: Type.String({ description: 'The image to be added as a thumbnail.' }) },
  { ref: 'live-stream-thumbnail-upload-payload' },
)

export type LiveStreamThumbnailUploadPayload = Static<typeof LiveStreamThumbnailUploadPayloadSchema>

export const LiveStreamUpdatePayloadSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description: 'The name you want to use for your live stream.',
        examples: ['My Live Stream Video'],
      }),
    ),
    playerId: Type.Optional(
      Type.String({
        description:
          'The unique ID for the player associated with a live stream that you want to update.',
        examples: ['pl45KFKdlddgk654dspkze'],
      }),
    ),
    public: Type.Optional(
      Type.Boolean({
        description:
          'BETA FEATURE Please limit all public = false ("private") livestreams to 3,000 users. Whether your video can be viewed by everyone, or requires authentication to see it. A setting of false will require a unique token for each view.',
      }),
    ),
    record: Type.Optional(
      Type.Boolean({
        description:
          'Use this to indicate whether you want the recording on or off. On is true, off is false.',
        examples: [true],
      }),
    ),
  },
  { ref: 'live-stream-update-payload' },
)

export type LiveStreamUpdatePayload = Static<typeof LiveStreamUpdatePayloadSchema>

export const MetadataSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({ description: 'The constant that defines the data set.', examples: ['Color'] }),
    ),
    value: Type.Optional(
      Type.String({
        description: 'A variable which belongs to the data set.',
        examples: ['Green'],
      }),
    ),
  },
  { ref: 'metadata' },
)

export type Metadata = Static<typeof MetadataSchema>

export const NotFoundSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    status: Type.Optional(Type.Integer()),
    title: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
  },
  { ref: 'not-found' },
)

export type NotFound = Static<typeof NotFoundSchema>

export const PlayerinputSchema = Type.Object(
  {
    backgroundBottom: Type.Optional(
      Type.String({
        description: 'RGBA color: bottom 50% of background. Default: rgba(0, 0, 0, .7)',
      }),
    ),
    backgroundText: Type.Optional(
      Type.String({ description: 'RGBA color for title text. Default: rgba(255, 255, 255, 1)' }),
    ),
    backgroundTop: Type.Optional(
      Type.String({ description: 'RGBA color: top 50% of background. Default: rgba(0, 0, 0, .7)' }),
    ),
    enableApi: Type.Optional(
      Type.Boolean({
        description: 'enable/disable player SDK access. Default: true',
        default: true,
      }),
    ),
    enableControls: Type.Optional(
      Type.Boolean({ description: 'enable/disable player controls. Default: true', default: true }),
    ),
    forceAutoplay: Type.Optional(
      Type.Boolean({
        description: 'enable/disable player autoplay. Default: false',
        default: false,
      }),
    ),
    forceLoop: Type.Optional(
      Type.Boolean({ description: 'enable/disable looping. Default: false', default: false }),
    ),
    hideTitle: Type.Optional(
      Type.Boolean({ description: 'enable/disable title. Default: false', default: false }),
    ),
    link: Type.Optional(
      Type.String({ description: 'RGBA color for all controls. Default: rgba(255, 255, 255, 1)' }),
    ),
    linkHover: Type.Optional(
      Type.String({
        description: 'RGBA color for all controls when hovered. Default: rgba(255, 255, 255, 1)',
      }),
    ),
    text: Type.Optional(
      Type.String({ description: 'RGBA color for timer text. Default: rgba(255, 255, 255, 1)' }),
    ),
    trackBackground: Type.Optional(
      Type.String({
        description: 'RGBA color playback bar: background. Default: rgba(255, 255, 255, .2)',
      }),
    ),
    trackPlayed: Type.Optional(
      Type.String({
        description: 'RGBA color playback bar: played content. Default: rgba(88, 131, 255, .95)',
      }),
    ),
    trackUnplayed: Type.Optional(
      Type.String({
        description:
          'RGBA color playback bar: downloaded but unplayed (buffered) content. Default: rgba(255, 255, 255, .35)',
      }),
    ),
  },
  {
    ref: 'playerinput',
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
  },
)

export type Playerinput = Static<typeof PlayerinputSchema>

export const PlayerSchema = Type.Intersect(
  [
    PlayerinputSchema,
    Type.Object({
      assets: Type.Optional(
        Type.Object({
          link: Type.Optional(
            Type.String({
              description: 'The path to the file containing your logo.',
              examples: ['path/to/my/logo/mylogo.jpg'],
            }),
          ),
          logo: Type.Optional(
            Type.String({
              description: 'The name of the file containing the logo you want to use.',
              examples: ['mylogo.jpg'],
            }),
          ),
        }),
      ),
      createdAt: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'When the player was created, presented in ISO-8601 format.',
          examples: ['2020-01-31T10:17:47+00:00'],
        }),
      ),
      linkActive: Type.Optional(Type.String({ description: 'Deprecated' })),
      playerId: Type.Optional(Type.String({ examples: ['pl45KFKdlddgk654dspkze'] })),
      shapeAspect: Type.Optional(Type.String({ description: 'Deprecated' })),
      shapeBackgroundBottom: Type.Optional(Type.String({ description: 'Deprecated' })),
      shapeBackgroundTop: Type.Optional(Type.String({ description: 'Deprecated' })),
      shapeMargin: Type.Optional(Type.Integer({ description: 'Deprecated' })),
      shapeRadius: Type.Optional(Type.Integer({ description: 'Deprecated' })),
      updatedAt: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'When the player was last updated, presented in ISO-8601 format.',
          examples: ['2020-01-31T10:18:47+00:00'],
        }),
      ),
    }),
  ],
  { ref: 'player' },
)

export type Player = Static<typeof PlayerSchema>

export const PlayerSessionEventSchema = Type.Object(
  {
    at: Type.Optional(Type.Integer()),
    emittedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When an event occurred, presented in ISO-8601 format.',
        examples: ['2019-06-24T11:45:01.109+00'],
      }),
    ),
    from: Type.Optional(Type.Integer()),
    to: Type.Optional(Type.Integer()),
    type: Type.Optional(
      Type.String({
        description:
          'Possible values are: ready, play, pause, resume, seek.backward, seek.forward, end',
        examples: ['play'],
      }),
    ),
  },
  { ref: 'player-session-event' },
)

export type PlayerSessionEvent = Static<typeof PlayerSessionEventSchema>

export const PlayerCreationPayloadSchema = PlayerinputSchema

export type PlayerCreationPayload = Static<typeof PlayerCreationPayloadSchema>

export const PlayerUpdatePayloadSchema = PlayerinputSchema

export type PlayerUpdatePayload = Static<typeof PlayerUpdatePayloadSchema>

export const PlayersListResponseSchema = Type.Object(
  { data: Type.Optional(Type.Array(PlayerSchema)), pagination: Type.Optional(PaginationSchema) },
  { ref: 'players-list-response' },
)

export type PlayersListResponse = Static<typeof PlayersListResponseSchema>

export const PlayersUploadLogoPayloadSchema = Type.Object(
  {
    file: Type.String({
      description: 'The name of the file you want to use for your logo.',
      examples: ['mylogo.jpg'],
    }),
    link: Type.String({
      description: 'The path to the file you want to upload and use as a logo.',
      examples: ['path/to/my/logo/mylogo.jpg'],
    }),
  },
  { ref: 'players-upload-logo-payload' },
)

export type PlayersUploadLogoPayload = Static<typeof PlayersUploadLogoPayloadSchema>

export const QualitySchema = Type.Object(
  {
    quality: Type.Optional(
      Type.Union(
        [
          Type.Literal('240p'),
          Type.Literal('360p'),
          Type.Literal('480p'),
          Type.Literal('720p'),
          Type.Literal('1080p'),
          Type.Literal('2160p'),
        ],
        {
          description:
            'The quality of the video you have, in pixels. Choices include 360p, 480p, 720p, 1080p, and 2160p.',
          examples: ['720p'],
        },
      ),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('waiting'),
          Type.Literal('encoding'),
          Type.Literal('encoded'),
          Type.Literal('failed'),
        ],
        {
          description:
            'The status of your video. Statuses include waiting - the video is waiting to be encoded. encoding - the video is in the process of being encoded. encoded - the video was successfully encoded. failed - the video failed to be encoded.',
        },
      ),
    ),
  },
  { ref: 'quality' },
)

export type Quality = Static<typeof QualitySchema>

export const RawStatisticsListLiveStreamAnalyticsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(LiveStreamSessionSchema)),
    pagination: Type.Optional(PaginationSchema),
  },
  { ref: 'raw-statistics-list-live-stream-analytics-response' },
)

export type RawStatisticsListLiveStreamAnalyticsResponse = Static<
  typeof RawStatisticsListLiveStreamAnalyticsResponseSchema
>

export const RawStatisticsListPlayerSessionEventsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(PlayerSessionEventSchema)),
    pagination: Type.Optional(PaginationSchema),
  },
  { ref: 'raw-statistics-list-player-session-events-response' },
)

export type RawStatisticsListPlayerSessionEventsResponse = Static<
  typeof RawStatisticsListPlayerSessionEventsResponseSchema
>

export const VideoSessionClientSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description: 'The name of the browser used to view the video session.',
        examples: ['Firefox'],
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The type of client used to view the video session.',
        examples: ['browser'],
      }),
    ),
    version: Type.Optional(
      Type.String({
        description: 'The version of the browser used to view the video session.',
        examples: ['67.0'],
      }),
    ),
  },
  {
    ref: 'video_session_client',
    description: 'What kind of browser the viewer is using for the video session.',
  },
)

export type VideoSessionClient = Static<typeof VideoSessionClientSchema>

export const VideoSessionDeviceSchema = Type.Object(
  {
    model: Type.Optional(
      Type.String({
        description: 'The specific model of the device, if known.',
        examples: ['unknown'],
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'What the type is like desktop, laptop, mobile.',
        examples: ['desktop'],
      }),
    ),
    vendor: Type.Optional(
      Type.String({
        description: 'If known, what the brand of the device is, like Apple, Dell, etc.',
        examples: ['Dell'],
      }),
    ),
  },
  {
    ref: 'video_session_device',
    description: 'What type of device the user is on when in the video session.',
  },
)

export type VideoSessionDevice = Static<typeof VideoSessionDeviceSchema>

export const VideoSessionLocationSchema = Type.Object(
  {
    city: Type.Optional(
      Type.String({ description: 'The city of the viewer.', examples: ['Paris'] }),
    ),
    country: Type.Optional(
      Type.String({ description: 'The country of the viewer.', examples: ['France'] }),
    ),
  },
  { ref: 'video_session_location', description: 'The location of the viewer.' },
)

export type VideoSessionLocation = Static<typeof VideoSessionLocationSchema>

export const VideoSessionReferrerSchema = Type.Object(
  {
    medium: Type.Optional(
      Type.String({
        description:
          'How they arrived at the site, for example organic or paid. Organic meaning they found it themselves and paid meaning they followed a link from an advertisement.',
        examples: ['organic'],
      }),
    ),
    searchTerm: Type.Optional(
      Type.String({ description: 'The search term they typed to arrive at the video session.' }),
    ),
    source: Type.Optional(
      Type.String({
        description:
          'The source the referrer came from to the video session. For example if they searched through google to find the stream.',
        examples: ['https://google.com'],
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'The link the viewer used to reach the video session.',
        examples: ['https://api.video'],
      }),
    ),
  },
  { ref: 'video_session_referrer' },
)

export type VideoSessionReferrer = Static<typeof VideoSessionReferrerSchema>

export const VideoSessionSessionSchema = Type.Object(
  {
    endedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the video session ended, presented in ISO-8601 format.',
        examples: ['2019-06-24T12:45:01.109+00'],
      }),
    ),
    loadedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the video session started, presented in ISO-8601 format.',
        examples: ['2019-06-24T11:45:01.109+00'],
      }),
    ),
    sessionId: Type.Optional(
      Type.String({
        description:
          'The unique identifier for the session that you can use to track what happens during it.',
        examples: ['psEmFwGQUAXR2lFHj5nDOpy'],
      }),
    ),
  },
  { ref: 'video_session_session' },
)

export type VideoSessionSession = Static<typeof VideoSessionSessionSchema>

export const VideoSessionSchema = Type.Object(
  {
    client: Type.Optional(VideoSessionClientSchema),
    device: Type.Optional(VideoSessionDeviceSchema),
    location: Type.Optional(VideoSessionLocationSchema),
    os: Type.Optional(VideoSessionOsSchema),
    referrer: Type.Optional(VideoSessionReferrerSchema),
    session: Type.Optional(VideoSessionSessionSchema),
  },
  {
    ref: 'video-session',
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
  },
)

export type VideoSession = Static<typeof VideoSessionSchema>

export const RawStatisticsListSessionsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(VideoSessionSchema)),
    pagination: Type.Optional(PaginationSchema),
  },
  { ref: 'raw-statistics-list-sessions-response' },
)

export type RawStatisticsListSessionsResponse = Static<
  typeof RawStatisticsListSessionsResponseSchema
>

export const RefreshTokenPayloadSchema = Type.Object(
  {
    refreshToken: Type.String({
      description:
        "The refresh token is either the first refresh token you received when you authenticated with the auth/api-key endpoint, or it's the refresh token from the last time you used the auth/refresh endpoint. Place this in the body of your request to obtain a new access token (which is valid for an hour) and a new refresh token.\n",
    }),
  },
  {
    ref: 'refresh-token-payload',
    examples: [
      {
        refreshToken:
          'def502005346d9cc2bd79a7793ab5bdabfefcaabfbb8c253f14733f1262077e1a3f38c4751d6d20f590c3784e531a82adc11f05fc1949aa46d5575aaa99cb84b9334ba66ac773576b5d7a418937ae337de62811d086dd42ad1164b12f87d67be6ffea18f2d50be9b95697b21c4d3c4372849bdb2287259cb80541570e913691a08b2fa33c85885930de15cebea627fc09f0255562ab3d39d87d4ff8fc02b00e252afcd480421dec7de9d1411176bcf669c527762e22294b453bc9ea06e9fa8ba5b873feb2ee14ce0a6a6ddd4b78c580631e210e9b9387265dc2bec9478a66a09dcdce1c40d2f856689e9d81742c9628a0b87b359e0b218ea1f07427eef89f999e47af89792f598e05847bd008fddc32ee63f4a601ffb4cd2ad08977f1c854ec358238322c918f05aa5a41f8a171dee497218408abc8283473f6112aeed7310815416a0fa36c63667e0ed014fa40b8992891bf58bae400d901c01450101c88f4978938ad138adc19cfe5698d60fd82cb27c586f6a8f70f4393c7c9e579df8739d46d249fb76d7',
      },
    ],
  },
)

export type RefreshTokenPayload = Static<typeof RefreshTokenPayloadSchema>

export const TokenCreatePayloadSchema = Type.Object(
  {
    ttl: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description:
          'Time in seconds that the token will be active. A value of 0 means that the token has no exipration date. The default is to have no expiration.',
        default: 0,
      }),
    ),
  },
  { ref: 'token-create-payload', examples: [{ ttl: 3600 }] },
)

export type TokenCreatePayload = Static<typeof TokenCreatePayloadSchema>

export const UploadTokenSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the token was created, displayed in ISO-8601 format.',
        examples: ['2019-12-16T08:25:51+00:00'],
      }),
    ),
    expiresAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the token expires, displayed in ISO-8601 format.',
        examples: ['2019-12-16T09:25:51+00:00'],
      }),
    ),
    token: Type.Optional(
      Type.String({
        description: 'The unique identifier for the token you will use to authenticate an upload.',
        examples: ['to1tcmSFHeYY5KzyhOqVKMKb'],
      }),
    ),
    ttl: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'Time-to-live - how long the upload token is valid for.',
      }),
    ),
  },
  { ref: 'upload-token' },
)

export type UploadToken = Static<typeof UploadTokenSchema>

export const TokenListResponseSchema = Type.Object(
  { data: Type.Array(UploadTokenSchema), pagination: PaginationSchema },
  { ref: 'token-list-response' },
)

export type TokenListResponse = Static<typeof TokenListResponseSchema>

export const TokenUploadPayloadSchema = Type.Object(
  {
    file: Type.String({
      description: 'The path to the video you want to upload.',
      examples: ['path/to/video/video.mp4'],
    }),
    videoId: Type.Optional(
      Type.String({
        description:
          'The video id returned by the first call to this endpoint in a large video upload scenario.',
      }),
    ),
  },
  { ref: 'token-upload-payload' },
)

export type TokenUploadPayload = Static<typeof TokenUploadPayloadSchema>

export const VideoAssetsSchema = Type.Object(
  {
    hls: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'This is the manifest URL. For HTTP Live Streaming (HLS), when a HLS video stream is initiated, the first file to download is the manifest. This file has the extension M3U8, and provides the video player with information about the various bitrates available for streaming.',
      }),
    ),
    iframe: Type.Optional(
      Type.String({
        description: 'Code to use video from a third party website',
        examples: [
          '<iframe src="//embed.api.video/c188ed58-3403-46a2-b91b-44603d10b2c9?token=831a9bd9-9f50-464c-a369-8e9d914371ae" width="100%" height="100%" frameborder="0" scrolling="no" allowfullscreen=""></iframe>',
        ],
      }),
    ),
    mp4: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'Available only if mp4Support is enabled. Raw mp4 url.',
        examples: [
          'https://cdn.api.video/vod/vi4k0jvEUuaTdRAEjQ4Jfrgz/token/8fd70443-d9f0-45d2-b01c-12c8cfc707c9/mp4/720/source.mp4',
        ],
      }),
    ),
    player: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'Raw url of the player.',
        examples: [
          'https://embed.api.video/1b9d6ae8-8f57-4b6d-8552-d636926b4f5f?token=831a9bd9-9f50-464c-a369-8e9d914371ae',
        ],
      }),
    ),
    thumbnail: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'Poster of the video.',
        examples: [
          'https://cdn.api.video/stream/831a9bd9-9f50-464c-a369-8e9d914371ae/thumbnail.jpg',
        ],
      }),
    ),
  },
  {
    ref: 'videoAssets',
    description:
      'Collection of details about the video object that you can use to work with the video object.',
  },
)

export type VideoAssets = Static<typeof VideoAssetsSchema>

export const VideoSourceLiveStreamLinkSchema = Type.Object(
  { rel: Type.Optional(Type.String()), uri: Type.Optional(Type.String()) },
  { ref: 'video_source_live_stream_link' },
)

export type VideoSourceLiveStreamLink = Static<typeof VideoSourceLiveStreamLinkSchema>

export const VideoSourceLiveStreamSchema = Type.Object(
  {
    links: Type.Optional(Type.Array(VideoSourceLiveStreamLinkSchema)),
    liveStreamId: Type.Optional(
      Type.String({
        description: 'The unique identifier for the live stream.',
        examples: ['li400mYKSgQ6xs7taUeSaEKr'],
      }),
    ),
  },
  {
    ref: 'video_source_live_stream',
    description: 'This appears if the video is from a Live Record.',
  },
)

export type VideoSourceLiveStream = Static<typeof VideoSourceLiveStreamSchema>

export const VideoSourceSchema = Type.Object(
  {
    liveStream: Type.Optional(VideoSourceLiveStreamSchema),
    type: Type.Optional(Type.String()),
    uri: Type.Optional(
      Type.String({
        description: 'The URL where the video is stored.',
        examples: ['/videos/vi4k0jvEUuaTdRAEjQ4Prklg/source'],
      }),
    ),
  },
  { ref: 'videoSource', description: 'Source information about the video.' },
)

export type VideoSource = Static<typeof VideoSourceSchema>

export const VideoSchema = Type.Object(
  {
    assets: Type.Optional(VideoAssetsSchema),
    description: Type.Optional(
      Type.String({
        description: 'A description for the video content.\n',
        examples: ['An amazing video explaining string theory.'],
      }),
    ),
    metadata: Type.Optional(
      Type.Array(MetadataSchema, {
        description:
          'Metadata you can use to categorise and filter videos. Metadata is a list of dictionaries, where each dictionary represents a key value pair for categorising a video. [Dynamic Metadata](https://api.video/blog/endpoints/dynamic-metadata) allows you to define a key that allows any value pair.\n',
        examples: ['[{"key":"Author", "value":"John Doe"}, {"key":"Format", "value":"Tutorial"}]'],
      }),
    ),
    mp4Support: Type.Optional(
      Type.Boolean({
        description:
          'This lets you know whether mp4 is supported. If enabled, an mp4 URL will be provided in the response for the video.\n',
        examples: [true],
      }),
    ),
    panoramic: Type.Optional(
      Type.Boolean({ description: 'Defines if video is panoramic.\n', examples: [false] }),
    ),
    playerId: Type.Optional(
      Type.String({
        description: 'The id of the player that will be applied on the video.\n',
        examples: ['pl45KFKdlddgk654dspkze'],
      }),
    ),
    public: Type.Optional(
      Type.Boolean({
        description:
          'Defines if the content is publicly reachable or if a unique token is needed for each play session. Default is true. Tutorials on [private videos](https://api.video/blog/endpoints/private-videos).\n',
        examples: [false],
      }),
    ),
    publishedAt: Type.Optional(
      Type.String({
        description:
          'The date and time the API created the video. Date and time are provided using ISO-8601 UTC format.',
        examples: ['2019-12-16T08:25:51+00:00'],
      }),
    ),
    source: Type.Optional(VideoSourceSchema),
    tags: Type.Optional(
      Type.Array(Type.Any(), {
        description:
          'One array of tags (each tag is a string) in order to categorize a video. Tags may include spaces. \n',
        examples: ['"tags": ["maths", "string theory", "video"]'],
      }),
    ),
    title: Type.Optional(
      Type.String({ description: 'The title of the video content.\n', examples: ['Maths video'] }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time the video was updated. Date and time are provided using ISO-8601 UTC format.',
        examples: ['2019-12-16T08:25:51+00:10'],
      }),
    ),
    videoId: Type.Optional(
      Type.String({
        description: 'The unique identifier of the video object.',
        examples: ['vi4k0jvEUuaTdRAEjQ4Prklg'],
      }),
    ),
  },
  {
    ref: 'video',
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
  },
)

export type Video = Static<typeof VideoSchema>

export const VideoCreatePayloadSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'A brief description of your video.',
        examples: ['A video about string theory.'],
      }),
    ),
    metadata: Type.Optional(
      Type.Array(MetadataSchema, {
        description:
          'A list of key value pairs that you use to provide metadata for your video. These pairs can be made dynamic, allowing you to segment your audience. Read more on [dynamic metadata](https://api.video/blog/endpoints/dynamic-metadata).',
        examples: ['[{"key": "Author", "value": "John Doe"}]'],
      }),
    ),
    mp4Support: Type.Optional(
      Type.Boolean({
        description: 'Enables mp4 version in addition to streamed version.',
        examples: [true],
        default: true,
      }),
    ),
    panoramic: Type.Optional(
      Type.Boolean({
        description: 'Indicates if your video is a 360/immersive video.',
        examples: [false],
        default: false,
      }),
    ),
    playerId: Type.Optional(
      Type.String({
        description: 'The unique identification number for your video player.',
        examples: ['pl45KFKdlddgk654dspkze'],
      }),
    ),
    public: Type.Optional(
      Type.Boolean({
        description:
          'Whether your video can be viewed by everyone, or requires authentication to see it. A setting of false will require a unique token for each view. Default is true. Tutorials on [private videos](https://api.video/blog/endpoints/private-videos).',
        examples: [true],
        default: true,
      }),
    ),
    publishedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The API uses ISO-8601 format for time, and includes 3 places for milliseconds.',
        examples: ['2020-07-14T23:36:18.598Z'],
      }),
    ),
    source: Type.Optional(
      Type.String({
        description:
          'If you add a video already on the web, this is where you enter the url for the video.',
        examples: ['https://www.myvideo.url.com/video.mp4'],
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of tags you want to use to describe your video.',
        examples: ['["maths", "string theory", "video"]'],
      }),
    ),
    title: Type.String({ description: 'The title of your new video.', examples: ['Maths video'] }),
  },
  {
    ref: 'video-create-payload',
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
  },
)

export type VideoCreatePayload = Static<typeof VideoCreatePayloadSchema>

export const VideoThumbnailPickPayloadSchema = Type.Object(
  {
    timecode: Type.String({
      pattern: '00:00:00.00',
      description:
        'Frame in video to be used as a placeholder before the video plays. \nExample: \'"00:01:00.000" for 1 minute into the video.\'\nValid Patterns: \n"hh:mm:ss.ms"\n"hh:mm:ss:frameNumber"\n"124" (integer value is reported as seconds) \nIf selection is out of range, "00:00:00.00" will be chosen.',
    }),
  },
  { ref: 'video-thumbnail-pick-payload', examples: [{ timecode: '00:00:00.000' }] },
)

export type VideoThumbnailPickPayload = Static<typeof VideoThumbnailPickPayloadSchema>

export const VideoThumbnailUploadPayloadSchema = Type.Object(
  { file: Type.String({ description: 'The image to be added as a thumbnail.' }) },
  { ref: 'video-thumbnail-upload-payload' },
)

export type VideoThumbnailUploadPayload = Static<typeof VideoThumbnailUploadPayloadSchema>

export const VideoUpdatePayloadSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'A brief description of the video.',
        examples: ['A film about good books.'],
      }),
    ),
    metadata: Type.Optional(
      Type.Array(MetadataSchema, {
        description:
          'A list (array) of dictionaries where each dictionary contains a key value pair that describes the video. As with tags, you must send the complete list of metadata you want as whatever you send here will overwrite the existing metadata for the video. [Dynamic Metadata](https://api.video/blog/endpoints/dynamic-metadata) allows you to define a key that allows any value pair.',
      }),
    ),
    mp4Support: Type.Optional(
      Type.Boolean({
        description: 'Whether the player supports the mp4 format.',
        examples: [true],
      }),
    ),
    panoramic: Type.Optional(
      Type.Boolean({
        description: 'Whether the video is a 360 degree or immersive video.',
        examples: [false],
      }),
    ),
    playerId: Type.Optional(
      Type.String({
        description: 'The unique ID for the player you want to associate with your video.',
        examples: ['pl4k0jvEUuaTdRAEjQ4Jfrgz'],
      }),
    ),
    public: Type.Optional(
      Type.Boolean({
        description:
          'Whether the video is publicly available or not. False means it is set to private. Default is true. Tutorials on [private videos](https://api.video/blog/endpoints/private-videos).',
        examples: [true],
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of terms or words you want to tag the video with. Make sure the list includes all the tags you want as whatever you send in this list will overwrite the existing list for the video.',
        examples: ['["maths", "string theory", "video"]'],
      }),
    ),
    title: Type.Optional(Type.String({ description: 'The title you want to use for your video.' })),
  },
  {
    ref: 'video-update-payload',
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
  },
)

export type VideoUpdatePayload = Static<typeof VideoUpdatePayloadSchema>

export const VideoUploadPayloadSchema = Type.Object(
  {
    file: Type.String({
      description:
        'The path to the video you would like to upload. The path must be local. If you want to use a video from an online source, you must use the "/videos" endpoint and add the "source" parameter when you create a new video.',
      examples: ['@/path/to/video.mp4'],
    }),
  },
  { ref: 'video-upload-payload' },
)

export type VideoUploadPayload = Static<typeof VideoUploadPayloadSchema>

export const VideosListResponseSchema = Type.Object(
  { data: Type.Array(VideoSchema), pagination: PaginationSchema },
  { ref: 'videos-list-response' },
)

export type VideosListResponse = Static<typeof VideosListResponseSchema>

export const VideostatusEncodingMetadataSchema = Type.Object(
  {
    aspectRatio: Type.Optional(Type.String()),
    audioCodec: Type.Optional(
      Type.String({
        description: 'The method used to compress and decompress digital audio for your video.',
      }),
    ),
    bitrate: Type.Optional(
      Type.Number({ description: 'The number of bits processed per second.' }),
    ),
    duration: Type.Optional(Type.Integer({ description: 'The length of the video.' })),
    framerate: Type.Optional(
      Type.Integer({
        description:
          'The frequency with which consecutive images or frames appear on a display. Shown in this API as frames per second (fps).',
        examples: [60],
      }),
    ),
    height: Type.Optional(Type.Integer({ description: 'The height of the video in pixels.' })),
    samplerate: Type.Optional(
      Type.Integer({
        description:
          'How many samples per second a digital audio system uses to record an audio signal. The higher the rate, the higher the frequencies that can be recorded. They are presented in this API using hertz.',
        examples: [48000],
      }),
    ),
    videoCodec: Type.Optional(
      Type.String({
        description:
          'The method used to compress and decompress digital video. API Video supports all codecs in the libavcodec library. ',
      }),
    ),
    width: Type.Optional(Type.Integer({ description: 'The width of the video in pixels.' })),
  },
  { ref: 'videostatus_encoding_metadata' },
)

export type VideostatusEncodingMetadata = Static<typeof VideostatusEncodingMetadataSchema>

export const VideostatusEncodingSchema = Type.Object(
  {
    metadata: Type.Optional(VideostatusEncodingMetadataSchema),
    playable: Type.Optional(
      Type.Boolean({ description: 'Whether the video is playable or not.', examples: [true] }),
    ),
    qualities: Type.Optional(
      Type.Array(QualitySchema, { description: 'Available qualities the video can be viewed in.' }),
    ),
  },
  { ref: 'videostatus_encoding' },
)

export type VideostatusEncoding = Static<typeof VideostatusEncodingSchema>

export const VideostatusIngestSchema = Type.Object(
  {
    filesize: Type.Optional(
      Type.Integer({ description: 'The size of your file in bytes.', examples: [200000] }),
    ),
    receivedBytes: Type.Optional(
      Type.Array(BytesRangeSchema, {
        description: 'The total number of bytes received, listed for each chunk of the upload.',
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('missing'), Type.Literal('uploading'), Type.Literal('uploaded')], {
        description:
          'There are three possible ingest statuses. missing - you are missing information required to ingest the video. uploading - the video is in the process of being uploaded. uploaded - the video is ready for use.',
        examples: ['uploaded'],
      }),
    ),
  },
  {
    ref: 'videostatus_ingest',
    description:
      'Details about the capturing, transferring, and storing of your video for use immediately or in the future.',
  },
)

export type VideostatusIngest = Static<typeof VideostatusIngestSchema>

export const VideostatusSchema = Type.Object(
  {
    encoding: Type.Optional(VideostatusEncodingSchema),
    ingest: Type.Optional(VideostatusIngestSchema),
  },
  {
    ref: 'videostatus',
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
  },
)

export type Videostatus = Static<typeof VideostatusSchema>

export const WebhookSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When an webhook was created, presented in ISO-8601 format.',
        examples: ['2019-06-24T11:45:01.109+00'],
      }),
    ),
    events: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of events that will trigger the webhook.',
        examples: ['["video.encoding.quality.completed"]'],
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'URL of the webhook',
        examples: ['http://clientnotificationserver.com/notif?myquery=query'],
      }),
    ),
    webhookId: Type.Optional(
      Type.String({
        description: 'Unique identifier of the webhook',
        examples: ['webhook_XXXXXXXXXXXXXXX'],
      }),
    ),
  },
  { ref: 'webhook' },
)

export type Webhook = Static<typeof WebhookSchema>

export const WebhooksCreatePayloadSchema = Type.Object(
  {
    events: Type.Array(Type.String(), {
      description:
        'A list of the webhooks that you are subscribing to. There are Currently four webhook options:\n* ```video.encoding.quality.completed```  When a new video is uploaded into your account, it will be encoded into several different HLS sizes/bitrates.  When each version is encoded, your webhook will get a notification.  It will look like ```{ \\"type\\": \\"video.encoding.quality.completed\\", \\"emittedAt\\": \\"2021-01-29T16:46:25.217+01:00\\", \\"videoId\\": \\"viXXXXXXXX\\", \\"encoding\\": \\"hls\\", \\"quality\\": \\"720p\\"} ```. This request says that the 720p HLS encoding was completed.\n* ```live-stream.broadcast.started```  When a livestream begins broadcasting, the broadcasting parameter changes from false to true, and this webhook fires.\n* ```live-stream.broadcast.ended```  This event fores when the livestream has finished broadcasting, and the broadcasting parameter flips from false to true.\n* ```video.source.recorded```  This event is similar to ```video.encoding.quality.completed```, but tells you if a livestream has been recorded as a VOD.',
      examples: ['video.encoding.quality.completed'],
    }),
    url: Type.String({
      description:
        'The the url to which HTTP notifications are sent. It could be any http or https URL.',
      examples: ['https://example.com/webhooks'],
    }),
  },
  {
    ref: 'webhooks-create-payload',
    examples: [
      {
        events: ['video.encoding.quality.completed'],
        url: 'http://clientnotificationserver.com/notif?myquery=query',
      },
    ],
  },
)

export type WebhooksCreatePayload = Static<typeof WebhooksCreatePayloadSchema>

export const WebhooksListResponseSchema = Type.Object(
  { data: Type.Optional(Type.Array(WebhookSchema)), pagination: Type.Optional(PaginationSchema) },
  { ref: 'webhooks-list-response' },
)

export type WebhooksListResponse = Static<typeof WebhooksListResponseSchema>

export const CurrentPageParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const PageSizeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)

export const BearerAuthSecurityScheme = { scheme: 'bearer', type: 'http' }
