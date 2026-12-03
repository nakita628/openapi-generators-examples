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
  UserItemDataDtoSchema,
  Video3DFormatSchema,
  VideoTypeSchema,
} from '../../components/schemas'
import { StudiosModel } from './model'

export const studios = new Elysia()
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
    UserItemDataDto: UserItemDataDtoSchema,
    Video3DFormat: Video3DFormatSchema,
    VideoType: VideoTypeSchema,
  })
  .get('/Studios', ({ query }) => { throw new Error('Not implemented') }, {
    query: StudiosModel.GetStudiosQuery,
    response: { 200: 'BaseItemDtoQueryResult', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Studios'],
      summary: 'Gets all studios from a given item, folder, or the entire library.',
      operationId: 'GetStudios',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Studios/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StudiosModel.GetStudioParams,
    query: StudiosModel.GetStudioQuery,
    response: { 200: 'BaseItemDto', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Studios'],
      summary: 'Gets a studio by name.',
      operationId: 'GetStudio',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Studios/:name/Images/:imageType', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StudiosModel.GetStudioImageParams,
    query: StudiosModel.GetStudioImageQuery,
    response: { 200: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['Image'],
      summary: 'Get studio image by name.',
      operationId: 'GetStudioImage',
    },
  })
  .head('/Studios/:name/Images/:imageType', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StudiosModel.HeadStudioImageParams,
    query: StudiosModel.HeadStudioImageQuery,
    response: { 200: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['Image'],
      summary: 'Get studio image by name.',
      operationId: 'HeadStudioImage',
    },
  })
  .get('/Studios/:name/Images/:imageType/:imageIndex', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StudiosModel.GetStudioImageByIndexParams,
    query: StudiosModel.GetStudioImageByIndexQuery,
    response: { 200: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['Image'],
      summary: 'Get studio image by name.',
      operationId: 'GetStudioImageByIndex',
    },
  })
  .head('/Studios/:name/Images/:imageType/:imageIndex', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StudiosModel.HeadStudioImageByIndexParams,
    query: StudiosModel.HeadStudioImageByIndexQuery,
    response: { 200: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['Image'],
      summary: 'Get studio image by name.',
      operationId: 'HeadStudioImageByIndex',
    },
  })
