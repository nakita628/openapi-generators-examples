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
import { MusicgenresModel } from './model'

export const musicgenres = new Elysia()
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
  .get('/MusicGenres', ({ query }) => { throw new Error('Not implemented') }, {
    query: MusicgenresModel.GetMusicGenresQuery,
    response: { 200: 'BaseItemDtoQueryResult', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['MusicGenres'],
      summary: 'Gets all music genres from a given item, folder, or the entire library.',
      operationId: 'GetMusicGenres',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/MusicGenres/:genreName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MusicgenresModel.GetMusicGenreParams,
    query: MusicgenresModel.GetMusicGenreQuery,
    response: { 200: 'BaseItemDto', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['MusicGenres'],
      summary: 'Gets a music genre, by name.',
      operationId: 'GetMusicGenre',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/MusicGenres/:genreName/InstantMix', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MusicgenresModel.GetInstantMixFromMusicGenresParams,
    query: MusicgenresModel.GetInstantMixFromMusicGenresQuery,
    response: { 200: 'BaseItemDtoQueryResult', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['InstantMix'],
      summary: 'Creates an instant playlist based on a given song.',
      operationId: 'GetInstantMixFromMusicGenres',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/MusicGenres/:genreName/Images/:imageType', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MusicgenresModel.GetMusicGenreImageParams,
    query: MusicgenresModel.GetMusicGenreImageQuery,
    response: { 200: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['Image'],
      summary: 'Get music genre image by name.',
      operationId: 'GetMusicGenreImage',
    },
  })
  .head('/MusicGenres/:genreName/Images/:imageType', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MusicgenresModel.HeadMusicGenreImageParams,
    query: MusicgenresModel.HeadMusicGenreImageQuery,
    response: { 200: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['Image'],
      summary: 'Get music genre image by name.',
      operationId: 'HeadMusicGenreImage',
    },
  })
  .get('/MusicGenres/:genreName/Images/:imageType/:imageIndex', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MusicgenresModel.GetMusicGenreImageByIndexParams,
    query: MusicgenresModel.GetMusicGenreImageByIndexQuery,
    response: { 200: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['Image'],
      summary: 'Get music genre image by name.',
      operationId: 'GetMusicGenreImageByIndex',
    },
  })
  .head('/MusicGenres/:genreName/Images/:imageType/:imageIndex', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MusicgenresModel.HeadMusicGenreImageByIndexParams,
    query: MusicgenresModel.HeadMusicGenreImageByIndexQuery,
    response: { 200: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['Image'],
      summary: 'Get music genre image by name.',
      operationId: 'HeadMusicGenreImageByIndex',
    },
  })
  .get('/MusicGenres/:genreName/InstantMix', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MusicgenresModel.GetInstantMixFromMusicGenreParams,
    query: MusicgenresModel.GetInstantMixFromMusicGenreQuery,
    response: { 200: 'BaseItemDtoQueryResult', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['InstantMix'],
      summary: 'Creates an instant playlist based on a given song.',
      operationId: 'GetInstantMixFromMusicGenre',
      security: [{ CustomAuthentication: [] }],
    },
  })
