import { Elysia, t } from 'elysia'
import {
  BaseItemDtoSchema,
  BaseItemDtoQueryResultSchema,
  BaseItemPersonSchema,
  ChannelTypeSchema,
  ChapterInfoSchema,
  DayOfWeekSchema,
  ExternalUrlSchema,
  ImageOrientationSchema,
  IsoTypeSchema,
  LocationTypeSchema,
  MediaAttachmentSchema,
  MediaProtocolSchema,
  MediaSourceInfoSchema,
  MediaSourceTypeSchema,
  MediaStreamSchema,
  MediaStreamTypeSchema,
  MediaUrlSchema,
  MetadataFieldSchema,
  NameGuidPairSchema,
  PlayAccessSchema,
  ProblemDetailsSchema,
  ProgramAudioSchema,
  SubtitleDeliveryMethodSchema,
  TransportStreamTimestampSchema,
  UploadSubtitleDtoSchema,
  UserItemDataDtoSchema,
  Video3DFormatSchema,
  VideoTypeSchema,
} from '../../components/schemas'
import { VideosModel } from './model'

export const videos = new Elysia()
  .model({
    BaseItemDto: BaseItemDtoSchema,
    BaseItemDtoQueryResult: BaseItemDtoQueryResultSchema,
    BaseItemPerson: BaseItemPersonSchema,
    ChannelType: ChannelTypeSchema,
    ChapterInfo: ChapterInfoSchema,
    DayOfWeek: DayOfWeekSchema,
    ExternalUrl: ExternalUrlSchema,
    ImageOrientation: ImageOrientationSchema,
    IsoType: IsoTypeSchema,
    LocationType: LocationTypeSchema,
    MediaAttachment: MediaAttachmentSchema,
    MediaProtocol: MediaProtocolSchema,
    MediaSourceInfo: MediaSourceInfoSchema,
    MediaSourceType: MediaSourceTypeSchema,
    MediaStream: MediaStreamSchema,
    MediaStreamType: MediaStreamTypeSchema,
    MediaUrl: MediaUrlSchema,
    MetadataField: MetadataFieldSchema,
    NameGuidPair: NameGuidPairSchema,
    PlayAccess: PlayAccessSchema,
    ProblemDetails: ProblemDetailsSchema,
    ProgramAudio: ProgramAudioSchema,
    SubtitleDeliveryMethod: SubtitleDeliveryMethodSchema,
    TransportStreamTimestamp: TransportStreamTimestampSchema,
    UploadSubtitleDto: UploadSubtitleDtoSchema,
    UserItemDataDto: UserItemDataDtoSchema,
    Video3DFormat: Video3DFormatSchema,
    VideoType: VideoTypeSchema,
  })
  .delete('/Videos/ActiveEncodings', ({ query }) => { throw new Error('Not implemented') }, {
    query: VideosModel.StopEncodingProcessQuery,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['HlsSegment'],
      summary: 'Stops an active encoding.',
      operationId: 'StopEncodingProcess',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Videos/MergeVersions', ({ query }) => { throw new Error('Not implemented') }, {
    query: VideosModel.MergeVersionsQuery,
    response: { 204: t.Void(), 400: 'ProblemDetails', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Videos'],
      summary: 'Merges videos into a single record.',
      operationId: 'MergeVersions',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Videos/:videoId/AdditionalParts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VideosModel.GetAdditionalPartParams,
    query: VideosModel.GetAdditionalPartQuery,
    response: { 200: 'BaseItemDtoQueryResult', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Videos'],
      summary: 'Gets additional parts for a video.',
      operationId: 'GetAdditionalPart',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .delete('/Videos/:videoId/AlternateSources', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.DeleteAlternateSourcesParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['Videos'],
      summary: 'Removes alternate video sources.',
      operationId: 'DeleteAlternateSources',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Videos/:videoId/Subtitles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: VideosModel.UploadSubtitleParams,
    body: 'UploadSubtitleDto',
    response: { 204: t.Void() },
    detail: {
      tags: ['Subtitle'],
      summary: 'Upload an external subtitle file.',
      operationId: 'UploadSubtitle',
    },
  })
  .delete('/Videos/:videoId/Subtitles/:index', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.DeleteSubtitleParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['Subtitle'],
      summary: 'Deletes an external subtitle file.',
      operationId: 'DeleteSubtitle',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Videos/:videoId/hls/:playlistId/stream.m3u8', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.GetHlsPlaylistLegacyParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['HlsSegment'],
      summary: 'Gets a hls video playlist.',
      operationId: 'GetHlsPlaylistLegacy',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Videos/:videoId/live.m3u8', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VideosModel.GetLiveHlsStreamParams,
    query: VideosModel.GetLiveHlsStreamQuery,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['VideoHls'],
      summary: 'Gets a hls live stream.',
      operationId: 'GetLiveHlsStream',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Videos/:videoId/main.m3u8', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VideosModel.GetVariantHlsVideoPlaylistParams,
    query: VideosModel.GetVariantHlsVideoPlaylistQuery,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['DynamicHls'],
      summary: 'Gets a video stream using HTTP live streaming.',
      operationId: 'GetVariantHlsVideoPlaylist',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Videos/:videoId/master.m3u8', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VideosModel.GetMasterHlsVideoPlaylistParams,
    query: VideosModel.GetMasterHlsVideoPlaylistQuery,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['DynamicHls'],
      summary: 'Gets a video hls playlist stream.',
      operationId: 'GetMasterHlsVideoPlaylist',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .head('/Videos/:videoId/master.m3u8', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VideosModel.HeadMasterHlsVideoPlaylistParams,
    query: VideosModel.HeadMasterHlsVideoPlaylistQuery,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['DynamicHls'],
      summary: 'Gets a video hls playlist stream.',
      operationId: 'HeadMasterHlsVideoPlaylist',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Videos/:videoId/stream', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VideosModel.GetVideoStreamParams,
    query: VideosModel.GetVideoStreamQuery,
    response: { 200: t.Void() },
    detail: { tags: ['Videos'], summary: 'Gets a video stream.', operationId: 'GetVideoStream' },
  })
  .head('/Videos/:videoId/stream', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VideosModel.HeadVideoStreamParams,
    query: VideosModel.HeadVideoStreamQuery,
    response: { 200: t.Void() },
    detail: { tags: ['Videos'], summary: 'Gets a video stream.', operationId: 'HeadVideoStream' },
  })
  .get(
    '/Videos/:videoId/:mediaSourceId/Subtitles/:index/Stream.:format',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: VideosModel.GetSubtitleParams,
      query: VideosModel.GetSubtitleQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['Subtitle'],
        summary: 'Gets subtitles in a specified format.',
        operationId: 'GetSubtitle',
      },
    },
  )
  .get(
    '/Videos/:videoId/:mediaSourceId/Subtitles/:index/subtitles.m3u8',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: VideosModel.GetSubtitlePlaylistParams,
      query: VideosModel.GetSubtitlePlaylistQuery,
      response: { 200: t.Void(), 401: t.Void(), 403: t.Void() },
      detail: {
        tags: ['Subtitle'],
        summary: 'Gets an HLS subtitle playlist.',
        operationId: 'GetSubtitlePlaylist',
        security: [{ CustomAuthentication: [] }],
      },
    },
  )
  .get(
    '/Videos/:videoId/:mediaSourceId/Subtitles/:index/:startPositionTicks/Stream.:format',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: VideosModel.GetSubtitleWithTicksParams,
      query: VideosModel.GetSubtitleWithTicksQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['Subtitle'],
        summary: 'Gets subtitles in a specified format.',
        operationId: 'GetSubtitleWithTicks',
      },
    },
  )
  .get('/Videos/:videoId/:mediaSourceId/Attachments/:index', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.GetAttachmentParams,
    response: { 200: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['VideoAttachments'],
      summary: 'Get video attachment.',
      operationId: 'GetAttachment',
    },
  })
