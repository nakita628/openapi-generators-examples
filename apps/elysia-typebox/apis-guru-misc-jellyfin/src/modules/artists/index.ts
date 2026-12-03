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
import { ArtistsModel } from './model'

export const artists = new Elysia()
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
  .get('/Artists', ({ query }) => { throw new Error('Not implemented') }, {
    query: ArtistsModel.GetArtistsQuery,
    response: { 200: 'BaseItemDtoQueryResult', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Artists'],
      summary: 'Gets all artists from a given item, folder, or the entire library.',
      operationId: 'GetArtists',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Artists/AlbumArtists', ({ query }) => { throw new Error('Not implemented') }, {
    query: ArtistsModel.GetAlbumArtistsQuery,
    response: { 200: 'BaseItemDtoQueryResult', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Artists'],
      summary: 'Gets all album artists from a given item, folder, or the entire library.',
      operationId: 'GetAlbumArtists',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Artists/:itemId/InstantMix', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ArtistsModel.GetInstantMixFromArtistsParams,
    query: ArtistsModel.GetInstantMixFromArtistsQuery,
    response: { 200: 'BaseItemDtoQueryResult', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['InstantMix'],
      summary: 'Creates an instant playlist based on a given song.',
      operationId: 'GetInstantMixFromArtists',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Artists/:itemId/Similar', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ArtistsModel.GetSimilarArtistsParams,
    query: ArtistsModel.GetSimilarArtistsQuery,
    response: { 200: 'BaseItemDtoQueryResult', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Library'],
      summary: 'Gets similar items.',
      operationId: 'GetSimilarArtists',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Artists/:itemId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ArtistsModel.GetArtistByNameParams,
    query: ArtistsModel.GetArtistByNameQuery,
    response: { 200: 'BaseItemDto', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Artists'],
      summary: 'Gets an artist by name.',
      operationId: 'GetArtistByName',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Artists/:itemId/Images/:imageType/:imageIndex', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ArtistsModel.GetArtistImageParams,
    query: ArtistsModel.GetArtistImageQuery,
    response: { 200: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['Image'],
      summary: 'Get artist image by name.',
      operationId: 'GetArtistImage',
    },
  })
  .head('/Artists/:itemId/Images/:imageType/:imageIndex', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ArtistsModel.HeadArtistImageParams,
    query: ArtistsModel.HeadArtistImageQuery,
    response: { 200: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['Image'],
      summary: 'Get artist image by name.',
      operationId: 'HeadArtistImage',
    },
  })
