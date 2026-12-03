import { t } from 'elysia'

export const AccessTokenSchema = t.Object(
  {
    access_token: t.Optional(
      t.String({
        example:
          'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImp0aSI6IjUyZWM4NWUyMjFkODZjOWI0NDQ5NzBhMjQwMzUyOWQ4MDQyNGQ3ZmJjYjFlYWM2MjVlM2VkMjI2YWRlNTcxMDY2NDUyZDc0NjdhN2E4NjI0In0.eyJhdWQiOiJsaWJjYXN0IiwianRpIjoiNTJlYzg1ZTIyMWQ4NmM5YjQ0NDk3MGEyNDAzNTI5ZDgwNDI0ZDdmYmNiMWVhYzYyNWUzZWQyMjZhZGU1NzEwNjY0NTJkNzQ2N2E3YTg2MjQiLCJpYXQiOjE1MjUyNzYxNDcsIm5iZiI6MTUyNTI3NjE0NywiZXhwIjoxNTI1Mjc5NzQ3LCJzdWIiOiJ1c01vbml0b3IiLCJzY29wZXMiOlsibW9uaXRvci5saWJjYXN0LmNvbSJdLCJjb250ZXh0Ijp7InVzZXIiOiJ1c01vbml0b3IiLCJwcm9qZWN0IjoicHJNb25pdG9yIiwibWVtYmVyIjoibWVNb25pdG9yIn19.rUvishDNyJLNlI4W5VmguNecm5KD2uZgPkKJQbaqw-cJbSrVxkSbiKYtk_E3cz3WT7-IS2yFTsYN3uIo5Rbit8_HftweyEp2bdBRI8yjR6oZZ1sNJJXswISN1i2kk4r-aaxu7Xxf_LtsjOMUj_YZsvcc2nqBXPKjHbJCJryx3DDJaIcymOqao7nhQaCCQyrQooAXNTYs4E9fWN1dC_x2O-zok5TuG-xhEW-umwxfSUMWNgSTkz38ACceQ0PCJSgB3jqjDH4MwC7B3ppEPZuK5E6JhKeyRlalswRyYq3UQPnVeMTam7YQHsuTgbehF6WySW8i44o7V_MCe9hjPdp-WA',
        description:
          'The access token containing security credentials allowing you to acccess the API. The token lasts for one hour.',
      }),
    ),
    expires_in: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Lists the time in seconds when your access token expires. It lasts for one hour.',
      }),
    ),
    refresh_token: t.Optional(
      t.String({
        example:
          'def50200a28d88fb9aaa921be78eeb5604b071101a334899a7d5fc7492cf8ea752962ddc8961fe5c126101d4ecacd980396eb2fd494995b812dffcb98256c4277f790d1f658fc2d2e34f350740544e5232d69d68d34c648271d706c5e7049adac0b1832d0fdf71809715cc7e97fa63f65966deadb501a55ff469b0fd23a637cb6acbe9d9b8594a17f09efc2efeed82984764a0065d5e29c950c7b081a61ba2aaa192be3085c400ee37eac50fa9320ce2cfe8916c8165418d23e9f91b6a5c8515e1d74ee193a5a1ca01954fbff27361c20184240be2359e0afbed0bf1c762cf872450b5e8b5d4704f4fd9583e4470adc98409dd42965709712806bd9019378a72eea0b4912ce684ffd833db5806ab84174f905db2a75380071d004615c944bb8f8c4045cce7234c2be9a2330522cf7f067b8e58f57cffb6edb4b7ef91313e12bcde47e5e76ceee7fa52990132288f345d33ed917ae4fd54b7284f8964d898e97e1ee3bc4157f75d7fee63976e4be66ac1ec32ef74afa533f0eb593523f226cbec57d196ac8962',
        description:
          'A token you can use to get the next access token when your current access token expires.',
      }),
    ),
    token_type: t.Optional(
      t.String({ description: 'The type of token you have.', default: 'bearer' }),
    ),
  },
  {
    example: {
      access_token: 'est',
      expires_in: 3600,
      refresh_token: 'cillum',
      token_type: 'qui nulla l',
    },
    title: 'AccessToken',
  },
)

export const AccountSchema = t.Object(
  {
    environment: t.Optional(
      t.String({
        description:
          'Deprecated. Whether you are using your production or sandbox API key will impact what environment is displayed here, as well as stats and features information. If you use your sandbox key, the environment is "sandbox." If you use your production key, the environment is "production."',
      }),
    ),
    features: t.Optional(
      t.Array(t.String(), {
        example: '["app.dynamic_metadata, app.event_log"]',
        description:
          'Deprecated. What features are enabled for your account. Choices include: app.dynamic_metadata - the ability to dynamically tag videos to better segment and understand your audiences, app.event_log - the ability to create and retrieve a log detailing how your videos were interacted with, player.white_label - the ability to customise your player, stats.player_events - the ability to see statistics about how your player is being used, transcode.mp4_support - the ability to reformat content into mp4 using the H264 codec.',
      }),
    ),
    quota: t.Optional(
      t.Object(
        {
          quotaRemaining: t.Optional(t.Number({ description: 'Deprecated' })),
          quotaTotal: t.Optional(t.Number({ description: 'Deprecated' })),
          quotaUsed: t.Optional(t.Number({ description: 'Deprecated' })),
        },
        { description: 'Deprecated' },
      ),
    ),
  },
  { title: 'Account', deprecated: true },
)

export const AuthenticatePayloadSchema = t.Object(
  {
    apiKey: t.String({
      description:
        'Your account API key. You can use your sandbox API key, or you can use your production API key.',
    }),
  },
  { example: { apiKey: '9VxMaPgsaFg7EBqmuspSzF7' }, title: 'apiKey' },
)

export const BadRequestSchema = t.Recursive((Self) =>
  t.Object(
    {
      name: t.Optional(t.String()),
      problems: t.Optional(t.Array(Self, { uniqueItems: true })),
      status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      title: t.Optional(t.String()),
      type: t.Optional(t.String()),
    },
    { title: 'BadRequest' },
  ),
)

export const BytesRangeSchema = t.Object(
  {
    from: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description: 'The starting point for the range of bytes for a chunk of a video.',
      }),
    ),
    to: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 9999,
        description: 'The ending point for the range of bytes for a chunk of a video.',
      }),
    ),
    total: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 10000,
        description: 'The total number of bytes in the provided range.',
      }),
    ),
  },
  { title: 'bytes_range' },
)

export const SubtitleSchema = t.Object(
  {
    default: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Whether you will have subtitles or not. True for yes you will have subtitles, false for no you will not have subtitles.',
        default: false,
      }),
    ),
    src: t.Optional(t.String()),
    srclang: t.Optional(t.String()),
    uri: t.Optional(t.String()),
  },
  { title: 'Subtitle' },
)

export const PaginationLinkSchema = t.Object(
  {
    rel: t.Optional(t.String({ pattern: '^self$' })),
    uri: t.Optional(t.String({ format: 'uri' })),
  },
  { title: 'PaginationLink' },
)

export const PaginationSchema = t.Object(
  {
    currentPage: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The current page index.',
        readOnly: true,
      }),
    ),
    currentPageItems: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of items on the current page.',
        readOnly: true,
      }),
    ),
    itemsTotal: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total number of items that exist.',
        readOnly: true,
      }),
    ),
    links: t.Array(PaginationLinkSchema),
    pageSize: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Maximum number of item per page.',
        readOnly: true,
      }),
    ),
    pagesTotal: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of items listed in the current page.',
        readOnly: true,
      }),
    ),
  },
  {
    example: {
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
    title: 'Pagination',
  },
)

export const CaptionsListResponseSchema = t.Object(
  { data: t.Optional(t.Array(SubtitleSchema)), pagination: t.Optional(PaginationSchema) },
  { title: 'VideoCaptions' },
)

export const CaptionsUpdatePayloadSchema = t.Object(
  { default: t.Optional(t.Boolean()) },
  { title: 'UpdateCaptionPayload' },
)

export const CaptionsUploadPayloadSchema = t.Object({
  file: t.File({
    example: 'https://cdn.api.video/vod/vi3N6cDinStg3oBbN79GklWS/captions/en.vtt',
    description: 'The video text track (VTT) you want to upload.',
  }),
})

export const ChapterSchema = t.Object(
  {
    language: t.Optional(t.String()),
    src: t.Optional(
      t.String({
        example: 'https://cdn.api.video/vod/vi3N6cDinStg3oBbN79GklWS/chapters/fr.vtt',
        description:
          'The link to your VTT file, which contains your chapters information for the video.',
      }),
    ),
    uri: t.Optional(t.String()),
  },
  { title: 'Chapter' },
)

export const ChaptersListResponseSchema = t.Object(
  { data: t.Optional(t.Array(ChapterSchema)), pagination: t.Optional(PaginationSchema) },
  { title: 'VideoChapters' },
)

export const ChaptersUpdatePayloadSchema = t.Object(
  { file: t.File({ description: 'The VTT file describing the chapters you want to upload.' }) },
  { title: 'UpdateChapterPayload' },
)

export const LinkSchema = t.Object({ rel: t.Optional(t.String()), uri: t.Optional(t.String()) })

export const LiveStreamAssetsSchema = t.Object({
  hls: t.Optional(
    t.String({
      format: 'uri',
      example: 'https://live.api.video/li4pqNqGUkhKfWcBGpZVLRY5.m3u8',
      description: 'The http live streaming (HLS) link for your live video stream.',
    }),
  ),
  iframe: t.Optional(
    t.String({
      example:
        '<iframe src=\\"https://embed.api.video/live/li4pqNqGUkhKfWcBGpZVLRY5\\" width=\\"100%\\" height=\\"100%\\" frameborder=\\"0\\" scrolling=\\"no\\" allowfullscreen=\\"\\"></iframe>',
      description: 'The embed code for the iframe containing your live video stream.',
    }),
  ),
  player: t.Optional(
    t.String({
      format: 'uri',
      example: 'https://embed.api.video/live/li400mYKSgQ6xs7taUeSaEKr',
      description: 'A link to the video player that is playing your live stream.',
    }),
  ),
  thumbnail: t.Optional(
    t.String({
      format: 'uri',
      example: 'https://cdn.api.video/live/li400mYKSgQ6xs7taUeSaEKr/thumbnail.jpg',
      description: 'A link to the thumbnail for your video.',
    }),
  ),
})

export const LiveStreamSchema = t.Object(
  {
    assets: t.Optional(LiveStreamAssetsSchema),
    broadcasting: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether or not you are broadcasting the live video you recorded for others to see. True means you are broadcasting to viewers, false means you are not.',
      }),
    ),
    liveStreamId: t.Optional(
      t.String({
        example: 'li400mYKSgQ6xs7taUeSaEKr',
        description: 'The unique identifier for the live stream. Live stream IDs begin with "li."',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'My Live Stream', description: 'The name of your live stream.' }),
    ),
    playerId: t.Optional(
      t.String({
        example: 'pl45d5vFFGrfdsdsd156dGhh',
        description: 'The unique identifier for the player.',
      }),
    ),
    public: t.Optional(
      t.Boolean({
        example: true,
        description:
          'BETA FEATURE Please limit all public = false ("private") livestreams to 3,000 users. Whether your video can be viewed by everyone, or requires authentication to see it. A setting of false will require a unique token for each view.',
      }),
    ),
    record: t.Optional(
      t.Boolean({ example: true, description: 'Whether you are recording or not.' }),
    ),
    streamKey: t.Optional(
      t.String({
        example: 'cc1b4df0-d1c5-4064-a8f9-9f0368385135',
        description: 'The unique, private stream key that you use to begin streaming.',
      }),
    ),
  },
  { title: 'LiveStream' },
)

export const LiveStreamCreatePayloadSchema = t.Object(
  {
    name: t.String({
      example: 'My Live Stream Video',
      description: 'Add a name for your live stream here.',
    }),
    playerId: t.Optional(
      t.String({
        example: 'pl4f4ferf5erfr5zed4fsdd',
        description: 'The unique identifier for the player.',
      }),
    ),
    public: t.Optional(
      t.Boolean({
        description:
          'BETA FEATURE Please limit all public = false ("private") livestreams to 3,000 users. Whether your video can be viewed by everyone, or requires authentication to see it. A setting of false will require a unique token for each view.',
      }),
    ),
    record: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether you are recording or not. True for record, false for not record.',
        default: false,
      }),
    ),
  },
  {
    example: { name: 'Test live', playerId: 'pl4f4ferf5erfr5zed4fsdd', record: true },
    title: 'liveStreamCreationPayload',
  },
)

export const LiveStreamListResponseSchema = t.Object(
  { data: t.Array(LiveStreamSchema), pagination: PaginationSchema },
  { title: 'LiveStreams' },
)

export const LiveStreamSessionClientSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        example: 'Firefox',
        description: 'The name of the browser used to view the live stream session.',
      }),
    ),
    type: t.Optional(
      t.String({
        example: 'browser',
        description: 'The type of client used to view the live stream session.',
      }),
    ),
    version: t.Optional(
      t.String({
        example: '67.0',
        description: 'The version of the browser used to view the live stream session.',
      }),
    ),
  },
  { description: 'What kind of browser the viewer is using for the live stream session.' },
)

export const LiveStreamSessionDeviceSchema = t.Object(
  {
    model: t.Optional(
      t.String({ example: 'unknown', description: 'The specific model of the device, if known.' }),
    ),
    type: t.Optional(
      t.String({
        example: 'desktop',
        description: 'What the type is like desktop, laptop, mobile.',
      }),
    ),
    vendor: t.Optional(
      t.String({
        example: 'Dell',
        description: 'If known, what the brand of the device is, like Apple, Dell, etc.',
      }),
    ),
  },
  { description: 'What type of device the user is on when in the live stream session.' },
)

export const LiveStreamSessionLocationSchema = t.Object(
  {
    city: t.Optional(
      t.String({ example: 'Paris', description: 'The city of the viewer of the live stream.' }),
    ),
    country: t.Optional(
      t.String({ example: 'France', description: 'The country of the viewer of the live stream.' }),
    ),
  },
  { description: 'The location of the viewer of the live stream.' },
)

export const VideoSessionOsSchema = t.Object(
  {
    name: t.Optional(
      t.String({ example: 'Microsoft Windows', description: 'The name of the operating system.' }),
    ),
    shortname: t.Optional(
      t.String({
        example: 'W10',
        description: 'The nickname for the operating system, often representing the version.',
      }),
    ),
    version: t.Optional(
      t.String({ example: 'Windows 10', description: 'The version of the operating system.' }),
    ),
  },
  { description: 'The operating system the viewer is on.' },
)

export const LiveStreamSessionReferrerSchema = t.Object({
  medium: t.Optional(
    t.String({
      example: 'organic',
      description:
        'The type of search that brought the viewer to the live stream. Organic would be they found it on their own, paid would be they found it via an advertisement.',
    }),
  ),
  searchTerm: t.Optional(
    t.String({
      example: 'video stream',
      description: 'What term they searched for that led them to the live stream.',
    }),
  ),
  source: t.Optional(
    t.String({
      example: 'https://google.com',
      description:
        'Where the viewer came from to see the live stream (usually where they searched from).',
    }),
  ),
  url: t.Optional(
    t.String({
      example: 'https://api.video',
      description:
        'The website the viewer of the live stream was referred to in order to view the live stream.',
    }),
  ),
})

export const LiveStreamSessionSessionSchema = t.Object({
  endedAt: t.Optional(
    t.Date({
      example: '2019-06-24T12:45:01.109+00',
      description: 'When the session ended, with the date and time presented in ISO-8601 format.',
    }),
  ),
  loadedAt: t.Optional(
    t.Date({
      example: '2019-06-24T11:45:01.109+00',
      description: 'When the session started, with the date and time presented in ISO-8601 format.',
    }),
  ),
  sessionId: t.Optional(
    t.String({
      description:
        'A unique identifier for your session. You can use this to track what happens during a specific session.',
    }),
  ),
})

export const LiveStreamSessionSchema = t.Object(
  {
    client: t.Optional(LiveStreamSessionClientSchema),
    device: t.Optional(LiveStreamSessionDeviceSchema),
    location: t.Optional(LiveStreamSessionLocationSchema),
    os: t.Optional(VideoSessionOsSchema),
    referrer: t.Optional(LiveStreamSessionReferrerSchema),
    session: t.Optional(LiveStreamSessionSessionSchema),
  },
  { title: 'Live Stream Session' },
)

export const LiveStreamThumbnailUploadPayloadSchema = t.Object({
  file: t.File({ description: 'The image to be added as a thumbnail.' }),
})

export const LiveStreamUpdatePayloadSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        example: 'My Live Stream Video',
        description: 'The name you want to use for your live stream.',
      }),
    ),
    playerId: t.Optional(
      t.String({
        example: 'pl45KFKdlddgk654dspkze',
        description:
          'The unique ID for the player associated with a live stream that you want to update.',
      }),
    ),
    public: t.Optional(
      t.Boolean({
        description:
          'BETA FEATURE Please limit all public = false ("private") livestreams to 3,000 users. Whether your video can be viewed by everyone, or requires authentication to see it. A setting of false will require a unique token for each view.',
      }),
    ),
    record: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Use this to indicate whether you want the recording on or off. On is true, off is false.',
      }),
    ),
  },
  { title: 'LiveStreamUpdatePayload' },
)

export const MetadataSchema = t.Object(
  {
    key: t.Optional(
      t.String({ example: 'Color', description: 'The constant that defines the data set.' }),
    ),
    value: t.Optional(
      t.String({ example: 'Green', description: 'A variable which belongs to the data set.' }),
    ),
  },
  { title: 'metadata' },
)

export const NotFoundSchema = t.Object(
  {
    name: t.Optional(t.String()),
    status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    title: t.Optional(t.String()),
    type: t.Optional(t.String()),
  },
  { title: 'NotFound' },
)

export const PlayerinputSchema = t.Object(
  {
    backgroundBottom: t.Optional(
      t.String({ description: 'RGBA color: bottom 50% of background. Default: rgba(0, 0, 0, .7)' }),
    ),
    backgroundText: t.Optional(
      t.String({ description: 'RGBA color for title text. Default: rgba(255, 255, 255, 1)' }),
    ),
    backgroundTop: t.Optional(
      t.String({ description: 'RGBA color: top 50% of background. Default: rgba(0, 0, 0, .7)' }),
    ),
    enableApi: t.Optional(
      t.Boolean({ description: 'enable/disable player SDK access. Default: true', default: true }),
    ),
    enableControls: t.Optional(
      t.Boolean({ description: 'enable/disable player controls. Default: true', default: true }),
    ),
    forceAutoplay: t.Optional(
      t.Boolean({ description: 'enable/disable player autoplay. Default: false', default: false }),
    ),
    forceLoop: t.Optional(
      t.Boolean({ description: 'enable/disable looping. Default: false', default: false }),
    ),
    hideTitle: t.Optional(
      t.Boolean({ description: 'enable/disable title. Default: false', default: false }),
    ),
    link: t.Optional(
      t.String({ description: 'RGBA color for all controls. Default: rgba(255, 255, 255, 1)' }),
    ),
    linkHover: t.Optional(
      t.String({
        description: 'RGBA color for all controls when hovered. Default: rgba(255, 255, 255, 1)',
      }),
    ),
    text: t.Optional(
      t.String({ description: 'RGBA color for timer text. Default: rgba(255, 255, 255, 1)' }),
    ),
    trackBackground: t.Optional(
      t.String({
        description: 'RGBA color playback bar: background. Default: rgba(255, 255, 255, .2)',
      }),
    ),
    trackPlayed: t.Optional(
      t.String({
        description: 'RGBA color playback bar: played content. Default: rgba(88, 131, 255, .95)',
      }),
    ),
    trackUnplayed: t.Optional(
      t.String({
        description:
          'RGBA color playback bar: downloaded but unplayed (buffered) content. Default: rgba(255, 255, 255, .35)',
      }),
    ),
  },
  {
    example: {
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
    title: 'PlayerInput',
  },
)

export const PlayerSchema = t.Intersect(
  [
    PlayerinputSchema,
    t.Object({
      assets: t.Optional(
        t.Object({
          link: t.Optional(
            t.String({
              example: 'path/to/my/logo/mylogo.jpg',
              description: 'The path to the file containing your logo.',
            }),
          ),
          logo: t.Optional(
            t.String({
              example: 'mylogo.jpg',
              description: 'The name of the file containing the logo you want to use.',
            }),
          ),
        }),
      ),
      createdAt: t.Optional(
        t.Date({
          example: '2020-01-31T10:17:47+00:00',
          description: 'When the player was created, presented in ISO-8601 format.',
        }),
      ),
      linkActive: t.Optional(t.String({ description: 'Deprecated' })),
      playerId: t.Optional(t.String({ example: 'pl45KFKdlddgk654dspkze' })),
      shapeAspect: t.Optional(t.String({ description: 'Deprecated' })),
      shapeBackgroundBottom: t.Optional(t.String({ description: 'Deprecated' })),
      shapeBackgroundTop: t.Optional(t.String({ description: 'Deprecated' })),
      shapeMargin: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Deprecated' })),
      shapeRadius: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Deprecated' })),
      updatedAt: t.Optional(
        t.Date({
          example: '2020-01-31T10:18:47+00:00',
          description: 'When the player was last updated, presented in ISO-8601 format.',
        }),
      ),
    }),
  ],
  { title: 'Player' },
)

export const PlayerSessionEventSchema = t.Object(
  {
    at: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    emittedAt: t.Optional(
      t.Date({
        example: '2019-06-24T11:45:01.109+00',
        description: 'When an event occurred, presented in ISO-8601 format.',
      }),
    ),
    from: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    to: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    type: t.Optional(
      t.String({
        example: 'play',
        description:
          'Possible values are: ready, play, pause, resume, seek.backward, seek.forward, end',
      }),
    ),
  },
  { title: 'Player Session Event' },
)

export const PlayerCreationPayloadSchema = PlayerinputSchema

export const PlayerUpdatePayloadSchema = PlayerinputSchema

export const PlayersListResponseSchema = t.Object(
  { data: t.Optional(t.Array(PlayerSchema)), pagination: t.Optional(PaginationSchema) },
  { title: 'Players' },
)

export const PlayersUploadLogoPayloadSchema = t.Object({
  file: t.File({
    example: 'mylogo.jpg',
    description: 'The name of the file you want to use for your logo.',
  }),
  link: t.String({
    example: 'path/to/my/logo/mylogo.jpg',
    description: 'The path to the file you want to upload and use as a logo.',
  }),
})

export const QualitySchema = t.Object(
  {
    quality: t.Optional(
      t.UnionEnum(['240p', '360p', '480p', '720p', '1080p', '2160p'], {
        example: '720p',
        description:
          'The quality of the video you have, in pixels. Choices include 360p, 480p, 720p, 1080p, and 2160p.',
        default: undefined,
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['waiting', 'encoding', 'encoded', 'failed'], {
        description:
          'The status of your video. Statuses include waiting - the video is waiting to be encoded. encoding - the video is in the process of being encoded. encoded - the video was successfully encoded. failed - the video failed to be encoded.',
        default: undefined,
      }),
    ),
  },
  { title: 'quality' },
)

export const RawStatisticsListLiveStreamAnalyticsResponseSchema = t.Object(
  { data: t.Optional(t.Array(LiveStreamSessionSchema)), pagination: t.Optional(PaginationSchema) },
  { title: 'LiveStreamSessions' },
)

export const RawStatisticsListPlayerSessionEventsResponseSchema = t.Object(
  { data: t.Optional(t.Array(PlayerSessionEventSchema)), pagination: t.Optional(PaginationSchema) },
  { title: 'PlayerSessionEvents' },
)

export const VideoSessionClientSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        example: 'Firefox',
        description: 'The name of the browser used to view the video session.',
      }),
    ),
    type: t.Optional(
      t.String({
        example: 'browser',
        description: 'The type of client used to view the video session.',
      }),
    ),
    version: t.Optional(
      t.String({
        example: '67.0',
        description: 'The version of the browser used to view the video session.',
      }),
    ),
  },
  { description: 'What kind of browser the viewer is using for the video session.' },
)

export const VideoSessionDeviceSchema = t.Object(
  {
    model: t.Optional(
      t.String({ example: 'unknown', description: 'The specific model of the device, if known.' }),
    ),
    type: t.Optional(
      t.String({
        example: 'desktop',
        description: 'What the type is like desktop, laptop, mobile.',
      }),
    ),
    vendor: t.Optional(
      t.String({
        example: 'Dell',
        description: 'If known, what the brand of the device is, like Apple, Dell, etc.',
      }),
    ),
  },
  { description: 'What type of device the user is on when in the video session.' },
)

export const VideoSessionLocationSchema = t.Object(
  {
    city: t.Optional(t.String({ example: 'Paris', description: 'The city of the viewer.' })),
    country: t.Optional(t.String({ example: 'France', description: 'The country of the viewer.' })),
  },
  { description: 'The location of the viewer.' },
)

export const VideoSessionReferrerSchema = t.Object({
  medium: t.Optional(
    t.String({
      example: 'organic',
      description:
        'How they arrived at the site, for example organic or paid. Organic meaning they found it themselves and paid meaning they followed a link from an advertisement.',
    }),
  ),
  searchTerm: t.Optional(
    t.String({ description: 'The search term they typed to arrive at the video session.' }),
  ),
  source: t.Optional(
    t.String({
      example: 'https://google.com',
      description:
        'The source the referrer came from to the video session. For example if they searched through google to find the stream.',
    }),
  ),
  url: t.Optional(
    t.String({
      example: 'https://api.video',
      description: 'The link the viewer used to reach the video session.',
    }),
  ),
})

export const VideoSessionSessionSchema = t.Object({
  endedAt: t.Optional(
    t.Date({
      example: '2019-06-24T12:45:01.109+00',
      description: 'When the video session ended, presented in ISO-8601 format.',
    }),
  ),
  loadedAt: t.Optional(
    t.Date({
      example: '2019-06-24T11:45:01.109+00',
      description: 'When the video session started, presented in ISO-8601 format.',
    }),
  ),
  sessionId: t.Optional(
    t.String({
      example: 'psEmFwGQUAXR2lFHj5nDOpy',
      description:
        'The unique identifier for the session that you can use to track what happens during it.',
    }),
  ),
})

export const VideoSessionSchema = t.Object(
  {
    client: t.Optional(VideoSessionClientSchema),
    device: t.Optional(VideoSessionDeviceSchema),
    location: t.Optional(VideoSessionLocationSchema),
    os: t.Optional(VideoSessionOsSchema),
    referrer: t.Optional(VideoSessionReferrerSchema),
    session: t.Optional(VideoSessionSessionSchema),
  },
  {
    example: {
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
    title: 'Video Session',
  },
)

export const RawStatisticsListSessionsResponseSchema = t.Object(
  { data: t.Optional(t.Array(VideoSessionSchema)), pagination: t.Optional(PaginationSchema) },
  { title: 'VideoSessions' },
)

export const RefreshTokenPayloadSchema = t.Object(
  {
    refreshToken: t.String({
      description:
        "The refresh token is either the first refresh token you received when you authenticated with the auth/api-key endpoint, or it's the refresh token from the last time you used the auth/refresh endpoint. Place this in the body of your request to obtain a new access token (which is valid for an hour) and a new refresh token.\n",
    }),
  },
  {
    example: {
      refreshToken:
        'def502005346d9cc2bd79a7793ab5bdabfefcaabfbb8c253f14733f1262077e1a3f38c4751d6d20f590c3784e531a82adc11f05fc1949aa46d5575aaa99cb84b9334ba66ac773576b5d7a418937ae337de62811d086dd42ad1164b12f87d67be6ffea18f2d50be9b95697b21c4d3c4372849bdb2287259cb80541570e913691a08b2fa33c85885930de15cebea627fc09f0255562ab3d39d87d4ff8fc02b00e252afcd480421dec7de9d1411176bcf669c527762e22294b453bc9ea06e9fa8ba5b873feb2ee14ce0a6a6ddd4b78c580631e210e9b9387265dc2bec9478a66a09dcdce1c40d2f856689e9d81742c9628a0b87b359e0b218ea1f07427eef89f999e47af89792f598e05847bd008fddc32ee63f4a601ffb4cd2ad08977f1c854ec358238322c918f05aa5a41f8a171dee497218408abc8283473f6112aeed7310815416a0fa36c63667e0ed014fa40b8992891bf58bae400d901c01450101c88f4978938ad138adc19cfe5698d60fd82cb27c586f6a8f70f4393c7c9e579df8739d46d249fb76d7',
    },
    title: 'refreshToken',
  },
)

export const TokenCreatePayloadSchema = t.Object(
  {
    ttl: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 2147483647,
        description:
          'Time in seconds that the token will be active. A value of 0 means that the token has no exipration date. The default is to have no expiration.',
        default: 0,
      }),
    ),
  },
  { example: { ttl: 3600 }, title: 'tokenCreationPayload' },
)

export const UploadTokenSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        example: '2019-12-16T08:25:51+00:00',
        description: 'When the token was created, displayed in ISO-8601 format.',
      }),
    ),
    expiresAt: t.Optional(
      t.Date({
        example: '2019-12-16T09:25:51+00:00',
        description: 'When the token expires, displayed in ISO-8601 format.',
      }),
    ),
    token: t.Optional(
      t.String({
        example: 'to1tcmSFHeYY5KzyhOqVKMKb',
        description: 'The unique identifier for the token you will use to authenticate an upload.',
      }),
    ),
    ttl: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'Time-to-live - how long the upload token is valid for.',
      }),
    ),
  },
  { title: 'UploadToken' },
)

export const TokenListResponseSchema = t.Object(
  { data: t.Array(UploadTokenSchema, { title: 'uploadToken' }), pagination: PaginationSchema },
  { title: 'uploadTokens' },
)

export const TokenUploadPayloadSchema = t.Object({
  file: t.File({
    example: 'path/to/video/video.mp4',
    description: 'The path to the video you want to upload.',
  }),
  videoId: t.Optional(
    t.String({
      description:
        'The video id returned by the first call to this endpoint in a large video upload scenario.',
    }),
  ),
})

export const VideoAssetsSchema = t.Object(
  {
    hls: t.Optional(
      t.String({
        format: 'uri',
        description:
          'This is the manifest URL. For HTTP Live Streaming (HLS), when a HLS video stream is initiated, the first file to download is the manifest. This file has the extension M3U8, and provides the video player with information about the various bitrates available for streaming.',
      }),
    ),
    iframe: t.Optional(
      t.String({
        example:
          '<iframe src="//embed.api.video/c188ed58-3403-46a2-b91b-44603d10b2c9?token=831a9bd9-9f50-464c-a369-8e9d914371ae" width="100%" height="100%" frameborder="0" scrolling="no" allowfullscreen=""></iframe>',
        description: 'Code to use video from a third party website',
      }),
    ),
    mp4: t.Optional(
      t.String({
        format: 'uri',
        example:
          'https://cdn.api.video/vod/vi4k0jvEUuaTdRAEjQ4Jfrgz/token/8fd70443-d9f0-45d2-b01c-12c8cfc707c9/mp4/720/source.mp4',
        description: 'Available only if mp4Support is enabled. Raw mp4 url.',
      }),
    ),
    player: t.Optional(
      t.String({
        format: 'uri',
        example:
          'https://embed.api.video/1b9d6ae8-8f57-4b6d-8552-d636926b4f5f?token=831a9bd9-9f50-464c-a369-8e9d914371ae',
        description: 'Raw url of the player.',
      }),
    ),
    thumbnail: t.Optional(
      t.String({
        format: 'uri',
        example: 'https://cdn.api.video/stream/831a9bd9-9f50-464c-a369-8e9d914371ae/thumbnail.jpg',
        description: 'Poster of the video.',
      }),
    ),
  },
  {
    description:
      'Collection of details about the video object that you can use to work with the video object.',
  },
)

export const VideoSourceLiveStreamLinkSchema = t.Object({
  rel: t.Optional(t.String()),
  uri: t.Optional(t.String()),
})

export const VideoSourceLiveStreamSchema = t.Object(
  {
    links: t.Optional(t.Array(VideoSourceLiveStreamLinkSchema)),
    liveStreamId: t.Optional(
      t.String({
        example: 'li400mYKSgQ6xs7taUeSaEKr',
        description: 'The unique identifier for the live stream.',
      }),
    ),
  },
  { description: 'This appears if the video is from a Live Record.' },
)

export const VideoSourceSchema = t.Object(
  {
    liveStream: t.Optional(VideoSourceLiveStreamSchema),
    type: t.Optional(t.String()),
    uri: t.Optional(
      t.String({
        example: '/videos/vi4k0jvEUuaTdRAEjQ4Prklg/source',
        description: 'The URL where the video is stored.',
      }),
    ),
  },
  { description: 'Source information about the video.' },
)

export const VideoSchema = t.Object(
  {
    assets: t.Optional(VideoAssetsSchema),
    description: t.Optional(
      t.String({
        example: 'An amazing video explaining string theory.',
        description: 'A description for the video content.\n',
      }),
    ),
    metadata: t.Optional(
      t.Array(MetadataSchema, {
        example: '[{"key":"Author", "value":"John Doe"}, {"key":"Format", "value":"Tutorial"}]',
        description:
          'Metadata you can use to categorise and filter videos. Metadata is a list of dictionaries, where each dictionary represents a key value pair for categorising a video. [Dynamic Metadata](https://api.video/blog/endpoints/dynamic-metadata) allows you to define a key that allows any value pair.\n',
      }),
    ),
    mp4Support: t.Optional(
      t.Boolean({
        example: true,
        description:
          'This lets you know whether mp4 is supported. If enabled, an mp4 URL will be provided in the response for the video.\n',
      }),
    ),
    panoramic: t.Optional(
      t.Boolean({ example: false, description: 'Defines if video is panoramic.\n' }),
    ),
    playerId: t.Optional(
      t.String({
        example: 'pl45KFKdlddgk654dspkze',
        description: 'The id of the player that will be applied on the video.\n',
      }),
    ),
    public: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Defines if the content is publicly reachable or if a unique token is needed for each play session. Default is true. Tutorials on [private videos](https://api.video/blog/endpoints/private-videos).\n',
      }),
    ),
    publishedAt: t.Optional(
      t.String({
        example: '2019-12-16T08:25:51+00:00',
        description:
          'The date and time the API created the video. Date and time are provided using ISO-8601 UTC format.',
      }),
    ),
    source: t.Optional(VideoSourceSchema),
    tags: t.Optional(
      t.Array(t.Unknown(), {
        example: '"tags": ["maths", "string theory", "video"]',
        description:
          'One array of tags (each tag is a string) in order to categorize a video. Tags may include spaces. \n',
      }),
    ),
    title: t.Optional(
      t.String({ example: 'Maths video', description: 'The title of the video content.\n' }),
    ),
    updatedAt: t.Optional(
      t.Date({
        example: '2019-12-16T08:25:51+00:10',
        description:
          'The date and time the video was updated. Date and time are provided using ISO-8601 UTC format.',
      }),
    ),
    videoId: t.Optional(
      t.String({
        example: 'vi4k0jvEUuaTdRAEjQ4Prklg',
        description: 'The unique identifier of the video object.',
      }),
    ),
  },
  {
    example: {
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
    title: 'video',
  },
)

export const VideoCreatePayloadSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        example: 'A video about string theory.',
        description: 'A brief description of your video.',
      }),
    ),
    metadata: t.Optional(
      t.Array(MetadataSchema, {
        example: '[{"key": "Author", "value": "John Doe"}]',
        description:
          'A list of key value pairs that you use to provide metadata for your video. These pairs can be made dynamic, allowing you to segment your audience. Read more on [dynamic metadata](https://api.video/blog/endpoints/dynamic-metadata).',
      }),
    ),
    mp4Support: t.Optional(
      t.Boolean({
        example: true,
        description: 'Enables mp4 version in addition to streamed version.',
        default: true,
      }),
    ),
    panoramic: t.Optional(
      t.Boolean({
        example: false,
        description: 'Indicates if your video is a 360/immersive video.',
        default: false,
      }),
    ),
    playerId: t.Optional(
      t.String({
        example: 'pl45KFKdlddgk654dspkze',
        description: 'The unique identification number for your video player.',
      }),
    ),
    public: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether your video can be viewed by everyone, or requires authentication to see it. A setting of false will require a unique token for each view. Default is true. Tutorials on [private videos](https://api.video/blog/endpoints/private-videos).',
        default: true,
      }),
    ),
    publishedAt: t.Optional(
      t.Date({
        example: '2020-07-14T23:36:18.598Z',
        description:
          'The API uses ISO-8601 format for time, and includes 3 places for milliseconds.',
      }),
    ),
    source: t.Optional(
      t.String({
        example: 'https://www.myvideo.url.com/video.mp4',
        description:
          'If you add a video already on the web, this is where you enter the url for the video.',
      }),
    ),
    tags: t.Optional(
      t.Array(t.String(), {
        example: '["maths", "string theory", "video"]',
        description: 'A list of tags you want to use to describe your video.',
      }),
    ),
    title: t.String({ example: 'Maths video', description: 'The title of your new video.' }),
  },
  {
    example: {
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
    title: 'videoCreationPayload',
  },
)

export const VideoThumbnailPickPayloadSchema = t.Object(
  {
    timecode: t.String({
      pattern: '00:00:00.00',
      description:
        'Frame in video to be used as a placeholder before the video plays. \nExample: \'"00:01:00.000" for 1 minute into the video.\'\nValid Patterns: \n"hh:mm:ss.ms"\n"hh:mm:ss:frameNumber"\n"124" (integer value is reported as seconds) \nIf selection is out of range, "00:00:00.00" will be chosen.',
    }),
  },
  { example: { timecode: '00:00:00.000' }, title: 'pickThumbnailPayload' },
)

export const VideoThumbnailUploadPayloadSchema = t.Object({
  file: t.File({ description: 'The image to be added as a thumbnail.' }),
})

export const VideoUpdatePayloadSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        example: 'A film about good books.',
        description: 'A brief description of the video.',
      }),
    ),
    metadata: t.Optional(
      t.Array(MetadataSchema, {
        description:
          'A list (array) of dictionaries where each dictionary contains a key value pair that describes the video. As with tags, you must send the complete list of metadata you want as whatever you send here will overwrite the existing metadata for the video. [Dynamic Metadata](https://api.video/blog/endpoints/dynamic-metadata) allows you to define a key that allows any value pair.',
      }),
    ),
    mp4Support: t.Optional(
      t.Boolean({ example: true, description: 'Whether the player supports the mp4 format.' }),
    ),
    panoramic: t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether the video is a 360 degree or immersive video.',
      }),
    ),
    playerId: t.Optional(
      t.String({
        example: 'pl4k0jvEUuaTdRAEjQ4Jfrgz',
        description: 'The unique ID for the player you want to associate with your video.',
      }),
    ),
    public: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether the video is publicly available or not. False means it is set to private. Default is true. Tutorials on [private videos](https://api.video/blog/endpoints/private-videos).',
      }),
    ),
    tags: t.Optional(
      t.Array(t.String(), {
        example: '["maths", "string theory", "video"]',
        description:
          'A list of terms or words you want to tag the video with. Make sure the list includes all the tags you want as whatever you send in this list will overwrite the existing list for the video.',
      }),
    ),
    title: t.Optional(t.String({ description: 'The title you want to use for your video.' })),
  },
  {
    example: {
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
    title: 'videoUpdatePayload',
  },
)

export const VideoUploadPayloadSchema = t.Object({
  file: t.File({
    example: '@/path/to/video.mp4',
    description:
      'The path to the video you would like to upload. The path must be local. If you want to use a video from an online source, you must use the "/videos" endpoint and add the "source" parameter when you create a new video.',
  }),
})

export const VideosListResponseSchema = t.Object(
  { data: t.Array(VideoSchema), pagination: PaginationSchema },
  { title: 'Videos' },
)

export const VideostatusEncodingMetadataSchema = t.Object({
  aspectRatio: t.Optional(t.String()),
  audioCodec: t.Optional(
    t.String({
      description: 'The method used to compress and decompress digital audio for your video.',
    }),
  ),
  bitrate: t.Optional(t.Number({ description: 'The number of bits processed per second.' })),
  duration: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The length of the video.' }),
  ),
  framerate: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 60,
      description:
        'The frequency with which consecutive images or frames appear on a display. Shown in this API as frames per second (fps).',
    }),
  ),
  height: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The height of the video in pixels.' }),
  ),
  samplerate: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 48000,
      description:
        'How many samples per second a digital audio system uses to record an audio signal. The higher the rate, the higher the frequencies that can be recorded. They are presented in this API using hertz.',
    }),
  ),
  videoCodec: t.Optional(
    t.String({
      description:
        'The method used to compress and decompress digital video. API Video supports all codecs in the libavcodec library. ',
    }),
  ),
  width: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The width of the video in pixels.' }),
  ),
})

export const VideostatusEncodingSchema = t.Object({
  metadata: t.Optional(VideostatusEncodingMetadataSchema),
  playable: t.Optional(
    t.Boolean({ example: true, description: 'Whether the video is playable or not.' }),
  ),
  qualities: t.Optional(
    t.Array(QualitySchema, { description: 'Available qualities the video can be viewed in.' }),
  ),
})

export const VideostatusIngestSchema = t.Object(
  {
    filesize: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 200000,
        description: 'The size of your file in bytes.',
      }),
    ),
    receivedBytes: t.Optional(
      t.Array(BytesRangeSchema, {
        description: 'The total number of bytes received, listed for each chunk of the upload.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['missing', 'uploading', 'uploaded'], {
        example: 'uploaded',
        description:
          'There are three possible ingest statuses. missing - you are missing information required to ingest the video. uploading - the video is in the process of being uploaded. uploaded - the video is ready for use.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Details about the capturing, transferring, and storing of your video for use immediately or in the future.',
  },
)

export const VideostatusSchema = t.Object(
  { encoding: t.Optional(VideostatusEncodingSchema), ingest: t.Optional(VideostatusIngestSchema) },
  {
    example: {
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
    title: 'VideoStatus',
  },
)

export const WebhookSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        example: '2019-06-24T11:45:01.109+00',
        description: 'When an webhook was created, presented in ISO-8601 format.',
      }),
    ),
    events: t.Optional(
      t.Array(t.String(), {
        example: '["video.encoding.quality.completed"]',
        description: 'A list of events that will trigger the webhook.',
      }),
    ),
    url: t.Optional(
      t.String({
        example: 'http://clientnotificationserver.com/notif?myquery=query',
        description: 'URL of the webhook',
      }),
    ),
    webhookId: t.Optional(
      t.String({
        example: 'webhook_XXXXXXXXXXXXXXX',
        description: 'Unique identifier of the webhook',
      }),
    ),
  },
  { title: 'Webhook' },
)

export const WebhooksCreatePayloadSchema = t.Object(
  {
    events: t.Array(t.String(), {
      example: 'video.encoding.quality.completed',
      description:
        'A list of the webhooks that you are subscribing to. There are Currently four webhook options:\n* ```video.encoding.quality.completed```  When a new video is uploaded into your account, it will be encoded into several different HLS sizes/bitrates.  When each version is encoded, your webhook will get a notification.  It will look like ```{ \\"type\\": \\"video.encoding.quality.completed\\", \\"emittedAt\\": \\"2021-01-29T16:46:25.217+01:00\\", \\"videoId\\": \\"viXXXXXXXX\\", \\"encoding\\": \\"hls\\", \\"quality\\": \\"720p\\"} ```. This request says that the 720p HLS encoding was completed.\n* ```live-stream.broadcast.started```  When a livestream begins broadcasting, the broadcasting parameter changes from false to true, and this webhook fires.\n* ```live-stream.broadcast.ended```  This event fores when the livestream has finished broadcasting, and the broadcasting parameter flips from false to true.\n* ```video.source.recorded```  This event is similar to ```video.encoding.quality.completed```, but tells you if a livestream has been recorded as a VOD.',
    }),
    url: t.String({
      example: 'https://example.com/webhooks',
      description:
        'The the url to which HTTP notifications are sent. It could be any http or https URL.',
    }),
  },
  {
    example: {
      events: ['video.encoding.quality.completed'],
      url: 'http://clientnotificationserver.com/notif?myquery=query',
    },
  },
)

export const WebhooksListResponseSchema = t.Object(
  { data: t.Optional(t.Array(WebhookSchema)), pagination: t.Optional(PaginationSchema) },
  { title: 'Webhooks' },
)
