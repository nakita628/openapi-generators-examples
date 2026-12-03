import { t, type UnwrapSchema } from 'elysia'

export const VideosModel = {
  LISTVideosQuery: t.Object({
    title: t.Optional(t.String()),
    tags: t.Optional(t.Array(t.String())),
    metadata: t.Optional(t.Array(t.String())),
    description: t.Optional(t.String()),
    liveStreamId: t.Optional(t.String()),
    sortBy: t.Optional(t.String()),
    sortOrder: t.Optional(t.String()),
    currentPage: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, default: 25 })),
  }),
  GETVideoParams: t.Object({ videoId: t.String() }),
  DELETEVideoParams: t.Object({ videoId: t.String() }),
  PATCHVideoParams: t.Object({ videoId: t.String() }),
  GETVideosVideoIdCaptionsParams: t.Object({ videoId: t.String() }),
  GETVideosVideoIdCaptionsQuery: t.Object({
    currentPage: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, default: 25 })),
  }),
  GETVideosVideoIdCaptionsLanguageParams: t.Object({ videoId: t.String(), language: t.String() }),
  POSTVideosVideoIdCaptionsLanguageParams: t.Object({ videoId: t.String(), language: t.String() }),
  POSTVideosVideoIdCaptionsLanguageBody: t.Form({
    file: t.File({
      example: 'https://cdn.api.video/vod/vi3N6cDinStg3oBbN79GklWS/captions/en.vtt',
      description: 'The video text track (VTT) you want to upload.',
    }),
  }),
  DELETEVideosVideoIdCaptionsLanguageParams: t.Object({
    videoId: t.String(),
    language: t.String(),
  }),
  PATCHVideosVideoIdCaptionsLanguageParams: t.Object({ videoId: t.String(), language: t.String() }),
  GETVideosVideoIdChaptersParams: t.Object({ videoId: t.String() }),
  GETVideosVideoIdChaptersQuery: t.Object({
    currentPage: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, default: 25 })),
  }),
  GETVideosVideoIdChaptersLanguageParams: t.Object({ videoId: t.String(), language: t.String() }),
  POSTVideosVideoIdChaptersLanguageParams: t.Object({ videoId: t.String(), language: t.String() }),
  POSTVideosVideoIdChaptersLanguageBody: t.Form(
    { file: t.File({ description: 'The VTT file describing the chapters you want to upload.' }) },
    { title: 'UpdateChapterPayload' },
  ),
  DELETEVideosVideoIdChaptersLanguageParams: t.Object({
    videoId: t.String(),
    language: t.String(),
  }),
  POSTVideosVideoIdSourceParams: t.Object({ videoId: t.String() }),
  POSTVideosVideoIdSourceHeaders: t.Object({
    'content-range': t.Optional(t.String({ pattern: '^bytes [0-9]*-[0-9]*\\/[0-9]*$' })),
  }),
  POSTVideosVideoIdSourceBody: t.Form({
    file: t.File({
      example: '@/path/to/video.mp4',
      description:
        'The path to the video you would like to upload. The path must be local. If you want to use a video from an online source, you must use the "/videos" endpoint and add the "source" parameter when you create a new video.',
    }),
  }),
  GETVideoStatusParams: t.Object({ videoId: t.String() }),
  POSTVideosVideoIdThumbnailParams: t.Object({ videoId: t.String() }),
  POSTVideosVideoIdThumbnailBody: t.Form({
    file: t.File({ description: 'The image to be added as a thumbnail.' }),
  }),
  PATCHVideosVideoIdThumbnailParams: t.Object({ videoId: t.String() }),
} as const

export type VideosModel = { [k in keyof typeof VideosModel]: UnwrapSchema<(typeof VideosModel)[k]> }
