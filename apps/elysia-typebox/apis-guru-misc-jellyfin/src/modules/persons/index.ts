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
import { PersonsModel } from './model'

export const persons = new Elysia()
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
  .get('/Persons', ({ query }) => { throw new Error('Not implemented') }, {
    query: PersonsModel.GetPersonsQuery,
    response: { 200: 'BaseItemDtoQueryResult', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Persons'],
      summary: 'Gets all persons.',
      operationId: 'GetPersons',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Persons/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PersonsModel.GetPersonParams,
    query: PersonsModel.GetPersonQuery,
    response: { 200: 'BaseItemDto', 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['Persons'],
      summary: 'Get person by name.',
      operationId: 'GetPerson',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Persons/:name/Images/:imageType', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PersonsModel.GetPersonImageParams,
    query: PersonsModel.GetPersonImageQuery,
    response: { 200: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['Image'],
      summary: 'Get person image by name.',
      operationId: 'GetPersonImage',
    },
  })
  .head('/Persons/:name/Images/:imageType', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PersonsModel.HeadPersonImageParams,
    query: PersonsModel.HeadPersonImageQuery,
    response: { 200: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['Image'],
      summary: 'Get person image by name.',
      operationId: 'HeadPersonImage',
    },
  })
  .get('/Persons/:name/Images/:imageType/:imageIndex', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PersonsModel.GetPersonImageByIndexParams,
    query: PersonsModel.GetPersonImageByIndexQuery,
    response: { 200: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['Image'],
      summary: 'Get person image by name.',
      operationId: 'GetPersonImageByIndex',
    },
  })
  .head('/Persons/:name/Images/:imageType/:imageIndex', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PersonsModel.HeadPersonImageByIndexParams,
    query: PersonsModel.HeadPersonImageByIndexQuery,
    response: { 200: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['Image'],
      summary: 'Get person image by name.',
      operationId: 'HeadPersonImageByIndex',
    },
  })
