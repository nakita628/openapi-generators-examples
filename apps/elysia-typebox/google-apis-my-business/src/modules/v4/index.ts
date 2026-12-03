import { Elysia } from 'elysia'
import {
  AccountSchema,
  AccountStateSchema,
  AdWordsLocationExtensionsSchema,
  AdminSchema,
  AnswerSchema,
  AttributeSchema,
  AttributeMetadataSchema,
  AttributeValueMetadataSchema,
  AttributionSchema,
  AuthorSchema,
  BasicMetricsRequestSchema,
  BatchGetBusinessCategoriesResponseSchema,
  BatchGetLocationsRequestSchema,
  BatchGetLocationsResponseSchema,
  BatchGetReviewsRequestSchema,
  BatchGetReviewsResponseSchema,
  BusinessHoursSchema,
  CallToActionSchema,
  CategorySchema,
  ChainSchema,
  ChainNameSchema,
  ChainUrlSchema,
  DateSchema,
  DimensionalMetricValueSchema,
  DimensionsSchema,
  DrivingDirectionMetricsRequestSchema,
  DuplicateSchema,
  EmptySchema,
  GoogleLocationSchema,
  InsuranceNetworkSchema,
  InvitationSchema,
  ItemSchema,
  LabelSchema,
  LatLngSchema,
  ListAccountsResponseSchema,
  ListAnswersResponseSchema,
  ListAttributeMetadataResponseSchema,
  ListBusinessCategoriesResponseSchema,
  ListCustomerMediaItemsResponseSchema,
  ListInsuranceNetworksResponseSchema,
  ListInvitationsResponseSchema,
  ListLocalPostsResponseSchema,
  ListLocationAdminsResponseSchema,
  ListLocationsResponseSchema,
  ListMediaItemsResponseSchema,
  ListQuestionsResponseSchema,
  ListReviewsResponseSchema,
  ListVerificationsResponseSchema,
  LocalPostSchema,
  LocalPostEventSchema,
  LocalPostMetricsSchema,
  LocalPostOfferSchema,
  LocationSchema,
  LocationAssociationSchema,
  LocationDrivingDirectionMetricsSchema,
  LocationKeySchema,
  LocationMetricsSchema,
  LocationReviewSchema,
  LocationStateSchema,
  MediaInsightsSchema,
  MediaItemSchema,
  MediaItemDataRefSchema,
  MetadataSchema,
  MetricRequestSchema,
  MetricValueSchema,
  MoneySchema,
  MoreHoursSchema,
  MoreHoursTypeSchema,
  NotificationsSchema,
  OpenInfoSchema,
  OrganizationInfoSchema,
  PlaceInfoSchema,
  PlacesSchema,
  PointRadiusSchema,
  PostalAddressSchema,
  PriceListSchema,
  ProfileSchema,
  QuestionSchema,
  RegionCountSchema,
  RelationshipDataSchema,
  RepeatedEnumAttributeValueSchema,
  ReportLocalPostInsightsRequestSchema,
  ReportLocalPostInsightsResponseSchema,
  ReportLocationInsightsRequestSchema,
  ReportLocationInsightsResponseSchema,
  ReviewSchema,
  ReviewReplySchema,
  ReviewerSchema,
  SearchChainsResponseSchema,
  SearchGoogleLocationsRequestSchema,
  SearchGoogleLocationsResponseSchema,
  SectionSchema,
  ServiceAreaBusinessSchema,
  ServiceTypeSchema,
  SpecialHourPeriodSchema,
  SpecialHoursSchema,
  StartUploadMediaItemDataRequestSchema,
  TargetLocationSchema,
  TimeDimensionSchema,
  TimeIntervalSchema,
  TimeOfDaySchema,
  TimePeriodSchema,
  TimeRangeSchema,
  TopDirectionSourcesSchema,
  UpsertAnswerRequestSchema,
  UrlAttributeValueSchema,
  VerificationSchema,
} from '../../components/schemas'
import { V4Model } from './model'

export const v4 = new Elysia()
  .model({
    Account: AccountSchema,
    AccountState: AccountStateSchema,
    AdWordsLocationExtensions: AdWordsLocationExtensionsSchema,
    Admin: AdminSchema,
    Answer: AnswerSchema,
    Attribute: AttributeSchema,
    AttributeMetadata: AttributeMetadataSchema,
    AttributeValueMetadata: AttributeValueMetadataSchema,
    Attribution: AttributionSchema,
    Author: AuthorSchema,
    BasicMetricsRequest: BasicMetricsRequestSchema,
    BatchGetBusinessCategoriesResponse: BatchGetBusinessCategoriesResponseSchema,
    BatchGetLocationsRequest: BatchGetLocationsRequestSchema,
    BatchGetLocationsResponse: BatchGetLocationsResponseSchema,
    BatchGetReviewsRequest: BatchGetReviewsRequestSchema,
    BatchGetReviewsResponse: BatchGetReviewsResponseSchema,
    BusinessHours: BusinessHoursSchema,
    CallToAction: CallToActionSchema,
    Category: CategorySchema,
    Chain: ChainSchema,
    ChainName: ChainNameSchema,
    ChainUrl: ChainUrlSchema,
    Date: DateSchema,
    DimensionalMetricValue: DimensionalMetricValueSchema,
    Dimensions: DimensionsSchema,
    DrivingDirectionMetricsRequest: DrivingDirectionMetricsRequestSchema,
    Duplicate: DuplicateSchema,
    Empty: EmptySchema,
    GoogleLocation: GoogleLocationSchema,
    InsuranceNetwork: InsuranceNetworkSchema,
    Invitation: InvitationSchema,
    Item: ItemSchema,
    Label: LabelSchema,
    LatLng: LatLngSchema,
    ListAccountsResponse: ListAccountsResponseSchema,
    ListAnswersResponse: ListAnswersResponseSchema,
    ListAttributeMetadataResponse: ListAttributeMetadataResponseSchema,
    ListBusinessCategoriesResponse: ListBusinessCategoriesResponseSchema,
    ListCustomerMediaItemsResponse: ListCustomerMediaItemsResponseSchema,
    ListInsuranceNetworksResponse: ListInsuranceNetworksResponseSchema,
    ListInvitationsResponse: ListInvitationsResponseSchema,
    ListLocalPostsResponse: ListLocalPostsResponseSchema,
    ListLocationAdminsResponse: ListLocationAdminsResponseSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    ListMediaItemsResponse: ListMediaItemsResponseSchema,
    ListQuestionsResponse: ListQuestionsResponseSchema,
    ListReviewsResponse: ListReviewsResponseSchema,
    ListVerificationsResponse: ListVerificationsResponseSchema,
    LocalPost: LocalPostSchema,
    LocalPostEvent: LocalPostEventSchema,
    LocalPostMetrics: LocalPostMetricsSchema,
    LocalPostOffer: LocalPostOfferSchema,
    Location: LocationSchema,
    LocationAssociation: LocationAssociationSchema,
    LocationDrivingDirectionMetrics: LocationDrivingDirectionMetricsSchema,
    LocationKey: LocationKeySchema,
    LocationMetrics: LocationMetricsSchema,
    LocationReview: LocationReviewSchema,
    LocationState: LocationStateSchema,
    MediaInsights: MediaInsightsSchema,
    MediaItem: MediaItemSchema,
    MediaItemDataRef: MediaItemDataRefSchema,
    Metadata: MetadataSchema,
    MetricRequest: MetricRequestSchema,
    MetricValue: MetricValueSchema,
    Money: MoneySchema,
    MoreHours: MoreHoursSchema,
    MoreHoursType: MoreHoursTypeSchema,
    Notifications: NotificationsSchema,
    OpenInfo: OpenInfoSchema,
    OrganizationInfo: OrganizationInfoSchema,
    PlaceInfo: PlaceInfoSchema,
    Places: PlacesSchema,
    PointRadius: PointRadiusSchema,
    PostalAddress: PostalAddressSchema,
    PriceList: PriceListSchema,
    Profile: ProfileSchema,
    Question: QuestionSchema,
    RegionCount: RegionCountSchema,
    RelationshipData: RelationshipDataSchema,
    RepeatedEnumAttributeValue: RepeatedEnumAttributeValueSchema,
    ReportLocalPostInsightsRequest: ReportLocalPostInsightsRequestSchema,
    ReportLocalPostInsightsResponse: ReportLocalPostInsightsResponseSchema,
    ReportLocationInsightsRequest: ReportLocationInsightsRequestSchema,
    ReportLocationInsightsResponse: ReportLocationInsightsResponseSchema,
    Review: ReviewSchema,
    ReviewReply: ReviewReplySchema,
    Reviewer: ReviewerSchema,
    SearchChainsResponse: SearchChainsResponseSchema,
    SearchGoogleLocationsRequest: SearchGoogleLocationsRequestSchema,
    SearchGoogleLocationsResponse: SearchGoogleLocationsResponseSchema,
    Section: SectionSchema,
    ServiceAreaBusiness: ServiceAreaBusinessSchema,
    ServiceType: ServiceTypeSchema,
    SpecialHourPeriod: SpecialHourPeriodSchema,
    SpecialHours: SpecialHoursSchema,
    StartUploadMediaItemDataRequest: StartUploadMediaItemDataRequestSchema,
    TargetLocation: TargetLocationSchema,
    TimeDimension: TimeDimensionSchema,
    TimeInterval: TimeIntervalSchema,
    TimeOfDay: TimeOfDaySchema,
    TimePeriod: TimePeriodSchema,
    TimeRange: TimeRangeSchema,
    TopDirectionSources: TopDirectionSourcesSchema,
    UpsertAnswerRequest: UpsertAnswerRequestSchema,
    UrlAttributeValue: UrlAttributeValueSchema,
    Verification: VerificationSchema,
  })
  .get('/v4/accounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: V4Model.mybusinessAccountsListQuery,
    response: { 200: 'ListAccountsResponse' },
    detail: {
      tags: ['accounts'],
      description:
        'Lists all of the accounts for the authenticated user. This includes all accounts that the user owns, as well as any accounts for which the user has management rights.',
      operationId: 'mybusiness.accounts.list',
    },
  })
  .post('/v4/accounts', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V4Model.mybusinessAccountsCreateQuery,
    body: 'Account',
    response: { 200: 'Account' },
    detail: {
      tags: ['accounts'],
      description:
        'Creates an account with the specified name and type under the given parent. - Personal accounts and Organizations cannot be created. - User Groups cannot be created with a Personal account as primary owner. - Location Groups cannot be created with a primary owner of a Personal account if the Personal account is in an Organization. - Location Groups cannot own Location Groups. ',
      operationId: 'mybusiness.accounts.create',
    },
  })
  .get('/v4/attributes', ({ query }) => { throw new Error('Not implemented') }, {
    query: V4Model.mybusinessAttributesListQuery,
    response: { 200: 'ListAttributeMetadataResponse' },
    detail: {
      tags: ['attributes'],
      description:
        'Returns the list of available attributes that would be available for a location with the given primary category and country.',
      operationId: 'mybusiness.attributes.list',
    },
  })
  .get('/v4/categories', ({ query }) => { throw new Error('Not implemented') }, {
    query: V4Model.mybusinessCategoriesListQuery,
    response: { 200: 'ListBusinessCategoriesResponse' },
    detail: {
      tags: ['categories'],
      description:
        "Returns a list of business categories. Search will match the category name but not the category ID. *Note:* Search only matches the front of a category name (that is, 'food' may return 'Food Court' but not 'Fast Food Restaurant').",
      operationId: 'mybusiness.categories.list',
    },
  })
  .get('/v4/categories:batchGet', ({ query }) => { throw new Error('Not implemented') }, {
    query: V4Model.mybusinessCategoriesBatchGetQuery,
    response: { 200: 'BatchGetBusinessCategoriesResponse' },
    detail: {
      tags: ['categories'],
      description:
        'Returns a list of business categories for the provided language and GConcept ids.',
      operationId: 'mybusiness.categories.batchGet',
    },
  })
  .get('/v4/chains:search', ({ query }) => { throw new Error('Not implemented') }, {
    query: V4Model.mybusinessChainsSearchQuery,
    response: { 200: 'SearchChainsResponse' },
    detail: {
      tags: ['chains'],
      description: 'Searches the chain based on chain name.',
      operationId: 'mybusiness.chains.search',
    },
  })
  .post('/v4/googleLocations:search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V4Model.mybusinessGoogleLocationsSearchQuery,
    body: 'SearchGoogleLocationsRequest',
    response: { 200: 'SearchGoogleLocationsResponse' },
    detail: {
      tags: ['googleLocations'],
      description:
        'Search all of the possible locations that are a match to the specified request.',
      operationId: 'mybusiness.googleLocations.search',
    },
  })
  .get('/v4/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V4Model.mybusinessChainsGetParams,
    query: V4Model.mybusinessChainsGetQuery,
    response: { 200: 'Chain' },
    detail: {
      tags: ['chains'],
      description: 'Gets the specified chain. Returns `NOT_FOUND` if the chain does not exist.',
      operationId: 'mybusiness.chains.get',
    },
  })
  .put('/v4/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.mybusinessAccountsUpdateNotificationsParams,
    query: V4Model.mybusinessAccountsUpdateNotificationsQuery,
    body: 'Notifications',
    response: { 200: 'Notifications' },
    detail: {
      tags: ['accounts'],
      description:
        'Sets the pubsub notification settings for the account informing Business Profile which topic to send pubsub notifications for: - New reviews for locations administered by the account. - Updated reviews for locations administered by the account. - New `GoogleUpdates` for locations administered by the account. An account will only have one notification settings resource, and only one pubsub topic can be set.',
      operationId: 'mybusiness.accounts.updateNotifications',
    },
  })
  .delete('/v4/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V4Model.mybusinessAccountsLocationsQuestionsDeleteParams,
    query: V4Model.mybusinessAccountsLocationsQuestionsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['accounts'],
      description: 'Deletes a specific question written by the current user.',
      operationId: 'mybusiness.accounts.locations.questions.delete',
    },
  })
  .patch('/v4/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.mybusinessAccountsLocationsQuestionsPatchParams,
    query: V4Model.mybusinessAccountsLocationsQuestionsPatchQuery,
    body: 'Question',
    response: { 200: 'Question' },
    detail: {
      tags: ['accounts'],
      description: 'Updates a specific question written by the current user.',
      operationId: 'mybusiness.accounts.locations.questions.patch',
    },
  })
  .post('/v4/:parent/localPosts:reportInsights', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.mybusinessAccountsLocationsLocalPostsReportInsightsParams,
    query: V4Model.mybusinessAccountsLocationsLocalPostsReportInsightsQuery,
    body: 'ReportLocalPostInsightsRequest',
    response: { 200: 'ReportLocalPostInsightsResponse' },
    detail: {
      tags: ['accounts'],
      description:
        'Returns insights for a set of local posts associated with a single listing. Which metrics and how they are reported are options specified in the request proto. *Note:* Insight reports are limited to 100 `local_post_names` per call.',
      operationId: 'mybusiness.accounts.locations.localPosts.reportInsights',
    },
  })
  .post('/v4/:parent/locations:batchGet', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.mybusinessAccountsLocationsBatchGetParams,
    query: V4Model.mybusinessAccountsLocationsBatchGetQuery,
    body: 'BatchGetLocationsRequest',
    response: { 200: 'BatchGetLocationsResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Gets all of the specified locations in the given account.',
      operationId: 'mybusiness.accounts.locations.batchGet',
    },
  })
  .post('/v4/:parent/locations:batchGetReviews', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.mybusinessAccountsLocationsBatchGetReviewsParams,
    query: V4Model.mybusinessAccountsLocationsBatchGetReviewsQuery,
    body: 'BatchGetReviewsRequest',
    response: { 200: 'BatchGetReviewsResponse' },
    detail: {
      tags: ['accounts'],
      description:
        'Returns the paginated list of reviews for all specified locations. This operation is only valid if the specified locations are verified. *Note:* Reviews are limited to a batch size of 200 `location_names` per call.',
      operationId: 'mybusiness.accounts.locations.batchGetReviews',
    },
  })
  .post('/v4/:parent/locations:reportInsights', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.mybusinessAccountsLocationsReportInsightsParams,
    query: V4Model.mybusinessAccountsLocationsReportInsightsQuery,
    body: 'ReportLocationInsightsRequest',
    response: { 200: 'ReportLocationInsightsResponse' },
    detail: {
      tags: ['accounts'],
      description:
        'Returns a report containing insights on one or more metrics by location. *Note:* Insight reports are limited to a batch size of 10 `location_names` per call.',
      operationId: 'mybusiness.accounts.locations.reportInsights',
    },
  })
  .put('/v4/:parent/reply', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.mybusinessAccountsLocationsReviewsUpdateReplyParams,
    query: V4Model.mybusinessAccountsLocationsReviewsUpdateReplyQuery,
    body: 'ReviewReply',
    response: { 200: 'ReviewReply' },
    detail: {
      tags: ['accounts'],
      description:
        'Updates the reply to the specified review. A reply is created if one does not exist. This operation is only valid if the specified location is verified.',
      operationId: 'mybusiness.accounts.locations.reviews.updateReply',
    },
  })
  .delete('/v4/:parent/reply', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V4Model.mybusinessAccountsLocationsReviewsDeleteReplyParams,
    query: V4Model.mybusinessAccountsLocationsReviewsDeleteReplyQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['accounts'],
      description:
        'Deletes the response to the specified review. This operation is only valid if the specified location is verified.',
      operationId: 'mybusiness.accounts.locations.reviews.deleteReply',
    },
  })
  .get('/v4/:parent/admins', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V4Model.mybusinessAccountsLocationsAdminsListParams,
    query: V4Model.mybusinessAccountsLocationsAdminsListQuery,
    response: { 200: 'ListLocationAdminsResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Lists all of the admins for the specified location.',
      operationId: 'mybusiness.accounts.locations.admins.list',
    },
  })
  .post('/v4/:parent/admins', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.mybusinessAccountsLocationsAdminsCreateParams,
    query: V4Model.mybusinessAccountsLocationsAdminsCreateQuery,
    body: 'Admin',
    response: { 200: 'Admin' },
    detail: {
      tags: ['accounts'],
      description:
        'Invites the specified user to become an administrator for the specified location. The invitee must accept the invitation in order to be granted access to the location. See AcceptInvitation to programmatically accept an invitation.',
      operationId: 'mybusiness.accounts.locations.admins.create',
    },
  })
  .get('/v4/:parent/answers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V4Model.mybusinessAccountsLocationsQuestionsAnswersListParams,
    query: V4Model.mybusinessAccountsLocationsQuestionsAnswersListQuery,
    response: { 200: 'ListAnswersResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Returns the paginated list of answers for a specified question.',
      operationId: 'mybusiness.accounts.locations.questions.answers.list',
    },
  })
  .delete('/v4/:parent/answers:delete', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V4Model.mybusinessAccountsLocationsQuestionsAnswersDeleteParams,
    query: V4Model.mybusinessAccountsLocationsQuestionsAnswersDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['accounts'],
      description: 'Deletes the answer written by the current user to a question.',
      operationId: 'mybusiness.accounts.locations.questions.answers.delete',
    },
  })
  .post('/v4/:parent/answers:upsert', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.mybusinessAccountsLocationsQuestionsAnswersUpsertParams,
    query: V4Model.mybusinessAccountsLocationsQuestionsAnswersUpsertQuery,
    body: 'UpsertAnswerRequest',
    response: { 200: 'Answer' },
    detail: {
      tags: ['accounts'],
      description:
        'Creates an answer or updates the existing answer written by the user for the specified question. A user can only create one answer per question.',
      operationId: 'mybusiness.accounts.locations.questions.answers.upsert',
    },
  })
  .get('/v4/:parent/insuranceNetworks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V4Model.mybusinessAccountsLocationsInsuranceNetworksListParams,
    query: V4Model.mybusinessAccountsLocationsInsuranceNetworksListQuery,
    response: { 200: 'ListInsuranceNetworksResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Returns a list of all insurance networks supported by Google.',
      operationId: 'mybusiness.accounts.locations.insuranceNetworks.list',
    },
  })
  .get('/v4/:parent/invitations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V4Model.mybusinessAccountsInvitationsListParams,
    query: V4Model.mybusinessAccountsInvitationsListQuery,
    response: { 200: 'ListInvitationsResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Lists pending invitations for the specified account.',
      operationId: 'mybusiness.accounts.invitations.list',
    },
  })
  .get('/v4/:parent/localPosts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V4Model.mybusinessAccountsLocationsLocalPostsListParams,
    query: V4Model.mybusinessAccountsLocationsLocalPostsListQuery,
    response: { 200: 'ListLocalPostsResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Returns a list of local posts associated with a location.',
      operationId: 'mybusiness.accounts.locations.localPosts.list',
    },
  })
  .post('/v4/:parent/localPosts', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.mybusinessAccountsLocationsLocalPostsCreateParams,
    query: V4Model.mybusinessAccountsLocationsLocalPostsCreateQuery,
    body: 'LocalPost',
    response: { 200: 'LocalPost' },
    detail: {
      tags: ['accounts'],
      description:
        'Creates a new local post associated with the specified location, and returns it.',
      operationId: 'mybusiness.accounts.locations.localPosts.create',
    },
  })
  .get('/v4/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V4Model.mybusinessAccountsLocationsListParams,
    query: V4Model.mybusinessAccountsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Lists the locations for the specified account.',
      operationId: 'mybusiness.accounts.locations.list',
    },
  })
  .post('/v4/:parent/locations', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.mybusinessAccountsLocationsCreateParams,
    query: V4Model.mybusinessAccountsLocationsCreateQuery,
    body: 'Location',
    response: { 200: 'Location' },
    detail: {
      tags: ['accounts'],
      description: 'Creates a new location owned by the specified account, and returns it.',
      operationId: 'mybusiness.accounts.locations.create',
    },
  })
  .get('/v4/:parent/media', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V4Model.mybusinessAccountsLocationsMediaListParams,
    query: V4Model.mybusinessAccountsLocationsMediaListQuery,
    response: { 200: 'ListMediaItemsResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Returns a list of media items associated with a location.',
      operationId: 'mybusiness.accounts.locations.media.list',
    },
  })
  .post('/v4/:parent/media', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.mybusinessAccountsLocationsMediaCreateParams,
    query: V4Model.mybusinessAccountsLocationsMediaCreateQuery,
    body: 'MediaItem',
    response: { 200: 'MediaItem' },
    detail: {
      tags: ['accounts'],
      description: 'Creates a new media item for the location.',
      operationId: 'mybusiness.accounts.locations.media.create',
    },
  })
  .get('/v4/:parent/media/customers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V4Model.mybusinessAccountsLocationsMediaCustomersListParams,
    query: V4Model.mybusinessAccountsLocationsMediaCustomersListQuery,
    response: { 200: 'ListCustomerMediaItemsResponse' },
    detail: {
      tags: ['accounts'],
      description:
        'Returns a list of media items associated with a location that have been contributed by customers.',
      operationId: 'mybusiness.accounts.locations.media.customers.list',
    },
  })
  .post('/v4/:parent/media:startUpload', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.mybusinessAccountsLocationsMediaStartUploadParams,
    query: V4Model.mybusinessAccountsLocationsMediaStartUploadQuery,
    body: 'StartUploadMediaItemDataRequest',
    response: { 200: 'MediaItemDataRef' },
    detail: {
      tags: ['accounts'],
      description: 'Generates a `MediaItemDataRef` for media item uploading.',
      operationId: 'mybusiness.accounts.locations.media.startUpload',
    },
  })
  .get('/v4/:parent/questions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V4Model.mybusinessAccountsLocationsQuestionsListParams,
    query: V4Model.mybusinessAccountsLocationsQuestionsListQuery,
    response: { 200: 'ListQuestionsResponse' },
    detail: {
      tags: ['accounts'],
      description:
        'Returns the paginated list of questions and some of its answers for a specified location.',
      operationId: 'mybusiness.accounts.locations.questions.list',
    },
  })
  .post('/v4/:parent/questions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.mybusinessAccountsLocationsQuestionsCreateParams,
    query: V4Model.mybusinessAccountsLocationsQuestionsCreateQuery,
    body: 'Question',
    response: { 200: 'Question' },
    detail: {
      tags: ['accounts'],
      description: 'Adds a question for the specified location.',
      operationId: 'mybusiness.accounts.locations.questions.create',
    },
  })
  .get('/v4/:parent/reviews', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V4Model.mybusinessAccountsLocationsReviewsListParams,
    query: V4Model.mybusinessAccountsLocationsReviewsListQuery,
    response: { 200: 'ListReviewsResponse' },
    detail: {
      tags: ['accounts'],
      description:
        'Returns the paginated list of reviews for the specified location. This operation is only valid if the specified location is verified.',
      operationId: 'mybusiness.accounts.locations.reviews.list',
    },
  })
  .get('/v4/:parent/verifications', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V4Model.mybusinessAccountsLocationsVerificationsListParams,
    query: V4Model.mybusinessAccountsLocationsVerificationsListQuery,
    response: { 200: 'ListVerificationsResponse' },
    detail: {
      tags: ['accounts'],
      description: 'List verifications of a location, ordered by create time.',
      operationId: 'mybusiness.accounts.locations.verifications.list',
    },
  })
