import { Elysia, t } from 'elysia'
import {
  AccessTokenDetailsSchema,
  AlbumSchema,
  AllotmentSchema,
  ArtistSchema,
  AudioSchema,
  AudioAssetDetailsSchema,
  AudioAssetsSchema,
  AudioDataListSchema,
  AudioRenderResultSchema,
  AudioRenderTimelineSchema,
  AudioRenderTimelineSpanSchema,
  AudioRenderTimelineSpanInstrumentGroupSchema,
  AudioRenderTimelineSpanInstrumentGroupStatusSchema,
  AudioRenderTimelineSpanRegionSchema,
  AudioRenderTimelineSpanTempoChangesSchema,
  AudioRendersFilesListSchema,
  AudioRendersListResultsSchema,
  AudioSearchResultsSchema,
  AudioUrlSchema,
  BandsSchema,
  BulkImageSearchRequestSchema,
  BulkImageSearchResultsSchema,
  CatalogCollectionSchema,
  CatalogCollectionDataListSchema,
  CatalogCollectionItemSchema,
  CatalogCollectionItemDataListSchema,
  CatalogCollectionRoleSchema,
  CatalogCollectionRoleAssignmentsSchema,
  CategorySchema,
  CategoryDataListSchema,
  CollectionSchema,
  CollectionCreateRequestSchema,
  CollectionCreateResponseSchema,
  CollectionDataListSchema,
  CollectionItemSchema,
  CollectionItemDataListSchema,
  CollectionItemRequestSchema,
  CollectionUpdateRequestSchema,
  ComputerVisionImageCreateResponseSchema,
  ContributorSchema,
  ContributorProfileSchema,
  ContributorProfileDataListSchema,
  ContributorProfileSocialMediaSchema,
  CookieSchema,
  CreateAudioRenderSchema,
  CreateAudioRendersRequestSchema,
  CreateCatalogCollectionSchema,
  CreateCatalogCollectionItemSchema,
  CreateCatalogCollectionItemsSchema,
  CustomSizeDimensionsSchema,
  DescriptorsSchema,
  DescriptorsListResultSchema,
  DownloadHistorySchema,
  DownloadHistoryDataListSchema,
  DownloadHistoryFormatDetailsSchema,
  DownloadHistoryMediaDetailsSchema,
  DownloadHistoryRevshareDetailsSchema,
  DownloadHistoryUserDetailsSchema,
  EditorialAssetsSchema,
  EditorialCategorySchema,
  EditorialCategoryResultsSchema,
  EditorialContentSchema,
  EditorialContentDataListSchema,
  EditorialCoverItemSchema,
  EditorialImageCategoryResultsSchema,
  EditorialImageContentDataListSchema,
  EditorialImageLivefeedSchema,
  EditorialImageLivefeedListSchema,
  EditorialLivefeedSchema,
  EditorialLivefeedListSchema,
  EditorialSearchResultsSchema,
  EditorialUpdatedContentSchema,
  EditorialUpdatedResultsSchema,
  EditorialVideoAssetsSchema,
  EditorialVideoCategoryResultsSchema,
  EditorialVideoContentSchema,
  EditorialVideoSearchResultsSchema,
  ErrorSchema,
  FeaturedCollectionSchema,
  FeaturedCollectionCoverItemSchema,
  FeaturedCollectionDataListSchema,
  GenreListSchema,
  ISOCountryCodeSchema,
  ImageSchema,
  ImageAssetsSchema,
  ImageCreateRequestSchema,
  ImageCreateResponseSchema,
  ImageDataListSchema,
  ImageSearchResultsSchema,
  ImageSizeDetailsSchema,
  InsightsSchema,
  InstrumentSchema,
  InstrumentListSchema,
  InstrumentsSchema,
  InstrumentsListResultSchema,
  KeywordDataListSchema,
  LanguageSchema,
  LicenseAudioSchema,
  LicenseAudioRequestSchema,
  LicenseAudioResultSchema,
  LicenseAudioResultDataListSchema,
  LicenseEditorialContentSchema,
  LicenseEditorialContentRequestSchema,
  LicenseEditorialContentResultSchema,
  LicenseEditorialContentResultsSchema,
  LicenseEditorialVideoContentSchema,
  LicenseEditorialVideoContentRequestSchema,
  LicenseFormatSchema,
  LicenseImageSchema,
  LicenseImageRequestSchema,
  LicenseImageResultSchema,
  LicenseImageResultDataListSchema,
  LicenseImageVectorSchema,
  LicenseRequestMetadataSchema,
  LicenseSFXSchema,
  LicenseSFXRequestSchema,
  LicenseSFXResultSchema,
  LicenseSFXResultDataListSchema,
  LicenseVideoSchema,
  LicenseVideoRequestSchema,
  LicenseVideoResultSchema,
  LicenseVideoResultDataListSchema,
  ModelSchema,
  ModelReleaseSchema,
  MoodListSchema,
  OauthAccessTokenResponseSchema,
  PreviewSchema,
  PriceSchema,
  RecommendationSchema,
  RecommendationDataListSchema,
  RedownloadImageSchema,
  RedownloadVideoSchema,
  RemoveCatalogCollectionItemSchema,
  RemoveCatalogCollectionItemsSchema,
  SFXSchema,
  SFXAssetDetailsSchema,
  SFXAssetsSchema,
  SFXDataListSchema,
  SFXSearchResultsSchema,
  SearchEntitiesRequestSchema,
  SearchEntitiesResponseSchema,
  SearchImageSchema,
  SfxUrlSchema,
  ShortsLoopsStemsSchema,
  SubscriptionSchema,
  SubscriptionDataListSchema,
  SubscriptionMetadataSchema,
  SuggestionsSchema,
  TestEchoSchema,
  TestValidateSchema,
  TestValidateHeaderSchema,
  TestValidateQuerySchema,
  ThumbnailSchema,
  UpdateCatalogCollectionSchema,
  UpdatedMediaSchema,
  UpdatedMediaDataListSchema,
  UrlSchema,
  UrlsSchema,
  UserDetailsSchema,
  VideoSchema,
  VideoAssetsSchema,
  VideoCollectionItemDataListSchema,
  VideoDataListSchema,
  VideoPreviewUrlSchema,
  VideoSearchResultsSchema,
  VideoSizeDetailsSchema,
} from '../../components/schemas'
import { V2Model } from './model'

export const v2 = new Elysia()
  .model({
    AccessTokenDetails: AccessTokenDetailsSchema,
    Album: AlbumSchema,
    Allotment: AllotmentSchema,
    Artist: ArtistSchema,
    Audio: AudioSchema,
    AudioAssetDetails: AudioAssetDetailsSchema,
    AudioAssets: AudioAssetsSchema,
    AudioDataList: AudioDataListSchema,
    AudioRenderResult: AudioRenderResultSchema,
    AudioRenderTimeline: AudioRenderTimelineSchema,
    AudioRenderTimelineSpan: AudioRenderTimelineSpanSchema,
    AudioRenderTimelineSpanInstrumentGroup: AudioRenderTimelineSpanInstrumentGroupSchema,
    AudioRenderTimelineSpanInstrumentGroupStatus:
      AudioRenderTimelineSpanInstrumentGroupStatusSchema,
    AudioRenderTimelineSpanRegion: AudioRenderTimelineSpanRegionSchema,
    AudioRenderTimelineSpanTempoChanges: AudioRenderTimelineSpanTempoChangesSchema,
    AudioRendersFilesList: AudioRendersFilesListSchema,
    AudioRendersListResults: AudioRendersListResultsSchema,
    AudioSearchResults: AudioSearchResultsSchema,
    AudioUrl: AudioUrlSchema,
    Bands: BandsSchema,
    BulkImageSearchRequest: BulkImageSearchRequestSchema,
    BulkImageSearchResults: BulkImageSearchResultsSchema,
    CatalogCollection: CatalogCollectionSchema,
    CatalogCollectionDataList: CatalogCollectionDataListSchema,
    CatalogCollectionItem: CatalogCollectionItemSchema,
    CatalogCollectionItemDataList: CatalogCollectionItemDataListSchema,
    CatalogCollectionRole: CatalogCollectionRoleSchema,
    CatalogCollectionRoleAssignments: CatalogCollectionRoleAssignmentsSchema,
    Category: CategorySchema,
    CategoryDataList: CategoryDataListSchema,
    Collection: CollectionSchema,
    CollectionCreateRequest: CollectionCreateRequestSchema,
    CollectionCreateResponse: CollectionCreateResponseSchema,
    CollectionDataList: CollectionDataListSchema,
    CollectionItem: CollectionItemSchema,
    CollectionItemDataList: CollectionItemDataListSchema,
    CollectionItemRequest: CollectionItemRequestSchema,
    CollectionUpdateRequest: CollectionUpdateRequestSchema,
    ComputerVisionImageCreateResponse: ComputerVisionImageCreateResponseSchema,
    Contributor: ContributorSchema,
    ContributorProfile: ContributorProfileSchema,
    ContributorProfileDataList: ContributorProfileDataListSchema,
    ContributorProfileSocialMedia: ContributorProfileSocialMediaSchema,
    Cookie: CookieSchema,
    CreateAudioRender: CreateAudioRenderSchema,
    CreateAudioRendersRequest: CreateAudioRendersRequestSchema,
    CreateCatalogCollection: CreateCatalogCollectionSchema,
    CreateCatalogCollectionItem: CreateCatalogCollectionItemSchema,
    CreateCatalogCollectionItems: CreateCatalogCollectionItemsSchema,
    CustomSizeDimensions: CustomSizeDimensionsSchema,
    Descriptors: DescriptorsSchema,
    DescriptorsListResult: DescriptorsListResultSchema,
    DownloadHistory: DownloadHistorySchema,
    DownloadHistoryDataList: DownloadHistoryDataListSchema,
    DownloadHistoryFormatDetails: DownloadHistoryFormatDetailsSchema,
    DownloadHistoryMediaDetails: DownloadHistoryMediaDetailsSchema,
    DownloadHistoryRevshareDetails: DownloadHistoryRevshareDetailsSchema,
    DownloadHistoryUserDetails: DownloadHistoryUserDetailsSchema,
    EditorialAssets: EditorialAssetsSchema,
    EditorialCategory: EditorialCategorySchema,
    EditorialCategoryResults: EditorialCategoryResultsSchema,
    EditorialContent: EditorialContentSchema,
    EditorialContentDataList: EditorialContentDataListSchema,
    EditorialCoverItem: EditorialCoverItemSchema,
    EditorialImageCategoryResults: EditorialImageCategoryResultsSchema,
    EditorialImageContentDataList: EditorialImageContentDataListSchema,
    EditorialImageLivefeed: EditorialImageLivefeedSchema,
    EditorialImageLivefeedList: EditorialImageLivefeedListSchema,
    EditorialLivefeed: EditorialLivefeedSchema,
    EditorialLivefeedList: EditorialLivefeedListSchema,
    EditorialSearchResults: EditorialSearchResultsSchema,
    EditorialUpdatedContent: EditorialUpdatedContentSchema,
    EditorialUpdatedResults: EditorialUpdatedResultsSchema,
    EditorialVideoAssets: EditorialVideoAssetsSchema,
    EditorialVideoCategoryResults: EditorialVideoCategoryResultsSchema,
    EditorialVideoContent: EditorialVideoContentSchema,
    EditorialVideoSearchResults: EditorialVideoSearchResultsSchema,
    Error: ErrorSchema,
    FeaturedCollection: FeaturedCollectionSchema,
    FeaturedCollectionCoverItem: FeaturedCollectionCoverItemSchema,
    FeaturedCollectionDataList: FeaturedCollectionDataListSchema,
    GenreList: GenreListSchema,
    ISOCountryCode: ISOCountryCodeSchema,
    Image: ImageSchema,
    ImageAssets: ImageAssetsSchema,
    ImageCreateRequest: ImageCreateRequestSchema,
    ImageCreateResponse: ImageCreateResponseSchema,
    ImageDataList: ImageDataListSchema,
    ImageSearchResults: ImageSearchResultsSchema,
    ImageSizeDetails: ImageSizeDetailsSchema,
    Insights: InsightsSchema,
    Instrument: InstrumentSchema,
    InstrumentList: InstrumentListSchema,
    Instruments: InstrumentsSchema,
    InstrumentsListResult: InstrumentsListResultSchema,
    KeywordDataList: KeywordDataListSchema,
    Language: LanguageSchema,
    LicenseAudio: LicenseAudioSchema,
    LicenseAudioRequest: LicenseAudioRequestSchema,
    LicenseAudioResult: LicenseAudioResultSchema,
    LicenseAudioResultDataList: LicenseAudioResultDataListSchema,
    LicenseEditorialContent: LicenseEditorialContentSchema,
    LicenseEditorialContentRequest: LicenseEditorialContentRequestSchema,
    LicenseEditorialContentResult: LicenseEditorialContentResultSchema,
    LicenseEditorialContentResults: LicenseEditorialContentResultsSchema,
    LicenseEditorialVideoContent: LicenseEditorialVideoContentSchema,
    LicenseEditorialVideoContentRequest: LicenseEditorialVideoContentRequestSchema,
    LicenseFormat: LicenseFormatSchema,
    LicenseImage: LicenseImageSchema,
    LicenseImageRequest: LicenseImageRequestSchema,
    LicenseImageResult: LicenseImageResultSchema,
    LicenseImageResultDataList: LicenseImageResultDataListSchema,
    LicenseImageVector: LicenseImageVectorSchema,
    LicenseRequestMetadata: LicenseRequestMetadataSchema,
    LicenseSFX: LicenseSFXSchema,
    LicenseSFXRequest: LicenseSFXRequestSchema,
    LicenseSFXResult: LicenseSFXResultSchema,
    LicenseSFXResultDataList: LicenseSFXResultDataListSchema,
    LicenseVideo: LicenseVideoSchema,
    LicenseVideoRequest: LicenseVideoRequestSchema,
    LicenseVideoResult: LicenseVideoResultSchema,
    LicenseVideoResultDataList: LicenseVideoResultDataListSchema,
    Model: ModelSchema,
    ModelRelease: ModelReleaseSchema,
    MoodList: MoodListSchema,
    OauthAccessTokenResponse: OauthAccessTokenResponseSchema,
    Preview: PreviewSchema,
    Price: PriceSchema,
    Recommendation: RecommendationSchema,
    RecommendationDataList: RecommendationDataListSchema,
    RedownloadImage: RedownloadImageSchema,
    RedownloadVideo: RedownloadVideoSchema,
    RemoveCatalogCollectionItem: RemoveCatalogCollectionItemSchema,
    RemoveCatalogCollectionItems: RemoveCatalogCollectionItemsSchema,
    SFX: SFXSchema,
    SFXAssetDetails: SFXAssetDetailsSchema,
    SFXAssets: SFXAssetsSchema,
    SFXDataList: SFXDataListSchema,
    SFXSearchResults: SFXSearchResultsSchema,
    SearchEntitiesRequest: SearchEntitiesRequestSchema,
    SearchEntitiesResponse: SearchEntitiesResponseSchema,
    SearchImage: SearchImageSchema,
    SfxUrl: SfxUrlSchema,
    ShortsLoopsStems: ShortsLoopsStemsSchema,
    Subscription: SubscriptionSchema,
    SubscriptionDataList: SubscriptionDataListSchema,
    SubscriptionMetadata: SubscriptionMetadataSchema,
    Suggestions: SuggestionsSchema,
    TestEcho: TestEchoSchema,
    TestValidate: TestValidateSchema,
    TestValidateHeader: TestValidateHeaderSchema,
    TestValidateQuery: TestValidateQuerySchema,
    Thumbnail: ThumbnailSchema,
    UpdateCatalogCollection: UpdateCatalogCollectionSchema,
    UpdatedMedia: UpdatedMediaSchema,
    UpdatedMediaDataList: UpdatedMediaDataListSchema,
    Url: UrlSchema,
    Urls: UrlsSchema,
    UserDetails: UserDetailsSchema,
    Video: VideoSchema,
    VideoAssets: VideoAssetsSchema,
    VideoCollectionItemDataList: VideoCollectionItemDataListSchema,
    VideoDataList: VideoDataListSchema,
    VideoPreviewUrl: VideoPreviewUrlSchema,
    VideoSearchResults: VideoSearchResultsSchema,
    VideoSizeDetails: VideoSizeDetailsSchema,
  })
  .get('/v2/ai/audio/descriptors', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.listCustomDescriptorsQuery,
    response: {
      200: 'DescriptorsListResult',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['custom_music'],
      summary: 'List computer audio descriptors',
      description:
        'This endpoint lists the descriptors that you can use in the audio regions in an audio render.',
      operationId: 'listCustomDescriptors',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/ai/audio/instruments', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.listCustomInstrumentsQuery,
    response: { 200: 'InstrumentsListResult', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['custom_music'],
      summary: 'List computer audio instruments',
      description:
        'This endpoint lists the instruments that you can include in computer audio. If you specify more than one search parameter, the API uses an AND condition.',
      operationId: 'listCustomInstruments',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/ai/audio/renders', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.fetchRendersQuery,
    response: {
      200: 'AudioRendersListResults',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['custom_music'],
      summary: 'Get details about audio renders',
      description:
        'This endpoint shows the status of one or more audio renders, including download links for completed audio.',
      operationId: 'fetchRenders',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .post('/v2/ai/audio/renders', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateAudioRendersRequest',
    response: { 200: 'AudioRendersListResults', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['custom_music'],
      summary: 'Create rendered audio',
      description:
        'This endpoint creates rendered audio from timeline data. It returns a render ID that you can use to download the finished audio when it is ready. The render ID is valid for up to 48 hours.',
      operationId: 'createAudioRenders',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/audio', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getTrackListQuery,
    response: { 200: 'AudioDataList', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['audio'],
      summary: 'List audio tracks',
      description:
        'This endpoint lists information about one or more audio tracks, including the description and publication date.',
      operationId: 'getTrackList',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/audio/collections', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getTrackCollectionListQuery,
    response: { 200: 'CollectionDataList', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['audio'],
      summary: 'List audio collections',
      description:
        'This endpoint lists your collections of audio tracks and their basic attributes.',
      operationId: 'getTrackCollectionList',
      security: [{ customer_accessCode: ['collections.view'] }],
    },
  })
  .post('/v2/audio/collections', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CollectionCreateRequest',
    response: { 201: 'CollectionCreateResponse', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['audio'],
      summary: 'Create audio collections',
      description:
        'This endpoint creates one or more collections (soundboxes). To add tracks, use `POST /v2/audio/collections/{id}/items`.',
      operationId: 'createTrackCollection',
      security: [{ customer_accessCode: ['collections.edit'] }],
    },
  })
  .get('/v2/audio/collections/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getTrackCollectionParams,
    query: V2Model.getTrackCollectionQuery,
    response: { 200: 'Collection', 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['audio'],
      summary: 'Get the details of audio collections',
      description:
        'This endpoint gets more detailed information about a collection, including the number of items in it and when it was last updated. To get the tracks in collections, use `GET /v2/audio/collections/{id}/items`.',
      operationId: 'getTrackCollection',
      security: [{ customer_accessCode: ['collections.view'] }],
    },
  })
  .post('/v2/audio/collections/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.renameTrackCollectionParams,
    body: 'CollectionUpdateRequest',
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['audio'],
      summary: 'Rename audio collections',
      description: 'This endpoint sets a new name for a collection.',
      operationId: 'renameTrackCollection',
      security: [{ customer_accessCode: ['collections.edit'] }],
    },
  })
  .delete('/v2/audio/collections/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteTrackCollectionParams,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['audio'],
      summary: 'Delete audio collections',
      description: 'This endpoint deletes a collection.',
      operationId: 'deleteTrackCollection',
      security: [{ customer_accessCode: ['collections.edit'] }],
    },
  })
  .get('/v2/audio/collections/:id/items', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getTrackCollectionItemsParams,
    query: V2Model.getTrackCollectionItemsQuery,
    response: {
      200: 'CollectionItemDataList',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['audio'],
      summary: 'Get the contents of audio collections',
      description:
        'This endpoint lists the IDs of tracks in a collection and the date that each was added.',
      operationId: 'getTrackCollectionItems',
      security: [{ customer_accessCode: ['collections.view'] }],
    },
  })
  .post('/v2/audio/collections/:id/items', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.addTrackCollectionItemsParams,
    body: 'CollectionItemRequest',
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['audio'],
      summary: 'Add audio tracks to collections',
      description: 'This endpoint adds one or more tracks to a collection by track IDs.',
      operationId: 'addTrackCollectionItems',
      security: [{ customer_accessCode: ['collections.edit'] }],
    },
  })
  .delete('/v2/audio/collections/:id/items', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteTrackCollectionItemsParams,
    query: V2Model.deleteTrackCollectionItemsQuery,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['audio'],
      summary: 'Remove audio tracks from collections',
      description: 'This endpoint removes one or more tracks from a collection.',
      operationId: 'deleteTrackCollectionItems',
      security: [{ customer_accessCode: ['collections.edit'] }],
    },
  })
  .get('/v2/audio/genres', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.listGenresQuery,
    response: { 200: 'GenreList' },
    detail: {
      tags: ['audio'],
      summary: 'List audio genres',
      description: 'This endpoint returns a list of all audio genres.',
      operationId: 'listGenres',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/audio/instruments', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.listInstrumentsQuery,
    response: { 200: 'InstrumentList' },
    detail: {
      tags: ['audio'],
      summary: 'List audio instruments',
      description: 'This endpoint returns a list of all audio instruments.',
      operationId: 'listInstruments',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/audio/licenses', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getTrackLicenseListQuery,
    response: { 200: 'DownloadHistoryDataList', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['audio'],
      summary: 'List audio licenses',
      description:
        'This endpoint lists existing licenses. You can filter the results according to the track ID to see if you have an existing license for a specific track.',
      operationId: 'getTrackLicenseList',
      security: [{ customer_accessCode: ['licenses.view'] }],
    },
  })
  .post('/v2/audio/licenses', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.licenseTrackQuery,
    body: 'LicenseAudioRequest',
    response: { 200: 'LicenseAudioResultDataList', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['audio'],
      summary: 'License audio tracks',
      description:
        'This endpoint gets licenses for one or more tracks. The download links in the response are valid for 8 hours.',
      operationId: 'licenseTrack',
      security: [{ customer_accessCode: ['licenses.create'] }],
    },
  })
  .post('/v2/audio/licenses/:id/downloads', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.downloadTracksParams,
    response: { 200: 'AudioUrl', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['audio'],
      summary: 'Download audio tracks',
      description:
        'This endpoint redownloads tracks that you have already received a license for. The download links in the response are valid for 8 hours.',
      operationId: 'downloadTracks',
      security: [{ customer_accessCode: ['licenses.view'] }],
    },
  })
  .get('/v2/audio/moods', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.listMoodsQuery,
    response: { 200: 'MoodList' },
    detail: {
      tags: ['audio'],
      summary: 'List audio moods',
      description: 'This endpoint returns a list of all audio moods.',
      operationId: 'listMoods',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/audio/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.searchTracksQuery,
    response: { 200: 'AudioSearchResults', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['audio'],
      summary: 'Search for tracks',
      description:
        'This endpoint searches for tracks. If you specify more than one search parameter, the API uses an AND condition. Array parameters can be specified multiple times; in this case, the API uses an AND or an OR condition with those values, depending on the parameter.',
      operationId: 'searchTracks',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/audio/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getTrackParams,
    query: V2Model.getTrackQuery,
    response: { 200: 'Audio', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['audio'],
      summary: 'Get details about audio tracks',
      description:
        'This endpoint shows information about a track, including its genres, instruments, and other attributes.',
      operationId: 'getTrack',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .post('/v2/bulk_search/images', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.bulkSearchImagesQuery,
    body: 'BulkImageSearchRequest',
    response: { 200: 'BulkImageSearchResults', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['images'],
      summary: 'Run multiple image searches',
      description:
        'This endpoint runs up to 5 image searches in a single request and returns up to 20 results per search. You can provide global search parameters in the query parameters and override them for each search in the body parameter. The query and body parameters are the same as in the `GET /v2/images/search` endpoint.',
      operationId: 'bulkSearchImages',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/catalog/collections', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getCollectionsQuery,
    response: { 200: 'CatalogCollectionDataList', 400: t.Void() },
    detail: {
      tags: ['catalog'],
      summary: 'List catalog collections',
      description: 'This endpoint returns a list of catalog collections.',
      operationId: 'getCollections',
      security: [{ customer_accessCode: ['collections.view'] }],
    },
  })
  .post('/v2/catalog/collections', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateCatalogCollection',
    response: { 201: 'CatalogCollection' },
    detail: {
      tags: ['catalog'],
      summary: 'Create catalog collections',
      description:
        'This endpoint creates a catalog collection and optionally adds assets. To add assets to the collection later, use `PATCH /v2/catalog/collections/{collection_id}/items`.',
      operationId: 'createCollection',
      security: [{ customer_accessCode: ['collections.view', 'collections.edit'] }],
    },
  })
  .delete('/v2/catalog/collections/:collection_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteCollectionParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['catalog'],
      summary: 'Delete catalog collections',
      description:
        "This endpoint deletes a catalog collection. It does not remove the assets from the user's account's catalog.",
      operationId: 'deleteCollection',
      security: [{ customer_accessCode: ['collections.edit'] }],
    },
  })
  .patch('/v2/catalog/collections/:collection_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updateCollectionParams,
    body: 'UpdateCatalogCollection',
    response: { 200: 'CatalogCollection' },
    detail: {
      tags: ['catalog'],
      summary: 'Update collection metadata',
      description: 'This endpoint updates the metadata of a catalog collection.',
      operationId: 'updateCollection',
      security: [{ customer_accessCode: ['collections.view', 'collections.edit'] }],
    },
  })
  .post('/v2/catalog/collections/:collection_id/items', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.addToCollectionParams,
    body: 'CreateCatalogCollectionItems',
    response: { 200: 'CatalogCollection' },
    detail: {
      tags: ['catalog'],
      summary: 'Add items to catalog collections',
      description:
        "This endpoint adds assets to a catalog collection. It also automatically adds the assets to the user's account's catalog.",
      operationId: 'addToCollection',
      security: [{ customer_accessCode: ['collections.view', 'collections.edit'] }],
    },
  })
  .delete('/v2/catalog/collections/:collection_id/items', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteFromCollectionParams,
    body: 'RemoveCatalogCollectionItems',
    response: { 200: 'CatalogCollection' },
    detail: {
      tags: ['catalog'],
      summary: 'Remove items from catalog collection',
      description:
        "This endpoint removes assets from a catalog collection. It does not remove the assets from the user's account's catalog.",
      operationId: 'deleteFromCollection',
      security: [{ customer_accessCode: ['collections.view', 'collections.edit'] }],
    },
  })
  .get('/v2/catalog/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.searchCatalogQuery,
    response: { 200: 'CatalogCollectionItemDataList', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['catalog'],
      summary: 'Search catalogs for assets',
      description:
        "This endpoint searches for assets in the account's catalog. If you specify more than one search parameter, the API uses an AND condition. Array parameters can be specified multiple times; in this case, the API uses an AND or an OR condition with those values, depending on the parameter. You can also filter search terms out in the `query` parameter by prefixing the term with NOT.",
      operationId: 'searchCatalog',
      security: [{ customer_accessCode: ['collections.view'] }],
    },
  })
  .get('/v2/contributors', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getContributorListQuery,
    response: { 200: 'ContributorProfileDataList', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['contributors'],
      summary: 'Get details about multiple contributors',
      description:
        'This endpoint lists information about one or more contributors, including contributor type, equipment they use and other attributes.',
      operationId: 'getContributorList',
      security: [{ customer_accessCode: [] }, { basic: [] }],
    },
  })
  .get('/v2/contributors/:contributor_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getContributorParams,
    response: { 200: 'ContributorProfile', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['contributors'],
      summary: 'Get details about a single contributor',
      description:
        'This endpoint shows information about a single contributor, including contributor type, equipment they use, and other attributes.',
      operationId: 'getContributor',
      security: [{ customer_accessCode: [] }, { basic: [] }],
    },
  })
  .get('/v2/contributors/:contributor_id/collections', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getContributorCollectionsListParams,
    query: V2Model.getContributorCollectionsListQuery,
    response: {
      200: 'CollectionDataList',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['contributors'],
      summary: "List contributors' collections",
      description: 'This endpoint lists collections based on contributor ID.',
      operationId: 'getContributorCollectionsList',
      security: [{ customer_accessCode: [] }, { basic: [] }],
    },
  })
  .get('/v2/contributors/:contributor_id/collections/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getContributorCollectionsParams,
    response: { 200: 'Collection', 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['contributors'],
      summary: "Get details about contributors' collections",
      description:
        "This endpoint gets more detailed information about a contributor's collection, including its cover image, timestamps for its creation, and most recent update. To get the items in collections, use GET /v2/contributors/{contributor_id}/collections/{id}/items.",
      operationId: 'getContributorCollections',
      security: [{ customer_accessCode: [] }, { basic: [] }],
    },
  })
  .get('/v2/contributors/:contributor_id/collections/:id/items', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getContributorCollectionItemsParams,
    query: V2Model.getContributorCollectionItemsQuery,
    response: {
      200: 'CollectionItemDataList',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['contributors'],
      summary: "Get the items in contributors' collections",
      description:
        "This endpoint lists the IDs of items in a contributor's collection and the date that each was added.",
      operationId: 'getContributorCollectionItems',
      security: [{ customer_accessCode: [] }, { basic: [] }],
    },
  })
  .post('/v2/cv/images', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ImageCreateRequest',
    response: {
      201: 'ComputerVisionImageCreateResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      413: t.Void(),
      415: t.Void(),
    },
    detail: {
      tags: ['computer_vision'],
      summary: 'Upload images',
      description:
        'This endpoint uploads an image for reverse image or video search. Images must be in JPEG or PNG format. To get the search results, pass the upload ID that this endpoint returns to the GET /v2/cv/similar/images or GET /v2/cv/similar/videos endpoints. Contact us for access to this endpoint.',
      operationId: 'uploadImage',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/cv/keywords', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getKeywordsQuery,
    response: {
      200: 'KeywordDataList',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      415: t.Void(),
    },
    detail: {
      tags: ['computer_vision'],
      summary: 'List suggested keywords',
      description:
        'This endpoint returns a list of suggested keywords for a media item that you specify or upload.',
      operationId: 'getKeywords',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/cv/similar/images', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getSimilarImagesQuery,
    response: { 200: 'ImageSearchResults', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['computer_vision'],
      summary: 'List similar images',
      description:
        'This endpoint returns images that are visually similar to an image that you specify or upload.',
      operationId: 'getSimilarImages',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/cv/similar/videos', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getSimilarVideosQuery,
    response: { 200: 'VideoSearchResults', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['computer_vision'],
      summary: 'List similar videos',
      description:
        'This endpoint returns videos that are visually similar to an image that you specify or upload.',
      operationId: 'getSimilarVideos',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/editorial/categories', () => { throw new Error('Not implemented') }, {
    response: { 200: 'EditorialCategoryResults', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['editorial_images'],
      summary: '(Deprecated) List editorial categories',
      description:
        'Deprecated; use `GET /v2/editorial/images/categories` instead. This endpoint lists the categories that editorial images can belong to, which are separate from the categories that other types of assets can belong to.',
      operationId: 'getEditorialCategories',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/editorial/images/categories', () => { throw new Error('Not implemented') }, {
    response: { 200: 'EditorialImageCategoryResults', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['editorial_images'],
      summary: 'List editorial categories',
      description:
        'This endpoint lists the categories that editorial images can belong to, which are separate from the categories that other types of assets can belong to.',
      operationId: 'listEditorialImageCategories',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/editorial/images/licenses', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getEditorialImageLicenseListQuery,
    response: { 200: 'DownloadHistoryDataList', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['editorial_images'],
      summary: 'List editorial image licenses',
      description: 'This endpoint lists existing editorial image licenses.',
      operationId: 'getEditorialImageLicenseList',
      security: [{ customer_accessCode: ['licenses.view'] }],
    },
  })
  .post('/v2/editorial/images/licenses', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LicenseEditorialContentRequest',
    response: {
      200: 'LicenseEditorialContentResults',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      406: t.Void(),
    },
    detail: {
      tags: ['editorial_images'],
      summary: 'License editorial content',
      description:
        'This endpoint gets licenses for one or more editorial images. You must specify the country and one or more editorial images to license. The download links in the response are valid for 8 hours.',
      operationId: 'licenseEditorialImages',
      security: [{ customer_accessCode: ['licenses.create', 'purchases.view'] }],
    },
  })
  .get('/v2/editorial/images/livefeeds', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getEditorialImageLivefeedListQuery,
    response: {
      200: 'EditorialImageLivefeedList',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['editorial_images'],
      summary: 'Get editorial livefeed list',
      operationId: 'getEditorialImageLivefeedList',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/editorial/images/livefeeds/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getEditorialImageLivefeedParams,
    query: V2Model.getEditorialImageLivefeedQuery,
    response: {
      200: 'EditorialImageLivefeed',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['editorial_images'],
      summary: 'Get editorial livefeed',
      operationId: 'getEditorialImageLivefeed',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/editorial/images/livefeeds/:id/items', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getEditorialImageLivefeedItemsParams,
    query: V2Model.getEditorialImageLivefeedItemsQuery,
    response: {
      200: 'EditorialImageContentDataList',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['editorial_images'],
      summary: 'Get editorial livefeed items',
      operationId: 'getEditorialImageLivefeedItems',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/editorial/images/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.searchEditorialImagesQuery,
    response: {
      200: 'EditorialSearchResults',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      406: t.Void(),
    },
    detail: {
      tags: ['editorial_images'],
      summary: 'Search editorial images',
      description:
        'This endpoint searches for editorial images. If you specify more than one search parameter, the API uses an AND condition. For example, if you set the `category` parameter to "Alone,Performing" and also specify a `query` parameter, the results include only images that match the query and are in both the Alone and Performing categories. You can also filter search terms out in the `query` parameter by prefixing the term with NOT.',
      operationId: 'searchEditorialImages',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/editorial/images/updated', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getUpdatedEditorialImagesQuery,
    response: {
      200: 'EditorialUpdatedResults',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      406: t.Void(),
    },
    detail: {
      tags: ['editorial_images'],
      summary: 'List updated content',
      description:
        'This endpoint lists editorial images that have been updated in the specified time period to update content management systems (CMS) or digital asset management (DAM) systems. In most cases, use the date_updated_start and date_updated_end parameters to specify a range updates based on when the updates happened. You can also use the date_taken_start and date_taken_end parameters to specify a range of updates based on when the image was taken.',
      operationId: 'getUpdatedEditorialImages',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/editorial/images/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getEditorialImageParams,
    query: V2Model.getEditorialImageQuery,
    response: {
      200: 'EditorialContent',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['editorial_images'],
      summary: 'Get editorial content details',
      description:
        'This endpoint shows information about an editorial image, including a URL to a preview image and the sizes that it is available in.',
      operationId: 'getEditorialImage',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .post('/v2/editorial/licenses', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LicenseEditorialContentRequest',
    response: {
      200: 'LicenseEditorialContentResults',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      406: t.Void(),
    },
    detail: {
      tags: ['editorial_images'],
      summary: '(Deprecated) License editorial content',
      description:
        'Deprecated; use `POST /v2/editorial/images/licenses` instead to get licenses for one or more editorial images. You must specify the country and one or more editorial images to license. The download links in the response are valid for 8 hours.',
      operationId: 'licenseEditorialImage',
      security: [{ customer_accessCode: ['licenses.create'] }],
    },
  })
  .get('/v2/editorial/livefeeds', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getEditorialLivefeedListQuery,
    response: {
      200: 'EditorialLivefeedList',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      406: t.Void(),
    },
    detail: {
      tags: ['editorial_images'],
      summary: '(Deprecated) Get editorial livefeed list',
      description:
        'Deprecated; use `GET /v2/editorial/images/livefeeds` instead to get a list of editorial livefeeds.',
      operationId: 'getEditorialLivefeedList',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/editorial/livefeeds/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getEditorialLivefeedParams,
    query: V2Model.getEditorialLivefeedQuery,
    response: {
      200: 'EditorialLivefeed',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      406: t.Void(),
    },
    detail: {
      tags: ['editorial_images'],
      summary: '(Deprecated) Get editorial livefeed',
      description:
        'Deprecated: use `GET /v2/editorial/images/livefeeds/{id}` instead to get an editorial livefeed.',
      operationId: 'getEditorialLivefeed',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/editorial/livefeeds/:id/items', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getEditorialLivefeedItemsParams,
    query: V2Model.getEditorialLivefeedItemsQuery,
    response: {
      200: 'EditorialContentDataList',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      406: t.Void(),
    },
    detail: {
      tags: ['editorial_images'],
      summary: '(Deprecated) Get editorial livefeed items',
      description:
        'Deprecated; use `GET /v2/editorial/images/livefeeds/{id}/items` instead to get editorial livefeed items.',
      operationId: 'getEditorialLivefeedItems',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/editorial/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.searchEditorialQuery,
    response: {
      200: 'EditorialSearchResults',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      406: t.Void(),
    },
    detail: {
      tags: ['editorial_images'],
      summary: '(Deprecated) Search editorial content',
      description:
        'Deprecated; use `GET /v2/editorial/images/search` instead to search for editorial images.',
      operationId: 'searchEditorial',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/editorial/updated', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getUpdatedEditorialImageQuery,
    response: {
      200: 'EditorialUpdatedResults',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      406: t.Void(),
    },
    detail: {
      tags: ['editorial_images'],
      summary: '(Deprecated) List updated content',
      description:
        'Deprecated; use `GET /v2/editorial/images/updated` instead to get recently updated items.',
      operationId: 'getUpdatedEditorialImage',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/editorial/videos/categories', () => { throw new Error('Not implemented') }, {
    response: { 200: 'EditorialVideoCategoryResults', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['editorial_video'],
      summary: 'List editorial video categories',
      description:
        'This endpoint lists the categories that editorial videos can belong to, which are separate from the categories that other types of assets can belong to.',
      operationId: 'listEditorialVideoCategories',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/editorial/videos/licenses', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getEditorialVideoLicenseListQuery,
    response: { 200: 'DownloadHistoryDataList', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['editorial_video'],
      summary: 'List editorial video licenses',
      description: 'This endpoint lists existing editorial video licenses.',
      operationId: 'getEditorialVideoLicenseList',
      security: [{ customer_accessCode: ['licenses.view'] }],
    },
  })
  .post('/v2/editorial/videos/licenses', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LicenseEditorialVideoContentRequest',
    response: {
      200: 'LicenseEditorialContentResults',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['editorial_video'],
      summary: 'License editorial video content',
      description:
        'This endpoint gets licenses for one or more editorial videos. You must specify the country and one or more editorial videos to license. The download links in the response are valid for 8 hours.',
      operationId: 'licenseEditorialVideo',
      security: [{ customer_accessCode: ['licenses.create', 'purchases.view'] }],
    },
  })
  .get('/v2/editorial/videos/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.searchEditorialVideosQuery,
    response: {
      200: 'EditorialVideoSearchResults',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      406: t.Void(),
    },
    detail: {
      tags: ['editorial_video'],
      summary: 'Search editorial video content',
      description:
        'This endpoint searches for editorial videos. If you specify more than one search parameter, the API uses an AND condition. For example, if you set the `category` parameter to "Alone,Performing" and also specify a `query` parameter, the results include only videos that match the query and are in both the Alone and Performing categories.  You can also filter search terms out in the `query` parameter by prefixing the term with NOT.',
      operationId: 'searchEditorialVideos',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/editorial/videos/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getEditorialVideoParams,
    query: V2Model.getEditorialVideoQuery,
    response: {
      200: 'EditorialVideoContent',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      406: t.Void(),
    },
    detail: {
      tags: ['editorial_video'],
      summary: 'Get editorial video content details',
      description:
        'This endpoint shows information about an editorial image, including a URL to a preview image and the sizes that it is available in.',
      operationId: 'getEditorialVideo',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/editorial/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getV2EditorialByIdParams,
    query: V2Model.getV2EditorialByIdQuery,
    response: {
      200: 'EditorialContent',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['editorial_images'],
      summary: '(Deprecated) Get editorial content details',
      description:
        'Deprecated; use `GET /v2/editorial/images/{id}` instead to show information about an editorial image, including a URL to a preview image and the sizes that it is available in.',
      operationId: 'getV2EditorialById',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/images', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getImageListQuery,
    response: { 200: 'ImageDataList', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['images'],
      summary: 'List images',
      description:
        'This endpoint lists information about one or more images, including the available sizes.',
      operationId: 'getImageList',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .post('/v2/images', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ImageCreateRequest',
    response: {
      201: 'ImageCreateResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      413: t.Void(),
    },
    detail: {
      tags: ['computer_vision'],
      summary: 'Upload ephemeral images',
      description:
        'Deprecated; use `POST /v2/cv/images` instead. This endpoint uploads an image for reverse image search. The image must be in JPEG or PNG format. To get the search results, pass the ID that this endpoint returns to the `GET /v2/images/{id}/similar` endpoint.',
      operationId: 'uploadEphemeralImage',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/images/categories', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.listImageCategoriesQuery,
    response: { 200: 'CategoryDataList', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['images'],
      summary: 'List image categories',
      description:
        'This endpoint lists the categories (Shutterstock-assigned genres) that images can belong to.',
      operationId: 'listImageCategories',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/images/collections', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getImageCollectionListQuery,
    response: { 200: 'CollectionDataList', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['images'],
      summary: 'List image collections',
      description: 'This endpoint lists your collections of images and their basic attributes.',
      operationId: 'getImageCollectionList',
      security: [{ customer_accessCode: ['collections.view'] }],
    },
  })
  .post('/v2/images/collections', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CollectionCreateRequest',
    response: { 201: 'CollectionCreateResponse', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['images'],
      summary: 'Create image collections',
      description:
        'This endpoint creates one or more image collections (lightboxes). To add images to the collections, use `POST /v2/images/collections/{id}/items`.',
      operationId: 'createImageCollection',
      security: [{ customer_accessCode: ['collections.edit'] }],
    },
  })
  .get('/v2/images/collections/featured', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getFeaturedImageCollectionListQuery,
    response: { 200: 'FeaturedCollectionDataList', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['images'],
      summary: 'List featured image collections',
      description:
        'This endpoint lists featured collections of specific types and a name and cover image for each collection.',
      operationId: 'getFeaturedImageCollectionList',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/images/collections/featured/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getFeaturedImageCollectionParams,
    query: V2Model.getFeaturedImageCollectionQuery,
    response: {
      200: 'FeaturedCollection',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['images'],
      summary: 'Get the details of featured image collections',
      description:
        'This endpoint gets more detailed information about a featured collection, including its cover image and timestamps for its creation and most recent update. To get the images, use `GET /v2/images/collections/featured/{id}/items`.',
      operationId: 'getFeaturedImageCollection',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/images/collections/featured/:id/items', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getFeaturedImageCollectionItemsParams,
    query: V2Model.getFeaturedImageCollectionItemsQuery,
    response: {
      200: 'CollectionItemDataList',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['images'],
      summary: 'Get the contents of featured image collections',
      description:
        'This endpoint lists the IDs of images in a featured collection and the date that each was added.',
      operationId: 'getFeaturedImageCollectionItems',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/images/collections/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getImageCollectionParams,
    query: V2Model.getImageCollectionQuery,
    response: { 200: 'Collection', 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['images'],
      summary: 'Get the details of image collections',
      description:
        'This endpoint gets more detailed information about a collection, including its cover image and timestamps for its creation and most recent update. To get the images in collections, use `GET /v2/images/collections/{id}/items`.',
      operationId: 'getImageCollection',
      security: [{ customer_accessCode: ['collections.view'] }],
    },
  })
  .post('/v2/images/collections/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.renameImageCollectionParams,
    body: 'CollectionUpdateRequest',
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['images'],
      summary: 'Rename image collections',
      description: 'This endpoint sets a new name for an image collection.',
      operationId: 'renameImageCollection',
      security: [{ customer_accessCode: ['collections.edit'] }],
    },
  })
  .delete('/v2/images/collections/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteImageCollectionParams,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['images'],
      summary: 'Delete image collections',
      description: 'This endpoint deletes an image collection.',
      operationId: 'deleteImageCollection',
      security: [{ customer_accessCode: ['collections.edit'] }],
    },
  })
  .get('/v2/images/collections/:id/items', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getImageCollectionItemsParams,
    query: V2Model.getImageCollectionItemsQuery,
    response: {
      200: 'CollectionItemDataList',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['images'],
      summary: 'Get the contents of image collections',
      description:
        'This endpoint lists the IDs of images in a collection and the date that each was added.',
      operationId: 'getImageCollectionItems',
      security: [{ customer_accessCode: ['collections.view'] }],
    },
  })
  .post('/v2/images/collections/:id/items', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.addImageCollectionItemsParams,
    body: 'CollectionItemRequest',
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['images'],
      summary: 'Add images to collections',
      description: 'This endpoint adds one or more images to a collection by image IDs.',
      operationId: 'addImageCollectionItems',
      security: [{ customer_accessCode: ['collections.edit'] }],
    },
  })
  .delete('/v2/images/collections/:id/items', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteImageCollectionItemsParams,
    query: V2Model.deleteImageCollectionItemsQuery,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['images'],
      summary: 'Remove images from collections',
      description: 'This endpoint removes one or more images from a collection.',
      operationId: 'deleteImageCollectionItems',
      security: [{ customer_accessCode: ['collections.edit'] }],
    },
  })
  .get('/v2/images/licenses', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getImageLicenseListQuery,
    response: { 200: 'DownloadHistoryDataList', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['images'],
      summary: 'List image licenses',
      description: 'This endpoint lists existing licenses.',
      operationId: 'getImageLicenseList',
      security: [{ customer_accessCode: ['licenses.view'] }],
    },
  })
  .post('/v2/images/licenses', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.licenseImagesQuery,
    body: 'LicenseImageRequest',
    response: { 200: 'LicenseImageResultDataList', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['images'],
      summary: 'License images',
      description:
        'This endpoint gets licenses for one or more images. You must specify the image IDs in the body parameter and other details like the format, size, and subscription ID either in the query parameter or with each image ID in the body parameter. Values in the body parameter override values in the query parameters. The download links in the response are valid for 8 hours.',
      operationId: 'licenseImages',
      security: [{ customer_accessCode: ['licenses.create', 'purchases.view'] }],
    },
  })
  .post('/v2/images/licenses/:id/downloads', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.downloadImageParams,
    body: 'RedownloadImage',
    response: { 200: 'Url', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['images'],
      summary: 'Download images',
      description:
        'This endpoint redownloads images that you have already received a license for. The download links in the response are valid for 8 hours.',
      operationId: 'downloadImage',
      security: [{ customer_accessCode: ['licenses.view'] }],
    },
  })
  .get('/v2/images/recommendations', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getImageRecommendationsQuery,
    response: { 200: 'RecommendationDataList', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['images'],
      summary: 'List recommended images',
      description:
        'This endpoint returns images that customers put in the same collection as the specified image IDs.',
      operationId: 'getImageRecommendations',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/images/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.searchImagesQuery,
    response: { 200: 'ImageSearchResults', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['images'],
      summary: 'Search for images',
      description:
        'This endpoint searches for images. If you specify more than one search parameter, the API uses an AND condition. Array parameters can be specified multiple times; in this case, the API uses an AND or an OR condition with those values, depending on the parameter. You can also filter search terms out in the `query` parameter by prefixing the term with NOT. Free API accounts show results only from a limited library of media, not the full Shutterstock media library. Also, the number of search fields they can use in a request is limited.',
      operationId: 'searchImages',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/images/search/suggestions', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getImageSuggestionsQuery,
    response: { 200: 'Suggestions', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['images'],
      summary: 'Get suggestions for a search term',
      description: 'This endpoint provides autocomplete suggestions for partial search terms.',
      operationId: 'getImageSuggestions',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .post('/v2/images/search/suggestions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SearchEntitiesRequest',
    response: { 200: 'SearchEntitiesResponse', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['images'],
      summary: 'Get keywords from text',
      description: 'This endpoint returns up to 10 important keywords from a block of plain text.',
      operationId: 'getImageKeywordSuggestions',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/images/updated', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getUpdatedImagesQuery,
    response: { 200: 'UpdatedMediaDataList' },
    detail: {
      tags: ['images'],
      summary: 'List updated images',
      description:
        'This endpoint lists images that have been updated in the specified time period to update content management systems (CMS) or digital asset management (DAM) systems. In most cases, use the `interval` parameter to show images that were updated recently, but you can also use the `start_date` and `end_date` parameters to specify a range of no more than three days. Do not use the `interval` parameter with either `start_date` or `end_date`.',
      operationId: 'getUpdatedImages',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/images/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getImageParams,
    query: V2Model.getImageQuery,
    response: { 200: 'Image', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['images'],
      summary: 'Get details about images',
      description:
        'This endpoint shows information about an image, including a URL to a preview image and the sizes that it is available in.',
      operationId: 'getImage',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/images/:id/similar', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.listSimilarImagesParams,
    query: V2Model.listSimilarImagesQuery,
    response: { 200: 'ImageSearchResults', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['images'],
      summary: 'List similar images',
      description:
        'This endpoint returns images that are visually similar to an image that you specify.',
      operationId: 'listSimilarImages',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .post('/v2/oauth/access_token', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.createAccessTokenBody,
    response: { 200: 'OauthAccessTokenResponse', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['oauth'],
      summary: 'Get access tokens',
      description:
        'This endpoint returns an access token for the specified user and with the specified scopes. The token does not expire until the user changes their password. The body parameters must be encoded as form data.',
      operationId: 'createAccessToken',
    },
  })
  .get('/v2/oauth/authorize', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.authorizeQuery,
    response: { 302: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['oauth'],
      summary: 'Authorize applications',
      description:
        "This endpoint returns a redirect URI (in the 'Location' header) that the customer uses to authorize your application and, together with POST /v2/oauth/access_token, generate an access token that represents that authorization.",
      operationId: 'authorize',
    },
  })
  .get('/v2/sfx', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getSfxListDetailsQuery,
    response: { 200: 'SFXDataList', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['sound_effects'],
      summary: 'List details about sound effects',
      description: 'This endpoint shows information about sound effects.',
      operationId: 'getSfxListDetails',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/sfx/licenses', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getSfxLicenseListQuery,
    response: { 200: 'DownloadHistoryDataList', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['sound_effects'],
      summary: 'List sound effects licenses',
      description: 'This endpoint lists existing licenses.',
      operationId: 'getSfxLicenseList',
      security: [{ customer_accessCode: ['licenses.view'] }],
    },
  })
  .post('/v2/sfx/licenses', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LicenseSFXRequest',
    response: { 200: 'LicenseSFXResultDataList', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['sound_effects'],
      summary: 'License sound effects',
      description: 'This endpoint licenses sounds effect assets.',
      operationId: 'licensesSFX',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .post('/v2/sfx/licenses/:id/downloads', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.downloadSfxParams,
    response: { 200: 'SfxUrl', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['sound_effects'],
      summary: 'Download sound effects',
      description:
        'This endpoint redownloads sound effects that you have already received a license for. The download links in the response are valid for 8 hours.',
      operationId: 'downloadSfx',
      security: [{ customer_accessCode: ['licenses.view'] }],
    },
  })
  .get('/v2/sfx/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.searchSFXQuery,
    response: { 200: 'SFXSearchResults', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['sound_effects'],
      summary: 'Search for sound effects',
      description:
        'This endpoint searches for sound effects. If you specify more than one search parameter, the API uses an AND condition.',
      operationId: 'searchSFX',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/sfx/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getSfxDetailsParams,
    query: V2Model.getSfxDetailsQuery,
    response: { 200: 'SFX', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['sound_effects'],
      summary: 'Get details about sound effects',
      description: 'This endpoint shows information about a sound effect.',
      operationId: 'getSfxDetails',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/test', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.echoQuery,
    response: { 200: 'TestEcho', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: { tags: ['test'], summary: 'Echo text', operationId: 'echo' },
  })
  .get('/v2/test/validate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.validateQuery,
    headers: V2Model.validateHeaders,
    response: { 200: 'TestValidate', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: { tags: ['test'], summary: 'Validate input', operationId: 'validate' },
  })
  .get('/v2/user', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UserDetails', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Get user details',
      operationId: 'getUser',
      security: [{ customer_accessCode: ['user.view'] }],
    },
  })
  .get('/v2/user/access_token', () => { throw new Error('Not implemented') }, {
    response: { 200: 'AccessTokenDetails', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Get access token details',
      operationId: 'getAccessToken',
      security: [{ customer_accessCode: [] }],
    },
  })
  .get('/v2/user/subscriptions', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SubscriptionDataList', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'List user subscriptions',
      operationId: 'getUserSubscriptionList',
      security: [{ customer_accessCode: ['purchases.view'] }],
    },
  })
  .get('/v2/videos', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getVideoListQuery,
    response: { 200: 'VideoDataList', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['videos'],
      summary: 'List videos',
      description:
        'This endpoint lists information about one or more videos, including the aspect ratio and URLs to previews.',
      operationId: 'getVideoList',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/videos/categories', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.listVideoCategoriesQuery,
    response: { 200: 'CategoryDataList', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['videos'],
      summary: 'List video categories',
      description:
        'This endpoint lists the categories (Shutterstock-assigned genres) that videos can belong to.',
      operationId: 'listVideoCategories',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/videos/collections', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getVideoCollectionListQuery,
    response: { 200: 'CollectionDataList', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['videos'],
      summary: 'List video collections',
      description: 'This endpoint lists your collections of videos and their basic attributes.',
      operationId: 'getVideoCollectionList',
      security: [{ customer_accessCode: ['collections.view'] }],
    },
  })
  .post('/v2/videos/collections', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CollectionCreateRequest',
    response: { 201: 'CollectionCreateResponse', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['videos'],
      summary: 'Create video collections',
      description:
        'This endpoint creates one or more collections (clipboxes). To add videos to collections, use `POST /v2/videos/collections/{id}/items`.',
      operationId: 'createVideoCollection',
      security: [{ customer_accessCode: ['collections.edit'] }],
    },
  })
  .get('/v2/videos/collections/featured', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getFeaturedVideoCollectionListQuery,
    response: { 200: 'FeaturedCollectionDataList', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['videos'],
      summary: 'List featured video collections',
      description:
        'This endpoint lists featured video collections and a name and cover video for each collection.',
      operationId: 'getFeaturedVideoCollectionList',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/videos/collections/featured/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getFeaturedVideoCollectionParams,
    query: V2Model.getFeaturedVideoCollectionQuery,
    response: {
      200: 'FeaturedCollection',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['videos'],
      summary: 'Get the details of featured video collections',
      description:
        'This endpoint gets more detailed information about a featured video collection, including its cover video and timestamps for its creation and most recent update. To get the videos, use `GET /v2/videos/collections/featured/{id}/items`.',
      operationId: 'getFeaturedVideoCollection',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/videos/collections/featured/:id/items', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getFeaturedVideoCollectionItemsParams,
    query: V2Model.getFeaturedVideoCollectionItemsQuery,
    response: {
      200: 'VideoCollectionItemDataList',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['videos'],
      summary: 'Get the contents of featured video collections',
      description:
        'This endpoint lists the IDs of videos in a featured collection and the date that each was added.',
      operationId: 'getFeaturedVideoCollectionItems',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/videos/collections/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getVideoCollectionParams,
    query: V2Model.getVideoCollectionQuery,
    response: { 200: 'Collection', 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['videos'],
      summary: 'Get the details of video collections',
      description:
        'This endpoint gets more detailed information about a collection, including the timestamp for its creation and the number of videos in it. To get the videos in collections, use GET /v2/videos/collections/{id}/items.',
      operationId: 'getVideoCollection',
      security: [{ customer_accessCode: ['collections.view'] }],
    },
  })
  .post('/v2/videos/collections/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.renameVideoCollectionParams,
    body: 'CollectionUpdateRequest',
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['videos'],
      summary: 'Rename video collections',
      description: 'This endpoint sets a new name for a collection.',
      operationId: 'renameVideoCollection',
      security: [{ customer_accessCode: ['collections.edit'] }],
    },
  })
  .delete('/v2/videos/collections/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteVideoCollectionParams,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['videos'],
      summary: 'Delete video collections',
      description: 'This endpoint deletes a collection.',
      operationId: 'deleteVideoCollection',
      security: [{ customer_accessCode: ['collections.edit'] }],
    },
  })
  .get('/v2/videos/collections/:id/items', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getVideoCollectionItemsParams,
    query: V2Model.getVideoCollectionItemsQuery,
    response: {
      200: 'CollectionItemDataList',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['videos'],
      summary: 'Get the contents of video collections',
      description:
        'This endpoint lists the IDs of videos in a collection and the date that each was added.',
      operationId: 'getVideoCollectionItems',
      security: [{ customer_accessCode: ['collections.view'] }],
    },
  })
  .post('/v2/videos/collections/:id/items', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.addVideoCollectionItemsParams,
    body: 'CollectionItemRequest',
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['videos'],
      summary: 'Add videos to collections',
      description: 'This endpoint adds one or more videos to a collection by video IDs.',
      operationId: 'addVideoCollectionItems',
      security: [{ customer_accessCode: ['collections.edit'] }],
    },
  })
  .delete('/v2/videos/collections/:id/items', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteVideoCollectionItemsParams,
    query: V2Model.deleteVideoCollectionItemsQuery,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['videos'],
      summary: 'Remove videos from collections',
      description: 'This endpoint removes one or more videos from a collection.',
      operationId: 'deleteVideoCollectionItems',
      security: [{ customer_accessCode: ['collections.edit'] }],
    },
  })
  .get('/v2/videos/licenses', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getVideoLicenseListQuery,
    response: { 200: 'DownloadHistoryDataList', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['videos'],
      summary: 'List video licenses',
      description: 'This endpoint lists existing licenses.',
      operationId: 'getVideoLicenseList',
      security: [{ customer_accessCode: ['licenses.view'] }],
    },
  })
  .post('/v2/videos/licenses', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.licenseVideosQuery,
    body: 'LicenseVideoRequest',
    response: { 200: 'LicenseVideoResultDataList', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['videos'],
      summary: 'License videos',
      description:
        'This endpoint gets licenses for one or more videos. You must specify the video IDs in the body parameter and the size and subscription ID either in the query parameter or with each video ID in the body parameter. Values in the body parameter override values in the query parameters. The download links in the response are valid for 8 hours.',
      operationId: 'licenseVideos',
      security: [{ customer_accessCode: ['licenses.create', 'purchases.view'] }],
    },
  })
  .post('/v2/videos/licenses/:id/downloads', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.downloadVideosParams,
    body: 'RedownloadVideo',
    response: { 200: 'Url', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['videos'],
      summary: 'Download videos',
      description: 'This endpoint redownloads videos that you have already received a license for.',
      operationId: 'downloadVideos',
      security: [{ customer_accessCode: ['licenses.view'] }],
    },
  })
  .get('/v2/videos/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.searchVideosQuery,
    response: {
      200: 'VideoSearchResults',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['videos'],
      summary: 'Search for videos',
      description:
        'This endpoint searches for videos. If you specify more than one search parameter, the API uses an AND condition. Array parameters can be specified multiple times; in this case, the API uses an AND or an OR condition with those values, depending on the parameter. You can also filter search terms out in the `query` parameter by prefixing the term with NOT.',
      operationId: 'searchVideos',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/videos/search/suggestions', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getVideoSuggestionsQuery,
    response: { 200: 'Suggestions', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['videos'],
      summary: 'Get suggestions for a search term',
      description: 'This endpoint provides autocomplete suggestions for partial search terms.',
      operationId: 'getVideoSuggestions',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/videos/updated', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getUpdatedVideosQuery,
    response: { 200: 'UpdatedMediaDataList' },
    detail: {
      tags: ['videos'],
      summary: 'List updated videos',
      description:
        'This endpoint lists videos that have been updated in the specified time period to update content management systems (CMS) or digital asset management (DAM) systems. In most cases, use the `interval` parameter to show videos that were updated recently, but you can also use the `start_date` and `end_date` parameters to specify a range of no more than three days. Do not use the `interval` parameter with either `start_date` or `end_date`.',
      operationId: 'getUpdatedVideos',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/videos/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getVideoParams,
    query: V2Model.getVideoQuery,
    response: { 200: 'Video', 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['videos'],
      summary: 'Get details about videos',
      description:
        'This endpoint shows information about a video, including URLs to previews and the sizes that it is available in.',
      operationId: 'getVideo',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
  .get('/v2/videos/:id/similar', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.findSimilarVideosParams,
    query: V2Model.findSimilarVideosQuery,
    response: { 200: 'VideoSearchResults', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['videos'],
      summary: 'List similar videos',
      description:
        'This endpoint searches for videos that are similar to a video that you specify.',
      operationId: 'findSimilarVideos',
      security: [{ basic: [] }, { customer_accessCode: [] }],
    },
  })
