import { Elysia, t } from 'elysia'
import {
  AcquireAssetLicensesRequestSchema,
  AddBoardAssetsResultSchema,
  AffiliateImageSchema,
  AffiliateImageSearchResponseSchema,
  AffiliateImageUrlsSchema,
  AffiliateVideoSchema,
  AffiliateVideoSearchResponseSchema,
  AffiliateVideoUrlsSchema,
  AllowedUseSchema,
  ArtistSchema,
  AssetSchema,
  AssetChangesSchema,
  AssetDownloadHistoryResultsSchema,
  AssetEventSchema,
  AssetFamilySchema,
  AssetIdFromOrderSchema,
  AssetLicenseNameSchema,
  AssetLicensingResponseSchema,
  AssetTypeSchema,
  AutoCorrectionsSchema,
  BoardAssetSchema,
  BoardCommentPermissionsSchema,
  BoardCreatedSchema,
  BoardDetailSchema,
  BoardInfoSchema,
  BoardListSchema,
  BoardListBoardSchema,
  BoardPermissionsSchema,
  ChangedAssetDetailSchema,
  ChannelSchema,
  CollaboratorSchema,
  CollectionSchema,
  CollectionsListSchema,
  CommentSchema,
  CommentCreatedSchema,
  CommentPermissionsSchema,
  CommentRequestSchema,
  CommentsListSchema,
  CountriesListSchema,
  CountrySchema,
  CreativeImageSearchResultsSchema,
  CreativeVideoSearchItemSchema,
  CreativeVideoSearchResultsSchema,
  CustomerInfoResponseSchema,
  DimensionsSchema,
  DisplaySizeSchema,
  DownloadSchema,
  DownloadDetailsSchema,
  DownloadRequirementsSchema,
  EditorialImageSearchResultsSchema,
  EditorialSourceSchema,
  EditorialVideoSearchItemSchema,
  EditorialVideoSearchResultsSchema,
  EntertainmentSchema,
  EventSchema,
  EventsSearchResultSchema,
  ExtendedLicensesSchema,
  FacetEventSchema,
  GetDownloadsResponseSchema,
  GetSendEventsResponseSchema,
  HeroImageSchema,
  HeroImageDisplaySizeSchema,
  HistoricalDownloadSchema,
  IStockLicenseSchema,
  ImageSearchItemSchema,
  ImageSearchItemCreativeSchema,
  ImageSearchItemDisplaySizeSchema,
  ImageSearchItemEditorialSchema,
  ImageSearchItemSearchResultsSchema,
  ImagesDetailResultsSchema,
  KeywordSchema,
  LinksSchema,
  LocationSchema,
  LocationEventSchema,
  MaxDimensionsSchema,
  OrderDetailSchema,
  OrderNotesSchema,
  OverageDetailsSchema,
  PremiumAccessDownloadDataSchema,
  PreviousAssetPurchaseSchema,
  PreviousAssetPurchasesSchema,
  ProductSchema,
  ProductStatusSchema,
  ProductTypeResponseSchema,
  ProductsResultSchema,
  ReferralDestinationSchema,
  RelatedSearchSchema,
  SearchByImageResourceResultsSchema,
  SearchFacetsResponseSchema,
  SpecificPeopleSchema,
  UserSchema,
  VideoSearchItemDisplaySizeSchema,
  AssetUsageSchema,
  ReportUsageBatchRequestSchema,
  ReportUsageBatchResponseSchema,
} from '../../components/schemas'
import { V3Model } from './model'

export const v3 = new Elysia()
  .model({
    AcquireAssetLicensesRequest: AcquireAssetLicensesRequestSchema,
    AddBoardAssetsResult: AddBoardAssetsResultSchema,
    AffiliateImage: AffiliateImageSchema,
    AffiliateImageSearchResponse: AffiliateImageSearchResponseSchema,
    AffiliateImageUrls: AffiliateImageUrlsSchema,
    AffiliateVideo: AffiliateVideoSchema,
    AffiliateVideoSearchResponse: AffiliateVideoSearchResponseSchema,
    AffiliateVideoUrls: AffiliateVideoUrlsSchema,
    AllowedUse: AllowedUseSchema,
    Artist: ArtistSchema,
    Asset: AssetSchema,
    AssetChanges: AssetChangesSchema,
    AssetDownloadHistoryResults: AssetDownloadHistoryResultsSchema,
    AssetEvent: AssetEventSchema,
    AssetFamily: AssetFamilySchema,
    AssetIdFromOrder: AssetIdFromOrderSchema,
    AssetLicenseName: AssetLicenseNameSchema,
    AssetLicensingResponse: AssetLicensingResponseSchema,
    AssetType: AssetTypeSchema,
    AutoCorrections: AutoCorrectionsSchema,
    BoardAsset: BoardAssetSchema,
    BoardCommentPermissions: BoardCommentPermissionsSchema,
    BoardCreated: BoardCreatedSchema,
    BoardDetail: BoardDetailSchema,
    BoardInfo: BoardInfoSchema,
    BoardList: BoardListSchema,
    BoardListBoard: BoardListBoardSchema,
    BoardPermissions: BoardPermissionsSchema,
    ChangedAssetDetail: ChangedAssetDetailSchema,
    Channel: ChannelSchema,
    Collaborator: CollaboratorSchema,
    Collection: CollectionSchema,
    CollectionsList: CollectionsListSchema,
    Comment: CommentSchema,
    CommentCreated: CommentCreatedSchema,
    CommentPermissions: CommentPermissionsSchema,
    CommentRequest: CommentRequestSchema,
    CommentsList: CommentsListSchema,
    CountriesList: CountriesListSchema,
    Country: CountrySchema,
    CreativeImageSearchResults: CreativeImageSearchResultsSchema,
    CreativeVideoSearchItem: CreativeVideoSearchItemSchema,
    CreativeVideoSearchResults: CreativeVideoSearchResultsSchema,
    CustomerInfoResponse: CustomerInfoResponseSchema,
    Dimensions: DimensionsSchema,
    DisplaySize: DisplaySizeSchema,
    Download: DownloadSchema,
    DownloadDetails: DownloadDetailsSchema,
    DownloadRequirements: DownloadRequirementsSchema,
    EditorialImageSearchResults: EditorialImageSearchResultsSchema,
    EditorialSource: EditorialSourceSchema,
    EditorialVideoSearchItem: EditorialVideoSearchItemSchema,
    EditorialVideoSearchResults: EditorialVideoSearchResultsSchema,
    Entertainment: EntertainmentSchema,
    Event: EventSchema,
    EventsSearchResult: EventsSearchResultSchema,
    ExtendedLicenses: ExtendedLicensesSchema,
    FacetEvent: FacetEventSchema,
    GetDownloadsResponse: GetDownloadsResponseSchema,
    GetSendEventsResponse: GetSendEventsResponseSchema,
    HeroImage: HeroImageSchema,
    HeroImageDisplaySize: HeroImageDisplaySizeSchema,
    HistoricalDownload: HistoricalDownloadSchema,
    IStockLicense: IStockLicenseSchema,
    ImageSearchItem: ImageSearchItemSchema,
    ImageSearchItemCreative: ImageSearchItemCreativeSchema,
    ImageSearchItemDisplaySize: ImageSearchItemDisplaySizeSchema,
    ImageSearchItemEditorial: ImageSearchItemEditorialSchema,
    ImageSearchItemSearchResults: ImageSearchItemSearchResultsSchema,
    ImagesDetailResults: ImagesDetailResultsSchema,
    Keyword: KeywordSchema,
    Links: LinksSchema,
    Location: LocationSchema,
    LocationEvent: LocationEventSchema,
    MaxDimensions: MaxDimensionsSchema,
    OrderDetail: OrderDetailSchema,
    OrderNotes: OrderNotesSchema,
    OverageDetails: OverageDetailsSchema,
    PremiumAccessDownloadData: PremiumAccessDownloadDataSchema,
    PreviousAssetPurchase: PreviousAssetPurchaseSchema,
    PreviousAssetPurchases: PreviousAssetPurchasesSchema,
    Product: ProductSchema,
    ProductStatus: ProductStatusSchema,
    ProductTypeResponse: ProductTypeResponseSchema,
    ProductsResult: ProductsResultSchema,
    ReferralDestination: ReferralDestinationSchema,
    RelatedSearch: RelatedSearchSchema,
    SearchByImageResourceResults: SearchByImageResourceResultsSchema,
    SearchFacetsResponse: SearchFacetsResponseSchema,
    SpecificPeople: SpecificPeopleSchema,
    User: UserSchema,
    VideoSearchItemDisplaySize: VideoSearchItemDisplaySizeSchema,
    AssetUsage: AssetUsageSchema,
    ReportUsageBatchRequest: ReportUsageBatchRequestSchema,
    ReportUsageBatchResponse: ReportUsageBatchResponseSchema,
  })
  .get('/v3/affiliates/search/images', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V3Model.getV3AffiliatesSearchImagesQuery,
    headers: V3Model.getV3AffiliatesSearchImagesHeaders,
    response: { 200: 'AffiliateImageSearchResponse' },
    detail: { tags: ['AffiliateSearch'], operationId: 'getV3AffiliatesSearchImages' },
  })
  .get('/v3/affiliates/search/videos', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V3Model.getV3AffiliatesSearchVideosQuery,
    headers: V3Model.getV3AffiliatesSearchVideosHeaders,
    response: { 200: 'AffiliateVideoSearchResponse' },
    detail: { tags: ['AffiliateSearch'], operationId: 'getV3AffiliatesSearchVideos' },
  })
  .get('/v3/artists/images', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V3Model.getV3ArtistsImagesQuery,
    headers: V3Model.getV3ArtistsImagesHeaders,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Artists'],
      summary: 'Search for images by a photographer',
      operationId: 'getV3ArtistsImages',
    },
  })
  .get('/v3/artists/videos', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V3Model.getV3ArtistsVideosQuery,
    headers: V3Model.getV3ArtistsVideosHeaders,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Artists'],
      summary: 'Search for videos by a photographer',
      operationId: 'getV3ArtistsVideos',
    },
  })
  .put('/v3/asset-changes/change-sets', ({ query }) => { throw new Error('Not implemented') }, {
    query: V3Model.putV3AssetChangesChangeSetsQuery,
    response: {
      200: 'AssetChanges',
      201: 'AssetChanges',
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['AssetChanges'],
      summary: 'Get asset change notifications.',
      description:
        "# Asset Changes\n\nGet notifications about new, updated or deleted assets for a specific channel.\n\n##  Quickstart\n\nYou'll need an API key and an access token to use this resource. \n\nMaximum batch size is 2200.\n\nChange-sets must be confirmed before a new batch of notifications can be retrieved from this endpoint. Use the DELETE asset-changes/change-sets/{change-set-id} endpoint to confirm reciept of these notifications.\n\nValues returned for asset_type include Image, Film, and null. Values returned for asset_lifecycle include New, Update, and Delete.\n\nDelete notifications may be provided for asset ids that have not previously been received as New or Update notifications. Delete notifications may return null for the asset_type.\n\nIf there are no notifications in the channel an empty response body will be returned.\n\nNotifications older than 60 days will be removed from partner channels.\n",
      operationId: 'putV3AssetChangesChangeSets',
    },
  })
  .delete('/v3/asset-changes/change-sets/:change-set-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.deleteV3AssetChangesChangeSetsByChangeSetIdParams,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['AssetChanges'],
      summary: 'Confirm asset change notifications.',
      description:
        "# Delete Asset Changes\n\nConfirm asset changes acknowledges receipt of asset changes (from the PUT asset-changes endpoint).\n\n##  Quickstart\n\nYou'll need an API key and an access token to use this resource.\n\nUse the change_set_id from the PUT asset-changes/change-sets endpoint to confirm receipt of notifications.\n",
      operationId: 'deleteV3AssetChangesChangeSetsByChangeSetId',
    },
  })
  .get('/v3/asset-changes/channels', () => { throw new Error('Not implemented') }, {
    response: { 200: V3Model.getV3AssetChangesChannelsResponse200, 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['AssetChanges'],
      summary: 'Get a list of asset change notification channels.',
      description:
        "# Get Partner Channels\n\nRetrieves the channel data for the partner. This data can be used to populate the channel_id parameter in the Put Asset Changes query.\n\n##  Quickstart\n\nYou'll need an API key and an access token to use this resource.\n\nPartners who have a channel that has been removed should contact their sales representative to be set up again.\n\n",
      operationId: 'getV3AssetChangesChannels',
    },
  })
  .post('/v3/asset-licensing/:assetId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.postV3AssetLicensingByAssetIdParams,
    headers: V3Model.postV3AssetLicensingByAssetIdHeaders,
    body: 'AcquireAssetLicensesRequest',
    response: {
      200: 'AssetLicensingResponse',
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['AssetLicensing'],
      summary: 'Endpoint for acquiring extended licenses with iStock credits for an asset.',
      operationId: 'postV3AssetLicensingByAssetId',
    },
  })
  .get('/v3/asset-management/assets/send-events', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V3Model.getV3AssetManagementAssetsSendEventsQuery,
    headers: V3Model.getV3AssetManagementAssetsSendEventsHeaders,
    response: { 200: 'GetSendEventsResponse', 400: t.Void() },
    detail: { tags: ['AssetManagement'], operationId: 'getV3AssetManagementAssetsSendEvents' },
  })
  .get('/v3/boards', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V3Model.getV3BoardsQuery,
    headers: V3Model.getV3BoardsHeaders,
    response: { 200: 'BoardList', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Boards'],
      summary: 'Get all boards that the user participates in',
      operationId: 'getV3Boards',
    },
  })
  .post('/v3/boards', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V3Model.postV3BoardsHeaders,
    body: 'BoardInfo',
    response: { 201: 'BoardCreated', 400: t.Void(), 401: t.Void() },
    detail: { tags: ['Boards'], summary: 'Create a new board', operationId: 'postV3Boards' },
  })
  .get('/v3/boards/:board_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V3Model.getV3BoardsByBoard_idParams,
    headers: V3Model.getV3BoardsByBoard_idHeaders,
    response: { 200: 'BoardDetail', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Boards'],
      summary: 'Get assets and metadata for a specific board',
      operationId: 'getV3BoardsByBoard_id',
    },
  })
  .put('/v3/boards/:board_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.putV3BoardsByBoard_idParams,
    headers: V3Model.putV3BoardsByBoard_idHeaders,
    body: 'BoardInfo',
    response: {
      200: t.Void(),
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: { tags: ['Boards'], summary: 'Update a board', operationId: 'putV3BoardsByBoard_id' },
  })
  .delete('/v3/boards/:board_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V3Model.deleteV3BoardsByBoard_idParams,
    headers: V3Model.deleteV3BoardsByBoard_idHeaders,
    response: {
      200: t.Void(),
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Boards'],
      summary: 'Delete a board',
      operationId: 'deleteV3BoardsByBoard_id',
    },
  })
  .put('/v3/boards/:board_id/assets', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.putV3BoardsByBoard_idAssetsParams,
    headers: V3Model.putV3BoardsByBoard_idAssetsHeaders,
    body: V3Model.putV3BoardsByBoard_idAssetsBody,
    response: {
      201: 'AddBoardAssetsResult',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Boards'],
      summary: 'Add assets to a board',
      operationId: 'putV3BoardsByBoard_idAssets',
    },
  })
  .delete('/v3/boards/:board_id/assets', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V3Model.deleteV3BoardsByBoard_idAssetsParams,
    query: V3Model.deleteV3BoardsByBoard_idAssetsQuery,
    headers: V3Model.deleteV3BoardsByBoard_idAssetsHeaders,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Boards'],
      summary: 'Remove assets from a board',
      operationId: 'deleteV3BoardsByBoard_idAssets',
    },
  })
  .put('/v3/boards/:board_id/assets/:asset_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V3Model.putV3BoardsByBoard_idAssetsByAsset_idParams,
    headers: V3Model.putV3BoardsByBoard_idAssetsByAsset_idHeaders,
    response: { 201: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Boards'],
      summary: 'Add an asset to a board',
      operationId: 'putV3BoardsByBoard_idAssetsByAsset_id',
    },
  })
  .delete('/v3/boards/:board_id/assets/:asset_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V3Model.deleteV3BoardsByBoard_idAssetsByAsset_idParams,
    headers: V3Model.deleteV3BoardsByBoard_idAssetsByAsset_idHeaders,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Boards'],
      summary: 'Remove an asset from a board',
      operationId: 'deleteV3BoardsByBoard_idAssetsByAsset_id',
    },
  })
  .get('/v3/boards/:board_id/comments', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V3Model.getV3BoardsByBoard_idCommentsParams,
    headers: V3Model.getV3BoardsByBoard_idCommentsHeaders,
    response: { 200: 'CommentsList', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Boards'],
      summary: 'Get comments from a board',
      operationId: 'getV3BoardsByBoard_idComments',
    },
  })
  .post('/v3/boards/:board_id/comments', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.postV3BoardsByBoard_idCommentsParams,
    headers: V3Model.postV3BoardsByBoard_idCommentsHeaders,
    body: 'CommentRequest',
    response: { 201: 'CommentCreated', 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Boards'],
      summary: 'Add a comment to a board',
      operationId: 'postV3BoardsByBoard_idComments',
    },
  })
  .delete('/v3/boards/:board_id/comments/:comment_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V3Model.deleteV3BoardsByBoard_idCommentsByComment_idParams,
    headers: V3Model.deleteV3BoardsByBoard_idCommentsByComment_idHeaders,
    response: {
      200: t.Void(),
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Boards'],
      summary: 'Delete a comment from a board',
      operationId: 'deleteV3BoardsByBoard_idCommentsByComment_id',
    },
  })
  .get('/v3/collections', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V3Model.getV3CollectionsHeaders,
    response: { 200: 'CollectionsList', 401: t.Void() },
    detail: {
      tags: ['Collections'],
      summary: 'Gets collections applicable for the customer.',
      description:
        "Use this endpoint to retrieve collections associated with your Getty Images account. To browse available collections see our [Image collections page]( http://www.gettyimages.com/creative-images/collections).\n\nYou'll need an API key and access token to use this resource.\n",
      operationId: 'getV3Collections',
    },
  })
  .get('/v3/countries', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V3Model.getV3CountriesHeaders,
    response: { 200: 'CountriesList', 401: t.Void() },
    detail: {
      tags: ['Countries'],
      summary: 'Gets countries codes and names.',
      description:
        "Returns a list of country objects that contains country name, two letter ISO abbreviation and three letter ISO abbreviation.\n\nYou'll need an API key and access token to use this resource.\n",
      operationId: 'getV3Countries',
    },
  })
  .get('/v3/customers/current', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V3Model.getV3CustomersCurrentHeaders,
    response: { 200: 'CustomerInfoResponse', 400: t.Void(), 401: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Customers'],
      summary: 'Returns information about the current user.',
      description:
        "Returns the first, middle and last name of the authenticated user.\n\nYou'll need an API key and access token to use this resource.\n\t\nPlease consult our [Authorization FAQ](http://developers.gettyimages.com/en/authorization-faq.html) for more information on authorization tokens.\n",
      operationId: 'getV3CustomersCurrent',
    },
  })
  .get('/v3/downloads', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V3Model.getV3DownloadsQuery,
    headers: V3Model.getV3DownloadsHeaders,
    response: { 200: 'GetDownloadsResponse', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Downloads'],
      summary: "Returns information about a customer's downloaded assets.",
      description:
        "Returns information about a customer's previously downloaded assets.\n\nYou'll need an API key and access token to use this resource.\n \n\t\nThis endpoint requires being a Getty Images customer to limit your results to only assets that you have a license to use, \nyou need to also include an authorization token in the header of your request. \nPlease consult our [Authorization FAQ](http://developers.gettyimages.com/en/authorization-faq.html) for more information on authorization tokens.\n",
      operationId: 'getV3Downloads',
    },
  })
  .post('/v3/downloads/images/:id', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.postV3DownloadsImagesByIdParams,
    query: V3Model.postV3DownloadsImagesByIdQuery,
    headers: V3Model.postV3DownloadsImagesByIdHeaders,
    body: 'PremiumAccessDownloadData',
    response: {
      200: t.Void(),
      303: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Downloads'],
      summary: 'Download an image',
      description:
        'Use this endpoint to generate download URLs and related data for images you are authorized to download.\n\nMost product offerings have enforced periodic download limits such as monthly, weekly, and daily. When this operation executes, the count of allowed downloads is decremented by one for the product offering. Once the download limit is reached for a given product offering, no further downloads may be requested for that product offering until the next download period.\n\nThe download limit for a given download period is covered in your product agreement established with Getty Images.\n\nYou\'ll need an API key and a [Resource Owner Grant or Implicit Grant](http://developers.gettyimages.com/en/authorization-faq.html) access token to use this resource.\n\n## Auto Downloads\nThe `auto_download` request query parameter specifies whether to automatically download the image.\n\nIf the `auto_download` request query parameter is set to _true_, the API will return an HTTP status code 303 *See Other*. Your client code will need to process this response and redirect to the URI specified in the *Location* header to enable you to automatically download the file. The redirection workflow follows the [HTTP 1.1 protocol](https://tools.ietf.org/html/rfc7231#section-6.4.4).\n\nClient Request:\n\n```\nhttps://api.gettyimages.com/v3/downloads/images/[asset_id]?auto_download=true\n```\n\nServer Response:\n\nYour client code should follow redirect (3xx) status codes returned from the URI in the response Location header. More information here: [HTTP 1.1 protocol](https://tools.ietf.org/html/rfc7231#section-6.4).\n\n```\nHTTP/1.1 303 See Other\nLocation: https://delivery.gettyimages.com/...\n```\n\nIf the `auto_download` request query parameter is set to false, the API will return a HTTP status code 200, along with the URI in the response body which can be used to download the image. \n\nClient Request:\n\n```\nhttps://api.gettyimages.com/v3/downloads/images/[asset_id]?auto_download=false\n```\n\nServer Response:\n\n```\nHTTP/1.1 200 OK\n{\n\t"uri": "https://delivery.gettyimages.com/..."\n}\n```\n## Downloading Via the Returned URI\n\nYour client code should follow redirect (3xx) status codes returned from the URI in the response. More information here: [HTTP 1.1 protocol](https://tools.ietf.org/html/rfc7231#section-6.4).\n\nThe URI returned by this call should be considered opaque and the format could change at any time.\nIn order to get the filename, length or file type, the response headers must be inspected. An example\nresponse follows:\n\n```\ncontent-length: 33959979\ncontent-type: image/jpeg\ncontent-disposition: attachment; filename=GettyImages-1167612765.jpg\n```\n\nThe `content-disposition` header must be parsed to get a usable filename.\n\n## Download URI expiration\n\nDownload URIs are _**only valid for 24 hours**_, starting from the moment they are returned from this call.\n',
      operationId: 'postV3DownloadsImagesById',
    },
  })
  .post('/v3/downloads/videos/:id', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.postV3DownloadsVideosByIdParams,
    query: V3Model.postV3DownloadsVideosByIdQuery,
    headers: V3Model.postV3DownloadsVideosByIdHeaders,
    body: 'PremiumAccessDownloadData',
    response: {
      200: t.Void(),
      303: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Downloads'],
      summary: 'Download a video',
      description:
        'Use this endpoint to generate download URLs and related data for videos you are authorized to download.\n\nMost product offerings have enforced periodic download limits such as monthly, weekly, and daily. When this operation executes, the count of allowed downloads is decremented by one for the product offering. Once the download limit is reached for a given product offering, no further downloads may be requested for that product offering until the next download period.\n\nThe download limit for a given download period is covered in your product agreement established with Getty Images.\n\nYou\'ll need an API key and a [Resource Owner Grant or Implicit Grant](http://developers.gettyimages.com/en/authorization-faq.html) access token to use this resource.\n\n## Auto Downloads\nThe `auto_download` request query parameter specifies whether to automatically download the video.\n\nIf the `auto_download` request query parameter is set to _true_, the API will return an HTTP status code 303 *See Other*. Your client code will need to process this response and redirect to the URI specified in the *Location* header to enable you to automatically download the file. The redirection workflow follows the [HTTP 1.1 protocol](https://tools.ietf.org/html/rfc7231#section-6.4.4).\n\nClient Request:\n\n```\nhttps://api.gettyimages.com/v3/downloads/videos/[asset_id]?auto_download=true\n```\n\nServer Response:\n\nYour client code should follow redirect (3xx) status codes returned from the URI in the response Location header. More information here: [HTTP 1.1 protocol](https://tools.ietf.org/html/rfc7231#section-6.4).\n\n```\nHTTP/1.1 303 See Other\nLocation: https://delivery.gettyimages.com/...\n```\n\nIf the `auto_download` request query parameter is set to false, the API will return a HTTP status code 200, along with the URI in the response body which can be used to download the video. \n\nClient Request:\n\n```\nhttps://api.gettyimages.com/v3/downloads/videos/[asset_id]?auto_download=false\n```\n\nServer Response:\n\n```\nHTTP/1.1 200 OK\n{\n\t"uri": "https://delivery.gettyimages.com/..."\n}\n```\n\n## Downloading Via the Returned URI\n\nYour client code should follow redirect (3xx) status codes returned from the URI in the response. More information here: [HTTP 1.1 protocol](https://tools.ietf.org/html/rfc7231#section-6.4).\n\nThe URI returned by this call should be considered opaque and the format could change at any time.\nIn order to get the filename, length or file type, the response headers must be inspected. An example\nresponse follows:\n\n```\ncontent-length: 283925783\ncontent-type: video/quicktime\ncontent-disposition: attachment; filename=GettyImages-690773579.mov\n```\n\nThe `content-disposition` header must be parsed to get a usable filename.\n\n## Download URI expiration\n\nDownload URIs are _**only valid for 24 hours**_, starting from the moment they are returned from this call.\n',
      operationId: 'postV3DownloadsVideosById',
    },
  })
  .get('/v3/events', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V3Model.getV3EventsQuery,
    headers: V3Model.getV3EventsHeaders,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Events'],
      summary: 'Get metadata for multiple events',
      description:
        'This endpoint returns the detailed event metadata for all specified events. Getty Images news, sports and entertainment photographers and\nvideographers cover editorially relevant events occurring around the world.  All images or video clips produced in association with \nan event, are assigned the same EventID. EventIDs are part of the meta-data returned in SearchForImages Results. Only content \nproduced under a Getty Images brand name (Getty Images News, Getty Images Sports, Getty Images Entertainment, Film Magic, Wire Image) \nwill be consistently assigned an EventID. The Event framework may also be used to group similar content, such as \n"Hats from the Royal Wedding" or "Odd-ballOffbeat images of the week". \n\nYou\'ll need an API key and access token to use this resource.\n',
      operationId: 'getV3Events',
    },
  })
  .get('/v3/events/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V3Model.getV3EventsByIdParams,
    query: V3Model.getV3EventsByIdQuery,
    headers: V3Model.getV3EventsByIdHeaders,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Events'],
      summary: 'Get metadata for a single event',
      description:
        'This endpoint returns the detailed event metadata for a specified event. Getty Images news, sports and entertainment \nphotographers and videographers cover editorially relevant events occurring around the world.  \nAll images or video clips produced in association with an event, are assigned the same EventID. \nEventIDs are part of the meta-data returned in SearchForImages Results. Only content produced under a Getty Images \nbrand name (Getty Images News, Getty Images Sports, Getty Images Entertainment, Film Magic, Wire Image) will be \nconsistently assigned an EventID. The Event framework may also be used to group similar content, such as \n"Hats from the Royal Wedding" or "Odd-ballOffbeat images of the week". \n\nYou\'ll need an API key and access token to use this resource.\n',
      operationId: 'getV3EventsById',
    },
  })
  .get('/v3/images', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V3Model.getV3ImagesQuery,
    headers: V3Model.getV3ImagesHeaders,
    response: {
      200: 'ImagesDetailResults',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Images'],
      summary: 'Get metadata for multiple images by supplying multiple image ids',
      description:
        'This endpoint returns the detailed image metadata for all specified images.\n\nYou\'ll need an API key and access token to use this resource.\n\n## Working with Fields Sets\n\nFields sets are used in the **fields** request parameter to receive a suite of metadata fields. The following fields sets are available:\n\n#### Summary Fields Set\n\nThe **summary_set** query string parameter fields value represents a small batch of metadata fields that are often used to build \nsearch response results. The following fields are provided for every image in your result set when you include **summary_set** in your request.\n\n```\n{\n    "images":\n    [\n        "artist",\n        "asset_family",\n        "caption",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "license_model",\n        "max_dimensions",\n        "title"\n    ]\n}\n```\n\n#### Detail Fields Set\n\nThe **detail_set** query string parameter fields value represents a large batch of metadata fields that are often used to build a \ndetailed view of images. The following fields are provided for every image in your result set when you include **detail_set** in your request.\n\n```\n{\n    "images":\n    [\n        "allowed_use",\n        "artist", \n        "artist_title", \n        "asset_family",\n        "call_for_image",\n        "caption", \n        "city",\n        "collection_code",\n        "collection_id", \n        "collection_name",\n        "color_type", \n        "copyright", \n        "country", \n        "credit_line", \n        "date_created", \n        "date_submitted",\n        "download_sizes", \n        "editorial_segments",\n        "event_ids",\n        "graphical_style",\n        "license_model",\n        "max_dimensions",\n        "orientation",\n        "product_types",\n        "quality_rank",\n        "referral_destinations",\n        "state_province", \n        "title"\n    ]\n}\n```\n\n#### Display Fields Set\n\nThe **display_set** query string parameter fields value represents the fields that provide you with URLs for the low resolution\nfiles that are most frequently used to build a UI displaying search results. The following fields are provided for every image \nin your result set when you include **display_set** in your request.\n\nThe URI provided is subject to change at any time and must be used as-is with no modification.\n\n```\n{\n    "images":\n    [\n        "display_sizes": \n        [\n            {\n                "is_watermarked": <boolean>,\n                "name": "comp",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "preview",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "thumb",\n                "uri": "<link>"\n            }\n        ]\n    ]\n}\n```\n\n## Request Usage Considerations\n\n- Specifying the "entity_details" response field can have significant performance implications. The field should be used only when necessary.\n',
      operationId: 'getV3Images',
    },
  })
  .get('/v3/images/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V3Model.getV3ImagesByIdParams,
    query: V3Model.getV3ImagesByIdQuery,
    headers: V3Model.getV3ImagesByIdHeaders,
    response: {
      200: 'ImagesDetailResults',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Images'],
      summary: 'Get metadata for a single image by supplying one image id',
      description:
        'This endpoint returns the detailed image metadata for a specified image.\n\nYou\'ll need an API key and access token to use this resource. \n \n## Working with Fields Sets\n\nFields sets are used in the **fields** request parameter to receive a suite of metadata fields. The following fields sets are available:\n\n#### Summary Fields Set\n\nThe **summary_set** query string parameter fields value represents a small batch of metadata fields that\nare often used to build search response results. The following fields are provided for every image in your\nresult set when you include **summary_set** in your request.\n\n```\n{\n    "images":\n    [\n        "artist",\n        "asset_family",\n        "caption",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "license_model",\n        "max_dimensions",\n        "title"\n    ]\n}\n```\n\n#### Detail Fields Set\n\nThe **detail_set** query string parameter fields value represents a large batch of metadata fields that are \noften used to build a detailed view of images. The following fields are provided for every image in your \nresult set when you include **detail_set** in your request.\n\n```\n{\n    "images":\n    [\n        "allowed_use",\n        "artist", \n        "artist_title", \n        "asset_family",\n        "call_for_image",\n        "caption", \n        "city",\n        "collection_code",\n        "collection_id", \n        "collection_name",\n        "color_type", \n        "copyright", \n        "country", \n        "credit_line", \n        "date_created", \n        "date_submitted",\n        "download_sizes", \n        "editorial_segments",\n        "event_ids",\n        "graphical_style",\n        "license_model",\n        "max_dimensions",\n        "orientation",\n        "product_types",\n        "quality_rank",\n        "referral_destinations",\n        "state_province", \n        "title"\n    ]\n}\n```\n\n#### Display Fields Set\n\nThe **display_set** query string parameter fields value represents the fields that provide you with URLs for the low\nresolution files that are most frequently used to build a UI displaying search results. The following fields are provided\nfor every image in your result set when you include **display_set** in your request.\n\nThe URI provided is subject to change at any time and must be used as-is with no modification.\n\n```\n{\n    "images":\n    [\n        "display_sizes": \n        [\n            {\n                "is_watermarked": <boolean>,\n                "name": "comp",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "preview",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "thumb",\n                "uri": "<link>"\n            }\n        ]\n    ]\n}\n```\n\n## Request Usage Considerations\n\n- Specifying the "entity_details" response field can have significant performance implications. The field should be used only when necessary.\n\n\n\n          "name": "string",\n          "uri": "string"',
      operationId: 'getV3ImagesById',
    },
  })
  .get('/v3/images/:id/downloadhistory', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V3Model.getV3ImagesByIdDownloadhistoryParams,
    query: V3Model.getV3ImagesByIdDownloadhistoryQuery,
    headers: V3Model.getV3ImagesByIdDownloadhistoryHeaders,
    response: {
      200: 'AssetDownloadHistoryResults',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Images'],
      summary: "Returns information about a customer's download history for a specific asset",
      operationId: 'getV3ImagesByIdDownloadhistory',
    },
  })
  .get('/v3/images/:id/same-series', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V3Model.getV3ImagesByIdSameSeriesParams,
    query: V3Model.getV3ImagesByIdSameSeriesQuery,
    headers: V3Model.getV3ImagesByIdSameSeriesHeaders,
    response: {
      200: 'ImageSearchItemSearchResults',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Images'],
      summary: 'Retrieve creative images from the same series',
      description:
        'This endpoint will provide the list of images, if any exist, from the same series as the specified creative asset id. These images are typically from the same photo shoot. This functionality will not work for editorial assets.\n\nYou\'ll need an API key and access token to use this resource.\n\n## Working with Fields Sets\n\nFields sets are used in the **fields** request parameter to receive a suite of metadata fields. The following fields sets are available:\n\n#### Summary Fields Set\n\nThe **summary_set** query string parameter fields value represents a small batch of metadata fields that are often used to build\nsearch response results. The following fields are provided for every image in your result set when you include **summary_set** in your request.\n\n```\n{\n    "images":\n    [\n        "asset_family",\n        "caption",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "display_sizes": \n        [\n            {\n                "name": "thumb"\n            }\n        ]\n        "license_model",\n        "max_dimensions",\n        "title"\n    ]\n}\n```\n\n#### Detail Fields Set\n\nThe **detail_set** query string parameter fields value represents a large batch of metadata fields that are often used to build a \ndetailed view of images. The following fields are provided for every image in your result set when you include **detail_set** in your request.\n\n```\n{\n    "images":\n    [\n        "allowed_use",\n        "artist",\n        "asset_family",\n        "call_for_image",\n        "caption",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "copyright",\n        "date_created",\n        "display_sizes": \n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "editorial_segments",\n        "event_ids",\n        "graphical_style",\n        "license_model",\n        "max_dimensions",\n        "orientation",\n        "product_types",\n        "quality_rank",\n        "referral_destinations",\n        "title"\n    ]\n}\n```\n\n#### Display Fields Set\n\nThe **display_set** query string parameter fields value represents the fields that provide you with URLs for the low resolution files \nthat are most frequently used to build a UI displaying search results. The following fields are provided for every image in your result\nset when you include **display_set** in your request.\n\nThe URI provided is subject to change at any time and must be used as-is with no modification.\n\n```\n{\n    "images":\n    [\n        "display_sizes": \n        [\n            {\n                "is_watermarked": <boolean>,\n                "name": "comp",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "preview",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "thumb",\n                "uri": "<link>"\n            }\n        ]\n    ]\n}\n```\n',
      operationId: 'getV3ImagesByIdSameSeries',
    },
  })
  .get('/v3/images/:id/similar', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V3Model.getV3ImagesByIdSimilarParams,
    query: V3Model.getV3ImagesByIdSimilarQuery,
    headers: V3Model.getV3ImagesByIdSimilarHeaders,
    response: {
      200: 'ImageSearchItemSearchResults',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Images'],
      summary: 'Retrieve similar images',
      description:
        'This endpoint will provide a list of images that are similar to the specified asset id.\n\nYou\'ll need an API key and access token to use this resource.\n\n## Working with Fields Sets\n\nFields sets are used in the **fields** request parameter to receive a suite of metadata fields. The following fields sets are available:\n\n#### Summary Fields Set\n\nThe **summary_set** query string parameter fields value represents a small batch of metadata fields that are often used to build\nsearch response results. The following fields are provided for every image in your result set when you include **summary_set** in your request.\n\n```\n{\n    "images":\n    [\n        "asset_family",\n        "caption",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "display_sizes": \n        [\n            {\n                "name": "thumb"\n            }\n        ]\n        "license_model",\n        "max_dimensions",\n        "title"\n    ]\n}\n```\n\n#### Detail Fields Set\n\nThe **detail_set** query string parameter fields value represents a large batch of metadata fields that are often used to build a \ndetailed view of images. The following fields are provided for every image in your result set when you include **detail_set** in your request.\n\n```\n{\n    "images":\n    [\n        "allowed_use",\n        "artist",\n        "asset_family",\n        "call_for_image",\n        "caption",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "copyright",\n        "date_created",\n        "display_sizes": \n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "editorial_segments",\n        "event_ids",\n        "graphical_style",\n        "license_model",\n        "max_dimensions",\n        "orientation",\n        "product_types",\n        "quality_rank",\n        "referral_destinations",\n        "title"\n    ]\n}\n```\n\n#### Display Fields Set\n\nThe **display_set** query string parameter fields value represents the fields that provide you with URLs for the low resolution files \nthat are most frequently used to build a UI displaying search results. The following fields are provided for every image in your result\nset when you include **display_set** in your request.\n\n\nThe URI provided is subject to change at any time and must be used as-is with no modification.\n\n```\n{\n    "images":\n    [\n        "display_sizes": \n        [\n            {\n                "is_watermarked": <boolean>,\n                "name": "comp",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "preview",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "thumb",\n                "uri": "<link>"\n            }\n        ]\n    ]\n}\n```\n',
      operationId: 'getV3ImagesByIdSimilar',
    },
  })
  .get('/v3/orders/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V3Model.getV3OrdersByIdParams,
    headers: V3Model.getV3OrdersByIdHeaders,
    response: { 200: 'OrderDetail', 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Orders'],
      summary: 'Get order metadata',
      description:
        "This endpoint returns detailed order metadata for a specified order.\nUse of this endpoint requires configuration changes to your API key. \n\nYou'll need an API key and access token to use this resource.",
      operationId: 'getV3OrdersById',
    },
  })
  .get('/v3/products', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V3Model.getV3ProductsQuery,
    headers: V3Model.getV3ProductsHeaders,
    response: { 200: 'ProductsResult', 400: t.Void(), 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Products'],
      summary: 'Get Products',
      description:
        "This endpoint returns all products available to the username used during authentication. As such, this endpoint requires the use of\na fully authorized access_token. The product data can then be used as search filters, restricting results to images from a specific product.\n\nYou'll need an API key and access token to use this resource.\n",
      operationId: 'getV3Products',
    },
  })
  .get('/v3/purchased-assets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V3Model.getV3PurchasedAssetsQuery,
    headers: V3Model.getV3PurchasedAssetsHeaders,
    response: { 200: 'PreviousAssetPurchases', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Purchases'],
      summary: 'Get Previously Purchased Images and Video',
      description:
        "This endpoint returns a list of all assets purchased on gettyimages.com by the username used for authentication. \nUse of this endpoint requires configuration changes to your API key. Please contact your sales representative\nto learn more.\n\nYou'll need an API key and access token to use this resource.\n",
      operationId: 'getV3PurchasedAssets',
    },
  })
  .put('/v3/search/by-image/uploads/:file-name', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.putV3SearchByImageUploadsByFileNameParams,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Search'],
      summary: 'Upload image for use by the search creative images/videos operations',
      operationId: 'putV3SearchByImageUploadsByFileName',
    },
  })
  .get('/v3/search/events', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V3Model.getV3SearchEventsQuery,
    headers: V3Model.getV3SearchEventsHeaders,
    response: { 200: 'EventsSearchResult', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Search'],
      summary: 'Search for events',
      description:
        'Use this endpoint to search Getty Images news, sports and entertainment events. Getty Images photographers and videographers cover editorially relevant events occurring around the world.  All images or video clips produced in association with an event, are assigned the same EventID. EventIDs are part of the meta-data returned in Search Results. Only content produced under a Getty Images brand name (Getty Images News, Getty Images Sports, Getty Images Entertainment, Film Magic, Wire Image) will be consistently assigned an EventID. The Event framework may also be used to group similar content, such as "Hats from the Royal Wedding" or "Odd-ballOffbeat images of the week".   \n\nYou\'ll need an API key and access token to use this resource.\n\n\nYou can show different information in the response by specifying values on the "fields" parameter (see details below).\nYou can search with only an API key, and that will give you search results that are equivalent to doing a search on the GettyImages.com site without being logged in (anonymous search).  If you are a Getty Images API customer and would like to ensure that your API searches return only assets that you have a license to use, you need to also include an authorization token in the header of your request.  Please consult our [Authorization FAQ](http://developers.gettyimages.com/en/authorization-faq.html) for more information on authorization tokens, and our [Authorization Workflows](https://github.com/gettyimages/gettyimages-api/blob/master/OAuth2Workflow.md) for code examples of getting a token.\n',
      operationId: 'getV3SearchEvents',
    },
  })
  .get('/v3/search/images', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V3Model.getV3SearchImagesQuery,
    headers: V3Model.getV3SearchImagesHeaders,
    response: { 200: 'ImageSearchItemSearchResults', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Search'],
      summary: 'Search for both creative and editorial images - *** DEPRECATED ***',
      description:
        '## _This endpoint draws from such a large diversity of content, the results will not be as relevant as when the more specific Creative or Editorial endpoints are used. Additionally, the response time for this endpoint is slower compared to that for Creative and Editorial-specific endpoints. For these reasons,_ _**it is highly recommended that those endpoints are used instead of this blended endpoint.**_\n\n\n\nYou\'ll need an API key and access token to use this resource.\n\nYou can show different information in the response by specifying values on the "fields" parameter (see details below).\nYou can search with only an API key, and that will give you search results that are equivalent to doing a search on the GettyImages.com site without being logged in (anonymous search).  If you are a Getty Images API customer and would like to ensure that your API searches return only assets that you have a license to use, you need to also include an authorization token in the header of your request.  Please consult our [Authorization FAQ](http://developers.gettyimages.com/en/authorization-faq.html) for more information on authorization tokens, and our [Authorization Workflows](https://github.com/gettyimages/gettyimages-api/blob/master/OAuth2Workflow.md) for code examples of getting a token.<br>\nTo include your API token in the search request, add it to the headers as a Bearer token (example in curl):\n\n\t-H "Authorization: Bearer <your-token>"\n\nSearch requests without a phrase parameter are not supported and may not always work.\n\n## Working with Fields Sets\n\nFields sets are used in the **fields** request parameter to receive a suite of metadata fields. The following fields sets are available:\n\n#### Summary Fields Set\n\nThe **summary_set** query string parameter fields value represents a small batch of metadata fields that are often used to build search response results. The following fields are provided for every image in your result set when you include **summary_set** in your request.\n\n```\n{\n    "images": \n    [\n        "asset_family",\n        "caption",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "display_sizes": \n        [\n            {\n                "name": "thumb"\n            }\n        ],\n        "license_model",\n        "max_dimensions",\n        "title"\n    ]\n}\n```\n\n#### Detail Fields Set\n\nThe **detail_set** query string parameter fields value represents a large batch of metadata fields that are often used to build a detailed view of images. \nThe following fields are provided for every image in your result set when you include **detail_set** in your request.\n\n```\n{\n    "images": \n    [\n        "allowed_use",\n        "artist",\n        "asset_family",\n        "call_for_image",\n        "caption",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "copyright",\n        "date_created",\n        "display_sizes": \n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "editorial_segments",\n        "event_ids",\n        "graphical_style",\n        "license_model",\n        "max_dimensions",\n        "orientation",\n        "product_types",\n        "quality_rank",\n        "referral_destinations",\n        "title"\n    ]\n]\n```\n\n#### Display Fields Set\n\nThe **display_set** query string parameter fields value represents the fields that provide you with URLs for the low resolution files that are most \nfrequently used to build a UI displaying search results. The following fields are provided for every image in your result set when you include **display_set**\nin your request.\n\nThe URI provided is subject to change at any time and must be used as-is with no modification.\n\n```\n{\n    "images":\n    [\n        "display_sizes": \n        [\n            {\n                "is_watermarked": <boolean>,\n                "name": "comp",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "preview",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "thumb",\n                "uri": "<link>"\n            }\n        ]\n    ]\n}\n```\n\n## Request Usage Considerations\n\n- Specifying the "entity_details" response field can have significant performance implications. The field should be used only when necessary.\n',
      operationId: 'getV3SearchImages',
    },
  })
  .get('/v3/search/images/creative', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V3Model.getV3SearchImagesCreativeQuery,
    headers: V3Model.getV3SearchImagesCreativeHeaders,
    response: {
      200: 'CreativeImageSearchResults',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Search'],
      summary: 'Search for creative images only',
      description:
        'Use this endpoint to search our contemporary stock photos, illustrations and archival images.\n\nYou\'ll need an API key and access token to use this resource.\n \nYou can show different information in the response by specifying values on the "fields" parameter (see details below).\nYou can search with only an API key, and that will give you search results that are equivalent to doing a search on the GettyImages.com site without being logged in (anonymous search).  If you are a Getty Images API customer and would like to ensure that your API searches return only assets that you have a license to use, you need to also include an authorization token in the header of your request.  Please consult our [Authorization FAQ](http://developers.gettyimages.com/en/authorization-faq.html) for more information on authorization tokens, and our [Authorization Workflows](https://github.com/gettyimages/gettyimages-api/blob/master/OAuth2Workflow.md) for code examples of getting a token.\n\nSearch requests without a phrase parameter are not supported and may not always work.\n\n## Working with Fields Sets\n\nFields sets are used in the **fields** request parameter to receive a suite of metadata fields. The following fields sets are available:\n\n#### Summary Fields Set\n\nThe **summary_set** query string parameter fields value represents a small batch of metadata fields that are often used to \nbuild search response results. The following fields are provided for every image in your result set when you include **summary_set** in your request.\n\n```\n{\n    "images": \n    [\n        "asset_family",\n        "caption",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "display_sizes": \n        [\n            {\n                "name": "thumb"\n            }\n        ],\n        "license_model",\n        "max_dimensions",\n        "title"\n    ]\n}\n```\n\n#### Detail Fields Set\n\nThe **detail_set** query string parameter fields value represents a large batch of metadata fields that are often used to \nbuild a detailed view of images. The following fields are provided for every image in your result set when you include **detail_set** in your request.\n\n```\n{\n    "images": \n    [\n        "allowed_use",\n        "artist",\n        "asset_family",\n        "call_for_image",\n        "caption",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "copyright",\n        "date_created",\n        "display_sizes": \n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "editorial_segments",\n        "event_ids",\n        "graphical_style",\n        "license_model",\n        "max_dimensions",\n        "orientation",\n        "product_types",\n        "quality_rank",\n        "referral_destinations",\n        "title"\n    ]\n]\n```\n\n#### Display Fields Set\n\nThe **display_set** query string parameter fields value represents the fields that provide you with URLs for the low resolution\nfiles that are most frequently used to build a UI displaying search results. The following fields are provided for every image \nin your result set when you include **display_set** in your request.\n\nThe URI provided is subject to change at any time and must be used as-is with no modification.\n\n```\n{\n    "images":\n    [\n        "display_sizes": \n        [\n            {\n                "is_watermarked": <boolean>,\n                "name": "comp",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "preview",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "thumb",\n                "uri": "<link>"\n            }\n        ]\n    ]\n}\n```',
      operationId: 'getV3SearchImagesCreative',
    },
  })
  .get('/v3/search/images/creative/by-image', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V3Model.getV3SearchImagesCreativeByImageQuery,
    headers: V3Model.getV3SearchImagesCreativeByImageHeaders,
    response: {
      200: 'SearchByImageResourceResults',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Search'],
      summary: 'Search for creative images based on url',
      description:
        "Search for **similar creative images** by passing an `image_url` to an uploaded image OR an `asset_id` of an asset in our catalog.  All responses will have the `exclude_nudity` filter automatically applied.\n\n## Searching by URL\n\nBefore calling the search by image endpoint, an image in JPEG format must be uploaded to `https://api.gettyimages.com/v3/search/by-image/uploads/{CLIENT_IMAGE.jpg}`, where the client defines the `{CLIENT_IMAGE.jpg}` portion of the URL.\n\nFor example, using cURL:\n\n``` sh\ncurl -i -X PUT https://api.gettyimages.com/v3/search/by-image/uploads/my-test-image.jpg -H 'Content-Type: image/jpeg' -H 'Api-Key: API_KEY' --data-binary \"@testimage.jpg\"\n```\n\nOnce the image has been uploaded, use the full URL in the `image_url` parameter, e.g. `image_url=https://api.gettyimages.com/v3/search/by-image/uploads/my-test-image.jpg`.\n\n- Uploaded files must be 10MB or smaller.\n- Uploads to the same URL will overwrite each other, so ensure that the client application is handling naming uniqueness appropriately.\n- Uploads expire after 24 hours.\n- Uploads and searches must be performed using the _same_ API Key.\n\n## Searching by asset id\n\nWhen searching by `asset_id`, any image or video asset id in the Getty/iStock catalog can be used as the source for similar images.\n",
      operationId: 'getV3SearchImagesCreativeByImage',
    },
  })
  .get('/v3/search/images/editorial', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V3Model.getV3SearchImagesEditorialQuery,
    headers: V3Model.getV3SearchImagesEditorialHeaders,
    response: { 200: 'EditorialImageSearchResults', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Search'],
      summary: 'Search for editorial images only',
      description:
        'Use this endpoint to search our editorial stock photos, illustrations and archival images.  Editorial images represent newsworthy events or illustrate matters of general interest, such as news, sport and entertainment and are generally intended for editorial use.\n\nYou\'ll need an API key and access token to use this resource.\n\nYou can show different information in the response by specifying values on the "fields" parameter (see details below).\nYou can search with only an API key, and that will give you search results that are equivalent to doing a search on the GettyImages.com site without being logged in (anonymous search).  If you are a Getty Images API customer and would like to ensure that your API searches return only assets that you have a license to use, you need to also include an authorization token in the header of your request.  Please consult our [Authorization FAQ](http://developers.gettyimages.com/en/authorization-faq.html) for more information on authorization tokens, and our [Authorization Workflows](https://github.com/gettyimages/gettyimages-api/blob/master/OAuth2Workflow.md) for code examples of getting a token.\nTo include your API token in the search request, add it to the headers as a Bearer token (example in curl):\n\n\t-H "Authorization: Bearer <your-token>"\n\nSearch requests without a phrase parameter are not supported and may not always work.\n\n## Working with Fields Sets\n\nFields sets are used in the **fields** request parameter to receive a suite of metadata fields. The following fields sets are available:\n\n#### Summary Fields Set\n\nThe **summary_set** query string parameter fields value represents a small batch of metadata fields that are often used to build search response results. The following fields are provided for every image in your result set when you include **summary_set** in your request.\n\n```\n{\n    "images": \n    [\n        "asset_family",\n        "caption",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "display_sizes": \n        [\n            {\n                "name": "thumb"\n            }\n        ],\n        "license_model",\n        "max_dimensions",\n        "title"\n    ]\n}\n```\n\n#### Detail Fields Set\n\nThe **detail_set** query string parameter fields value represents a large batch of metadata fields that are often used to build a detailed view of images. The following fields are provided for every image in your result set when you include **detail_set** in your request.\n\n```\n{\n    "images": \n    [\n        "allowed_use",\n        "artist",\n        "asset_family",\n        "call_for_image",\n        "caption",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "copyright",\n        "date_created",\n        "display_sizes": \n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "editorial_segments",\n        "event_ids",\n        "graphical_style",\n        "license_model",\n        "max_dimensions",\n        "orientation",\n        "product_types",\n        "quality_rank",\n        "referral_destinations",\n        "title"\n    ]\n]\n```\n\n#### Display Fields Set\n\nThe **display_set** query string parameter fields value represents the fields that provide you with URLs for the low resolution files that are most frequently used to build a UI displaying search results. The following fields are provided for every image in your result set when you include **display_set** in your request.\n\nThe URI provided is subject to change at any time and must be used as-is with no modification.\n\n```\n{\n    "images":\n    [\n        "display_sizes": \n        [\n            {\n                "is_watermarked": <boolean>,\n                "name": "comp",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "preview",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "thumb",\n                "uri": "<link>"\n            }\n        ]\n    ]\n}\n```',
      operationId: 'getV3SearchImagesEditorial',
    },
  })
  .get('/v3/search/videos/creative', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V3Model.getV3SearchVideosCreativeQuery,
    headers: V3Model.getV3SearchVideosCreativeHeaders,
    response: {
      200: 'CreativeVideoSearchResults',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Search'],
      summary: 'Search for creative videos',
      description:
        'Use this endpoint to search premium stock video, from archival film to contemporary 4K and HD footage.\n\nYou\'ll need an API key and access token to use this resource.\n\nYou can show different information in the response by specifying values on the "fields" parameter (see details below).\nYou can search with only an API key, and that will give you search results that are equivalent to doing a search on the GettyImages.com site without\nbeing logged in (anonymous search).  If you are a Getty Images API customer and would like to ensure that your API searches return only \nassets that you have a license to use, you need to also include an authorization token in the header of your request.\nPlease consult our [Authorization FAQ](http://developers.gettyimages.com/en/authorization-faq.html) for more information on authorization tokens.\n\nSearch requests without a phrase parameter are not supported and may not always work.\n\n## Working with Fields Sets\n\nFields sets are used in the **fields** request parameter to receive a suite of metadata fields. The following fields sets are available:\n\n#### Summary Fields Set\n\nThe **summary_set** query string parameter fields value represents a small batch of metadata fields that are often used to build search\nresponse results. The following fields are provided for every video in your result set when you include **summary_set** in your request.\n\n```\n{\n    "videos": \n    [\n        "asset_family", \n        "caption",\n        "collection_code",\n        "collection_name",\n        "display_sizes":\n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "license_model",\n        "title"\n    ]\n}\n```\n\n#### Detail Fields Set\n\nThe **detail_set** query string parameter fields value represents a large batch of metadata fields that are often used to build a \ndetailed view of videos. The following fields are provided for every video in your result set when you include **detail_set** in your request.\n\n```\n{\n    "videos": \n    [\n        "allowed_use",\n        "artist",\n        "asset_family", \n\t\t"call_for_image",\n        "caption", \n        "clip_length",\n        "collection_code",\n        "collection_id",\n        "collection_name", \n        "color_type",\n        "copyright",\n        "date_created",\n        "display_sizes":\n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "era",\n        "license_model",\n        "mastered_to",\n        "originally_shot_on",\n        "product_types",\n        "quality_rank",\n        "shot_speed",\n        "source",\n        "title"\n    ]\n}\n```\n\n#### Display Fields Set\n\nThe **display_set** query string parameter fields value represents the fields that provide you with URLs for the low resolution files \nthat are most frequently used to build a UI displaying search results. The following fields are provided for every video in your result \nset when you include **display_set** in your request.\n\nThe URI provided is subject to change at any time and must be used as-is with no modification.\n\n```\n{\n    "videos":\n    [\n        "display_sizes": \n        [\n            {\n                "is_watermarked": <boolean>,\n                "name": "comp",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "preview",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "thumb",\n                "uri": "<link>"\n            }\n        ]\n    ]\n}\n```',
      operationId: 'getV3SearchVideosCreative',
    },
  })
  .get('/v3/search/videos/creative/by-image', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V3Model.getV3SearchVideosCreativeByImageQuery,
    headers: V3Model.getV3SearchVideosCreativeByImageHeaders,
    response: {
      200: 'CreativeVideoSearchResults',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Search'],
      summary: 'Search for creative videos based on url',
      description:
        "Search for **similar creative videos** by passing an `image_url` to an uploaded image/frame grab from a video OR an `asset_id` of an asset in our catalog.  All responses will have the `exclude_nudity` filter automatically applied.\n\n## Searching by URL\n\nBefore calling the search by image endpoint, an image or frame grab in JPEG format must be uploaded to `https://api.gettyimages.com/v3/search/by-image/uploads/{CLIENT_IMAGE.jpg}`, where the client defines the `{CLIENT_IMAGE.jpg}` portion of the URL.\n\nFor example, using cURL:\n\n``` sh\ncurl -i -X PUT https://api.gettyimages.com/v3/search/by-image/uploads/my-test-image.jpg -H 'Content-Type: image/jpeg' -H 'Api-Key: API_KEY' --data-binary \"@testimage.jpg\"\n```\n\nOnce the image has been uploaded, use the full URL in the `image_url` parameter, e.g. `image_url=https://api.gettyimages.com/v3/search/by-image/uploads/my-test-image.jpg`.\n\n- Uploaded files must be 10MB or smaller\n- Uploads to the same URL will overwrite each other, so ensure that the client application is handling naming uniqueness appropriately.\n- Uploads expire after 24 hours.\n- Uploads and searches must be performed using the _same_ API Key.\n\n## Searching by asset id\n\nWhen searching by `asset_id`, any image or video asset id in the Getty/iStock catalog can be used as the source for similar videos.\n",
      operationId: 'getV3SearchVideosCreativeByImage',
    },
  })
  .get('/v3/search/videos/editorial', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V3Model.getV3SearchVideosEditorialQuery,
    headers: V3Model.getV3SearchVideosEditorialHeaders,
    response: { 200: 'EditorialVideoSearchResults', 400: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Search'],
      summary: 'Search for editorial videos',
      description:
        'Use this endpoint to search current and archival video clips of celebrities, newsmakers, and events.\n\nYou\'ll need an API key and access token to use this resource.\n\nYou can show different information in the response by specifying values on the "fields" parameter (see details below).\nYou can search with only an API key, and that will give you search results that are equivalent to doing a search on the GettyImages.com site without being logged in (anonymous search).  If you are a Getty Images API customer and would like to ensure that your API searches return only assets that you have a license to use, you need to also include an authorization token in the header of your request.  Please consult our [Authorization FAQ](http://developers.gettyimages.com/en/authorization-faq.html) for more information on authorization tokens, and our [Authorization Workflows](https://github.com/gettyimages/gettyimages-api/blob/master/OAuth2Workflow.md) for code examples of getting a token.\n\nSearch requests without a phrase parameter are not supported and may not always work.\n\n## Working with Fields Sets\n\nFields sets are used in the **fields** request parameter to receive a suite of metadata fields. The following fields sets are available:\n\n#### Summary Fields Set\n\nThe **summary_set** query string parameter fields value represents a small batch of metadata fields that are often used to build search response results. The following fields are provided for every video in your result set when you include **summary_set** in your request.\n\n```\n{\n    "videos": \n    [\n        "asset_family", \n        "caption",\n        "collection_code",\n        "collection_name",\n        "display_sizes":\n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "license_model",\n        "title"\n    ]\n}\n```\n\n#### Detail Fields Set\n\nThe **detail_set** query string parameter fields value represents a large batch of metadata fields that are often used to build a detailed view of videos. The following fields are provided for every video in your result set when you include **detail_set** in your request.\n\n```\n{\n    "videos": \n    [\n        "allowed_use",\n        "artist",\n        "asset_family", \n\t\t"call_for_image",\n        "caption", \n        "clip_length",\n        "collection_code",\n        "collection_id",\n        "collection_name", \n        "color_type",\n        "copyright",\n        "date_created",\n        "display_sizes":\n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "era",\n        "event_ids",\n        "license_model",\n        "mastered_to",\n        "originally_shot_on",\n        "product_types",\n        "quality_rank",\n        "shot_speed",\n        "source",\n        "title"\n    ]\n}\n```\n\n#### Display Fields Set\n\nThe **display_set** query string parameter fields value represents the fields that provide you with URLs for the low resolution files that are most frequently used to build a UI displaying search results. The following fields are provided for every video in your result set when you include **display_set** in your request.\n\nThe URI provided is subject to change at any time and must be used as-is with no modification.\n\n```\n{\n    "videos":\n    [\n        "display_sizes": \n        [\n            {\n                "is_watermarked": <boolean>,\n                "name": "comp",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "preview",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "thumb",\n                "uri": "<link>"\n            }\n        ]\n    ]\n}\n```',
      operationId: 'getV3SearchVideosEditorial',
    },
  })
  .put('/v3/usage-batches/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.putV3UsageBatchesByIdParams,
    body: 'ReportUsageBatchRequest',
    response: {
      201: 'ReportUsageBatchResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['Usage'],
      summary: 'Report usage of assets via a batch format.',
      description:
        "# Report Usage\n\nUse this endpoint to report the usages of a set of assets. The count of assets submitted in a single batch to this endpoint is limited to 1000. Note that all asset Ids specified must be valid or the operation will fail causing no usages to be recorded. In this case, you will need to remove the invalid asset Ids from the query request and re-submit the query.\n\n##  Quickstart\n\nYou'll need an API key and a [Resource Owner Grant](http://developers.gettyimages.com/en/authorization-faq.html) access token to use this resource.\nPlease see our [Getting Started](http://developers.gettyimages.com/en/getting-started.html) page for more information on how to sign up for an API key. \n\n_Note_: Date of use can be in any unambiguous date format.\n",
      operationId: 'putV3UsageBatchesById',
    },
  })
  .get('/v3/videos', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V3Model.getV3VideosQuery,
    headers: V3Model.getV3VideosHeaders,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Videos'],
      summary: 'Get metadata for multiple videos by supplying multiple video ids',
      description:
        'Use this endpoint to return detailed video metadata for all the specified video ids.\n\nYou\'ll need an API key and access token to use this resource.\n\nYou can show different information in the response by specifying values on the "fields" parameter (see details below).\nYou can search with only an API key, and that will give you search results that are equivalent to doing a search on the GettyImages.com site without being logged in (anonymous search).  If you are a Getty Images API customer and would like to ensure that your API searches return only assets that you have a license to use, you need to also include an authorization token in the header of your request.  Please consult our [Authorization FAQ](http://developers.gettyimages.com/en/authorization-faq.html) for more information on authorization tokens, and our [Authorization Workflows](https://github.com/gettyimages/gettyimages-api/blob/master/OAuth2Workflow.md) for code examples of getting a token.\n\n## Working with Fields Sets\n\nFields sets are used in the **fields** request parameter to receive a suite of metadata fields. The following fields sets are available:\n\n#### Summary Fields Set\n\nThe **summary_set** query string parameter fields value represents a small batch of metadata fields that are often used to build search response results. The following fields are provided for every video in your result set when you include **summary_set** in your request.\n\n```\n{\n    "videos": \n    [\n        "asset_family",\n        "caption",\n        "collection_code",\n        "collection_name",\n        "display_sizes":\n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "license_model",\n        "title"\n    ]\n}\n```\n\n#### Detail Fields Set\n\nThe **detail_set** query string parameter fields value represents a large batch of metadata fields that are often used to build a detailed view of videos. The following fields are provided for every video in your result set when you include **detail_set** in your request.\n\n```\n{\n    "videos": \n    [\n        "allowed_use",\n        "artist",\n        "asset_family",\n\t\t"call_for_image",\n        "caption",\n        "clip_length",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "color_type",\n        "copyright",\n        "date_created",\n        "display_sizes":\n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "download_sizes",\n        "era",\n        "event_ids",\n        "license_model",\n        "mastered_to",\n        "originally_shot_on",\n        "product_types",\n        "quality_rank",\n        "shot_speed",\n        "source",\n        "title"\n    ]\n}\n```\n\n#### Display Fields Set\n\nThe **display_set** query string parameter fields value represents the fields that provide you with URLs for the low resolution files that are most frequently used to build a UI displaying search results. The following fields are provided for every video in your result set when you include **display_set** in your request.\n\nThe URI provided is subject to change at any time and must be used as-is with no modification.\n\n```\n{\n    "videos":\n    [\n      {\n        "display_sizes": \n        [\n            {\n                "is_watermarked": <boolean>,\n                "name": "comp",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "preview",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "thumb",\n                "uri": "<link>"\n            }\n        ],\n        "key_frames": [\n            {\n              "uri": "<link>"\n            },\n            {\n              "uri": "<link>"\n            },\n            {\n              "uri": "<link>"\n            },\n            {\n              "uri": "<link>"\n            },\n            {\n              "uri": "<link>"\n            }\n        ]\n      }\n    ]\n}\n```\n\n## Request Usage Considerations\n\n- Specifying the "entity_details" response field can have significant performance implications. The field should be used only when necessary.\n',
      operationId: 'getV3Videos',
    },
  })
  .get('/v3/videos/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V3Model.getV3VideosByIdParams,
    query: V3Model.getV3VideosByIdQuery,
    headers: V3Model.getV3VideosByIdHeaders,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Videos'],
      summary: 'Get metadata for a single video by supplying one video id',
      description:
        'Use this endpoint to return detailed video metadata for the specified video id.\n\nYou\'ll need an API key and access token to use this resource.\n\nYou can show different information in the response by specifying values on the "fields" parameter (see details below).\nYou can search with only an API key, and that will give you search results that are equivalent to doing a search on the GettyImages.com site without being logged in (anonymous search).  If you are a Getty Images API customer and would like to ensure that your API searches return only assets that you have a license to use, you need to also include an authorization token in the header of your request.  Please consult our [Authorization FAQ](http://developers.gettyimages.com/en/authorization-faq.html) for more information on authorization tokens, and our [Authorization Workflows](https://github.com/gettyimages/gettyimages-api/blob/master/OAuth2Workflow.md) for code examples of getting a token.\n\n## Working with Fields Sets\n\nFields sets are used in the **fields** request parameter to receive a suite of metadata fields. The following fields sets are available:\n\n#### Summary Fields Set\n\nThe **summary_set** query string parameter fields value represents a small batch of metadata fields that are often used to build search response results. The following fields are provided for every video in your result set when you include **summary_set** in your request.\n\n```\n{\n    "videos":\n    [\n        "asset_family",\n        "caption",\n        "collection_code",\n        "collection_name",\n        "display_sizes":\n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "license_model",\n        "title"\n    ]\n}\n```\n\n#### Detail Fields Set\n\nThe **detail_set** query string parameter fields value represents a large batch of metadata fields that are often used to build a detailed view of videos. The following fields are provided for every video in your result set when you include **detail_set** in your request.\n\n```\n{\n    "videos":\n    [\n        "allowed_use",\n        "artist",\n        "asset_family",\n\t\t"call_for_image",\n        "caption",\n        "clip_length",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "color_type",\n        "copyright",\n        "date_created",\n        "display_sizes":\n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "download_sizes",\n        "era",\n        "event_ids",\n        "license_model",\n        "mastered_to",\n        "originally_shot_on",\n        "product_types",\n        "quality_rank",\n        "shot_speed",\n        "source",\n        "title"\n    ]\n}\n```\n\n#### Display Fields Set\n\nThe **display_set** query string parameter fields value represents the fields that provide you with URLs for the low resolution files that are most frequently used to build a UI displaying search results. The following fields are provided for every video in your result set when you include **display_set** in your request.\n\nThe URI provided is subject to change at any time and must be used as-is with no modification.\n\n```\n{\n    "display_sizes": [\n        {\n            "is_watermarked": <boolean>,\n            "name": "comp",\n            "uri": "<link>"\n        },\n        {\n            "is_watermarked": <boolean>,\n            "name": "preview",\n            "uri": "<link>"\n        },\n        {\n            "is_watermarked": <boolean>,\n            "name": "thumb",\n            "uri": "<link>"\n        }\n    ],\n    "key_frames": [\n        {\n            "uri": "<link>"\n        },\n        {\n            "uri": "<link>"\n        },\n        {\n            "uri": "<link>"\n        },\n        {\n            "uri": "<link>"\n        },\n        {\n            "uri": "<link>"\n        }\n    ]\n}\n```\n\n## Request Usage Considerations\n\n- Specifying the "entity_details" response field can have significant performance implications. The field should be used only when necessary.\n',
      operationId: 'getV3VideosById',
    },
  })
  .get('/v3/videos/:id/downloadhistory', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V3Model.getV3VideosByIdDownloadhistoryParams,
    query: V3Model.getV3VideosByIdDownloadhistoryQuery,
    headers: V3Model.getV3VideosByIdDownloadhistoryHeaders,
    response: {
      200: 'AssetDownloadHistoryResults',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Videos'],
      summary: "Returns information about a customer's download history for a specific asset",
      operationId: 'getV3VideosByIdDownloadhistory',
    },
  })
  .get('/v3/videos/:id/same-series', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V3Model.getV3VideosByIdSameSeriesParams,
    query: V3Model.getV3VideosByIdSameSeriesQuery,
    headers: V3Model.getV3VideosByIdSameSeriesHeaders,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Videos'],
      summary: 'Retrieve creative videos from the same series',
      description:
        'This endpoint will provide the list of videos, if any exist, from the same series as the specified creative asset id. These images are typically from the same photo shoot. This functionality will not work for editorial assets.\n\nYou\'ll need an API key and access token to use this resource.\n\n## Working with Fields Sets\n\nFields sets are used in the **fields** request parameter to receive a suite of metadata fields. The following fields sets are available:\n\n#### Summary Fields Set\n\nThe **summary_set** query string parameter fields value represents a small batch of metadata fields that are often used to build search response results. The following fields are provided for every video in your result set when you include **summary_set** in your request.\n\n```\n{\n    "videos":\n    [\n        "asset_family",\n        "caption",\n        "collection_code",\n        "collection_name",\n        "display_sizes":\n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "license_model",\n        "title"\n    ]\n}\n```\n\n#### Detail Fields Set\n\nThe **detail_set** query string parameter fields value represents a large batch of metadata fields that are often used to build a detailed view of videos. The following fields are provided for every video in your result set when you include **detail_set** in your request.\n\n```\n{\n    "videos":\n    [\n        "allowed_use",\n        "artist",\n        "asset_family",\n\t\t"call_for_image",\n        "caption",\n        "clip_length",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "color_type",\n        "copyright",\n        "date_created",\n        "display_sizes":\n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "download_sizes",\n        "era",\n        "license_model",\n        "mastered_to",\n        "originally_shot_on",\n        "product_types",\n        "quality_rank",\n        "shot_speed",\n        "source",\n        "title"\n    ]\n}\n```\n\n#### Display Fields Set\n\nThe **display_set** query string parameter fields value represents the fields that provide you with URLs for the low resolution files that are most frequently used to build a UI displaying search results. The following fields are provided for every video in your result set when you include **display_set** in your request.\n\nThe URI provided is subject to change at any time and must be used as-is with no modification.\n\n```\n{\n    "videos":\n    [\n        "display_sizes": \n        [\n            {\n                "is_watermarked": <boolean>,\n                "name": "comp",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "preview",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "thumb",\n                "uri": "<link>"\n            }\n        ]\n    ]\n}\n```\n',
      operationId: 'getV3VideosByIdSameSeries',
    },
  })
  .get('/v3/videos/:id/similar', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V3Model.getV3VideosByIdSimilarParams,
    query: V3Model.getV3VideosByIdSimilarQuery,
    headers: V3Model.getV3VideosByIdSimilarHeaders,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Videos'],
      summary: 'Retrieve similar videos',
      description:
        'This endpoint will provide a list of videos that are similar to the specified asset id.\n\nYou\'ll need an API key and access token to use this resource.\n\n## Working with Fields Sets\n\nFields sets are used in the **fields** request parameter to receive a suite of metadata fields. The following fields sets are available:\n\n#### Summary Fields Set\n\nThe **summary_set** query string parameter fields value represents a small batch of metadata fields that are often used to build search response results. The following fields are provided for every video in your result set when you include **summary_set** in your request.\n\n```\n{\n    "videos": \n    [\n        "asset_family",\n        "caption",\n        "collection_code",\n        "collection_name",\n        "display_sizes":\n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "license_model",\n        "title"\n    ]\n}\n```\n\n#### Detail Fields Set\n\nThe **detail_set** query string parameter fields value represents a large batch of metadata fields that are often used to build a detailed view of videos. The following fields are provided for every video in your result set when you include **detail_set** in your request.\n\n```\n{\n    "videos": \n    [\n        "allowed_use",\n        "artist",\n        "asset_family",\n\t\t"call_for_image",\n        "caption",\n        "clip_length",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "color_type",\n        "copyright",\n        "date_created",\n        "display_sizes":\n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "download_sizes",\n        "era",\n        "event_ids",\n        "license_model",\n        "mastered_to",\n        "originally_shot_on",\n        "product_types",\n        "quality_rank",\n        "shot_speed",\n        "source",\n        "title"\n    ]\n}\n```\n\n#### Display Fields Set\n\nThe **display_set** query string parameter fields value represents the fields that provide you with URLs for the low resolution files that are most frequently used to build a UI displaying search results. The following fields are provided for every video in your result set when you include **display_set** in your request.\n\nThe URI provided is subject to change at any time and must be used as-is with no modification.\n\n```\n{\n    "videos":\n    [\n        "display_sizes": \n        [\n            {\n                "is_watermarked": <boolean>,\n                "name": "comp",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "preview",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "thumb",\n                "uri": "<link>"\n            }\n        ]\n    ]\n}\n```',
      operationId: 'getV3VideosByIdSimilar',
    },
  })
