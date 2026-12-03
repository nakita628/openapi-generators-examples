import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AccessTokenSchema = z
  .object({
    access_token: z
      .string()
      .meta({
        description:
          'The access token containing security credentials allowing you to acccess the API. The token lasts for one hour.',
        examples: [
          'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImp0aSI6IjUyZWM4NWUyMjFkODZjOWI0NDQ5NzBhMjQwMzUyOWQ4MDQyNGQ3ZmJjYjFlYWM2MjVlM2VkMjI2YWRlNTcxMDY2NDUyZDc0NjdhN2E4NjI0In0.eyJhdWQiOiJsaWJjYXN0IiwianRpIjoiNTJlYzg1ZTIyMWQ4NmM5YjQ0NDk3MGEyNDAzNTI5ZDgwNDI0ZDdmYmNiMWVhYzYyNWUzZWQyMjZhZGU1NzEwNjY0NTJkNzQ2N2E3YTg2MjQiLCJpYXQiOjE1MjUyNzYxNDcsIm5iZiI6MTUyNTI3NjE0NywiZXhwIjoxNTI1Mjc5NzQ3LCJzdWIiOiJ1c01vbml0b3IiLCJzY29wZXMiOlsibW9uaXRvci5saWJjYXN0LmNvbSJdLCJjb250ZXh0Ijp7InVzZXIiOiJ1c01vbml0b3IiLCJwcm9qZWN0IjoicHJNb25pdG9yIiwibWVtYmVyIjoibWVNb25pdG9yIn19.rUvishDNyJLNlI4W5VmguNecm5KD2uZgPkKJQbaqw-cJbSrVxkSbiKYtk_E3cz3WT7-IS2yFTsYN3uIo5Rbit8_HftweyEp2bdBRI8yjR6oZZ1sNJJXswISN1i2kk4r-aaxu7Xxf_LtsjOMUj_YZsvcc2nqBXPKjHbJCJryx3DDJaIcymOqao7nhQaCCQyrQooAXNTYs4E9fWN1dC_x2O-zok5TuG-xhEW-umwxfSUMWNgSTkz38ACceQ0PCJSgB3jqjDH4MwC7B3ppEPZuK5E6JhKeyRlalswRyYq3UQPnVeMTam7YQHsuTgbehF6WySW8i44o7V_MCe9hjPdp-WA',
        ],
      })
      .exactOptional(),
    expires_in: z
      .int()
      .meta({
        description:
          'Lists the time in seconds when your access token expires. It lasts for one hour.',
      })
      .exactOptional(),
    refresh_token: z
      .string()
      .meta({
        description:
          'A token you can use to get the next access token when your current access token expires.',
        examples: [
          'def50200a28d88fb9aaa921be78eeb5604b071101a334899a7d5fc7492cf8ea752962ddc8961fe5c126101d4ecacd980396eb2fd494995b812dffcb98256c4277f790d1f658fc2d2e34f350740544e5232d69d68d34c648271d706c5e7049adac0b1832d0fdf71809715cc7e97fa63f65966deadb501a55ff469b0fd23a637cb6acbe9d9b8594a17f09efc2efeed82984764a0065d5e29c950c7b081a61ba2aaa192be3085c400ee37eac50fa9320ce2cfe8916c8165418d23e9f91b6a5c8515e1d74ee193a5a1ca01954fbff27361c20184240be2359e0afbed0bf1c762cf872450b5e8b5d4704f4fd9583e4470adc98409dd42965709712806bd9019378a72eea0b4912ce684ffd833db5806ab84174f905db2a75380071d004615c944bb8f8c4045cce7234c2be9a2330522cf7f067b8e58f57cffb6edb4b7ef91313e12bcde47e5e76ceee7fa52990132288f345d33ed917ae4fd54b7284f8964d898e97e1ee3bc4157f75d7fee63976e4be66ac1ec32ef74afa533f0eb593523f226cbec57d196ac8962',
        ],
      })
      .exactOptional(),
    token_type: z
      .string()
      .default('bearer')
      .meta({ description: 'The type of token you have.' })
      .exactOptional(),
  })
  .meta({
    examples: [
      { access_token: 'est', expires_in: 3600, refresh_token: 'cillum', token_type: 'qui nulla l' },
    ],
  })

export type AccessToken = z.infer<typeof AccessTokenSchema>

export const AccountSchema = z
  .object({
    environment: z
      .string()
      .meta({
        description:
          'Deprecated. Whether you are using your production or sandbox API key will impact what environment is displayed here, as well as stats and features information. If you use your sandbox key, the environment is "sandbox." If you use your production key, the environment is "production."',
      })
      .exactOptional(),
    features: z
      .array(z.string())
      .meta({
        description:
          'Deprecated. What features are enabled for your account. Choices include: app.dynamic_metadata - the ability to dynamically tag videos to better segment and understand your audiences, app.event_log - the ability to create and retrieve a log detailing how your videos were interacted with, player.white_label - the ability to customise your player, stats.player_events - the ability to see statistics about how your player is being used, transcode.mp4_support - the ability to reformat content into mp4 using the H264 codec.',
        examples: ['["app.dynamic_metadata, app.event_log"]'],
      })
      .exactOptional(),
    quota: z
      .object({
        quotaRemaining: z.number().meta({ description: 'Deprecated' }).exactOptional(),
        quotaTotal: z.number().meta({ description: 'Deprecated' }).exactOptional(),
        quotaUsed: z.number().meta({ description: 'Deprecated' }).exactOptional(),
      })
      .meta({ description: 'Deprecated' })
      .exactOptional(),
  })
  .meta({ deprecated: true })

export type Account = z.infer<typeof AccountSchema>

export const AuthenticatePayloadSchema = z
  .object({
    apiKey: z
      .string()
      .meta({
        description:
          'Your account API key. You can use your sandbox API key, or you can use your production API key.',
      }),
  })
  .meta({ examples: [{ apiKey: '9VxMaPgsaFg7EBqmuspSzF7' }] })

export type AuthenticatePayload = z.infer<typeof AuthenticatePayloadSchema>

type BadRequestType = {
  name?: string
  problems?: BadRequestType[]
  status?: number
  title?: string
  type?: string
}

export const BadRequestSchema: z.ZodType<BadRequestType> = z.object({
  name: z.string().exactOptional(),
  problems: z
    .array(z.lazy(() => BadRequestSchema))
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  status: z.int().exactOptional(),
  title: z.string().exactOptional(),
  type: z.string().exactOptional(),
})

export type BadRequest = z.infer<typeof BadRequestSchema>

export const BytesRangeSchema = z.object({
  from: z
    .int()
    .meta({
      description: 'The starting point for the range of bytes for a chunk of a video.',
      examples: [0],
    })
    .exactOptional(),
  to: z
    .int()
    .meta({
      description: 'The ending point for the range of bytes for a chunk of a video.',
      examples: [9999],
    })
    .exactOptional(),
  total: z
    .int()
    .meta({ description: 'The total number of bytes in the provided range.', examples: [10000] })
    .exactOptional(),
})

export type BytesRange = z.infer<typeof BytesRangeSchema>

export const SubtitleSchema = z.object({
  default: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Whether you will have subtitles or not. True for yes you will have subtitles, false for no you will not have subtitles.',
      examples: [false],
    })
    .exactOptional(),
  src: z.string().exactOptional(),
  srclang: z.string().exactOptional(),
  uri: z.string().exactOptional(),
})

export type Subtitle = z.infer<typeof SubtitleSchema>

export const PaginationLinkSchema = z.object({
  rel: z
    .string()
    .regex(/^self$/)
    .exactOptional(),
  uri: z.url().exactOptional(),
})

export type PaginationLink = z.infer<typeof PaginationLinkSchema>

export const PaginationSchema = z
  .object({
    currentPage: z
      .int()
      .meta({ description: 'The current page index.', readOnly: true })
      .exactOptional(),
    currentPageItems: z
      .int()
      .meta({ description: 'The number of items on the current page.', readOnly: true })
      .exactOptional(),
    itemsTotal: z
      .int()
      .meta({ description: 'Total number of items that exist.', readOnly: true })
      .exactOptional(),
    links: z.array(PaginationLinkSchema),
    pageSize: z
      .int()
      .meta({ description: 'Maximum number of item per page.', readOnly: true })
      .exactOptional(),
    pagesTotal: z
      .int()
      .meta({ description: 'Number of items listed in the current page.', readOnly: true })
      .exactOptional(),
  })
  .meta({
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
  })

export type Pagination = z.infer<typeof PaginationSchema>

export const CaptionsListResponseSchema = z.object({
  data: z.array(SubtitleSchema).exactOptional(),
  pagination: PaginationSchema.exactOptional(),
})

export type CaptionsListResponse = z.infer<typeof CaptionsListResponseSchema>

export const CaptionsUpdatePayloadSchema = z.object({ default: z.boolean().exactOptional() })

export type CaptionsUpdatePayload = z.infer<typeof CaptionsUpdatePayloadSchema>

export const CaptionsUploadPayloadSchema = z.object({
  file: z
    .file()
    .meta({
      description: 'The video text track (VTT) you want to upload.',
      examples: ['https://cdn.api.video/vod/vi3N6cDinStg3oBbN79GklWS/captions/en.vtt'],
    }),
})

export type CaptionsUploadPayload = z.infer<typeof CaptionsUploadPayloadSchema>

export const ChapterSchema = z.object({
  language: z.string().exactOptional(),
  src: z
    .string()
    .meta({
      description:
        'The link to your VTT file, which contains your chapters information for the video.',
      examples: ['https://cdn.api.video/vod/vi3N6cDinStg3oBbN79GklWS/chapters/fr.vtt'],
    })
    .exactOptional(),
  uri: z.string().exactOptional(),
})

export type Chapter = z.infer<typeof ChapterSchema>

export const ChaptersListResponseSchema = z.object({
  data: z.array(ChapterSchema).exactOptional(),
  pagination: PaginationSchema.exactOptional(),
})

export type ChaptersListResponse = z.infer<typeof ChaptersListResponseSchema>

export const ChaptersUpdatePayloadSchema = z.object({
  file: z.file().meta({ description: 'The VTT file describing the chapters you want to upload.' }),
})

export type ChaptersUpdatePayload = z.infer<typeof ChaptersUpdatePayloadSchema>

export const LinkSchema = z.object({
  rel: z.string().exactOptional(),
  uri: z.string().exactOptional(),
})

export type Link = z.infer<typeof LinkSchema>

export const LiveStreamAssetsSchema = z.object({
  hls: z
    .url()
    .meta({
      description: 'The http live streaming (HLS) link for your live video stream.',
      examples: ['https://live.api.video/li4pqNqGUkhKfWcBGpZVLRY5.m3u8'],
    })
    .exactOptional(),
  iframe: z
    .string()
    .meta({
      description: 'The embed code for the iframe containing your live video stream.',
      examples: [
        '<iframe src=\\"https://embed.api.video/live/li4pqNqGUkhKfWcBGpZVLRY5\\" width=\\"100%\\" height=\\"100%\\" frameborder=\\"0\\" scrolling=\\"no\\" allowfullscreen=\\"\\"></iframe>',
      ],
    })
    .exactOptional(),
  player: z
    .url()
    .meta({
      description: 'A link to the video player that is playing your live stream.',
      examples: ['https://embed.api.video/live/li400mYKSgQ6xs7taUeSaEKr'],
    })
    .exactOptional(),
  thumbnail: z
    .url()
    .meta({
      description: 'A link to the thumbnail for your video.',
      examples: ['https://cdn.api.video/live/li400mYKSgQ6xs7taUeSaEKr/thumbnail.jpg'],
    })
    .exactOptional(),
})

export type LiveStreamAssets = z.infer<typeof LiveStreamAssetsSchema>

export const LiveStreamSchema = z.object({
  assets: LiveStreamAssetsSchema.exactOptional(),
  broadcasting: z
    .boolean()
    .meta({
      description:
        'Whether or not you are broadcasting the live video you recorded for others to see. True means you are broadcasting to viewers, false means you are not.',
      examples: [true],
    })
    .exactOptional(),
  liveStreamId: z
    .string()
    .meta({
      description: 'The unique identifier for the live stream. Live stream IDs begin with "li."',
      examples: ['li400mYKSgQ6xs7taUeSaEKr'],
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of your live stream.', examples: ['My Live Stream'] })
    .exactOptional(),
  playerId: z
    .string()
    .meta({
      description: 'The unique identifier for the player.',
      examples: ['pl45d5vFFGrfdsdsd156dGhh'],
    })
    .exactOptional(),
  public: z
    .boolean()
    .meta({
      description:
        'BETA FEATURE Please limit all public = false ("private") livestreams to 3,000 users. Whether your video can be viewed by everyone, or requires authentication to see it. A setting of false will require a unique token for each view.',
      examples: [true],
    })
    .exactOptional(),
  record: z
    .boolean()
    .meta({ description: 'Whether you are recording or not.', examples: [true] })
    .exactOptional(),
  streamKey: z
    .string()
    .meta({
      description: 'The unique, private stream key that you use to begin streaming.',
      examples: ['cc1b4df0-d1c5-4064-a8f9-9f0368385135'],
    })
    .exactOptional(),
})

export type LiveStream = z.infer<typeof LiveStreamSchema>

export const LiveStreamCreatePayloadSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Add a name for your live stream here.',
        examples: ['My Live Stream Video'],
      }),
    playerId: z
      .string()
      .meta({
        description: 'The unique identifier for the player.',
        examples: ['pl4f4ferf5erfr5zed4fsdd'],
      })
      .exactOptional(),
    public: z
      .boolean()
      .meta({
        description:
          'BETA FEATURE Please limit all public = false ("private") livestreams to 3,000 users. Whether your video can be viewed by everyone, or requires authentication to see it. A setting of false will require a unique token for each view.',
      })
      .exactOptional(),
    record: z
      .boolean()
      .default(false)
      .meta({
        description: 'Whether you are recording or not. True for record, false for not record.',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({ examples: [{ name: 'Test live', playerId: 'pl4f4ferf5erfr5zed4fsdd', record: true }] })

export type LiveStreamCreatePayload = z.infer<typeof LiveStreamCreatePayloadSchema>

export const LiveStreamListResponseSchema = z.object({
  data: z.array(LiveStreamSchema),
  pagination: PaginationSchema,
})

export type LiveStreamListResponse = z.infer<typeof LiveStreamListResponseSchema>

export const LiveStreamSessionClientSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'The name of the browser used to view the live stream session.',
        examples: ['Firefox'],
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'The type of client used to view the live stream session.',
        examples: ['browser'],
      })
      .exactOptional(),
    version: z
      .string()
      .meta({
        description: 'The version of the browser used to view the live stream session.',
        examples: ['67.0'],
      })
      .exactOptional(),
  })
  .meta({ description: 'What kind of browser the viewer is using for the live stream session.' })

export type LiveStreamSessionClient = z.infer<typeof LiveStreamSessionClientSchema>

export const LiveStreamSessionDeviceSchema = z
  .object({
    model: z
      .string()
      .meta({ description: 'The specific model of the device, if known.', examples: ['unknown'] })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'What the type is like desktop, laptop, mobile.',
        examples: ['desktop'],
      })
      .exactOptional(),
    vendor: z
      .string()
      .meta({
        description: 'If known, what the brand of the device is, like Apple, Dell, etc.',
        examples: ['Dell'],
      })
      .exactOptional(),
  })
  .meta({ description: 'What type of device the user is on when in the live stream session.' })

export type LiveStreamSessionDevice = z.infer<typeof LiveStreamSessionDeviceSchema>

export const LiveStreamSessionLocationSchema = z
  .object({
    city: z
      .string()
      .meta({ description: 'The city of the viewer of the live stream.', examples: ['Paris'] })
      .exactOptional(),
    country: z
      .string()
      .meta({ description: 'The country of the viewer of the live stream.', examples: ['France'] })
      .exactOptional(),
  })
  .meta({ description: 'The location of the viewer of the live stream.' })

export type LiveStreamSessionLocation = z.infer<typeof LiveStreamSessionLocationSchema>

export const VideoSessionOsSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The name of the operating system.', examples: ['Microsoft Windows'] })
      .exactOptional(),
    shortname: z
      .string()
      .meta({
        description: 'The nickname for the operating system, often representing the version.',
        examples: ['W10'],
      })
      .exactOptional(),
    version: z
      .string()
      .meta({ description: 'The version of the operating system.', examples: ['Windows 10'] })
      .exactOptional(),
  })
  .meta({ description: 'The operating system the viewer is on.' })

export type VideoSessionOs = z.infer<typeof VideoSessionOsSchema>

export const LiveStreamSessionReferrerSchema = z.object({
  medium: z
    .string()
    .meta({
      description:
        'The type of search that brought the viewer to the live stream. Organic would be they found it on their own, paid would be they found it via an advertisement.',
      examples: ['organic'],
    })
    .exactOptional(),
  searchTerm: z
    .string()
    .meta({
      description: 'What term they searched for that led them to the live stream.',
      examples: ['video stream'],
    })
    .exactOptional(),
  source: z
    .string()
    .meta({
      description:
        'Where the viewer came from to see the live stream (usually where they searched from).',
      examples: ['https://google.com'],
    })
    .exactOptional(),
  url: z
    .string()
    .meta({
      description:
        'The website the viewer of the live stream was referred to in order to view the live stream.',
      examples: ['https://api.video'],
    })
    .exactOptional(),
})

export type LiveStreamSessionReferrer = z.infer<typeof LiveStreamSessionReferrerSchema>

export const LiveStreamSessionSessionSchema = z.object({
  endedAt: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'When the session ended, with the date and time presented in ISO-8601 format.',
      examples: ['2019-06-24T12:45:01.109+00'],
    })
    .exactOptional(),
  loadedAt: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'When the session started, with the date and time presented in ISO-8601 format.',
      examples: ['2019-06-24T11:45:01.109+00'],
    })
    .exactOptional(),
  sessionId: z
    .string()
    .meta({
      description:
        'A unique identifier for your session. You can use this to track what happens during a specific session.',
    })
    .exactOptional(),
})

export type LiveStreamSessionSession = z.infer<typeof LiveStreamSessionSessionSchema>

export const LiveStreamSessionSchema = z.object({
  client: LiveStreamSessionClientSchema.exactOptional(),
  device: LiveStreamSessionDeviceSchema.exactOptional(),
  location: LiveStreamSessionLocationSchema.exactOptional(),
  os: VideoSessionOsSchema.exactOptional(),
  referrer: LiveStreamSessionReferrerSchema.exactOptional(),
  session: LiveStreamSessionSessionSchema.exactOptional(),
})

export type LiveStreamSession = z.infer<typeof LiveStreamSessionSchema>

export const LiveStreamThumbnailUploadPayloadSchema = z.object({
  file: z.file().meta({ description: 'The image to be added as a thumbnail.' }),
})

export type LiveStreamThumbnailUploadPayload = z.infer<
  typeof LiveStreamThumbnailUploadPayloadSchema
>

export const LiveStreamUpdatePayloadSchema = z.object({
  name: z
    .string()
    .meta({
      description: 'The name you want to use for your live stream.',
      examples: ['My Live Stream Video'],
    })
    .exactOptional(),
  playerId: z
    .string()
    .meta({
      description:
        'The unique ID for the player associated with a live stream that you want to update.',
      examples: ['pl45KFKdlddgk654dspkze'],
    })
    .exactOptional(),
  public: z
    .boolean()
    .meta({
      description:
        'BETA FEATURE Please limit all public = false ("private") livestreams to 3,000 users. Whether your video can be viewed by everyone, or requires authentication to see it. A setting of false will require a unique token for each view.',
    })
    .exactOptional(),
  record: z
    .boolean()
    .meta({
      description:
        'Use this to indicate whether you want the recording on or off. On is true, off is false.',
      examples: [true],
    })
    .exactOptional(),
})

export type LiveStreamUpdatePayload = z.infer<typeof LiveStreamUpdatePayloadSchema>

export const MetadataSchema = z.object({
  key: z
    .string()
    .meta({ description: 'The constant that defines the data set.', examples: ['Color'] })
    .exactOptional(),
  value: z
    .string()
    .meta({ description: 'A variable which belongs to the data set.', examples: ['Green'] })
    .exactOptional(),
})

export type Metadata = z.infer<typeof MetadataSchema>

export const NotFoundSchema = z.object({
  name: z.string().exactOptional(),
  status: z.int().exactOptional(),
  title: z.string().exactOptional(),
  type: z.string().exactOptional(),
})

export type NotFound = z.infer<typeof NotFoundSchema>

export const PlayerinputSchema = z
  .object({
    backgroundBottom: z
      .string()
      .meta({ description: 'RGBA color: bottom 50% of background. Default: rgba(0, 0, 0, .7)' })
      .exactOptional(),
    backgroundText: z
      .string()
      .meta({ description: 'RGBA color for title text. Default: rgba(255, 255, 255, 1)' })
      .exactOptional(),
    backgroundTop: z
      .string()
      .meta({ description: 'RGBA color: top 50% of background. Default: rgba(0, 0, 0, .7)' })
      .exactOptional(),
    enableApi: z
      .boolean()
      .default(true)
      .meta({ description: 'enable/disable player SDK access. Default: true' })
      .exactOptional(),
    enableControls: z
      .boolean()
      .default(true)
      .meta({ description: 'enable/disable player controls. Default: true' })
      .exactOptional(),
    forceAutoplay: z
      .boolean()
      .default(false)
      .meta({ description: 'enable/disable player autoplay. Default: false' })
      .exactOptional(),
    forceLoop: z
      .boolean()
      .default(false)
      .meta({ description: 'enable/disable looping. Default: false' })
      .exactOptional(),
    hideTitle: z
      .boolean()
      .default(false)
      .meta({ description: 'enable/disable title. Default: false' })
      .exactOptional(),
    link: z
      .string()
      .meta({ description: 'RGBA color for all controls. Default: rgba(255, 255, 255, 1)' })
      .exactOptional(),
    linkHover: z
      .string()
      .meta({
        description: 'RGBA color for all controls when hovered. Default: rgba(255, 255, 255, 1)',
      })
      .exactOptional(),
    text: z
      .string()
      .meta({ description: 'RGBA color for timer text. Default: rgba(255, 255, 255, 1)' })
      .exactOptional(),
    trackBackground: z
      .string()
      .meta({
        description: 'RGBA color playback bar: background. Default: rgba(255, 255, 255, .2)',
      })
      .exactOptional(),
    trackPlayed: z
      .string()
      .meta({
        description: 'RGBA color playback bar: played content. Default: rgba(88, 131, 255, .95)',
      })
      .exactOptional(),
    trackUnplayed: z
      .string()
      .meta({
        description:
          'RGBA color playback bar: downloaded but unplayed (buffered) content. Default: rgba(255, 255, 255, .35)',
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type Playerinput = z.infer<typeof PlayerinputSchema>

export const PlayerSchema = z.intersection(
  PlayerinputSchema,
  z.object({
    assets: z
      .object({
        link: z
          .string()
          .meta({
            description: 'The path to the file containing your logo.',
            examples: ['path/to/my/logo/mylogo.jpg'],
          })
          .exactOptional(),
        logo: z
          .string()
          .meta({
            description: 'The name of the file containing the logo you want to use.',
            examples: ['mylogo.jpg'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the player was created, presented in ISO-8601 format.',
        examples: ['2020-01-31T10:17:47+00:00'],
      })
      .exactOptional(),
    linkActive: z.string().meta({ description: 'Deprecated' }).exactOptional(),
    playerId: z
      .string()
      .meta({ examples: ['pl45KFKdlddgk654dspkze'] })
      .exactOptional(),
    shapeAspect: z.string().meta({ description: 'Deprecated' }).exactOptional(),
    shapeBackgroundBottom: z.string().meta({ description: 'Deprecated' }).exactOptional(),
    shapeBackgroundTop: z.string().meta({ description: 'Deprecated' }).exactOptional(),
    shapeMargin: z.int().meta({ description: 'Deprecated' }).exactOptional(),
    shapeRadius: z.int().meta({ description: 'Deprecated' }).exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the player was last updated, presented in ISO-8601 format.',
        examples: ['2020-01-31T10:18:47+00:00'],
      })
      .exactOptional(),
  }),
)

export type Player = z.infer<typeof PlayerSchema>

export const PlayerSessionEventSchema = z.object({
  at: z.int().exactOptional(),
  emittedAt: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'When an event occurred, presented in ISO-8601 format.',
      examples: ['2019-06-24T11:45:01.109+00'],
    })
    .exactOptional(),
  from: z.int().exactOptional(),
  to: z.int().exactOptional(),
  type: z
    .string()
    .meta({
      description:
        'Possible values are: ready, play, pause, resume, seek.backward, seek.forward, end',
      examples: ['play'],
    })
    .exactOptional(),
})

export type PlayerSessionEvent = z.infer<typeof PlayerSessionEventSchema>

export const PlayerCreationPayloadSchema = PlayerinputSchema

export type PlayerCreationPayload = z.infer<typeof PlayerCreationPayloadSchema>

export const PlayerUpdatePayloadSchema = PlayerinputSchema

export type PlayerUpdatePayload = z.infer<typeof PlayerUpdatePayloadSchema>

export const PlayersListResponseSchema = z.object({
  data: z.array(PlayerSchema).exactOptional(),
  pagination: PaginationSchema.exactOptional(),
})

export type PlayersListResponse = z.infer<typeof PlayersListResponseSchema>

export const PlayersUploadLogoPayloadSchema = z.object({
  file: z
    .file()
    .meta({
      description: 'The name of the file you want to use for your logo.',
      examples: ['mylogo.jpg'],
    }),
  link: z
    .string()
    .meta({
      description: 'The path to the file you want to upload and use as a logo.',
      examples: ['path/to/my/logo/mylogo.jpg'],
    }),
})

export type PlayersUploadLogoPayload = z.infer<typeof PlayersUploadLogoPayloadSchema>

export const QualitySchema = z.object({
  quality: z
    .enum(['240p', '360p', '480p', '720p', '1080p', '2160p'])
    .meta({
      description:
        'The quality of the video you have, in pixels. Choices include 360p, 480p, 720p, 1080p, and 2160p.',
      examples: ['720p'],
    })
    .exactOptional(),
  status: z
    .enum(['waiting', 'encoding', 'encoded', 'failed'])
    .meta({
      description:
        'The status of your video. Statuses include waiting - the video is waiting to be encoded. encoding - the video is in the process of being encoded. encoded - the video was successfully encoded. failed - the video failed to be encoded.',
    })
    .exactOptional(),
})

export type Quality = z.infer<typeof QualitySchema>

export const RawStatisticsListLiveStreamAnalyticsResponseSchema = z.object({
  data: z.array(LiveStreamSessionSchema).exactOptional(),
  pagination: PaginationSchema.exactOptional(),
})

export type RawStatisticsListLiveStreamAnalyticsResponse = z.infer<
  typeof RawStatisticsListLiveStreamAnalyticsResponseSchema
>

export const RawStatisticsListPlayerSessionEventsResponseSchema = z.object({
  data: z.array(PlayerSessionEventSchema).exactOptional(),
  pagination: PaginationSchema.exactOptional(),
})

export type RawStatisticsListPlayerSessionEventsResponse = z.infer<
  typeof RawStatisticsListPlayerSessionEventsResponseSchema
>

export const VideoSessionClientSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'The name of the browser used to view the video session.',
        examples: ['Firefox'],
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'The type of client used to view the video session.',
        examples: ['browser'],
      })
      .exactOptional(),
    version: z
      .string()
      .meta({
        description: 'The version of the browser used to view the video session.',
        examples: ['67.0'],
      })
      .exactOptional(),
  })
  .meta({ description: 'What kind of browser the viewer is using for the video session.' })

export type VideoSessionClient = z.infer<typeof VideoSessionClientSchema>

export const VideoSessionDeviceSchema = z
  .object({
    model: z
      .string()
      .meta({ description: 'The specific model of the device, if known.', examples: ['unknown'] })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'What the type is like desktop, laptop, mobile.',
        examples: ['desktop'],
      })
      .exactOptional(),
    vendor: z
      .string()
      .meta({
        description: 'If known, what the brand of the device is, like Apple, Dell, etc.',
        examples: ['Dell'],
      })
      .exactOptional(),
  })
  .meta({ description: 'What type of device the user is on when in the video session.' })

export type VideoSessionDevice = z.infer<typeof VideoSessionDeviceSchema>

export const VideoSessionLocationSchema = z
  .object({
    city: z
      .string()
      .meta({ description: 'The city of the viewer.', examples: ['Paris'] })
      .exactOptional(),
    country: z
      .string()
      .meta({ description: 'The country of the viewer.', examples: ['France'] })
      .exactOptional(),
  })
  .meta({ description: 'The location of the viewer.' })

export type VideoSessionLocation = z.infer<typeof VideoSessionLocationSchema>

export const VideoSessionReferrerSchema = z.object({
  medium: z
    .string()
    .meta({
      description:
        'How they arrived at the site, for example organic or paid. Organic meaning they found it themselves and paid meaning they followed a link from an advertisement.',
      examples: ['organic'],
    })
    .exactOptional(),
  searchTerm: z
    .string()
    .meta({ description: 'The search term they typed to arrive at the video session.' })
    .exactOptional(),
  source: z
    .string()
    .meta({
      description:
        'The source the referrer came from to the video session. For example if they searched through google to find the stream.',
      examples: ['https://google.com'],
    })
    .exactOptional(),
  url: z
    .string()
    .meta({
      description: 'The link the viewer used to reach the video session.',
      examples: ['https://api.video'],
    })
    .exactOptional(),
})

export type VideoSessionReferrer = z.infer<typeof VideoSessionReferrerSchema>

export const VideoSessionSessionSchema = z.object({
  endedAt: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'When the video session ended, presented in ISO-8601 format.',
      examples: ['2019-06-24T12:45:01.109+00'],
    })
    .exactOptional(),
  loadedAt: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'When the video session started, presented in ISO-8601 format.',
      examples: ['2019-06-24T11:45:01.109+00'],
    })
    .exactOptional(),
  sessionId: z
    .string()
    .meta({
      description:
        'The unique identifier for the session that you can use to track what happens during it.',
      examples: ['psEmFwGQUAXR2lFHj5nDOpy'],
    })
    .exactOptional(),
})

export type VideoSessionSession = z.infer<typeof VideoSessionSessionSchema>

export const VideoSessionSchema = z
  .object({
    client: VideoSessionClientSchema.exactOptional(),
    device: VideoSessionDeviceSchema.exactOptional(),
    location: VideoSessionLocationSchema.exactOptional(),
    os: VideoSessionOsSchema.exactOptional(),
    referrer: VideoSessionReferrerSchema.exactOptional(),
    session: VideoSessionSessionSchema.exactOptional(),
  })
  .meta({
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
  })

export type VideoSession = z.infer<typeof VideoSessionSchema>

export const RawStatisticsListSessionsResponseSchema = z.object({
  data: z.array(VideoSessionSchema).exactOptional(),
  pagination: PaginationSchema.exactOptional(),
})

export type RawStatisticsListSessionsResponse = z.infer<
  typeof RawStatisticsListSessionsResponseSchema
>

export const RefreshTokenPayloadSchema = z
  .object({
    refreshToken: z
      .string()
      .meta({
        description:
          "The refresh token is either the first refresh token you received when you authenticated with the auth/api-key endpoint, or it's the refresh token from the last time you used the auth/refresh endpoint. Place this in the body of your request to obtain a new access token (which is valid for an hour) and a new refresh token.\n",
      }),
  })
  .meta({
    examples: [
      {
        refreshToken:
          'def502005346d9cc2bd79a7793ab5bdabfefcaabfbb8c253f14733f1262077e1a3f38c4751d6d20f590c3784e531a82adc11f05fc1949aa46d5575aaa99cb84b9334ba66ac773576b5d7a418937ae337de62811d086dd42ad1164b12f87d67be6ffea18f2d50be9b95697b21c4d3c4372849bdb2287259cb80541570e913691a08b2fa33c85885930de15cebea627fc09f0255562ab3d39d87d4ff8fc02b00e252afcd480421dec7de9d1411176bcf669c527762e22294b453bc9ea06e9fa8ba5b873feb2ee14ce0a6a6ddd4b78c580631e210e9b9387265dc2bec9478a66a09dcdce1c40d2f856689e9d81742c9628a0b87b359e0b218ea1f07427eef89f999e47af89792f598e05847bd008fddc32ee63f4a601ffb4cd2ad08977f1c854ec358238322c918f05aa5a41f8a171dee497218408abc8283473f6112aeed7310815416a0fa36c63667e0ed014fa40b8992891bf58bae400d901c01450101c88f4978938ad138adc19cfe5698d60fd82cb27c586f6a8f70f4393c7c9e579df8739d46d249fb76d7',
      },
    ],
  })

export type RefreshTokenPayload = z.infer<typeof RefreshTokenPayloadSchema>

export const TokenCreatePayloadSchema = z
  .object({
    ttl: z
      .int()
      .min(0)
      .max(2147483647)
      .default(0)
      .meta({
        description:
          'Time in seconds that the token will be active. A value of 0 means that the token has no exipration date. The default is to have no expiration.',
      })
      .exactOptional(),
  })
  .meta({ examples: [{ ttl: 3600 }] })

export type TokenCreatePayload = z.infer<typeof TokenCreatePayloadSchema>

export const UploadTokenSchema = z.object({
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'When the token was created, displayed in ISO-8601 format.',
      examples: ['2019-12-16T08:25:51+00:00'],
    })
    .exactOptional(),
  expiresAt: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'When the token expires, displayed in ISO-8601 format.',
      examples: ['2019-12-16T09:25:51+00:00'],
    })
    .exactOptional(),
  token: z
    .string()
    .meta({
      description: 'The unique identifier for the token you will use to authenticate an upload.',
      examples: ['to1tcmSFHeYY5KzyhOqVKMKb'],
    })
    .exactOptional(),
  ttl: z
    .int()
    .min(0)
    .max(2147483647)
    .meta({ description: 'Time-to-live - how long the upload token is valid for.' })
    .exactOptional(),
})

export type UploadToken = z.infer<typeof UploadTokenSchema>

export const TokenListResponseSchema = z.object({
  data: z.array(UploadTokenSchema),
  pagination: PaginationSchema,
})

export type TokenListResponse = z.infer<typeof TokenListResponseSchema>

export const TokenUploadPayloadSchema = z.object({
  file: z
    .file()
    .meta({
      description: 'The path to the video you want to upload.',
      examples: ['path/to/video/video.mp4'],
    }),
  videoId: z
    .string()
    .meta({
      description:
        'The video id returned by the first call to this endpoint in a large video upload scenario.',
    })
    .exactOptional(),
})

export type TokenUploadPayload = z.infer<typeof TokenUploadPayloadSchema>

export const VideoAssetsSchema = z
  .object({
    hls: z
      .url()
      .meta({
        description:
          'This is the manifest URL. For HTTP Live Streaming (HLS), when a HLS video stream is initiated, the first file to download is the manifest. This file has the extension M3U8, and provides the video player with information about the various bitrates available for streaming.',
      })
      .exactOptional(),
    iframe: z
      .string()
      .meta({
        description: 'Code to use video from a third party website',
        examples: [
          '<iframe src="//embed.api.video/c188ed58-3403-46a2-b91b-44603d10b2c9?token=831a9bd9-9f50-464c-a369-8e9d914371ae" width="100%" height="100%" frameborder="0" scrolling="no" allowfullscreen=""></iframe>',
        ],
      })
      .exactOptional(),
    mp4: z
      .url()
      .meta({
        description: 'Available only if mp4Support is enabled. Raw mp4 url.',
        examples: [
          'https://cdn.api.video/vod/vi4k0jvEUuaTdRAEjQ4Jfrgz/token/8fd70443-d9f0-45d2-b01c-12c8cfc707c9/mp4/720/source.mp4',
        ],
      })
      .exactOptional(),
    player: z
      .url()
      .meta({
        description: 'Raw url of the player.',
        examples: [
          'https://embed.api.video/1b9d6ae8-8f57-4b6d-8552-d636926b4f5f?token=831a9bd9-9f50-464c-a369-8e9d914371ae',
        ],
      })
      .exactOptional(),
    thumbnail: z
      .url()
      .meta({
        description: 'Poster of the video.',
        examples: [
          'https://cdn.api.video/stream/831a9bd9-9f50-464c-a369-8e9d914371ae/thumbnail.jpg',
        ],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Collection of details about the video object that you can use to work with the video object.',
  })

export type VideoAssets = z.infer<typeof VideoAssetsSchema>

export const VideoSourceLiveStreamLinkSchema = z.object({
  rel: z.string().exactOptional(),
  uri: z.string().exactOptional(),
})

export type VideoSourceLiveStreamLink = z.infer<typeof VideoSourceLiveStreamLinkSchema>

export const VideoSourceLiveStreamSchema = z
  .object({
    links: z.array(VideoSourceLiveStreamLinkSchema).exactOptional(),
    liveStreamId: z
      .string()
      .meta({
        description: 'The unique identifier for the live stream.',
        examples: ['li400mYKSgQ6xs7taUeSaEKr'],
      })
      .exactOptional(),
  })
  .meta({ description: 'This appears if the video is from a Live Record.' })

export type VideoSourceLiveStream = z.infer<typeof VideoSourceLiveStreamSchema>

export const VideoSourceSchema = z
  .object({
    liveStream: VideoSourceLiveStreamSchema.exactOptional(),
    type: z.string().exactOptional(),
    uri: z
      .string()
      .meta({
        description: 'The URL where the video is stored.',
        examples: ['/videos/vi4k0jvEUuaTdRAEjQ4Prklg/source'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Source information about the video.' })

export type VideoSource = z.infer<typeof VideoSourceSchema>

export const VideoSchema = z
  .object({
    assets: VideoAssetsSchema.exactOptional(),
    description: z
      .string()
      .meta({
        description: 'A description for the video content.\n',
        examples: ['An amazing video explaining string theory.'],
      })
      .exactOptional(),
    metadata: z
      .array(MetadataSchema)
      .meta({
        description:
          'Metadata you can use to categorise and filter videos. Metadata is a list of dictionaries, where each dictionary represents a key value pair for categorising a video. [Dynamic Metadata](https://api.video/blog/endpoints/dynamic-metadata) allows you to define a key that allows any value pair.\n',
        examples: ['[{"key":"Author", "value":"John Doe"}, {"key":"Format", "value":"Tutorial"}]'],
      })
      .exactOptional(),
    mp4Support: z
      .boolean()
      .meta({
        description:
          'This lets you know whether mp4 is supported. If enabled, an mp4 URL will be provided in the response for the video.\n',
        examples: [true],
      })
      .exactOptional(),
    panoramic: z
      .boolean()
      .meta({ description: 'Defines if video is panoramic.\n', examples: [false] })
      .exactOptional(),
    playerId: z
      .string()
      .meta({
        description: 'The id of the player that will be applied on the video.\n',
        examples: ['pl45KFKdlddgk654dspkze'],
      })
      .exactOptional(),
    public: z
      .boolean()
      .meta({
        description:
          'Defines if the content is publicly reachable or if a unique token is needed for each play session. Default is true. Tutorials on [private videos](https://api.video/blog/endpoints/private-videos).\n',
        examples: [false],
      })
      .exactOptional(),
    publishedAt: z
      .string()
      .meta({
        description:
          'The date and time the API created the video. Date and time are provided using ISO-8601 UTC format.',
        examples: ['2019-12-16T08:25:51+00:00'],
      })
      .exactOptional(),
    source: VideoSourceSchema.exactOptional(),
    tags: z
      .array(z.any())
      .meta({
        description:
          'One array of tags (each tag is a string) in order to categorize a video. Tags may include spaces. \n',
        examples: ['"tags": ["maths", "string theory", "video"]'],
      })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'The title of the video content.\n', examples: ['Maths video'] })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time the video was updated. Date and time are provided using ISO-8601 UTC format.',
        examples: ['2019-12-16T08:25:51+00:10'],
      })
      .exactOptional(),
    videoId: z
      .string()
      .meta({
        description: 'The unique identifier of the video object.',
        examples: ['vi4k0jvEUuaTdRAEjQ4Prklg'],
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type Video = z.infer<typeof VideoSchema>

export const VideoCreatePayloadSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'A brief description of your video.',
        examples: ['A video about string theory.'],
      })
      .exactOptional(),
    metadata: z
      .array(MetadataSchema)
      .meta({
        description:
          'A list of key value pairs that you use to provide metadata for your video. These pairs can be made dynamic, allowing you to segment your audience. Read more on [dynamic metadata](https://api.video/blog/endpoints/dynamic-metadata).',
        examples: ['[{"key": "Author", "value": "John Doe"}]'],
      })
      .exactOptional(),
    mp4Support: z
      .boolean()
      .default(true)
      .meta({
        description: 'Enables mp4 version in addition to streamed version.',
        examples: [true],
      })
      .exactOptional(),
    panoramic: z
      .boolean()
      .default(false)
      .meta({ description: 'Indicates if your video is a 360/immersive video.', examples: [false] })
      .exactOptional(),
    playerId: z
      .string()
      .meta({
        description: 'The unique identification number for your video player.',
        examples: ['pl45KFKdlddgk654dspkze'],
      })
      .exactOptional(),
    public: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Whether your video can be viewed by everyone, or requires authentication to see it. A setting of false will require a unique token for each view. Default is true. Tutorials on [private videos](https://api.video/blog/endpoints/private-videos).',
        examples: [true],
      })
      .exactOptional(),
    publishedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The API uses ISO-8601 format for time, and includes 3 places for milliseconds.',
        examples: ['2020-07-14T23:36:18.598Z'],
      })
      .exactOptional(),
    source: z
      .string()
      .meta({
        description:
          'If you add a video already on the web, this is where you enter the url for the video.',
        examples: ['https://www.myvideo.url.com/video.mp4'],
      })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({
        description: 'A list of tags you want to use to describe your video.',
        examples: ['["maths", "string theory", "video"]'],
      })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'The title of your new video.', examples: ['Maths video'] }),
  })
  .meta({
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
  })

export type VideoCreatePayload = z.infer<typeof VideoCreatePayloadSchema>

export const VideoThumbnailPickPayloadSchema = z
  .object({
    timecode: z
      .string()
      .regex(/00:00:00.00/)
      .meta({
        description:
          'Frame in video to be used as a placeholder before the video plays. \nExample: \'"00:01:00.000" for 1 minute into the video.\'\nValid Patterns: \n"hh:mm:ss.ms"\n"hh:mm:ss:frameNumber"\n"124" (integer value is reported as seconds) \nIf selection is out of range, "00:00:00.00" will be chosen.',
      }),
  })
  .meta({ examples: [{ timecode: '00:00:00.000' }] })

export type VideoThumbnailPickPayload = z.infer<typeof VideoThumbnailPickPayloadSchema>

export const VideoThumbnailUploadPayloadSchema = z.object({
  file: z.file().meta({ description: 'The image to be added as a thumbnail.' }),
})

export type VideoThumbnailUploadPayload = z.infer<typeof VideoThumbnailUploadPayloadSchema>

export const VideoUpdatePayloadSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'A brief description of the video.',
        examples: ['A film about good books.'],
      })
      .exactOptional(),
    metadata: z
      .array(MetadataSchema)
      .meta({
        description:
          'A list (array) of dictionaries where each dictionary contains a key value pair that describes the video. As with tags, you must send the complete list of metadata you want as whatever you send here will overwrite the existing metadata for the video. [Dynamic Metadata](https://api.video/blog/endpoints/dynamic-metadata) allows you to define a key that allows any value pair.',
      })
      .exactOptional(),
    mp4Support: z
      .boolean()
      .meta({ description: 'Whether the player supports the mp4 format.', examples: [true] })
      .exactOptional(),
    panoramic: z
      .boolean()
      .meta({
        description: 'Whether the video is a 360 degree or immersive video.',
        examples: [false],
      })
      .exactOptional(),
    playerId: z
      .string()
      .meta({
        description: 'The unique ID for the player you want to associate with your video.',
        examples: ['pl4k0jvEUuaTdRAEjQ4Jfrgz'],
      })
      .exactOptional(),
    public: z
      .boolean()
      .meta({
        description:
          'Whether the video is publicly available or not. False means it is set to private. Default is true. Tutorials on [private videos](https://api.video/blog/endpoints/private-videos).',
        examples: [true],
      })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({
        description:
          'A list of terms or words you want to tag the video with. Make sure the list includes all the tags you want as whatever you send in this list will overwrite the existing list for the video.',
        examples: ['["maths", "string theory", "video"]'],
      })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'The title you want to use for your video.' })
      .exactOptional(),
  })
  .meta({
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
  })

export type VideoUpdatePayload = z.infer<typeof VideoUpdatePayloadSchema>

export const VideoUploadPayloadSchema = z.object({
  file: z
    .file()
    .meta({
      description:
        'The path to the video you would like to upload. The path must be local. If you want to use a video from an online source, you must use the "/videos" endpoint and add the "source" parameter when you create a new video.',
      examples: ['@/path/to/video.mp4'],
    }),
})

export type VideoUploadPayload = z.infer<typeof VideoUploadPayloadSchema>

export const VideosListResponseSchema = z.object({
  data: z.array(VideoSchema),
  pagination: PaginationSchema,
})

export type VideosListResponse = z.infer<typeof VideosListResponseSchema>

export const VideostatusEncodingMetadataSchema = z.object({
  aspectRatio: z.string().exactOptional(),
  audioCodec: z
    .string()
    .meta({
      description: 'The method used to compress and decompress digital audio for your video.',
    })
    .exactOptional(),
  bitrate: z
    .number()
    .meta({ description: 'The number of bits processed per second.' })
    .exactOptional(),
  duration: z.int().meta({ description: 'The length of the video.' }).exactOptional(),
  framerate: z
    .int()
    .meta({
      description:
        'The frequency with which consecutive images or frames appear on a display. Shown in this API as frames per second (fps).',
      examples: [60],
    })
    .exactOptional(),
  height: z.int().meta({ description: 'The height of the video in pixels.' }).exactOptional(),
  samplerate: z
    .int()
    .meta({
      description:
        'How many samples per second a digital audio system uses to record an audio signal. The higher the rate, the higher the frequencies that can be recorded. They are presented in this API using hertz.',
      examples: [48000],
    })
    .exactOptional(),
  videoCodec: z
    .string()
    .meta({
      description:
        'The method used to compress and decompress digital video. API Video supports all codecs in the libavcodec library. ',
    })
    .exactOptional(),
  width: z.int().meta({ description: 'The width of the video in pixels.' }).exactOptional(),
})

export type VideostatusEncodingMetadata = z.infer<typeof VideostatusEncodingMetadataSchema>

export const VideostatusEncodingSchema = z.object({
  metadata: VideostatusEncodingMetadataSchema.exactOptional(),
  playable: z
    .boolean()
    .meta({ description: 'Whether the video is playable or not.', examples: [true] })
    .exactOptional(),
  qualities: z
    .array(QualitySchema)
    .meta({ description: 'Available qualities the video can be viewed in.' })
    .exactOptional(),
})

export type VideostatusEncoding = z.infer<typeof VideostatusEncodingSchema>

export const VideostatusIngestSchema = z
  .object({
    filesize: z
      .int()
      .meta({ description: 'The size of your file in bytes.', examples: [200000] })
      .exactOptional(),
    receivedBytes: z
      .array(BytesRangeSchema)
      .meta({
        description: 'The total number of bytes received, listed for each chunk of the upload.',
      })
      .exactOptional(),
    status: z
      .enum(['missing', 'uploading', 'uploaded'])
      .meta({
        description:
          'There are three possible ingest statuses. missing - you are missing information required to ingest the video. uploading - the video is in the process of being uploaded. uploaded - the video is ready for use.',
        examples: ['uploaded'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Details about the capturing, transferring, and storing of your video for use immediately or in the future.',
  })

export type VideostatusIngest = z.infer<typeof VideostatusIngestSchema>

export const VideostatusSchema = z
  .object({
    encoding: VideostatusEncodingSchema.exactOptional(),
    ingest: VideostatusIngestSchema.exactOptional(),
  })
  .meta({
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
  })

export type Videostatus = z.infer<typeof VideostatusSchema>

export const WebhookSchema = z.object({
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'When an webhook was created, presented in ISO-8601 format.',
      examples: ['2019-06-24T11:45:01.109+00'],
    })
    .exactOptional(),
  events: z
    .array(z.string())
    .meta({
      description: 'A list of events that will trigger the webhook.',
      examples: ['["video.encoding.quality.completed"]'],
    })
    .exactOptional(),
  url: z
    .string()
    .meta({
      description: 'URL of the webhook',
      examples: ['http://clientnotificationserver.com/notif?myquery=query'],
    })
    .exactOptional(),
  webhookId: z
    .string()
    .meta({
      description: 'Unique identifier of the webhook',
      examples: ['webhook_XXXXXXXXXXXXXXX'],
    })
    .exactOptional(),
})

export type Webhook = z.infer<typeof WebhookSchema>

export const WebhooksCreatePayloadSchema = z
  .object({
    events: z
      .array(z.string())
      .meta({
        description:
          'A list of the webhooks that you are subscribing to. There are Currently four webhook options:\n* ```video.encoding.quality.completed```  When a new video is uploaded into your account, it will be encoded into several different HLS sizes/bitrates.  When each version is encoded, your webhook will get a notification.  It will look like ```{ \\"type\\": \\"video.encoding.quality.completed\\", \\"emittedAt\\": \\"2021-01-29T16:46:25.217+01:00\\", \\"videoId\\": \\"viXXXXXXXX\\", \\"encoding\\": \\"hls\\", \\"quality\\": \\"720p\\"} ```. This request says that the 720p HLS encoding was completed.\n* ```live-stream.broadcast.started```  When a livestream begins broadcasting, the broadcasting parameter changes from false to true, and this webhook fires.\n* ```live-stream.broadcast.ended```  This event fores when the livestream has finished broadcasting, and the broadcasting parameter flips from false to true.\n* ```video.source.recorded```  This event is similar to ```video.encoding.quality.completed```, but tells you if a livestream has been recorded as a VOD.',
        examples: ['video.encoding.quality.completed'],
      }),
    url: z
      .string()
      .meta({
        description:
          'The the url to which HTTP notifications are sent. It could be any http or https URL.',
        examples: ['https://example.com/webhooks'],
      }),
  })
  .meta({
    examples: [
      {
        events: ['video.encoding.quality.completed'],
        url: 'http://clientnotificationserver.com/notif?myquery=query',
      },
    ],
  })

export type WebhooksCreatePayload = z.infer<typeof WebhooksCreatePayloadSchema>

export const WebhooksListResponseSchema = z.object({
  data: z.array(WebhookSchema).exactOptional(),
  pagination: PaginationSchema.exactOptional(),
})

export type WebhooksListResponse = z.infer<typeof WebhooksListResponseSchema>

export const CurrentPageParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .default(1)
export const PageSizeParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .default(25)

export const BearerAuthSecurityScheme = { scheme: 'bearer', type: 'http' }

export const getAccountHandler = defineHandler({ response: AccountSchema })

export const getAnalyticsLiveStreamsLiveStreamIdHandler = defineHandler({
  param: z.object({ liveStreamId: z.string() }),
  query: z.object({
    period: z.string().exactOptional(),
    currentPage: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(25)
      .exactOptional(),
  }),
  response: RawStatisticsListLiveStreamAnalyticsResponseSchema,
})

export const getAnalyticsSessionsSessionIdEventsHandler = defineHandler({
  param: z.object({ sessionId: z.string() }),
  query: z.object({
    currentPage: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(25)
      .exactOptional(),
  }),
  response: RawStatisticsListPlayerSessionEventsResponseSchema,
})

export const getAnalyticsVideosVideoIdHandler = defineHandler({
  param: z.object({ videoId: z.string() }),
  query: z.object({
    period: z.string().exactOptional(),
    metadata: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    currentPage: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(25)
      .exactOptional(),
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
  query: z.object({
    streamKey: z.string().exactOptional(),
    name: z.string().exactOptional(),
    sortBy: z.string().exactOptional(),
    sortOrder: z.enum(['asc', 'desc']).exactOptional(),
    currentPage: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(25)
      .exactOptional(),
  }),
  response: LiveStreamListResponseSchema,
})

export const postLiveStreamsHandler = defineHandler({
  json: LiveStreamCreatePayloadSchema,
  response: LiveStreamSchema,
})

export const getLiveStreamsLiveStreamIdHandler = defineHandler({
  param: z.object({ liveStreamId: z.string() }),
  response: LiveStreamSchema,
})

export const deleteLiveStreamsLiveStreamIdHandler = defineHandler({
  param: z.object({ liveStreamId: z.string() }),
})

export const patchLiveStreamsLiveStreamIdHandler = defineHandler({
  param: z.object({ liveStreamId: z.string() }),
  json: LiveStreamUpdatePayloadSchema,
  response: LiveStreamSchema,
})

export const postLiveStreamsLiveStreamIdThumbnailHandler = defineHandler({
  param: z.object({ liveStreamId: z.string() }),
  form: LiveStreamThumbnailUploadPayloadSchema,
  response: LiveStreamSchema,
})

export const deleteLiveStreamsLiveStreamIdThumbnailHandler = defineHandler({
  param: z.object({ liveStreamId: z.string() }),
  response: LiveStreamSchema,
})

export const getPlayersHandler = defineHandler({
  query: z.object({
    sortBy: z.enum(['createdAt', 'updatedAt']).exactOptional(),
    sortOrder: z.enum(['asc', 'desc']).exactOptional(),
    currentPage: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(25)
      .exactOptional(),
  }),
  response: PlayersListResponseSchema,
})

export const postPlayersHandler = defineHandler({
  json: PlayerCreationPayloadSchema,
  response: PlayerSchema,
})

export const getPlayersPlayerIdHandler = defineHandler({
  param: z.object({ playerId: z.string() }),
  response: PlayerSchema,
})

export const deletePlayersPlayerIdHandler = defineHandler({
  param: z.object({ playerId: z.string() }),
})

export const patchPlayersPlayerIdHandler = defineHandler({
  param: z.object({ playerId: z.string() }),
  json: PlayerUpdatePayloadSchema,
  response: PlayerSchema,
})

export const postPlayersPlayerIdLogoHandler = defineHandler({
  param: z.object({ playerId: z.string() }),
  form: PlayersUploadLogoPayloadSchema,
  response: PlayerSchema,
})

export const deletePlayersPlayerIdLogoHandler = defineHandler({
  param: z.object({ playerId: z.string() }),
  response: z.object({}),
})

export const postUploadHandler = defineHandler({
  query: z.object({ token: z.string() }),
  header: z.object({
    'content-range': z
      .string()
      .regex(/^bytes [0-9]*-[0-9]*\/[0-9]*$/)
      .exactOptional(),
  }),
  form: TokenUploadPayloadSchema,
  response: VideoSchema,
})

export const getUploadTokensHandler = defineHandler({
  query: z.object({
    sortBy: z.enum(['createdAt', 'ttl']).exactOptional(),
    sortOrder: z.enum(['asc', 'desc']).exactOptional(),
    currentPage: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(25)
      .exactOptional(),
  }),
  response: TokenListResponseSchema,
})

export const postUploadTokensHandler = defineHandler({
  json: TokenCreatePayloadSchema,
  response: UploadTokenSchema,
})

export const getUploadTokensUploadTokenHandler = defineHandler({
  param: z.object({ uploadToken: z.string() }),
  response: UploadTokenSchema,
})

export const deleteUploadTokensUploadTokenHandler = defineHandler({
  param: z.object({ uploadToken: z.string() }),
})

export const getVideosHandler = defineHandler({
  query: z.object({
    title: z.string().exactOptional(),
    tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    metadata: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    description: z.string().exactOptional(),
    liveStreamId: z.string().exactOptional(),
    sortBy: z.string().exactOptional(),
    sortOrder: z.string().exactOptional(),
    currentPage: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(25)
      .exactOptional(),
  }),
  response: VideosListResponseSchema,
})

export const postVideosHandler = defineHandler({
  json: VideoCreatePayloadSchema,
  response: VideoSchema,
})

export const getVideosVideoIdHandler = defineHandler({
  param: z.object({ videoId: z.string() }),
  response: VideoSchema,
})

export const deleteVideosVideoIdHandler = defineHandler({
  param: z.object({ videoId: z.string() }),
})

export const patchVideosVideoIdHandler = defineHandler({
  param: z.object({ videoId: z.string() }),
  json: VideoUpdatePayloadSchema,
  response: VideoSchema,
})

export const getVideosVideoIdCaptionsHandler = defineHandler({
  param: z.object({ videoId: z.string() }),
  query: z.object({
    currentPage: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(25)
      .exactOptional(),
  }),
  response: CaptionsListResponseSchema,
})

export const getVideosVideoIdCaptionsLanguageHandler = defineHandler({
  param: z.object({ videoId: z.string(), language: z.string() }),
  response: SubtitleSchema,
})

export const postVideosVideoIdCaptionsLanguageHandler = defineHandler({
  param: z.object({ videoId: z.string(), language: z.string() }),
  form: CaptionsUploadPayloadSchema,
  response: SubtitleSchema,
})

export const deleteVideosVideoIdCaptionsLanguageHandler = defineHandler({
  param: z.object({ videoId: z.string(), language: z.string() }),
})

export const patchVideosVideoIdCaptionsLanguageHandler = defineHandler({
  param: z.object({ videoId: z.string(), language: z.string() }),
  json: CaptionsUpdatePayloadSchema,
  response: SubtitleSchema,
})

export const getVideosVideoIdChaptersHandler = defineHandler({
  param: z.object({ videoId: z.string() }),
  query: z.object({
    currentPage: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(25)
      .exactOptional(),
  }),
  response: ChaptersListResponseSchema,
})

export const getVideosVideoIdChaptersLanguageHandler = defineHandler({
  param: z.object({ videoId: z.string(), language: z.string() }),
  response: ChapterSchema,
})

export const postVideosVideoIdChaptersLanguageHandler = defineHandler({
  param: z.object({ videoId: z.string(), language: z.string() }),
  form: ChaptersUpdatePayloadSchema,
  response: ChapterSchema,
})

export const deleteVideosVideoIdChaptersLanguageHandler = defineHandler({
  param: z.object({ videoId: z.string(), language: z.string() }),
})

export const postVideosVideoIdSourceHandler = defineHandler({
  param: z.object({ videoId: z.string() }),
  header: z.object({
    'content-range': z
      .string()
      .regex(/^bytes [0-9]*-[0-9]*\/[0-9]*$/)
      .exactOptional(),
  }),
  form: VideoUploadPayloadSchema,
  response: VideoSchema,
})

export const getVideosVideoIdStatusHandler = defineHandler({
  param: z.object({ videoId: z.string() }),
  response: VideostatusSchema,
})

export const postVideosVideoIdThumbnailHandler = defineHandler({
  param: z.object({ videoId: z.string() }),
  form: VideoThumbnailUploadPayloadSchema,
  response: VideoSchema,
})

export const patchVideosVideoIdThumbnailHandler = defineHandler({
  param: z.object({ videoId: z.string() }),
  json: VideoThumbnailPickPayloadSchema,
  response: VideoSchema,
})

export const getWebhooksHandler = defineHandler({
  query: z.object({
    events: z.string().exactOptional(),
    currentPage: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(25)
      .exactOptional(),
  }),
  response: WebhooksListResponseSchema,
})

export const postWebhooksHandler = defineHandler({
  json: WebhooksCreatePayloadSchema,
  response: WebhookSchema,
})

export const getWebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhookId: z.string() }),
  response: WebhookSchema,
})

export const deleteWebhooksWebhookIdHandler = defineHandler({
  param: z.object({ webhookId: z.string() }),
})
