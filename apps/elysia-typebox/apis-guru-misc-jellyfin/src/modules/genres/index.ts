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
import { GenresModel } from './model'

export const genres = new Elysia()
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
  .get('/Genres', ({ query }) => { throw new Error('Not implemented') }, {
    query: GenresModel.GetGenresQuery,
    response: { 200: 'BaseItemDtoQueryResult', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Genres'],
      summary: 'Gets all genres from a given item, folder, or the entire library.',
      operationId: 'GetGenres',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Genres/:genreName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GenresModel.GetGenreParams,
    query: GenresModel.GetGenreQuery,
    response: { 200: 'BaseItemDto', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Genres'],
      summary: 'Gets a genre, by name.',
      operationId: 'GetGenre',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Genres/:genreName/Images/:imageType', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GenresModel.GetGenreImageParams,
    query: GenresModel.GetGenreImageQuery,
    response: { 200: t.Void(), 404: 'ProblemDetails' },
    detail: { tags: ['Image'], summary: 'Get genre image by name.', operationId: 'GetGenreImage' },
  })
  .head('/Genres/:genreName/Images/:imageType', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GenresModel.HeadGenreImageParams,
    query: GenresModel.HeadGenreImageQuery,
    response: { 200: t.Void(), 404: 'ProblemDetails' },
    detail: { tags: ['Image'], summary: 'Get genre image by name.', operationId: 'HeadGenreImage' },
  })
  .get('/Genres/:genreName/Images/:imageType/:imageIndex', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GenresModel.GetGenreImageByIndexParams,
    query: GenresModel.GetGenreImageByIndexQuery,
    response: { 200: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['Image'],
      summary: 'Get genre image by name.',
      operationId: 'GetGenreImageByIndex',
    },
  })
  .head('/Genres/:genreName/Images/:imageType/:imageIndex', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GenresModel.HeadGenreImageByIndexParams,
    query: GenresModel.HeadGenreImageByIndexQuery,
    response: { 200: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['Image'],
      summary: 'Get genre image by name.',
      operationId: 'HeadGenreImageByIndex',
    },
  })
