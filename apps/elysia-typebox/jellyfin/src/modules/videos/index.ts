import { Elysia, t } from 'elysia'
import {
  AudioSpatialFormatSchema,
  BaseItemDtoSchema,
  BaseItemDtoQueryResultSchema,
  BaseItemKindSchema,
  BaseItemPersonSchema,
  ChannelTypeSchema,
  ChapterInfoSchema,
  CollectionTypeSchema,
  DayOfWeekSchema,
  ExternalUrlSchema,
  ExtraTypeSchema,
  ImageOrientationSchema,
  IsoTypeSchema,
  LocationTypeSchema,
  MediaAttachmentSchema,
  MediaProtocolSchema,
  MediaSourceInfoSchema,
  MediaSourceTypeSchema,
  MediaStreamSchema,
  MediaStreamProtocolSchema,
  MediaStreamTypeSchema,
  MediaTypeSchema,
  MediaUrlSchema,
  MetadataFieldSchema,
  NameGuidPairSchema,
  PersonKindSchema,
  PlayAccessSchema,
  ProblemDetailsSchema,
  ProgramAudioSchema,
  SubtitleDeliveryMethodSchema,
  TransportStreamTimestampSchema,
  TrickplayInfoDtoSchema,
  UploadSubtitleDtoSchema,
  UserItemDataDtoSchema,
  Video3DFormatSchema,
  VideoRangeSchema,
  VideoRangeTypeSchema,
  VideoTypeSchema,
} from '../../components/schemas'
import { VideosModel } from './model'

export const videos = new Elysia()
  .model({
    AudioSpatialFormat: AudioSpatialFormatSchema,
    BaseItemDto: BaseItemDtoSchema,
    BaseItemDtoQueryResult: BaseItemDtoQueryResultSchema,
    BaseItemKind: BaseItemKindSchema,
    BaseItemPerson: BaseItemPersonSchema,
    ChannelType: ChannelTypeSchema,
    ChapterInfo: ChapterInfoSchema,
    CollectionType: CollectionTypeSchema,
    DayOfWeek: DayOfWeekSchema,
    ExternalUrl: ExternalUrlSchema,
    ExtraType: ExtraTypeSchema,
    ImageOrientation: ImageOrientationSchema,
    IsoType: IsoTypeSchema,
    LocationType: LocationTypeSchema,
    MediaAttachment: MediaAttachmentSchema,
    MediaProtocol: MediaProtocolSchema,
    MediaSourceInfo: MediaSourceInfoSchema,
    MediaSourceType: MediaSourceTypeSchema,
    MediaStream: MediaStreamSchema,
    MediaStreamProtocol: MediaStreamProtocolSchema,
    MediaStreamType: MediaStreamTypeSchema,
    MediaType: MediaTypeSchema,
    MediaUrl: MediaUrlSchema,
    MetadataField: MetadataFieldSchema,
    NameGuidPair: NameGuidPairSchema,
    PersonKind: PersonKindSchema,
    PlayAccess: PlayAccessSchema,
    ProblemDetails: ProblemDetailsSchema,
    ProgramAudio: ProgramAudioSchema,
    SubtitleDeliveryMethod: SubtitleDeliveryMethodSchema,
    TransportStreamTimestamp: TransportStreamTimestampSchema,
    TrickplayInfoDto: TrickplayInfoDtoSchema,
    UploadSubtitleDto: UploadSubtitleDtoSchema,
    UserItemDataDto: UserItemDataDtoSchema,
    Video3DFormat: Video3DFormatSchema,
    VideoRange: VideoRangeSchema,
    VideoRangeType: VideoRangeTypeSchema,
    VideoType: VideoTypeSchema,
  })
  .get(
    '/Videos/:routeItemId/:routeMediaSourceId/Subtitles/:routeIndex/subtitles.m3u8',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: VideosModel.GetSubtitlePlaylistParams,
      query: VideosModel.GetSubtitlePlaylistQuery,
      response: {
        200: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: 'ProblemDetails',
        503: t.Void(),
      },
      detail: {
        tags: ['Subtitle'],
        summary: 'Gets an HLS subtitle playlist.',
        operationId: 'GetSubtitlePlaylist',
        security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
      },
    },
  )
  .post('/Videos/:routeItemId/Subtitles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: VideosModel.UploadSubtitleParams,
    body: VideosModel.UploadSubtitleBody,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails', 503: t.Void() },
    detail: {
      tags: ['Subtitle'],
      summary: 'Upload an external subtitle file.',
      operationId: 'UploadSubtitle',
      security: [{ CustomAuthentication: ['SubtitleManagement', 'DefaultAuthorization'] }],
    },
  })
  .delete('/Videos/:routeItemId/Subtitles/:index', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.DeleteSubtitleParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails', 503: t.Void() },
    detail: {
      tags: ['Subtitle'],
      summary: 'Deletes an external subtitle file.',
      operationId: 'DeleteSubtitle',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .get(
    '/Videos/:routeItemId/:routeMediaSourceId/Subtitles/:routeIndex/:routeStartPositionTicks/Stream.:routeFormat',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: VideosModel.GetSubtitleWithTicksParams,
      query: VideosModel.GetSubtitleWithTicksQuery,
      response: { 200: t.Void(), 503: t.Void() },
      detail: {
        tags: ['Subtitle'],
        summary: 'Gets subtitles in a specified format.',
        operationId: 'GetSubtitleWithTicks',
      },
    },
  )
  .get(
    '/Videos/:routeItemId/:routeMediaSourceId/Subtitles/:routeIndex/Stream.:routeFormat',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: VideosModel.GetSubtitleParams,
      query: VideosModel.GetSubtitleQuery,
      response: { 200: t.Void(), 503: t.Void() },
      detail: {
        tags: ['Subtitle'],
        summary: 'Gets subtitles in a specified format.',
        operationId: 'GetSubtitle',
      },
    },
  )
  .get('/Videos/:routeItemId/Trickplay/:width/tiles.m3u8', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VideosModel.GetTrickplayHlsPlaylistParams,
    query: VideosModel.GetTrickplayHlsPlaylistQuery,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails', 503: t.Void() },
    detail: {
      tags: ['TrickPlay'],
      summary: 'Gets an image tiles playlist for trickplay.',
      operationId: 'GetTrickplayHlsPlaylist',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .get('/Videos/:routeItemId/:routeMediaSourceId/Attachments/:index', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.GetAttachmentParams,
    response: { 200: t.Void(), 404: 'ProblemDetails', 503: t.Void() },
    detail: { tags: ['Video'], summary: 'Get video attachment.', operationId: 'GetAttachment' },
  })
  .get('/Videos/:routeItemId/AdditionalParts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VideosModel.GetAdditionalPartParams,
    query: VideosModel.GetAdditionalPartQuery,
    response: { 200: 'BaseItemDtoQueryResult', 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Video'],
      summary: 'Gets additional parts for a video.',
      operationId: 'GetAdditionalPart',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .delete('/Videos/:routeItemId/AlternateSources', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.DeleteAlternateSourcesParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails', 503: t.Void() },
    detail: {
      tags: ['Video'],
      summary: 'Removes alternate video sources.',
      operationId: 'DeleteAlternateSources',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .get('/Videos/:routeItemId/stream', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VideosModel.GetVideoStreamParams,
    query: VideosModel.GetVideoStreamQuery,
    response: { 200: t.Void(), 503: t.Void() },
    detail: { tags: ['Video'], summary: 'Gets a video stream.', operationId: 'GetVideoStream' },
  })
  .head('/Videos/:routeItemId/stream', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VideosModel.HeadVideoStreamParams,
    query: VideosModel.HeadVideoStreamQuery,
    response: { 200: t.Void(), 503: t.Void() },
    detail: { tags: ['Video'], summary: 'Gets a video stream.', operationId: 'HeadVideoStream' },
  })
  .get('/Videos/:routeItemId/stream.:container', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VideosModel.GetVideoStreamByContainerParams,
    query: VideosModel.GetVideoStreamByContainerQuery,
    response: { 200: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Video'],
      summary: 'Gets a video stream.',
      operationId: 'GetVideoStreamByContainer',
    },
  })
  .head('/Videos/:routeItemId/stream.:container', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VideosModel.HeadVideoStreamByContainerParams,
    query: VideosModel.HeadVideoStreamByContainerQuery,
    response: { 200: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Video'],
      summary: 'Gets a video stream.',
      operationId: 'HeadVideoStreamByContainer',
    },
  })
  .post('/Videos/MergeVersions', ({ query }) => { throw new Error('Not implemented') }, {
    query: VideosModel.MergeVersionsQuery,
    response: { 204: t.Void(), 400: 'ProblemDetails', 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Video'],
      summary: 'Merges videos into a single record.',
      operationId: 'MergeVersions',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
