import { Elysia, t } from 'elysia'
import {
  BaseItemDtoSchema,
  BaseItemDtoQueryResultSchema,
  BaseItemPersonSchema,
  ChannelFeaturesSchema,
  ChannelItemSortFieldSchema,
  ChannelMediaContentTypeSchema,
  ChannelMediaTypeSchema,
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
  ProgramAudioSchema,
  SubtitleDeliveryMethodSchema,
  TransportStreamTimestampSchema,
  UserItemDataDtoSchema,
  Video3DFormatSchema,
  VideoTypeSchema,
} from '../../components/schemas'
import { ChannelsModel } from './model'

export const channels = new Elysia()
  .model({
    BaseItemDto: BaseItemDtoSchema,
    BaseItemDtoQueryResult: BaseItemDtoQueryResultSchema,
    BaseItemPerson: BaseItemPersonSchema,
    ChannelFeatures: ChannelFeaturesSchema,
    ChannelItemSortField: ChannelItemSortFieldSchema,
    ChannelMediaContentType: ChannelMediaContentTypeSchema,
    ChannelMediaType: ChannelMediaTypeSchema,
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
    ProgramAudio: ProgramAudioSchema,
    SubtitleDeliveryMethod: SubtitleDeliveryMethodSchema,
    TransportStreamTimestamp: TransportStreamTimestampSchema,
    UserItemDataDto: UserItemDataDtoSchema,
    Video3DFormat: Video3DFormatSchema,
    VideoType: VideoTypeSchema,
  })
  .get('/Channels', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChannelsModel.GetChannelsQuery,
    response: { 200: 'BaseItemDtoQueryResult', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Channels'],
      summary: 'Gets available channels.',
      operationId: 'GetChannels',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Channels/Features', () => { throw new Error('Not implemented') }, {
    response: { 200: ChannelsModel.GetAllChannelFeaturesResponse200, 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Channels'],
      summary: 'Get all channel features.',
      operationId: 'GetAllChannelFeatures',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Channels/Items/Latest', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChannelsModel.GetLatestChannelItemsQuery,
    response: { 200: 'BaseItemDtoQueryResult', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Channels'],
      summary: 'Gets latest channel items.',
      operationId: 'GetLatestChannelItems',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Channels/:channelId/Features', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.GetChannelFeaturesParams,
    response: { 200: 'ChannelFeatures', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Channels'],
      summary: 'Get channel features.',
      operationId: 'GetChannelFeatures',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Channels/:channelId/Items', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.GetChannelItemsParams,
    query: ChannelsModel.GetChannelItemsQuery,
    response: { 200: 'BaseItemDtoQueryResult', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Channels'],
      summary: 'Get channel items.',
      operationId: 'GetChannelItems',
      security: [{ CustomAuthentication: [] }],
    },
  })
