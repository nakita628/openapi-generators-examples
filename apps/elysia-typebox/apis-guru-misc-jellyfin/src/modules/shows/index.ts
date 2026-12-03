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
import { ShowsModel } from './model'

export const shows = new Elysia()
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
  .get('/Shows/NextUp', ({ query }) => { throw new Error('Not implemented') }, {
    query: ShowsModel.GetNextUpQuery,
    response: { 200: 'BaseItemDtoQueryResult', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['TvShows'],
      summary: 'Gets a list of next up episodes.',
      operationId: 'GetNextUp',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Shows/Upcoming', ({ query }) => { throw new Error('Not implemented') }, {
    query: ShowsModel.GetUpcomingEpisodesQuery,
    response: { 200: 'BaseItemDtoQueryResult', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['TvShows'],
      summary: 'Gets a list of upcoming episodes.',
      operationId: 'GetUpcomingEpisodes',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Shows/:seriesId/Similar', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ShowsModel.GetSimilarShowsParams,
    query: ShowsModel.GetSimilarShowsQuery,
    response: { 200: 'BaseItemDtoQueryResult', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Library'],
      summary: 'Gets similar items.',
      operationId: 'GetSimilarShows',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Shows/:seriesId/Episodes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ShowsModel.GetEpisodesParams,
    query: ShowsModel.GetEpisodesQuery,
    response: {
      200: 'BaseItemDtoQueryResult',
      401: t.Void(),
      403: t.Void(),
      404: 'ProblemDetails',
    },
    detail: {
      tags: ['TvShows'],
      summary: 'Gets episodes for a tv season.',
      operationId: 'GetEpisodes',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Shows/:seriesId/Seasons', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ShowsModel.GetSeasonsParams,
    query: ShowsModel.GetSeasonsQuery,
    response: {
      200: 'BaseItemDtoQueryResult',
      401: t.Void(),
      403: t.Void(),
      404: 'ProblemDetails',
    },
    detail: {
      tags: ['TvShows'],
      summary: 'Gets seasons for a tv series.',
      operationId: 'GetSeasons',
      security: [{ CustomAuthentication: [] }],
    },
  })
