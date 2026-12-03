import { Elysia, t } from 'elysia'
import {
  BaseItemDtoSchema,
  BaseItemDtoQueryResultSchema,
  BaseItemPersonSchema,
  ChannelTypeSchema,
  ChapterInfoSchema,
  CreatePlaylistDtoSchema,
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
  PlaylistCreationResultSchema,
  ProgramAudioSchema,
  SubtitleDeliveryMethodSchema,
  TransportStreamTimestampSchema,
  UserItemDataDtoSchema,
  Video3DFormatSchema,
  VideoTypeSchema,
} from '../../components/schemas'
import { PlaylistsModel } from './model'

export const playlists = new Elysia()
  .model({
    BaseItemDto: BaseItemDtoSchema,
    BaseItemDtoQueryResult: BaseItemDtoQueryResultSchema,
    BaseItemPerson: BaseItemPersonSchema,
    ChannelType: ChannelTypeSchema,
    ChapterInfo: ChapterInfoSchema,
    CreatePlaylistDto: CreatePlaylistDtoSchema,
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
    PlaylistCreationResult: PlaylistCreationResultSchema,
    ProgramAudio: ProgramAudioSchema,
    SubtitleDeliveryMethod: SubtitleDeliveryMethodSchema,
    TransportStreamTimestamp: TransportStreamTimestampSchema,
    UserItemDataDto: UserItemDataDtoSchema,
    Video3DFormat: Video3DFormatSchema,
    VideoType: VideoTypeSchema,
  })
  .post('/Playlists', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: PlaylistsModel.CreatePlaylistQuery,
    body: 'CreatePlaylistDto',
    response: { 200: 'PlaylistCreationResult', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Playlists'],
      summary: 'Creates a new playlist.',
      description:
        'For backwards compatibility parameters can be sent via Query or Body, with Query having higher precedence.',
      operationId: 'CreatePlaylist',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Playlists/:playlistId/InstantMix', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PlaylistsModel.GetInstantMixFromPlaylistParams,
    query: PlaylistsModel.GetInstantMixFromPlaylistQuery,
    response: { 200: 'BaseItemDtoQueryResult', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['InstantMix'],
      summary: 'Creates an instant playlist based on a given song.',
      operationId: 'GetInstantMixFromPlaylist',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Playlists/:playlistId/Items', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PlaylistsModel.GetPlaylistItemsParams,
    query: PlaylistsModel.GetPlaylistItemsQuery,
    response: { 200: 'BaseItemDtoQueryResult', 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Playlists'],
      summary: 'Gets the original items of a playlist.',
      operationId: 'GetPlaylistItems',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Playlists/:playlistId/Items', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PlaylistsModel.AddToPlaylistParams,
    query: PlaylistsModel.AddToPlaylistQuery,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Playlists'],
      summary: 'Adds items to a playlist.',
      operationId: 'AddToPlaylist',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .delete('/Playlists/:playlistId/Items', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PlaylistsModel.RemoveFromPlaylistParams,
    query: PlaylistsModel.RemoveFromPlaylistQuery,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Playlists'],
      summary: 'Removes items from a playlist.',
      operationId: 'RemoveFromPlaylist',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Playlists/:playlistId/Items/:itemId/Move/:newIndex', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlaylistsModel.MoveItemParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Playlists'],
      summary: 'Moves a playlist item.',
      operationId: 'MoveItem',
      security: [{ CustomAuthentication: [] }],
    },
  })
