import { Elysia, t } from 'elysia'
import {
  AlbumInfoSchema,
  AlbumInfoRemoteSearchQuerySchema,
  AllThemeMediaResultSchema,
  ArtistInfoSchema,
  ArtistInfoRemoteSearchQuerySchema,
  AudioSpatialFormatSchema,
  BaseItemDtoSchema,
  BaseItemDtoQueryResultSchema,
  BaseItemKindSchema,
  BaseItemPersonSchema,
  BookInfoSchema,
  BookInfoRemoteSearchQuerySchema,
  BoxSetInfoSchema,
  BoxSetInfoRemoteSearchQuerySchema,
  ChannelTypeSchema,
  ChapterInfoSchema,
  CodecProfileSchema,
  CodecTypeSchema,
  CollectionTypeSchema,
  ContainerProfileSchema,
  CountryInfoSchema,
  CultureDtoSchema,
  DayOfWeekSchema,
  DeviceProfileSchema,
  DirectPlayProfileSchema,
  DlnaProfileTypeSchema,
  EncodingContextSchema,
  ExternalIdInfoSchema,
  ExternalIdMediaTypeSchema,
  ExternalUrlSchema,
  ExtraTypeSchema,
  ImageInfoSchema,
  ImageOrientationSchema,
  ImageProviderInfoSchema,
  ImageTypeSchema,
  IsoTypeSchema,
  ItemCountsSchema,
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
  MetadataEditorInfoSchema,
  MetadataFieldSchema,
  MovieInfoSchema,
  MovieInfoRemoteSearchQuerySchema,
  MusicVideoInfoSchema,
  MusicVideoInfoRemoteSearchQuerySchema,
  NameGuidPairSchema,
  NameValuePairSchema,
  ParentalRatingSchema,
  ParentalRatingScoreSchema,
  PersonKindSchema,
  PersonLookupInfoSchema,
  PersonLookupInfoRemoteSearchQuerySchema,
  PlayAccessSchema,
  PlaybackErrorCodeSchema,
  PlaybackInfoDtoSchema,
  PlaybackInfoResponseSchema,
  ProblemDetailsSchema,
  ProfileConditionSchema,
  ProfileConditionTypeSchema,
  ProfileConditionValueSchema,
  ProgramAudioSchema,
  QueryFiltersSchema,
  QueryFiltersLegacySchema,
  RatingTypeSchema,
  RemoteImageInfoSchema,
  RemoteImageResultSchema,
  RemoteSearchResultSchema,
  RemoteSubtitleInfoSchema,
  SeriesInfoSchema,
  SeriesInfoRemoteSearchQuerySchema,
  SongInfoSchema,
  SubtitleDeliveryMethodSchema,
  SubtitleProfileSchema,
  ThemeMediaResultSchema,
  TrailerInfoSchema,
  TrailerInfoRemoteSearchQuerySchema,
  TranscodeSeekInfoSchema,
  TranscodingProfileSchema,
  TransportStreamTimestampSchema,
  TrickplayInfoDtoSchema,
  UserItemDataDtoSchema,
  Video3DFormatSchema,
  VideoRangeSchema,
  VideoRangeTypeSchema,
  VideoTypeSchema,
} from '../../components/schemas'
import { ItemsModel } from './model'

export const items = new Elysia()
  .model({
    AlbumInfo: AlbumInfoSchema,
    AlbumInfoRemoteSearchQuery: AlbumInfoRemoteSearchQuerySchema,
    AllThemeMediaResult: AllThemeMediaResultSchema,
    ArtistInfo: ArtistInfoSchema,
    ArtistInfoRemoteSearchQuery: ArtistInfoRemoteSearchQuerySchema,
    AudioSpatialFormat: AudioSpatialFormatSchema,
    BaseItemDto: BaseItemDtoSchema,
    BaseItemDtoQueryResult: BaseItemDtoQueryResultSchema,
    BaseItemKind: BaseItemKindSchema,
    BaseItemPerson: BaseItemPersonSchema,
    BookInfo: BookInfoSchema,
    BookInfoRemoteSearchQuery: BookInfoRemoteSearchQuerySchema,
    BoxSetInfo: BoxSetInfoSchema,
    BoxSetInfoRemoteSearchQuery: BoxSetInfoRemoteSearchQuerySchema,
    ChannelType: ChannelTypeSchema,
    ChapterInfo: ChapterInfoSchema,
    CodecProfile: CodecProfileSchema,
    CodecType: CodecTypeSchema,
    CollectionType: CollectionTypeSchema,
    ContainerProfile: ContainerProfileSchema,
    CountryInfo: CountryInfoSchema,
    CultureDto: CultureDtoSchema,
    DayOfWeek: DayOfWeekSchema,
    DeviceProfile: DeviceProfileSchema,
    DirectPlayProfile: DirectPlayProfileSchema,
    DlnaProfileType: DlnaProfileTypeSchema,
    EncodingContext: EncodingContextSchema,
    ExternalIdInfo: ExternalIdInfoSchema,
    ExternalIdMediaType: ExternalIdMediaTypeSchema,
    ExternalUrl: ExternalUrlSchema,
    ExtraType: ExtraTypeSchema,
    ImageInfo: ImageInfoSchema,
    ImageOrientation: ImageOrientationSchema,
    ImageProviderInfo: ImageProviderInfoSchema,
    ImageType: ImageTypeSchema,
    IsoType: IsoTypeSchema,
    ItemCounts: ItemCountsSchema,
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
    MetadataEditorInfo: MetadataEditorInfoSchema,
    MetadataField: MetadataFieldSchema,
    MovieInfo: MovieInfoSchema,
    MovieInfoRemoteSearchQuery: MovieInfoRemoteSearchQuerySchema,
    MusicVideoInfo: MusicVideoInfoSchema,
    MusicVideoInfoRemoteSearchQuery: MusicVideoInfoRemoteSearchQuerySchema,
    NameGuidPair: NameGuidPairSchema,
    NameValuePair: NameValuePairSchema,
    ParentalRating: ParentalRatingSchema,
    ParentalRatingScore: ParentalRatingScoreSchema,
    PersonKind: PersonKindSchema,
    PersonLookupInfo: PersonLookupInfoSchema,
    PersonLookupInfoRemoteSearchQuery: PersonLookupInfoRemoteSearchQuerySchema,
    PlayAccess: PlayAccessSchema,
    PlaybackErrorCode: PlaybackErrorCodeSchema,
    PlaybackInfoDto: PlaybackInfoDtoSchema,
    PlaybackInfoResponse: PlaybackInfoResponseSchema,
    ProblemDetails: ProblemDetailsSchema,
    ProfileCondition: ProfileConditionSchema,
    ProfileConditionType: ProfileConditionTypeSchema,
    ProfileConditionValue: ProfileConditionValueSchema,
    ProgramAudio: ProgramAudioSchema,
    QueryFilters: QueryFiltersSchema,
    QueryFiltersLegacy: QueryFiltersLegacySchema,
    RatingType: RatingTypeSchema,
    RemoteImageInfo: RemoteImageInfoSchema,
    RemoteImageResult: RemoteImageResultSchema,
    RemoteSearchResult: RemoteSearchResultSchema,
    RemoteSubtitleInfo: RemoteSubtitleInfoSchema,
    SeriesInfo: SeriesInfoSchema,
    SeriesInfoRemoteSearchQuery: SeriesInfoRemoteSearchQuerySchema,
    SongInfo: SongInfoSchema,
    SubtitleDeliveryMethod: SubtitleDeliveryMethodSchema,
    SubtitleProfile: SubtitleProfileSchema,
    ThemeMediaResult: ThemeMediaResultSchema,
    TrailerInfo: TrailerInfoSchema,
    TrailerInfoRemoteSearchQuery: TrailerInfoRemoteSearchQuerySchema,
    TranscodeSeekInfo: TranscodeSeekInfoSchema,
    TranscodingProfile: TranscodingProfileSchema,
    TransportStreamTimestamp: TransportStreamTimestampSchema,
    TrickplayInfoDto: TrickplayInfoDtoSchema,
    UserItemDataDto: UserItemDataDtoSchema,
    Video3DFormat: Video3DFormatSchema,
    VideoRange: VideoRangeSchema,
    VideoRangeType: VideoRangeTypeSchema,
    VideoType: VideoTypeSchema,
  })
  .get('/Items/Filters', ({ query }) => { throw new Error('Not implemented') }, {
    query: ItemsModel.GetQueryFiltersLegacyQuery,
    response: { 200: 'QueryFiltersLegacy', 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Filter'],
      summary: 'Gets legacy query filters.',
      operationId: 'GetQueryFiltersLegacy',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .get('/Items/Filters2', ({ query }) => { throw new Error('Not implemented') }, {
    query: ItemsModel.GetQueryFiltersQuery,
    response: { 200: 'QueryFilters', 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Filter'],
      summary: 'Gets query filters.',
      operationId: 'GetQueryFilters',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .get('/Items/:itemId/Images', ({ params }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.GetItemImageInfosParams,
    response: {
      200: ItemsModel.GetItemImageInfosResponse200,
      401: t.Void(),
      403: t.Void(),
      404: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['Image'],
      summary: 'Get item image infos.',
      operationId: 'GetItemImageInfos',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .get('/Items/:itemId/Images/:imageType', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.GetItemImageParams,
    query: ItemsModel.GetItemImageQuery,
    response: { 200: t.Void(), 404: 'ProblemDetails', 503: t.Void() },
    detail: { tags: ['Image'], summary: "Gets the item's image.", operationId: 'GetItemImage' },
  })
  .post('/Items/:itemId/Images/:imageType', ({ params }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.SetItemImageParams,
    response: {
      204: t.Void(),
      400: 'ProblemDetails',
      401: t.Void(),
      403: t.Void(),
      404: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['Image'],
      summary: 'Set item image.',
      operationId: 'SetItemImage',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .delete('/Items/:itemId/Images/:imageType', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.DeleteItemImageParams,
    query: ItemsModel.DeleteItemImageQuery,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails', 503: t.Void() },
    detail: {
      tags: ['Image'],
      summary: "Delete an item's image.",
      operationId: 'DeleteItemImage',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .head('/Items/:itemId/Images/:imageType', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.HeadItemImageParams,
    query: ItemsModel.HeadItemImageQuery,
    response: { 200: t.Void(), 404: 'ProblemDetails', 503: t.Void() },
    detail: { tags: ['Image'], summary: "Gets the item's image.", operationId: 'HeadItemImage' },
  })
  .get('/Items/:itemId/Images/:imageType/:imageIndex', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.GetItemImageByIndexParams,
    query: ItemsModel.GetItemImageByIndexQuery,
    response: { 200: t.Void(), 404: 'ProblemDetails', 503: t.Void() },
    detail: {
      tags: ['Image'],
      summary: "Gets the item's image.",
      operationId: 'GetItemImageByIndex',
    },
  })
  .post('/Items/:itemId/Images/:imageType/:imageIndex', ({ params }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.SetItemImageByIndexParams,
    response: {
      204: t.Void(),
      400: 'ProblemDetails',
      401: t.Void(),
      403: t.Void(),
      404: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['Image'],
      summary: 'Set item image.',
      operationId: 'SetItemImageByIndex',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .delete('/Items/:itemId/Images/:imageType/:imageIndex', ({ params }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.DeleteItemImageByIndexParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails', 503: t.Void() },
    detail: {
      tags: ['Image'],
      summary: "Delete an item's image.",
      operationId: 'DeleteItemImageByIndex',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .head('/Items/:itemId/Images/:imageType/:imageIndex', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.HeadItemImageByIndexParams,
    query: ItemsModel.HeadItemImageByIndexQuery,
    response: { 200: t.Void(), 404: 'ProblemDetails', 503: t.Void() },
    detail: {
      tags: ['Image'],
      summary: "Gets the item's image.",
      operationId: 'HeadItemImageByIndex',
    },
  })
  .get(
    '/Items/:itemId/Images/:imageType/:imageIndex/:tag/:format/:maxWidth/:maxHeight/:percentPlayed/:unplayedCount',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ItemsModel.GetItemImage2Params,
      query: ItemsModel.GetItemImage2Query,
      response: { 200: t.Void(), 404: 'ProblemDetails', 503: t.Void() },
      detail: { tags: ['Image'], summary: "Gets the item's image.", operationId: 'GetItemImage2' },
    },
  )
  .head(
    '/Items/:itemId/Images/:imageType/:imageIndex/:tag/:format/:maxWidth/:maxHeight/:percentPlayed/:unplayedCount',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ItemsModel.HeadItemImage2Params,
      query: ItemsModel.HeadItemImage2Query,
      response: { 200: t.Void(), 404: 'ProblemDetails', 503: t.Void() },
      detail: { tags: ['Image'], summary: "Gets the item's image.", operationId: 'HeadItemImage2' },
    },
  )
  .post('/Items/:itemId/Images/:imageType/:imageIndex/Index', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.UpdateItemImageIndexParams,
    query: ItemsModel.UpdateItemImageIndexQuery,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails', 503: t.Void() },
    detail: {
      tags: ['Image'],
      summary: 'Updates the index for an item image.',
      operationId: 'UpdateItemImageIndex',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .get('/Items/:itemId/InstantMix', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.GetInstantMixFromItemParams,
    query: ItemsModel.GetInstantMixFromItemQuery,
    response: {
      200: 'BaseItemDtoQueryResult',
      401: t.Void(),
      403: t.Void(),
      404: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['InstantMix'],
      summary: 'Creates an instant playlist based on a given item.',
      operationId: 'GetInstantMixFromItem',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .get('/Items/:itemId/ExternalIdInfos', ({ params }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.GetExternalIdInfosParams,
    response: {
      200: ItemsModel.GetExternalIdInfosResponse200,
      401: t.Void(),
      403: t.Void(),
      404: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['ItemLookup'],
      summary: "Get the item's external id info.",
      operationId: 'GetExternalIdInfos',
      security: [{ CustomAuthentication: ['RequiresElevation', 'DefaultAuthorization'] }],
    },
  })
  .post('/Items/RemoteSearch/Apply/:itemId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.ApplySearchCriteriaParams,
    query: ItemsModel.ApplySearchCriteriaQuery,
    body: ItemsModel.ApplySearchCriteriaBody,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails', 503: t.Void() },
    detail: {
      tags: ['ItemLookup'],
      summary: 'Applies search criteria to an item and refreshes metadata.',
      operationId: 'ApplySearchCriteria',
      security: [{ CustomAuthentication: ['RequiresElevation', 'DefaultAuthorization'] }],
    },
  })
  .post('/Items/RemoteSearch/Book', ({ body }) => { throw new Error('Not implemented') }, {
    body: ItemsModel.GetBookRemoteSearchResultsBody,
    response: {
      200: ItemsModel.GetBookRemoteSearchResultsResponse200,
      401: t.Void(),
      403: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['ItemLookup'],
      summary: 'Get book remote search.',
      operationId: 'GetBookRemoteSearchResults',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .post('/Items/RemoteSearch/BoxSet', ({ body }) => { throw new Error('Not implemented') }, {
    body: ItemsModel.GetBoxSetRemoteSearchResultsBody,
    response: {
      200: ItemsModel.GetBoxSetRemoteSearchResultsResponse200,
      401: t.Void(),
      403: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['ItemLookup'],
      summary: 'Get box set remote search.',
      operationId: 'GetBoxSetRemoteSearchResults',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .post('/Items/RemoteSearch/Movie', ({ body }) => { throw new Error('Not implemented') }, {
    body: ItemsModel.GetMovieRemoteSearchResultsBody,
    response: {
      200: ItemsModel.GetMovieRemoteSearchResultsResponse200,
      401: t.Void(),
      403: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['ItemLookup'],
      summary: 'Get movie remote search.',
      operationId: 'GetMovieRemoteSearchResults',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .post('/Items/RemoteSearch/MusicAlbum', ({ body }) => { throw new Error('Not implemented') }, {
    body: ItemsModel.GetMusicAlbumRemoteSearchResultsBody,
    response: {
      200: ItemsModel.GetMusicAlbumRemoteSearchResultsResponse200,
      401: t.Void(),
      403: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['ItemLookup'],
      summary: 'Get music album remote search.',
      operationId: 'GetMusicAlbumRemoteSearchResults',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .post('/Items/RemoteSearch/MusicArtist', ({ body }) => { throw new Error('Not implemented') }, {
    body: ItemsModel.GetMusicArtistRemoteSearchResultsBody,
    response: {
      200: ItemsModel.GetMusicArtistRemoteSearchResultsResponse200,
      401: t.Void(),
      403: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['ItemLookup'],
      summary: 'Get music artist remote search.',
      operationId: 'GetMusicArtistRemoteSearchResults',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .post('/Items/RemoteSearch/MusicVideo', ({ body }) => { throw new Error('Not implemented') }, {
    body: ItemsModel.GetMusicVideoRemoteSearchResultsBody,
    response: {
      200: ItemsModel.GetMusicVideoRemoteSearchResultsResponse200,
      401: t.Void(),
      403: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['ItemLookup'],
      summary: 'Get music video remote search.',
      operationId: 'GetMusicVideoRemoteSearchResults',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .post('/Items/RemoteSearch/Person', ({ body }) => { throw new Error('Not implemented') }, {
    body: ItemsModel.GetPersonRemoteSearchResultsBody,
    response: {
      200: ItemsModel.GetPersonRemoteSearchResultsResponse200,
      401: t.Void(),
      403: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['ItemLookup'],
      summary: 'Get person remote search.',
      operationId: 'GetPersonRemoteSearchResults',
      security: [{ CustomAuthentication: ['RequiresElevation', 'DefaultAuthorization'] }],
    },
  })
  .post('/Items/RemoteSearch/Series', ({ body }) => { throw new Error('Not implemented') }, {
    body: ItemsModel.GetSeriesRemoteSearchResultsBody,
    response: {
      200: ItemsModel.GetSeriesRemoteSearchResultsResponse200,
      401: t.Void(),
      403: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['ItemLookup'],
      summary: 'Get series remote search.',
      operationId: 'GetSeriesRemoteSearchResults',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .post('/Items/RemoteSearch/Trailer', ({ body }) => { throw new Error('Not implemented') }, {
    body: ItemsModel.GetTrailerRemoteSearchResultsBody,
    response: {
      200: ItemsModel.GetTrailerRemoteSearchResultsResponse200,
      401: t.Void(),
      403: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['ItemLookup'],
      summary: 'Get trailer remote search.',
      operationId: 'GetTrailerRemoteSearchResults',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .post('/Items/:itemId/Refresh', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.RefreshItemParams,
    query: ItemsModel.RefreshItemQuery,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails', 503: t.Void() },
    detail: {
      tags: ['Library'],
      summary: 'Refreshes metadata for an item.',
      operationId: 'RefreshItem',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .get('/Items', ({ query }) => { throw new Error('Not implemented') }, {
    query: ItemsModel.GetItemsQuery,
    response: { 200: 'BaseItemDtoQueryResult', 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Library'],
      summary: 'Gets items based on a query.',
      operationId: 'GetItems',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .delete('/Items', ({ query }) => { throw new Error('Not implemented') }, {
    query: ItemsModel.DeleteItemsQuery,
    response: {
      204: t.Void(),
      401: 'ProblemDetails',
      403: t.Void(),
      404: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['Library'],
      summary: 'Deletes items from the library and filesystem.',
      operationId: 'DeleteItems',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .get('/Items/:itemId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.GetItemParams,
    query: ItemsModel.GetItemQuery,
    response: { 200: 'BaseItemDto', 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Library'],
      summary: "Gets an item from a user's library.",
      operationId: 'GetItem',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .post('/Items/:itemId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.UpdateItemParams,
    body: ItemsModel.UpdateItemBody,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails', 503: t.Void() },
    detail: {
      tags: ['ItemUpdate'],
      summary: 'Updates an item.',
      operationId: 'UpdateItem',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .delete('/Items/:itemId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.DeleteItemParams,
    response: {
      204: t.Void(),
      401: 'ProblemDetails',
      403: t.Void(),
      404: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['Library'],
      summary: 'Deletes an item from the library and filesystem.',
      operationId: 'DeleteItem',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .post('/Items/:itemId/ContentType', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.UpdateItemContentTypeParams,
    query: ItemsModel.UpdateItemContentTypeQuery,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails', 503: t.Void() },
    detail: {
      tags: ['ItemUpdate'],
      summary: "Updates an item's content type.",
      operationId: 'UpdateItemContentType',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .get('/Items/:itemId/MetadataEditor', ({ params }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.GetMetadataEditorInfoParams,
    response: {
      200: 'MetadataEditorInfo',
      401: t.Void(),
      403: t.Void(),
      404: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['ItemUpdate'],
      summary: 'Gets metadata editor info for an item.',
      operationId: 'GetMetadataEditorInfo',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .get('/Items/:itemId/Ancestors', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.GetAncestorsParams,
    query: ItemsModel.GetAncestorsQuery,
    response: {
      200: ItemsModel.GetAncestorsResponse200,
      401: t.Void(),
      403: t.Void(),
      404: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['Library'],
      summary: 'Gets all parents of an item.',
      operationId: 'GetAncestors',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .get('/Items/:itemId/Collections', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.GetItemCollectionsParams,
    query: ItemsModel.GetItemCollectionsQuery,
    response: {
      200: 'BaseItemDtoQueryResult',
      401: t.Void(),
      403: t.Void(),
      404: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['Library'],
      summary: 'Gets the collections that include the specified item.',
      operationId: 'GetItemCollections',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .get('/Items/:itemId/Download', ({ params }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.GetDownloadParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails', 503: t.Void() },
    detail: {
      tags: ['Library'],
      summary: 'Downloads item media.',
      operationId: 'GetDownload',
      security: [{ CustomAuthentication: ['Download', 'DefaultAuthorization'] }],
    },
  })
  .get('/Items/:itemId/File', ({ params }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.GetFileParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails', 503: t.Void() },
    detail: {
      tags: ['Library'],
      summary: 'Get the original file of an item.',
      operationId: 'GetFile',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .get('/Items/:itemId/Similar', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.GetSimilarItemsParams,
    query: ItemsModel.GetSimilarItemsQuery,
    response: { 200: 'BaseItemDtoQueryResult', 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Library'],
      summary: 'Gets similar items.',
      operationId: 'GetSimilarItems',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .get('/Items/:itemId/ThemeMedia', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.GetThemeMediaParams,
    query: ItemsModel.GetThemeMediaQuery,
    response: {
      200: 'AllThemeMediaResult',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Library'],
      summary: 'Get theme songs and videos for an item.',
      operationId: 'GetThemeMedia',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .get('/Items/:itemId/ThemeSongs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.GetThemeSongsParams,
    query: ItemsModel.GetThemeSongsQuery,
    response: {
      200: 'ThemeMediaResult',
      401: t.Void(),
      403: t.Void(),
      404: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['Library'],
      summary: 'Get theme songs for an item.',
      operationId: 'GetThemeSongs',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .get('/Items/:itemId/ThemeVideos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.GetThemeVideosParams,
    query: ItemsModel.GetThemeVideosQuery,
    response: {
      200: 'ThemeMediaResult',
      401: t.Void(),
      403: t.Void(),
      404: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['Library'],
      summary: 'Get theme videos for an item.',
      operationId: 'GetThemeVideos',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .get('/Items/Counts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ItemsModel.GetItemCountsQuery,
    response: { 200: 'ItemCounts', 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Library'],
      summary: 'Get item counts.',
      operationId: 'GetItemCounts',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .get('/Items/:itemId/PlaybackInfo', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.GetPlaybackInfoParams,
    query: ItemsModel.GetPlaybackInfoQuery,
    response: {
      200: 'PlaybackInfoResponse',
      401: t.Void(),
      403: t.Void(),
      404: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['MediaInfo'],
      summary: 'Gets live playback media info for an item.',
      operationId: 'GetPlaybackInfo',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .post('/Items/:itemId/PlaybackInfo', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.GetPostedPlaybackInfoParams,
    query: ItemsModel.GetPostedPlaybackInfoQuery,
    body: ItemsModel.GetPostedPlaybackInfoBody,
    response: {
      200: 'PlaybackInfoResponse',
      401: t.Void(),
      403: t.Void(),
      404: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['MediaInfo'],
      summary: 'Gets live playback media info for an item.',
      description:
        'For backwards compatibility parameters can be sent via Query or Body, with Query having higher precedence.\nQuery parameters are obsolete.',
      operationId: 'GetPostedPlaybackInfo',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .get('/Items/:itemId/RemoteImages', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.GetRemoteImagesParams,
    query: ItemsModel.GetRemoteImagesQuery,
    response: {
      200: 'RemoteImageResult',
      401: t.Void(),
      403: t.Void(),
      404: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['RemoteImage'],
      summary: 'Gets available remote images for an item.',
      operationId: 'GetRemoteImages',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .post('/Items/:itemId/RemoteImages/Download', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.DownloadRemoteImageParams,
    query: ItemsModel.DownloadRemoteImageQuery,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails', 503: t.Void() },
    detail: {
      tags: ['RemoteImage'],
      summary: 'Downloads a remote image for an item.',
      operationId: 'DownloadRemoteImage',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .get('/Items/:itemId/RemoteImages/Providers', ({ params }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.GetRemoteImageProvidersParams,
    response: {
      200: ItemsModel.GetRemoteImageProvidersResponse200,
      401: t.Void(),
      403: t.Void(),
      404: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['RemoteImage'],
      summary: 'Gets available remote image providers for an item.',
      operationId: 'GetRemoteImageProviders',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .get('/Items/:itemId/RemoteSearch/Subtitles/:subtitleId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.SearchRemoteSubtitlesParams,
    query: ItemsModel.SearchRemoteSubtitlesQuery,
    response: {
      200: ItemsModel.SearchRemoteSubtitlesResponse200,
      401: t.Void(),
      403: t.Void(),
      404: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['Subtitle'],
      summary: 'Search remote subtitles.',
      operationId: 'SearchRemoteSubtitles',
      security: [{ CustomAuthentication: ['SubtitleManagement', 'DefaultAuthorization'] }],
    },
  })
  .post('/Items/:itemId/RemoteSearch/Subtitles/:subtitleId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.DownloadRemoteSubtitlesParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails', 503: t.Void() },
    detail: {
      tags: ['Subtitle'],
      summary: 'Downloads a remote subtitle.',
      operationId: 'DownloadRemoteSubtitles',
      security: [{ CustomAuthentication: ['SubtitleManagement', 'DefaultAuthorization'] }],
    },
  })
  .get('/Items/Suggestions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ItemsModel.GetSuggestionsQuery,
    response: { 200: 'BaseItemDtoQueryResult', 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Suggestion'],
      summary: 'Gets suggestions.',
      operationId: 'GetSuggestions',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .get('/Items/:itemId/Intros', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.GetIntrosParams,
    query: ItemsModel.GetIntrosQuery,
    response: { 200: 'BaseItemDtoQueryResult', 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Library'],
      summary: 'Gets intros to play before the main media item plays.',
      operationId: 'GetIntros',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .get('/Items/:itemId/LocalTrailers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.GetLocalTrailersParams,
    query: ItemsModel.GetLocalTrailersQuery,
    response: {
      200: ItemsModel.GetLocalTrailersResponse200,
      401: t.Void(),
      403: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Library'],
      summary: 'Gets local trailers for an item.',
      operationId: 'GetLocalTrailers',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .get('/Items/:itemId/SpecialFeatures', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.GetSpecialFeaturesParams,
    query: ItemsModel.GetSpecialFeaturesQuery,
    response: {
      200: ItemsModel.GetSpecialFeaturesResponse200,
      401: t.Void(),
      403: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Library'],
      summary: 'Gets special features for an item.',
      operationId: 'GetSpecialFeatures',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .get('/Items/Latest', ({ query }) => { throw new Error('Not implemented') }, {
    query: ItemsModel.GetLatestMediaQuery,
    response: {
      200: ItemsModel.GetLatestMediaResponse200,
      401: t.Void(),
      403: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Library'],
      summary: 'Gets latest media.',
      operationId: 'GetLatestMedia',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .get('/Items/Root', ({ query }) => { throw new Error('Not implemented') }, {
    query: ItemsModel.GetRootFolderQuery,
    response: { 200: 'BaseItemDto', 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Library'],
      summary: "Gets the root folder from a user's library.",
      operationId: 'GetRootFolder',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
