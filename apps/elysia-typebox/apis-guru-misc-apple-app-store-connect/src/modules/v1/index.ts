import { Elysia, t } from 'elysia'
import {
  AgeRatingDeclarationSchema,
  AgeRatingDeclarationResponseSchema,
  AgeRatingDeclarationUpdateRequestSchema,
  AppSchema,
  AppBetaTestersLinkagesRequestSchema,
  AppCategoriesResponseSchema,
  AppCategorySchema,
  AppCategoryResponseSchema,
  AppEncryptionDeclarationSchema,
  AppEncryptionDeclarationBuildsLinkagesRequestSchema,
  AppEncryptionDeclarationResponseSchema,
  AppEncryptionDeclarationStateSchema,
  AppEncryptionDeclarationsResponseSchema,
  AppInfoSchema,
  AppInfoLocalizationSchema,
  AppInfoLocalizationCreateRequestSchema,
  AppInfoLocalizationResponseSchema,
  AppInfoLocalizationUpdateRequestSchema,
  AppInfoLocalizationsResponseSchema,
  AppInfoResponseSchema,
  AppInfoUpdateRequestSchema,
  AppInfosResponseSchema,
  AppMediaAssetStateSchema,
  AppMediaStateErrorSchema,
  AppPreOrderSchema,
  AppPreOrderCreateRequestSchema,
  AppPreOrderResponseSchema,
  AppPreOrderUpdateRequestSchema,
  AppPreviewSchema,
  AppPreviewCreateRequestSchema,
  AppPreviewResponseSchema,
  AppPreviewSetSchema,
  AppPreviewSetAppPreviewsLinkagesRequestSchema,
  AppPreviewSetAppPreviewsLinkagesResponseSchema,
  AppPreviewSetCreateRequestSchema,
  AppPreviewSetResponseSchema,
  AppPreviewSetsResponseSchema,
  AppPreviewUpdateRequestSchema,
  AppPreviewsResponseSchema,
  AppPriceSchema,
  AppPricePointSchema,
  AppPricePointResponseSchema,
  AppPricePointsResponseSchema,
  AppPriceResponseSchema,
  AppPriceTierSchema,
  AppPriceTierResponseSchema,
  AppPriceTiersResponseSchema,
  AppPricesResponseSchema,
  AppResponseSchema,
  AppScreenshotSchema,
  AppScreenshotCreateRequestSchema,
  AppScreenshotResponseSchema,
  AppScreenshotSetSchema,
  AppScreenshotSetAppScreenshotsLinkagesRequestSchema,
  AppScreenshotSetAppScreenshotsLinkagesResponseSchema,
  AppScreenshotSetCreateRequestSchema,
  AppScreenshotSetResponseSchema,
  AppScreenshotSetsResponseSchema,
  AppScreenshotUpdateRequestSchema,
  AppScreenshotsResponseSchema,
  AppStoreAgeRatingSchema,
  AppStoreReviewAttachmentSchema,
  AppStoreReviewAttachmentCreateRequestSchema,
  AppStoreReviewAttachmentResponseSchema,
  AppStoreReviewAttachmentUpdateRequestSchema,
  AppStoreReviewAttachmentsResponseSchema,
  AppStoreReviewDetailSchema,
  AppStoreReviewDetailCreateRequestSchema,
  AppStoreReviewDetailResponseSchema,
  AppStoreReviewDetailUpdateRequestSchema,
  AppStoreVersionSchema,
  AppStoreVersionBuildLinkageRequestSchema,
  AppStoreVersionBuildLinkageResponseSchema,
  AppStoreVersionCreateRequestSchema,
  AppStoreVersionLocalizationSchema,
  AppStoreVersionLocalizationCreateRequestSchema,
  AppStoreVersionLocalizationResponseSchema,
  AppStoreVersionLocalizationUpdateRequestSchema,
  AppStoreVersionLocalizationsResponseSchema,
  AppStoreVersionPhasedReleaseSchema,
  AppStoreVersionPhasedReleaseCreateRequestSchema,
  AppStoreVersionPhasedReleaseResponseSchema,
  AppStoreVersionPhasedReleaseUpdateRequestSchema,
  AppStoreVersionResponseSchema,
  AppStoreVersionStateSchema,
  AppStoreVersionSubmissionSchema,
  AppStoreVersionSubmissionCreateRequestSchema,
  AppStoreVersionSubmissionResponseSchema,
  AppStoreVersionUpdateRequestSchema,
  AppStoreVersionsResponseSchema,
  AppUpdateRequestSchema,
  AppsResponseSchema,
  BetaAppLocalizationSchema,
  BetaAppLocalizationCreateRequestSchema,
  BetaAppLocalizationResponseSchema,
  BetaAppLocalizationUpdateRequestSchema,
  BetaAppLocalizationsResponseSchema,
  BetaAppReviewDetailSchema,
  BetaAppReviewDetailResponseSchema,
  BetaAppReviewDetailUpdateRequestSchema,
  BetaAppReviewDetailsResponseSchema,
  BetaAppReviewSubmissionSchema,
  BetaAppReviewSubmissionCreateRequestSchema,
  BetaAppReviewSubmissionResponseSchema,
  BetaAppReviewSubmissionsResponseSchema,
  BetaBuildLocalizationSchema,
  BetaBuildLocalizationCreateRequestSchema,
  BetaBuildLocalizationResponseSchema,
  BetaBuildLocalizationUpdateRequestSchema,
  BetaBuildLocalizationsResponseSchema,
  BetaGroupSchema,
  BetaGroupBetaTestersLinkagesRequestSchema,
  BetaGroupBetaTestersLinkagesResponseSchema,
  BetaGroupBuildsLinkagesRequestSchema,
  BetaGroupBuildsLinkagesResponseSchema,
  BetaGroupCreateRequestSchema,
  BetaGroupResponseSchema,
  BetaGroupUpdateRequestSchema,
  BetaGroupsResponseSchema,
  BetaInviteTypeSchema,
  BetaLicenseAgreementSchema,
  BetaLicenseAgreementResponseSchema,
  BetaLicenseAgreementUpdateRequestSchema,
  BetaLicenseAgreementsResponseSchema,
  BetaReviewStateSchema,
  BetaTesterSchema,
  BetaTesterAppsLinkagesRequestSchema,
  BetaTesterAppsLinkagesResponseSchema,
  BetaTesterBetaGroupsLinkagesRequestSchema,
  BetaTesterBetaGroupsLinkagesResponseSchema,
  BetaTesterBuildsLinkagesRequestSchema,
  BetaTesterBuildsLinkagesResponseSchema,
  BetaTesterCreateRequestSchema,
  BetaTesterInvitationSchema,
  BetaTesterInvitationCreateRequestSchema,
  BetaTesterInvitationResponseSchema,
  BetaTesterResponseSchema,
  BetaTestersResponseSchema,
  BrazilAgeRatingSchema,
  BuildSchema,
  BuildAppEncryptionDeclarationLinkageRequestSchema,
  BuildAppEncryptionDeclarationLinkageResponseSchema,
  BuildBetaDetailSchema,
  BuildBetaDetailResponseSchema,
  BuildBetaDetailUpdateRequestSchema,
  BuildBetaDetailsResponseSchema,
  BuildBetaGroupsLinkagesRequestSchema,
  BuildBetaNotificationSchema,
  BuildBetaNotificationCreateRequestSchema,
  BuildBetaNotificationResponseSchema,
  BuildIconSchema,
  BuildIconsResponseSchema,
  BuildIndividualTestersLinkagesRequestSchema,
  BuildIndividualTestersLinkagesResponseSchema,
  BuildResponseSchema,
  BuildUpdateRequestSchema,
  BuildsResponseSchema,
  BundleIdSchema,
  BundleIdCapabilitiesResponseSchema,
  BundleIdCapabilitySchema,
  BundleIdCapabilityCreateRequestSchema,
  BundleIdCapabilityResponseSchema,
  BundleIdCapabilityUpdateRequestSchema,
  BundleIdCreateRequestSchema,
  BundleIdPlatformSchema,
  BundleIdResponseSchema,
  BundleIdUpdateRequestSchema,
  BundleIdsResponseSchema,
  CapabilityOptionSchema,
  CapabilitySettingSchema,
  CapabilityTypeSchema,
  CertificateSchema,
  CertificateCreateRequestSchema,
  CertificateResponseSchema,
  CertificateTypeSchema,
  CertificatesResponseSchema,
  DeviceSchema,
  DeviceCreateRequestSchema,
  DeviceResponseSchema,
  DeviceUpdateRequestSchema,
  DevicesResponseSchema,
  DiagnosticLogSchema,
  DiagnosticLogsResponseSchema,
  DiagnosticSignatureSchema,
  DiagnosticSignaturesResponseSchema,
  DocumentLinksSchema,
  EndUserLicenseAgreementSchema,
  EndUserLicenseAgreementCreateRequestSchema,
  EndUserLicenseAgreementResponseSchema,
  EndUserLicenseAgreementUpdateRequestSchema,
  ErrorResponseSchema,
  ExternalBetaStateSchema,
  GameCenterEnabledVersionSchema,
  GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema,
  GameCenterEnabledVersionCompatibleVersionsLinkagesResponseSchema,
  GameCenterEnabledVersionsResponseSchema,
  IconAssetTypeSchema,
  IdfaDeclarationSchema,
  IdfaDeclarationCreateRequestSchema,
  IdfaDeclarationResponseSchema,
  IdfaDeclarationUpdateRequestSchema,
  ImageAssetSchema,
  InAppPurchaseSchema,
  InAppPurchaseResponseSchema,
  InAppPurchasesResponseSchema,
  InternalBetaStateSchema,
  KidsAgeBandSchema,
  PagedDocumentLinksSchema,
  PagingInformationSchema,
  PerfPowerMetricSchema,
  PerfPowerMetricsResponseSchema,
  PhasedReleaseStateSchema,
  PlatformSchema,
  PreReleaseVersionsResponseSchema,
  PrereleaseVersionSchema,
  PrereleaseVersionResponseSchema,
  PreviewTypeSchema,
  ProfileSchema,
  ProfileCreateRequestSchema,
  ProfileResponseSchema,
  ProfilesResponseSchema,
  ResourceLinksSchema,
  RoutingAppCoverageSchema,
  RoutingAppCoverageCreateRequestSchema,
  RoutingAppCoverageResponseSchema,
  RoutingAppCoverageUpdateRequestSchema,
  ScreenshotDisplayTypeSchema,
  TerritoriesResponseSchema,
  TerritorySchema,
  TerritoryResponseSchema,
  UploadOperationSchema,
  UploadOperationHeaderSchema,
  UserSchema,
  UserInvitationSchema,
  UserInvitationCreateRequestSchema,
  UserInvitationResponseSchema,
  UserInvitationsResponseSchema,
  UserResponseSchema,
  UserRoleSchema,
  UserUpdateRequestSchema,
  UserVisibleAppsLinkagesRequestSchema,
  UserVisibleAppsLinkagesResponseSchema,
  UsersResponseSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    AgeRatingDeclaration: AgeRatingDeclarationSchema,
    AgeRatingDeclarationResponse: AgeRatingDeclarationResponseSchema,
    AgeRatingDeclarationUpdateRequest: AgeRatingDeclarationUpdateRequestSchema,
    App: AppSchema,
    AppBetaTestersLinkagesRequest: AppBetaTestersLinkagesRequestSchema,
    AppCategoriesResponse: AppCategoriesResponseSchema,
    AppCategory: AppCategorySchema,
    AppCategoryResponse: AppCategoryResponseSchema,
    AppEncryptionDeclaration: AppEncryptionDeclarationSchema,
    AppEncryptionDeclarationBuildsLinkagesRequest:
      AppEncryptionDeclarationBuildsLinkagesRequestSchema,
    AppEncryptionDeclarationResponse: AppEncryptionDeclarationResponseSchema,
    AppEncryptionDeclarationState: AppEncryptionDeclarationStateSchema,
    AppEncryptionDeclarationsResponse: AppEncryptionDeclarationsResponseSchema,
    AppInfo: AppInfoSchema,
    AppInfoLocalization: AppInfoLocalizationSchema,
    AppInfoLocalizationCreateRequest: AppInfoLocalizationCreateRequestSchema,
    AppInfoLocalizationResponse: AppInfoLocalizationResponseSchema,
    AppInfoLocalizationUpdateRequest: AppInfoLocalizationUpdateRequestSchema,
    AppInfoLocalizationsResponse: AppInfoLocalizationsResponseSchema,
    AppInfoResponse: AppInfoResponseSchema,
    AppInfoUpdateRequest: AppInfoUpdateRequestSchema,
    AppInfosResponse: AppInfosResponseSchema,
    AppMediaAssetState: AppMediaAssetStateSchema,
    AppMediaStateError: AppMediaStateErrorSchema,
    AppPreOrder: AppPreOrderSchema,
    AppPreOrderCreateRequest: AppPreOrderCreateRequestSchema,
    AppPreOrderResponse: AppPreOrderResponseSchema,
    AppPreOrderUpdateRequest: AppPreOrderUpdateRequestSchema,
    AppPreview: AppPreviewSchema,
    AppPreviewCreateRequest: AppPreviewCreateRequestSchema,
    AppPreviewResponse: AppPreviewResponseSchema,
    AppPreviewSet: AppPreviewSetSchema,
    AppPreviewSetAppPreviewsLinkagesRequest: AppPreviewSetAppPreviewsLinkagesRequestSchema,
    AppPreviewSetAppPreviewsLinkagesResponse: AppPreviewSetAppPreviewsLinkagesResponseSchema,
    AppPreviewSetCreateRequest: AppPreviewSetCreateRequestSchema,
    AppPreviewSetResponse: AppPreviewSetResponseSchema,
    AppPreviewSetsResponse: AppPreviewSetsResponseSchema,
    AppPreviewUpdateRequest: AppPreviewUpdateRequestSchema,
    AppPreviewsResponse: AppPreviewsResponseSchema,
    AppPrice: AppPriceSchema,
    AppPricePoint: AppPricePointSchema,
    AppPricePointResponse: AppPricePointResponseSchema,
    AppPricePointsResponse: AppPricePointsResponseSchema,
    AppPriceResponse: AppPriceResponseSchema,
    AppPriceTier: AppPriceTierSchema,
    AppPriceTierResponse: AppPriceTierResponseSchema,
    AppPriceTiersResponse: AppPriceTiersResponseSchema,
    AppPricesResponse: AppPricesResponseSchema,
    AppResponse: AppResponseSchema,
    AppScreenshot: AppScreenshotSchema,
    AppScreenshotCreateRequest: AppScreenshotCreateRequestSchema,
    AppScreenshotResponse: AppScreenshotResponseSchema,
    AppScreenshotSet: AppScreenshotSetSchema,
    AppScreenshotSetAppScreenshotsLinkagesRequest:
      AppScreenshotSetAppScreenshotsLinkagesRequestSchema,
    AppScreenshotSetAppScreenshotsLinkagesResponse:
      AppScreenshotSetAppScreenshotsLinkagesResponseSchema,
    AppScreenshotSetCreateRequest: AppScreenshotSetCreateRequestSchema,
    AppScreenshotSetResponse: AppScreenshotSetResponseSchema,
    AppScreenshotSetsResponse: AppScreenshotSetsResponseSchema,
    AppScreenshotUpdateRequest: AppScreenshotUpdateRequestSchema,
    AppScreenshotsResponse: AppScreenshotsResponseSchema,
    AppStoreAgeRating: AppStoreAgeRatingSchema,
    AppStoreReviewAttachment: AppStoreReviewAttachmentSchema,
    AppStoreReviewAttachmentCreateRequest: AppStoreReviewAttachmentCreateRequestSchema,
    AppStoreReviewAttachmentResponse: AppStoreReviewAttachmentResponseSchema,
    AppStoreReviewAttachmentUpdateRequest: AppStoreReviewAttachmentUpdateRequestSchema,
    AppStoreReviewAttachmentsResponse: AppStoreReviewAttachmentsResponseSchema,
    AppStoreReviewDetail: AppStoreReviewDetailSchema,
    AppStoreReviewDetailCreateRequest: AppStoreReviewDetailCreateRequestSchema,
    AppStoreReviewDetailResponse: AppStoreReviewDetailResponseSchema,
    AppStoreReviewDetailUpdateRequest: AppStoreReviewDetailUpdateRequestSchema,
    AppStoreVersion: AppStoreVersionSchema,
    AppStoreVersionBuildLinkageRequest: AppStoreVersionBuildLinkageRequestSchema,
    AppStoreVersionBuildLinkageResponse: AppStoreVersionBuildLinkageResponseSchema,
    AppStoreVersionCreateRequest: AppStoreVersionCreateRequestSchema,
    AppStoreVersionLocalization: AppStoreVersionLocalizationSchema,
    AppStoreVersionLocalizationCreateRequest: AppStoreVersionLocalizationCreateRequestSchema,
    AppStoreVersionLocalizationResponse: AppStoreVersionLocalizationResponseSchema,
    AppStoreVersionLocalizationUpdateRequest: AppStoreVersionLocalizationUpdateRequestSchema,
    AppStoreVersionLocalizationsResponse: AppStoreVersionLocalizationsResponseSchema,
    AppStoreVersionPhasedRelease: AppStoreVersionPhasedReleaseSchema,
    AppStoreVersionPhasedReleaseCreateRequest: AppStoreVersionPhasedReleaseCreateRequestSchema,
    AppStoreVersionPhasedReleaseResponse: AppStoreVersionPhasedReleaseResponseSchema,
    AppStoreVersionPhasedReleaseUpdateRequest: AppStoreVersionPhasedReleaseUpdateRequestSchema,
    AppStoreVersionResponse: AppStoreVersionResponseSchema,
    AppStoreVersionState: AppStoreVersionStateSchema,
    AppStoreVersionSubmission: AppStoreVersionSubmissionSchema,
    AppStoreVersionSubmissionCreateRequest: AppStoreVersionSubmissionCreateRequestSchema,
    AppStoreVersionSubmissionResponse: AppStoreVersionSubmissionResponseSchema,
    AppStoreVersionUpdateRequest: AppStoreVersionUpdateRequestSchema,
    AppStoreVersionsResponse: AppStoreVersionsResponseSchema,
    AppUpdateRequest: AppUpdateRequestSchema,
    AppsResponse: AppsResponseSchema,
    BetaAppLocalization: BetaAppLocalizationSchema,
    BetaAppLocalizationCreateRequest: BetaAppLocalizationCreateRequestSchema,
    BetaAppLocalizationResponse: BetaAppLocalizationResponseSchema,
    BetaAppLocalizationUpdateRequest: BetaAppLocalizationUpdateRequestSchema,
    BetaAppLocalizationsResponse: BetaAppLocalizationsResponseSchema,
    BetaAppReviewDetail: BetaAppReviewDetailSchema,
    BetaAppReviewDetailResponse: BetaAppReviewDetailResponseSchema,
    BetaAppReviewDetailUpdateRequest: BetaAppReviewDetailUpdateRequestSchema,
    BetaAppReviewDetailsResponse: BetaAppReviewDetailsResponseSchema,
    BetaAppReviewSubmission: BetaAppReviewSubmissionSchema,
    BetaAppReviewSubmissionCreateRequest: BetaAppReviewSubmissionCreateRequestSchema,
    BetaAppReviewSubmissionResponse: BetaAppReviewSubmissionResponseSchema,
    BetaAppReviewSubmissionsResponse: BetaAppReviewSubmissionsResponseSchema,
    BetaBuildLocalization: BetaBuildLocalizationSchema,
    BetaBuildLocalizationCreateRequest: BetaBuildLocalizationCreateRequestSchema,
    BetaBuildLocalizationResponse: BetaBuildLocalizationResponseSchema,
    BetaBuildLocalizationUpdateRequest: BetaBuildLocalizationUpdateRequestSchema,
    BetaBuildLocalizationsResponse: BetaBuildLocalizationsResponseSchema,
    BetaGroup: BetaGroupSchema,
    BetaGroupBetaTestersLinkagesRequest: BetaGroupBetaTestersLinkagesRequestSchema,
    BetaGroupBetaTestersLinkagesResponse: BetaGroupBetaTestersLinkagesResponseSchema,
    BetaGroupBuildsLinkagesRequest: BetaGroupBuildsLinkagesRequestSchema,
    BetaGroupBuildsLinkagesResponse: BetaGroupBuildsLinkagesResponseSchema,
    BetaGroupCreateRequest: BetaGroupCreateRequestSchema,
    BetaGroupResponse: BetaGroupResponseSchema,
    BetaGroupUpdateRequest: BetaGroupUpdateRequestSchema,
    BetaGroupsResponse: BetaGroupsResponseSchema,
    BetaInviteType: BetaInviteTypeSchema,
    BetaLicenseAgreement: BetaLicenseAgreementSchema,
    BetaLicenseAgreementResponse: BetaLicenseAgreementResponseSchema,
    BetaLicenseAgreementUpdateRequest: BetaLicenseAgreementUpdateRequestSchema,
    BetaLicenseAgreementsResponse: BetaLicenseAgreementsResponseSchema,
    BetaReviewState: BetaReviewStateSchema,
    BetaTester: BetaTesterSchema,
    BetaTesterAppsLinkagesRequest: BetaTesterAppsLinkagesRequestSchema,
    BetaTesterAppsLinkagesResponse: BetaTesterAppsLinkagesResponseSchema,
    BetaTesterBetaGroupsLinkagesRequest: BetaTesterBetaGroupsLinkagesRequestSchema,
    BetaTesterBetaGroupsLinkagesResponse: BetaTesterBetaGroupsLinkagesResponseSchema,
    BetaTesterBuildsLinkagesRequest: BetaTesterBuildsLinkagesRequestSchema,
    BetaTesterBuildsLinkagesResponse: BetaTesterBuildsLinkagesResponseSchema,
    BetaTesterCreateRequest: BetaTesterCreateRequestSchema,
    BetaTesterInvitation: BetaTesterInvitationSchema,
    BetaTesterInvitationCreateRequest: BetaTesterInvitationCreateRequestSchema,
    BetaTesterInvitationResponse: BetaTesterInvitationResponseSchema,
    BetaTesterResponse: BetaTesterResponseSchema,
    BetaTestersResponse: BetaTestersResponseSchema,
    BrazilAgeRating: BrazilAgeRatingSchema,
    Build: BuildSchema,
    BuildAppEncryptionDeclarationLinkageRequest: BuildAppEncryptionDeclarationLinkageRequestSchema,
    BuildAppEncryptionDeclarationLinkageResponse:
      BuildAppEncryptionDeclarationLinkageResponseSchema,
    BuildBetaDetail: BuildBetaDetailSchema,
    BuildBetaDetailResponse: BuildBetaDetailResponseSchema,
    BuildBetaDetailUpdateRequest: BuildBetaDetailUpdateRequestSchema,
    BuildBetaDetailsResponse: BuildBetaDetailsResponseSchema,
    BuildBetaGroupsLinkagesRequest: BuildBetaGroupsLinkagesRequestSchema,
    BuildBetaNotification: BuildBetaNotificationSchema,
    BuildBetaNotificationCreateRequest: BuildBetaNotificationCreateRequestSchema,
    BuildBetaNotificationResponse: BuildBetaNotificationResponseSchema,
    BuildIcon: BuildIconSchema,
    BuildIconsResponse: BuildIconsResponseSchema,
    BuildIndividualTestersLinkagesRequest: BuildIndividualTestersLinkagesRequestSchema,
    BuildIndividualTestersLinkagesResponse: BuildIndividualTestersLinkagesResponseSchema,
    BuildResponse: BuildResponseSchema,
    BuildUpdateRequest: BuildUpdateRequestSchema,
    BuildsResponse: BuildsResponseSchema,
    BundleId: BundleIdSchema,
    BundleIdCapabilitiesResponse: BundleIdCapabilitiesResponseSchema,
    BundleIdCapability: BundleIdCapabilitySchema,
    BundleIdCapabilityCreateRequest: BundleIdCapabilityCreateRequestSchema,
    BundleIdCapabilityResponse: BundleIdCapabilityResponseSchema,
    BundleIdCapabilityUpdateRequest: BundleIdCapabilityUpdateRequestSchema,
    BundleIdCreateRequest: BundleIdCreateRequestSchema,
    BundleIdPlatform: BundleIdPlatformSchema,
    BundleIdResponse: BundleIdResponseSchema,
    BundleIdUpdateRequest: BundleIdUpdateRequestSchema,
    BundleIdsResponse: BundleIdsResponseSchema,
    CapabilityOption: CapabilityOptionSchema,
    CapabilitySetting: CapabilitySettingSchema,
    CapabilityType: CapabilityTypeSchema,
    Certificate: CertificateSchema,
    CertificateCreateRequest: CertificateCreateRequestSchema,
    CertificateResponse: CertificateResponseSchema,
    CertificateType: CertificateTypeSchema,
    CertificatesResponse: CertificatesResponseSchema,
    Device: DeviceSchema,
    DeviceCreateRequest: DeviceCreateRequestSchema,
    DeviceResponse: DeviceResponseSchema,
    DeviceUpdateRequest: DeviceUpdateRequestSchema,
    DevicesResponse: DevicesResponseSchema,
    DiagnosticLog: DiagnosticLogSchema,
    DiagnosticLogsResponse: DiagnosticLogsResponseSchema,
    DiagnosticSignature: DiagnosticSignatureSchema,
    DiagnosticSignaturesResponse: DiagnosticSignaturesResponseSchema,
    DocumentLinks: DocumentLinksSchema,
    EndUserLicenseAgreement: EndUserLicenseAgreementSchema,
    EndUserLicenseAgreementCreateRequest: EndUserLicenseAgreementCreateRequestSchema,
    EndUserLicenseAgreementResponse: EndUserLicenseAgreementResponseSchema,
    EndUserLicenseAgreementUpdateRequest: EndUserLicenseAgreementUpdateRequestSchema,
    ErrorResponse: ErrorResponseSchema,
    ExternalBetaState: ExternalBetaStateSchema,
    GameCenterEnabledVersion: GameCenterEnabledVersionSchema,
    GameCenterEnabledVersionCompatibleVersionsLinkagesRequest:
      GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema,
    GameCenterEnabledVersionCompatibleVersionsLinkagesResponse:
      GameCenterEnabledVersionCompatibleVersionsLinkagesResponseSchema,
    GameCenterEnabledVersionsResponse: GameCenterEnabledVersionsResponseSchema,
    IconAssetType: IconAssetTypeSchema,
    IdfaDeclaration: IdfaDeclarationSchema,
    IdfaDeclarationCreateRequest: IdfaDeclarationCreateRequestSchema,
    IdfaDeclarationResponse: IdfaDeclarationResponseSchema,
    IdfaDeclarationUpdateRequest: IdfaDeclarationUpdateRequestSchema,
    ImageAsset: ImageAssetSchema,
    InAppPurchase: InAppPurchaseSchema,
    InAppPurchaseResponse: InAppPurchaseResponseSchema,
    InAppPurchasesResponse: InAppPurchasesResponseSchema,
    InternalBetaState: InternalBetaStateSchema,
    KidsAgeBand: KidsAgeBandSchema,
    PagedDocumentLinks: PagedDocumentLinksSchema,
    PagingInformation: PagingInformationSchema,
    PerfPowerMetric: PerfPowerMetricSchema,
    PerfPowerMetricsResponse: PerfPowerMetricsResponseSchema,
    PhasedReleaseState: PhasedReleaseStateSchema,
    Platform: PlatformSchema,
    PreReleaseVersionsResponse: PreReleaseVersionsResponseSchema,
    PrereleaseVersion: PrereleaseVersionSchema,
    PrereleaseVersionResponse: PrereleaseVersionResponseSchema,
    PreviewType: PreviewTypeSchema,
    Profile: ProfileSchema,
    ProfileCreateRequest: ProfileCreateRequestSchema,
    ProfileResponse: ProfileResponseSchema,
    ProfilesResponse: ProfilesResponseSchema,
    ResourceLinks: ResourceLinksSchema,
    RoutingAppCoverage: RoutingAppCoverageSchema,
    RoutingAppCoverageCreateRequest: RoutingAppCoverageCreateRequestSchema,
    RoutingAppCoverageResponse: RoutingAppCoverageResponseSchema,
    RoutingAppCoverageUpdateRequest: RoutingAppCoverageUpdateRequestSchema,
    ScreenshotDisplayType: ScreenshotDisplayTypeSchema,
    TerritoriesResponse: TerritoriesResponseSchema,
    Territory: TerritorySchema,
    TerritoryResponse: TerritoryResponseSchema,
    UploadOperation: UploadOperationSchema,
    UploadOperationHeader: UploadOperationHeaderSchema,
    User: UserSchema,
    UserInvitation: UserInvitationSchema,
    UserInvitationCreateRequest: UserInvitationCreateRequestSchema,
    UserInvitationResponse: UserInvitationResponseSchema,
    UserInvitationsResponse: UserInvitationsResponseSchema,
    UserResponse: UserResponseSchema,
    UserRole: UserRoleSchema,
    UserUpdateRequest: UserUpdateRequestSchema,
    UserVisibleAppsLinkagesRequest: UserVisibleAppsLinkagesRequestSchema,
    UserVisibleAppsLinkagesResponse: UserVisibleAppsLinkagesResponseSchema,
    UsersResponse: UsersResponseSchema,
  })
  .patch('/v1/ageRatingDeclarations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.ageRatingDeclarationsUpdateInstanceParams,
    body: 'AgeRatingDeclarationUpdateRequest',
    response: {
      200: 'AgeRatingDeclarationResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: {
      tags: ['AgeRatingDeclarations'],
      operationId: 'ageRatingDeclarations-update_instance',
    },
  })
  .get('/v1/appCategories', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.appCategoriesGetCollectionQuery,
    response: { 200: 'AppCategoriesResponse', 400: 'ErrorResponse', 403: 'ErrorResponse' },
    detail: { tags: ['AppCategories'], operationId: 'appCategories-get_collection' },
  })
  .get('/v1/appCategories/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appCategoriesGetInstanceParams,
    query: V1Model.appCategoriesGetInstanceQuery,
    response: {
      200: 'AppCategoryResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['AppCategories'], operationId: 'appCategories-get_instance' },
  })
  .get('/v1/appCategories/:id/parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appCategoriesParentGetToOneRelatedParams,
    query: V1Model.appCategoriesParentGetToOneRelatedQuery,
    response: {
      200: 'AppCategoryResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['AppCategories'], operationId: 'appCategories-parent-get_to_one_related' },
  })
  .get('/v1/appCategories/:id/subcategories', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appCategoriesSubcategoriesGetToManyRelatedParams,
    query: V1Model.appCategoriesSubcategoriesGetToManyRelatedQuery,
    response: {
      200: 'AppCategoriesResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['AppCategories'],
      operationId: 'appCategories-subcategories-get_to_many_related',
    },
  })
  .get('/v1/appEncryptionDeclarations', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.appEncryptionDeclarationsGetCollectionQuery,
    response: {
      200: 'AppEncryptionDeclarationsResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
    },
    detail: {
      tags: ['AppEncryptionDeclarations'],
      operationId: 'appEncryptionDeclarations-get_collection',
    },
  })
  .get('/v1/appEncryptionDeclarations/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appEncryptionDeclarationsGetInstanceParams,
    query: V1Model.appEncryptionDeclarationsGetInstanceQuery,
    response: {
      200: 'AppEncryptionDeclarationResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['AppEncryptionDeclarations'],
      operationId: 'appEncryptionDeclarations-get_instance',
    },
  })
  .get('/v1/appEncryptionDeclarations/:id/app', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appEncryptionDeclarationsAppGetToOneRelatedParams,
    query: V1Model.appEncryptionDeclarationsAppGetToOneRelatedQuery,
    response: {
      200: 'AppResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['AppEncryptionDeclarations'],
      operationId: 'appEncryptionDeclarations-app-get_to_one_related',
    },
  })
  .post('/v1/appEncryptionDeclarations/:id/relationships/builds', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.appEncryptionDeclarationsBuildsCreateToManyRelationshipParams,
    body: 'AppEncryptionDeclarationBuildsLinkagesRequest',
    response: { 204: t.Void(), 403: 'ErrorResponse', 404: 'ErrorResponse', 409: 'ErrorResponse' },
    detail: {
      tags: ['AppEncryptionDeclarations'],
      operationId: 'appEncryptionDeclarations-builds-create_to_many_relationship',
    },
  })
  .post('/v1/appInfoLocalizations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AppInfoLocalizationCreateRequest',
    response: {
      201: 'AppInfoLocalizationResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['AppInfoLocalizations'], operationId: 'appInfoLocalizations-create_instance' },
  })
  .get('/v1/appInfoLocalizations/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appInfoLocalizationsGetInstanceParams,
    query: V1Model.appInfoLocalizationsGetInstanceQuery,
    response: {
      200: 'AppInfoLocalizationResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['AppInfoLocalizations'], operationId: 'appInfoLocalizations-get_instance' },
  })
  .delete('/v1/appInfoLocalizations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.appInfoLocalizationsDeleteInstanceParams,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['AppInfoLocalizations'], operationId: 'appInfoLocalizations-delete_instance' },
  })
  .patch('/v1/appInfoLocalizations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.appInfoLocalizationsUpdateInstanceParams,
    body: 'AppInfoLocalizationUpdateRequest',
    response: {
      200: 'AppInfoLocalizationResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['AppInfoLocalizations'], operationId: 'appInfoLocalizations-update_instance' },
  })
  .get('/v1/appInfos/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appInfosGetInstanceParams,
    query: V1Model.appInfosGetInstanceQuery,
    response: {
      200: 'AppInfoResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['AppInfos'], operationId: 'appInfos-get_instance' },
  })
  .patch('/v1/appInfos/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.appInfosUpdateInstanceParams,
    body: 'AppInfoUpdateRequest',
    response: {
      200: 'AppInfoResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['AppInfos'], operationId: 'appInfos-update_instance' },
  })
  .get('/v1/appInfos/:id/ageRatingDeclaration', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appInfosAgeRatingDeclarationGetToOneRelatedParams,
    query: V1Model.appInfosAgeRatingDeclarationGetToOneRelatedQuery,
    response: {
      200: 'AgeRatingDeclarationResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['AppInfos'], operationId: 'appInfos-ageRatingDeclaration-get_to_one_related' },
  })
  .get('/v1/appInfos/:id/appInfoLocalizations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appInfosAppInfoLocalizationsGetToManyRelatedParams,
    query: V1Model.appInfosAppInfoLocalizationsGetToManyRelatedQuery,
    response: {
      200: 'AppInfoLocalizationsResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['AppInfos'],
      operationId: 'appInfos-appInfoLocalizations-get_to_many_related',
    },
  })
  .get('/v1/appInfos/:id/primaryCategory', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appInfosPrimaryCategoryGetToOneRelatedParams,
    query: V1Model.appInfosPrimaryCategoryGetToOneRelatedQuery,
    response: {
      200: 'AppCategoryResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['AppInfos'], operationId: 'appInfos-primaryCategory-get_to_one_related' },
  })
  .get('/v1/appInfos/:id/primarySubcategoryOne', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appInfosPrimarySubcategoryOneGetToOneRelatedParams,
    query: V1Model.appInfosPrimarySubcategoryOneGetToOneRelatedQuery,
    response: {
      200: 'AppCategoryResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['AppInfos'],
      operationId: 'appInfos-primarySubcategoryOne-get_to_one_related',
    },
  })
  .get('/v1/appInfos/:id/primarySubcategoryTwo', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appInfosPrimarySubcategoryTwoGetToOneRelatedParams,
    query: V1Model.appInfosPrimarySubcategoryTwoGetToOneRelatedQuery,
    response: {
      200: 'AppCategoryResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['AppInfos'],
      operationId: 'appInfos-primarySubcategoryTwo-get_to_one_related',
    },
  })
  .get('/v1/appInfos/:id/secondaryCategory', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appInfosSecondaryCategoryGetToOneRelatedParams,
    query: V1Model.appInfosSecondaryCategoryGetToOneRelatedQuery,
    response: {
      200: 'AppCategoryResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['AppInfos'], operationId: 'appInfos-secondaryCategory-get_to_one_related' },
  })
  .get('/v1/appInfos/:id/secondarySubcategoryOne', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appInfosSecondarySubcategoryOneGetToOneRelatedParams,
    query: V1Model.appInfosSecondarySubcategoryOneGetToOneRelatedQuery,
    response: {
      200: 'AppCategoryResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['AppInfos'],
      operationId: 'appInfos-secondarySubcategoryOne-get_to_one_related',
    },
  })
  .get('/v1/appInfos/:id/secondarySubcategoryTwo', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appInfosSecondarySubcategoryTwoGetToOneRelatedParams,
    query: V1Model.appInfosSecondarySubcategoryTwoGetToOneRelatedQuery,
    response: {
      200: 'AppCategoryResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['AppInfos'],
      operationId: 'appInfos-secondarySubcategoryTwo-get_to_one_related',
    },
  })
  .post('/v1/appPreOrders', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AppPreOrderCreateRequest',
    response: {
      201: 'AppPreOrderResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['AppPreOrders'], operationId: 'appPreOrders-create_instance' },
  })
  .get('/v1/appPreOrders/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appPreOrdersGetInstanceParams,
    query: V1Model.appPreOrdersGetInstanceQuery,
    response: {
      200: 'AppPreOrderResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['AppPreOrders'], operationId: 'appPreOrders-get_instance' },
  })
  .delete('/v1/appPreOrders/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.appPreOrdersDeleteInstanceParams,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['AppPreOrders'], operationId: 'appPreOrders-delete_instance' },
  })
  .patch('/v1/appPreOrders/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.appPreOrdersUpdateInstanceParams,
    body: 'AppPreOrderUpdateRequest',
    response: {
      200: 'AppPreOrderResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['AppPreOrders'], operationId: 'appPreOrders-update_instance' },
  })
  .post('/v1/appPreviewSets', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AppPreviewSetCreateRequest',
    response: {
      201: 'AppPreviewSetResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['AppPreviewSets'], operationId: 'appPreviewSets-create_instance' },
  })
  .get('/v1/appPreviewSets/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appPreviewSetsGetInstanceParams,
    query: V1Model.appPreviewSetsGetInstanceQuery,
    response: {
      200: 'AppPreviewSetResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['AppPreviewSets'], operationId: 'appPreviewSets-get_instance' },
  })
  .delete('/v1/appPreviewSets/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.appPreviewSetsDeleteInstanceParams,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['AppPreviewSets'], operationId: 'appPreviewSets-delete_instance' },
  })
  .get('/v1/appPreviewSets/:id/appPreviews', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appPreviewSetsAppPreviewsGetToManyRelatedParams,
    query: V1Model.appPreviewSetsAppPreviewsGetToManyRelatedQuery,
    response: {
      200: 'AppPreviewsResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['AppPreviewSets'],
      operationId: 'appPreviewSets-appPreviews-get_to_many_related',
    },
  })
  .get('/v1/appPreviewSets/:id/relationships/appPreviews', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appPreviewSetsAppPreviewsGetToManyRelationshipParams,
    query: V1Model.appPreviewSetsAppPreviewsGetToManyRelationshipQuery,
    response: {
      200: 'AppPreviewSetAppPreviewsLinkagesResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['AppPreviewSets'],
      operationId: 'appPreviewSets-appPreviews-get_to_many_relationship',
    },
  })
  .patch('/v1/appPreviewSets/:id/relationships/appPreviews', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.appPreviewSetsAppPreviewsReplaceToManyRelationshipParams,
    body: 'AppPreviewSetAppPreviewsLinkagesRequest',
    response: { 204: t.Void(), 403: 'ErrorResponse', 404: 'ErrorResponse', 409: 'ErrorResponse' },
    detail: {
      tags: ['AppPreviewSets'],
      operationId: 'appPreviewSets-appPreviews-replace_to_many_relationship',
    },
  })
  .post('/v1/appPreviews', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AppPreviewCreateRequest',
    response: {
      201: 'AppPreviewResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['AppPreviews'], operationId: 'appPreviews-create_instance' },
  })
  .get('/v1/appPreviews/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appPreviewsGetInstanceParams,
    query: V1Model.appPreviewsGetInstanceQuery,
    response: {
      200: 'AppPreviewResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['AppPreviews'], operationId: 'appPreviews-get_instance' },
  })
  .delete('/v1/appPreviews/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.appPreviewsDeleteInstanceParams,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['AppPreviews'], operationId: 'appPreviews-delete_instance' },
  })
  .patch('/v1/appPreviews/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.appPreviewsUpdateInstanceParams,
    body: 'AppPreviewUpdateRequest',
    response: {
      200: 'AppPreviewResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['AppPreviews'], operationId: 'appPreviews-update_instance' },
  })
  .get('/v1/appPricePoints', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.appPricePointsGetCollectionQuery,
    response: { 200: 'AppPricePointsResponse', 400: 'ErrorResponse', 403: 'ErrorResponse' },
    detail: { tags: ['AppPricePoints'], operationId: 'appPricePoints-get_collection' },
  })
  .get('/v1/appPricePoints/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appPricePointsGetInstanceParams,
    query: V1Model.appPricePointsGetInstanceQuery,
    response: {
      200: 'AppPricePointResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['AppPricePoints'], operationId: 'appPricePoints-get_instance' },
  })
  .get('/v1/appPricePoints/:id/territory', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appPricePointsTerritoryGetToOneRelatedParams,
    query: V1Model.appPricePointsTerritoryGetToOneRelatedQuery,
    response: {
      200: 'TerritoryResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['AppPricePoints'],
      operationId: 'appPricePoints-territory-get_to_one_related',
    },
  })
  .get('/v1/appPriceTiers', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.appPriceTiersGetCollectionQuery,
    response: { 200: 'AppPriceTiersResponse', 400: 'ErrorResponse', 403: 'ErrorResponse' },
    detail: { tags: ['AppPriceTiers'], operationId: 'appPriceTiers-get_collection' },
  })
  .get('/v1/appPriceTiers/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appPriceTiersGetInstanceParams,
    query: V1Model.appPriceTiersGetInstanceQuery,
    response: {
      200: 'AppPriceTierResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['AppPriceTiers'], operationId: 'appPriceTiers-get_instance' },
  })
  .get('/v1/appPriceTiers/:id/pricePoints', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appPriceTiersPricePointsGetToManyRelatedParams,
    query: V1Model.appPriceTiersPricePointsGetToManyRelatedQuery,
    response: {
      200: 'AppPricePointsResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['AppPriceTiers'],
      operationId: 'appPriceTiers-pricePoints-get_to_many_related',
    },
  })
  .get('/v1/appPrices/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appPricesGetInstanceParams,
    query: V1Model.appPricesGetInstanceQuery,
    response: {
      200: 'AppPriceResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['AppPrices'], operationId: 'appPrices-get_instance' },
  })
  .post('/v1/appScreenshotSets', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AppScreenshotSetCreateRequest',
    response: {
      201: 'AppScreenshotSetResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['AppScreenshotSets'], operationId: 'appScreenshotSets-create_instance' },
  })
  .get('/v1/appScreenshotSets/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appScreenshotSetsGetInstanceParams,
    query: V1Model.appScreenshotSetsGetInstanceQuery,
    response: {
      200: 'AppScreenshotSetResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['AppScreenshotSets'], operationId: 'appScreenshotSets-get_instance' },
  })
  .delete('/v1/appScreenshotSets/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.appScreenshotSetsDeleteInstanceParams,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['AppScreenshotSets'], operationId: 'appScreenshotSets-delete_instance' },
  })
  .get('/v1/appScreenshotSets/:id/appScreenshots', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appScreenshotSetsAppScreenshotsGetToManyRelatedParams,
    query: V1Model.appScreenshotSetsAppScreenshotsGetToManyRelatedQuery,
    response: {
      200: 'AppScreenshotsResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['AppScreenshotSets'],
      operationId: 'appScreenshotSets-appScreenshots-get_to_many_related',
    },
  })
  .get('/v1/appScreenshotSets/:id/relationships/appScreenshots', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appScreenshotSetsAppScreenshotsGetToManyRelationshipParams,
    query: V1Model.appScreenshotSetsAppScreenshotsGetToManyRelationshipQuery,
    response: {
      200: 'AppScreenshotSetAppScreenshotsLinkagesResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['AppScreenshotSets'],
      operationId: 'appScreenshotSets-appScreenshots-get_to_many_relationship',
    },
  })
  .patch('/v1/appScreenshotSets/:id/relationships/appScreenshots', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.appScreenshotSetsAppScreenshotsReplaceToManyRelationshipParams,
    body: 'AppScreenshotSetAppScreenshotsLinkagesRequest',
    response: { 204: t.Void(), 403: 'ErrorResponse', 404: 'ErrorResponse', 409: 'ErrorResponse' },
    detail: {
      tags: ['AppScreenshotSets'],
      operationId: 'appScreenshotSets-appScreenshots-replace_to_many_relationship',
    },
  })
  .post('/v1/appScreenshots', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AppScreenshotCreateRequest',
    response: {
      201: 'AppScreenshotResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['AppScreenshots'], operationId: 'appScreenshots-create_instance' },
  })
  .get('/v1/appScreenshots/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appScreenshotsGetInstanceParams,
    query: V1Model.appScreenshotsGetInstanceQuery,
    response: {
      200: 'AppScreenshotResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['AppScreenshots'], operationId: 'appScreenshots-get_instance' },
  })
  .delete('/v1/appScreenshots/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.appScreenshotsDeleteInstanceParams,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['AppScreenshots'], operationId: 'appScreenshots-delete_instance' },
  })
  .patch('/v1/appScreenshots/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.appScreenshotsUpdateInstanceParams,
    body: 'AppScreenshotUpdateRequest',
    response: {
      200: 'AppScreenshotResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['AppScreenshots'], operationId: 'appScreenshots-update_instance' },
  })
  .post('/v1/appStoreReviewAttachments', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AppStoreReviewAttachmentCreateRequest',
    response: {
      201: 'AppStoreReviewAttachmentResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: {
      tags: ['AppStoreReviewAttachments'],
      operationId: 'appStoreReviewAttachments-create_instance',
    },
  })
  .get('/v1/appStoreReviewAttachments/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appStoreReviewAttachmentsGetInstanceParams,
    query: V1Model.appStoreReviewAttachmentsGetInstanceQuery,
    response: {
      200: 'AppStoreReviewAttachmentResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['AppStoreReviewAttachments'],
      operationId: 'appStoreReviewAttachments-get_instance',
    },
  })
  .delete('/v1/appStoreReviewAttachments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.appStoreReviewAttachmentsDeleteInstanceParams,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: {
      tags: ['AppStoreReviewAttachments'],
      operationId: 'appStoreReviewAttachments-delete_instance',
    },
  })
  .patch('/v1/appStoreReviewAttachments/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.appStoreReviewAttachmentsUpdateInstanceParams,
    body: 'AppStoreReviewAttachmentUpdateRequest',
    response: {
      200: 'AppStoreReviewAttachmentResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: {
      tags: ['AppStoreReviewAttachments'],
      operationId: 'appStoreReviewAttachments-update_instance',
    },
  })
  .post('/v1/appStoreReviewDetails', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AppStoreReviewDetailCreateRequest',
    response: {
      201: 'AppStoreReviewDetailResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: {
      tags: ['AppStoreReviewDetails'],
      operationId: 'appStoreReviewDetails-create_instance',
    },
  })
  .get('/v1/appStoreReviewDetails/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appStoreReviewDetailsGetInstanceParams,
    query: V1Model.appStoreReviewDetailsGetInstanceQuery,
    response: {
      200: 'AppStoreReviewDetailResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['AppStoreReviewDetails'], operationId: 'appStoreReviewDetails-get_instance' },
  })
  .patch('/v1/appStoreReviewDetails/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.appStoreReviewDetailsUpdateInstanceParams,
    body: 'AppStoreReviewDetailUpdateRequest',
    response: {
      200: 'AppStoreReviewDetailResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: {
      tags: ['AppStoreReviewDetails'],
      operationId: 'appStoreReviewDetails-update_instance',
    },
  })
  .get('/v1/appStoreReviewDetails/:id/appStoreReviewAttachments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appStoreReviewDetailsAppStoreReviewAttachmentsGetToManyRelatedParams,
    query: V1Model.appStoreReviewDetailsAppStoreReviewAttachmentsGetToManyRelatedQuery,
    response: {
      200: 'AppStoreReviewAttachmentsResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['AppStoreReviewDetails'],
      operationId: 'appStoreReviewDetails-appStoreReviewAttachments-get_to_many_related',
    },
  })
  .post('/v1/appStoreVersionLocalizations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AppStoreVersionLocalizationCreateRequest',
    response: {
      201: 'AppStoreVersionLocalizationResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: {
      tags: ['AppStoreVersionLocalizations'],
      operationId: 'appStoreVersionLocalizations-create_instance',
    },
  })
  .get('/v1/appStoreVersionLocalizations/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appStoreVersionLocalizationsGetInstanceParams,
    query: V1Model.appStoreVersionLocalizationsGetInstanceQuery,
    response: {
      200: 'AppStoreVersionLocalizationResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['AppStoreVersionLocalizations'],
      operationId: 'appStoreVersionLocalizations-get_instance',
    },
  })
  .delete('/v1/appStoreVersionLocalizations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.appStoreVersionLocalizationsDeleteInstanceParams,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: {
      tags: ['AppStoreVersionLocalizations'],
      operationId: 'appStoreVersionLocalizations-delete_instance',
    },
  })
  .patch('/v1/appStoreVersionLocalizations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.appStoreVersionLocalizationsUpdateInstanceParams,
    body: 'AppStoreVersionLocalizationUpdateRequest',
    response: {
      200: 'AppStoreVersionLocalizationResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: {
      tags: ['AppStoreVersionLocalizations'],
      operationId: 'appStoreVersionLocalizations-update_instance',
    },
  })
  .get('/v1/appStoreVersionLocalizations/:id/appPreviewSets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appStoreVersionLocalizationsAppPreviewSetsGetToManyRelatedParams,
    query: V1Model.appStoreVersionLocalizationsAppPreviewSetsGetToManyRelatedQuery,
    response: {
      200: 'AppPreviewSetsResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['AppStoreVersionLocalizations'],
      operationId: 'appStoreVersionLocalizations-appPreviewSets-get_to_many_related',
    },
  })
  .get('/v1/appStoreVersionLocalizations/:id/appScreenshotSets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appStoreVersionLocalizationsAppScreenshotSetsGetToManyRelatedParams,
    query: V1Model.appStoreVersionLocalizationsAppScreenshotSetsGetToManyRelatedQuery,
    response: {
      200: 'AppScreenshotSetsResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['AppStoreVersionLocalizations'],
      operationId: 'appStoreVersionLocalizations-appScreenshotSets-get_to_many_related',
    },
  })
  .post('/v1/appStoreVersionPhasedReleases', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AppStoreVersionPhasedReleaseCreateRequest',
    response: {
      201: 'AppStoreVersionPhasedReleaseResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: {
      tags: ['AppStoreVersionPhasedReleases'],
      operationId: 'appStoreVersionPhasedReleases-create_instance',
    },
  })
  .delete('/v1/appStoreVersionPhasedReleases/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.appStoreVersionPhasedReleasesDeleteInstanceParams,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: {
      tags: ['AppStoreVersionPhasedReleases'],
      operationId: 'appStoreVersionPhasedReleases-delete_instance',
    },
  })
  .patch('/v1/appStoreVersionPhasedReleases/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.appStoreVersionPhasedReleasesUpdateInstanceParams,
    body: 'AppStoreVersionPhasedReleaseUpdateRequest',
    response: {
      200: 'AppStoreVersionPhasedReleaseResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: {
      tags: ['AppStoreVersionPhasedReleases'],
      operationId: 'appStoreVersionPhasedReleases-update_instance',
    },
  })
  .post('/v1/appStoreVersionSubmissions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AppStoreVersionSubmissionCreateRequest',
    response: {
      201: 'AppStoreVersionSubmissionResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: {
      tags: ['AppStoreVersionSubmissions'],
      operationId: 'appStoreVersionSubmissions-create_instance',
    },
  })
  .delete('/v1/appStoreVersionSubmissions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.appStoreVersionSubmissionsDeleteInstanceParams,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: {
      tags: ['AppStoreVersionSubmissions'],
      operationId: 'appStoreVersionSubmissions-delete_instance',
    },
  })
  .post('/v1/appStoreVersions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AppStoreVersionCreateRequest',
    response: {
      201: 'AppStoreVersionResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['AppStoreVersions'], operationId: 'appStoreVersions-create_instance' },
  })
  .get('/v1/appStoreVersions/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appStoreVersionsGetInstanceParams,
    query: V1Model.appStoreVersionsGetInstanceQuery,
    response: {
      200: 'AppStoreVersionResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['AppStoreVersions'], operationId: 'appStoreVersions-get_instance' },
  })
  .delete('/v1/appStoreVersions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.appStoreVersionsDeleteInstanceParams,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['AppStoreVersions'], operationId: 'appStoreVersions-delete_instance' },
  })
  .patch('/v1/appStoreVersions/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.appStoreVersionsUpdateInstanceParams,
    body: 'AppStoreVersionUpdateRequest',
    response: {
      200: 'AppStoreVersionResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['AppStoreVersions'], operationId: 'appStoreVersions-update_instance' },
  })
  .get('/v1/appStoreVersions/:id/ageRatingDeclaration', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appStoreVersionsAgeRatingDeclarationGetToOneRelatedParams,
    query: V1Model.appStoreVersionsAgeRatingDeclarationGetToOneRelatedQuery,
    response: {
      200: 'AgeRatingDeclarationResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['AppStoreVersions'],
      operationId: 'appStoreVersions-ageRatingDeclaration-get_to_one_related',
    },
  })
  .get('/v1/appStoreVersions/:id/appStoreReviewDetail', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appStoreVersionsAppStoreReviewDetailGetToOneRelatedParams,
    query: V1Model.appStoreVersionsAppStoreReviewDetailGetToOneRelatedQuery,
    response: {
      200: 'AppStoreReviewDetailResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['AppStoreVersions'],
      operationId: 'appStoreVersions-appStoreReviewDetail-get_to_one_related',
    },
  })
  .get('/v1/appStoreVersions/:id/appStoreVersionLocalizations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appStoreVersionsAppStoreVersionLocalizationsGetToManyRelatedParams,
    query: V1Model.appStoreVersionsAppStoreVersionLocalizationsGetToManyRelatedQuery,
    response: {
      200: 'AppStoreVersionLocalizationsResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['AppStoreVersions'],
      operationId: 'appStoreVersions-appStoreVersionLocalizations-get_to_many_related',
    },
  })
  .get('/v1/appStoreVersions/:id/appStoreVersionPhasedRelease', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appStoreVersionsAppStoreVersionPhasedReleaseGetToOneRelatedParams,
    query: V1Model.appStoreVersionsAppStoreVersionPhasedReleaseGetToOneRelatedQuery,
    response: {
      200: 'AppStoreVersionPhasedReleaseResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['AppStoreVersions'],
      operationId: 'appStoreVersions-appStoreVersionPhasedRelease-get_to_one_related',
    },
  })
  .get('/v1/appStoreVersions/:id/appStoreVersionSubmission', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appStoreVersionsAppStoreVersionSubmissionGetToOneRelatedParams,
    query: V1Model.appStoreVersionsAppStoreVersionSubmissionGetToOneRelatedQuery,
    response: {
      200: 'AppStoreVersionSubmissionResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['AppStoreVersions'],
      operationId: 'appStoreVersions-appStoreVersionSubmission-get_to_one_related',
    },
  })
  .get('/v1/appStoreVersions/:id/build', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appStoreVersionsBuildGetToOneRelatedParams,
    query: V1Model.appStoreVersionsBuildGetToOneRelatedQuery,
    response: {
      200: 'BuildResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['AppStoreVersions'],
      operationId: 'appStoreVersions-build-get_to_one_related',
    },
  })
  .get('/v1/appStoreVersions/:id/idfaDeclaration', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appStoreVersionsIdfaDeclarationGetToOneRelatedParams,
    query: V1Model.appStoreVersionsIdfaDeclarationGetToOneRelatedQuery,
    response: {
      200: 'IdfaDeclarationResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['AppStoreVersions'],
      operationId: 'appStoreVersions-idfaDeclaration-get_to_one_related',
    },
  })
  .get('/v1/appStoreVersions/:id/relationships/build', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.appStoreVersionsBuildGetToOneRelationshipParams,
    response: {
      200: 'AppStoreVersionBuildLinkageResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['AppStoreVersions'],
      operationId: 'appStoreVersions-build-get_to_one_relationship',
    },
  })
  .patch('/v1/appStoreVersions/:id/relationships/build', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.appStoreVersionsBuildUpdateToOneRelationshipParams,
    body: 'AppStoreVersionBuildLinkageRequest',
    response: { 204: t.Void(), 403: 'ErrorResponse', 404: 'ErrorResponse', 409: 'ErrorResponse' },
    detail: {
      tags: ['AppStoreVersions'],
      operationId: 'appStoreVersions-build-update_to_one_relationship',
    },
  })
  .get('/v1/appStoreVersions/:id/routingAppCoverage', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appStoreVersionsRoutingAppCoverageGetToOneRelatedParams,
    query: V1Model.appStoreVersionsRoutingAppCoverageGetToOneRelatedQuery,
    response: {
      200: 'RoutingAppCoverageResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['AppStoreVersions'],
      operationId: 'appStoreVersions-routingAppCoverage-get_to_one_related',
    },
  })
  .get('/v1/apps', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.appsGetCollectionQuery,
    response: { 200: 'AppsResponse', 400: 'ErrorResponse', 403: 'ErrorResponse' },
    detail: { tags: ['Apps'], operationId: 'apps-get_collection' },
  })
  .get('/v1/apps/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appsGetInstanceParams,
    query: V1Model.appsGetInstanceQuery,
    response: {
      200: 'AppResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['Apps'], operationId: 'apps-get_instance' },
  })
  .patch('/v1/apps/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.appsUpdateInstanceParams,
    body: 'AppUpdateRequest',
    response: {
      200: 'AppResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['Apps'], operationId: 'apps-update_instance' },
  })
  .get('/v1/apps/:id/appInfos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appsAppInfosGetToManyRelatedParams,
    query: V1Model.appsAppInfosGetToManyRelatedQuery,
    response: {
      200: 'AppInfosResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['Apps'], operationId: 'apps-appInfos-get_to_many_related' },
  })
  .get('/v1/apps/:id/appStoreVersions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appsAppStoreVersionsGetToManyRelatedParams,
    query: V1Model.appsAppStoreVersionsGetToManyRelatedQuery,
    response: {
      200: 'AppStoreVersionsResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['Apps'], operationId: 'apps-appStoreVersions-get_to_many_related' },
  })
  .get('/v1/apps/:id/availableTerritories', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appsAvailableTerritoriesGetToManyRelatedParams,
    query: V1Model.appsAvailableTerritoriesGetToManyRelatedQuery,
    response: {
      200: 'TerritoriesResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['Apps'], operationId: 'apps-availableTerritories-get_to_many_related' },
  })
  .get('/v1/apps/:id/betaAppLocalizations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appsBetaAppLocalizationsGetToManyRelatedParams,
    query: V1Model.appsBetaAppLocalizationsGetToManyRelatedQuery,
    response: {
      200: 'BetaAppLocalizationsResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['Apps'], operationId: 'apps-betaAppLocalizations-get_to_many_related' },
  })
  .get('/v1/apps/:id/betaAppReviewDetail', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appsBetaAppReviewDetailGetToOneRelatedParams,
    query: V1Model.appsBetaAppReviewDetailGetToOneRelatedQuery,
    response: {
      200: 'BetaAppReviewDetailResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['Apps'], operationId: 'apps-betaAppReviewDetail-get_to_one_related' },
  })
  .get('/v1/apps/:id/betaGroups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appsBetaGroupsGetToManyRelatedParams,
    query: V1Model.appsBetaGroupsGetToManyRelatedQuery,
    response: {
      200: 'BetaGroupsResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['Apps'], operationId: 'apps-betaGroups-get_to_many_related' },
  })
  .get('/v1/apps/:id/betaLicenseAgreement', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appsBetaLicenseAgreementGetToOneRelatedParams,
    query: V1Model.appsBetaLicenseAgreementGetToOneRelatedQuery,
    response: {
      200: 'BetaLicenseAgreementResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['Apps'], operationId: 'apps-betaLicenseAgreement-get_to_one_related' },
  })
  .get('/v1/apps/:id/builds', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appsBuildsGetToManyRelatedParams,
    query: V1Model.appsBuildsGetToManyRelatedQuery,
    response: {
      200: 'BuildsResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['Apps'], operationId: 'apps-builds-get_to_many_related' },
  })
  .get('/v1/apps/:id/endUserLicenseAgreement', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appsEndUserLicenseAgreementGetToOneRelatedParams,
    query: V1Model.appsEndUserLicenseAgreementGetToOneRelatedQuery,
    response: {
      200: 'EndUserLicenseAgreementResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['Apps'], operationId: 'apps-endUserLicenseAgreement-get_to_one_related' },
  })
  .get('/v1/apps/:id/gameCenterEnabledVersions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appsGameCenterEnabledVersionsGetToManyRelatedParams,
    query: V1Model.appsGameCenterEnabledVersionsGetToManyRelatedQuery,
    response: {
      200: 'GameCenterEnabledVersionsResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['Apps'], operationId: 'apps-gameCenterEnabledVersions-get_to_many_related' },
  })
  .get('/v1/apps/:id/inAppPurchases', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appsInAppPurchasesGetToManyRelatedParams,
    query: V1Model.appsInAppPurchasesGetToManyRelatedQuery,
    response: {
      200: 'InAppPurchasesResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['Apps'], operationId: 'apps-inAppPurchases-get_to_many_related' },
  })
  .get('/v1/apps/:id/perfPowerMetrics', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appsPerfPowerMetricsGetToManyRelatedParams,
    query: V1Model.appsPerfPowerMetricsGetToManyRelatedQuery,
    response: {
      200: 'PerfPowerMetricsResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['Apps'], operationId: 'apps-perfPowerMetrics-get_to_many_related' },
  })
  .get('/v1/apps/:id/preOrder', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appsPreOrderGetToOneRelatedParams,
    query: V1Model.appsPreOrderGetToOneRelatedQuery,
    response: {
      200: 'AppPreOrderResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['Apps'], operationId: 'apps-preOrder-get_to_one_related' },
  })
  .get('/v1/apps/:id/preReleaseVersions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appsPreReleaseVersionsGetToManyRelatedParams,
    query: V1Model.appsPreReleaseVersionsGetToManyRelatedQuery,
    response: {
      200: 'PreReleaseVersionsResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['Apps'], operationId: 'apps-preReleaseVersions-get_to_many_related' },
  })
  .get('/v1/apps/:id/prices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.appsPricesGetToManyRelatedParams,
    query: V1Model.appsPricesGetToManyRelatedQuery,
    response: {
      200: 'AppPricesResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['Apps'], operationId: 'apps-prices-get_to_many_related' },
  })
  .delete('/v1/apps/:id/relationships/betaTesters', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.appsBetaTestersDeleteToManyRelationshipParams,
    body: 'AppBetaTestersLinkagesRequest',
    response: { 204: t.Void(), 403: 'ErrorResponse', 404: 'ErrorResponse', 409: 'ErrorResponse' },
    detail: { tags: ['Apps'], operationId: 'apps-betaTesters-delete_to_many_relationship' },
  })
  .get('/v1/betaAppLocalizations', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.betaAppLocalizationsGetCollectionQuery,
    response: { 200: 'BetaAppLocalizationsResponse', 400: 'ErrorResponse', 403: 'ErrorResponse' },
    detail: { tags: ['BetaAppLocalizations'], operationId: 'betaAppLocalizations-get_collection' },
  })
  .post('/v1/betaAppLocalizations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BetaAppLocalizationCreateRequest',
    response: {
      201: 'BetaAppLocalizationResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['BetaAppLocalizations'], operationId: 'betaAppLocalizations-create_instance' },
  })
  .get('/v1/betaAppLocalizations/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.betaAppLocalizationsGetInstanceParams,
    query: V1Model.betaAppLocalizationsGetInstanceQuery,
    response: {
      200: 'BetaAppLocalizationResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['BetaAppLocalizations'], operationId: 'betaAppLocalizations-get_instance' },
  })
  .delete('/v1/betaAppLocalizations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.betaAppLocalizationsDeleteInstanceParams,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['BetaAppLocalizations'], operationId: 'betaAppLocalizations-delete_instance' },
  })
  .patch('/v1/betaAppLocalizations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.betaAppLocalizationsUpdateInstanceParams,
    body: 'BetaAppLocalizationUpdateRequest',
    response: {
      200: 'BetaAppLocalizationResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['BetaAppLocalizations'], operationId: 'betaAppLocalizations-update_instance' },
  })
  .get('/v1/betaAppLocalizations/:id/app', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.betaAppLocalizationsAppGetToOneRelatedParams,
    query: V1Model.betaAppLocalizationsAppGetToOneRelatedQuery,
    response: {
      200: 'AppResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['BetaAppLocalizations'],
      operationId: 'betaAppLocalizations-app-get_to_one_related',
    },
  })
  .get('/v1/betaAppReviewDetails', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.betaAppReviewDetailsGetCollectionQuery,
    response: { 200: 'BetaAppReviewDetailsResponse', 400: 'ErrorResponse', 403: 'ErrorResponse' },
    detail: { tags: ['BetaAppReviewDetails'], operationId: 'betaAppReviewDetails-get_collection' },
  })
  .get('/v1/betaAppReviewDetails/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.betaAppReviewDetailsGetInstanceParams,
    query: V1Model.betaAppReviewDetailsGetInstanceQuery,
    response: {
      200: 'BetaAppReviewDetailResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['BetaAppReviewDetails'], operationId: 'betaAppReviewDetails-get_instance' },
  })
  .patch('/v1/betaAppReviewDetails/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.betaAppReviewDetailsUpdateInstanceParams,
    body: 'BetaAppReviewDetailUpdateRequest',
    response: {
      200: 'BetaAppReviewDetailResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['BetaAppReviewDetails'], operationId: 'betaAppReviewDetails-update_instance' },
  })
  .get('/v1/betaAppReviewDetails/:id/app', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.betaAppReviewDetailsAppGetToOneRelatedParams,
    query: V1Model.betaAppReviewDetailsAppGetToOneRelatedQuery,
    response: {
      200: 'AppResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['BetaAppReviewDetails'],
      operationId: 'betaAppReviewDetails-app-get_to_one_related',
    },
  })
  .get('/v1/betaAppReviewSubmissions', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.betaAppReviewSubmissionsGetCollectionQuery,
    response: {
      200: 'BetaAppReviewSubmissionsResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
    },
    detail: {
      tags: ['BetaAppReviewSubmissions'],
      operationId: 'betaAppReviewSubmissions-get_collection',
    },
  })
  .post('/v1/betaAppReviewSubmissions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BetaAppReviewSubmissionCreateRequest',
    response: {
      201: 'BetaAppReviewSubmissionResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: {
      tags: ['BetaAppReviewSubmissions'],
      operationId: 'betaAppReviewSubmissions-create_instance',
    },
  })
  .get('/v1/betaAppReviewSubmissions/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.betaAppReviewSubmissionsGetInstanceParams,
    query: V1Model.betaAppReviewSubmissionsGetInstanceQuery,
    response: {
      200: 'BetaAppReviewSubmissionResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['BetaAppReviewSubmissions'],
      operationId: 'betaAppReviewSubmissions-get_instance',
    },
  })
  .get('/v1/betaAppReviewSubmissions/:id/build', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.betaAppReviewSubmissionsBuildGetToOneRelatedParams,
    query: V1Model.betaAppReviewSubmissionsBuildGetToOneRelatedQuery,
    response: {
      200: 'BuildResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['BetaAppReviewSubmissions'],
      operationId: 'betaAppReviewSubmissions-build-get_to_one_related',
    },
  })
  .get('/v1/betaBuildLocalizations', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.betaBuildLocalizationsGetCollectionQuery,
    response: { 200: 'BetaBuildLocalizationsResponse', 400: 'ErrorResponse', 403: 'ErrorResponse' },
    detail: {
      tags: ['BetaBuildLocalizations'],
      operationId: 'betaBuildLocalizations-get_collection',
    },
  })
  .post('/v1/betaBuildLocalizations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BetaBuildLocalizationCreateRequest',
    response: {
      201: 'BetaBuildLocalizationResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: {
      tags: ['BetaBuildLocalizations'],
      operationId: 'betaBuildLocalizations-create_instance',
    },
  })
  .get('/v1/betaBuildLocalizations/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.betaBuildLocalizationsGetInstanceParams,
    query: V1Model.betaBuildLocalizationsGetInstanceQuery,
    response: {
      200: 'BetaBuildLocalizationResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['BetaBuildLocalizations'],
      operationId: 'betaBuildLocalizations-get_instance',
    },
  })
  .delete('/v1/betaBuildLocalizations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.betaBuildLocalizationsDeleteInstanceParams,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: {
      tags: ['BetaBuildLocalizations'],
      operationId: 'betaBuildLocalizations-delete_instance',
    },
  })
  .patch('/v1/betaBuildLocalizations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.betaBuildLocalizationsUpdateInstanceParams,
    body: 'BetaBuildLocalizationUpdateRequest',
    response: {
      200: 'BetaBuildLocalizationResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: {
      tags: ['BetaBuildLocalizations'],
      operationId: 'betaBuildLocalizations-update_instance',
    },
  })
  .get('/v1/betaBuildLocalizations/:id/build', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.betaBuildLocalizationsBuildGetToOneRelatedParams,
    query: V1Model.betaBuildLocalizationsBuildGetToOneRelatedQuery,
    response: {
      200: 'BuildResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['BetaBuildLocalizations'],
      operationId: 'betaBuildLocalizations-build-get_to_one_related',
    },
  })
  .get('/v1/betaGroups', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.betaGroupsGetCollectionQuery,
    response: { 200: 'BetaGroupsResponse', 400: 'ErrorResponse', 403: 'ErrorResponse' },
    detail: { tags: ['BetaGroups'], operationId: 'betaGroups-get_collection' },
  })
  .post('/v1/betaGroups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BetaGroupCreateRequest',
    response: {
      201: 'BetaGroupResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['BetaGroups'], operationId: 'betaGroups-create_instance' },
  })
  .get('/v1/betaGroups/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.betaGroupsGetInstanceParams,
    query: V1Model.betaGroupsGetInstanceQuery,
    response: {
      200: 'BetaGroupResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['BetaGroups'], operationId: 'betaGroups-get_instance' },
  })
  .delete('/v1/betaGroups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.betaGroupsDeleteInstanceParams,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['BetaGroups'], operationId: 'betaGroups-delete_instance' },
  })
  .patch('/v1/betaGroups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.betaGroupsUpdateInstanceParams,
    body: 'BetaGroupUpdateRequest',
    response: {
      200: 'BetaGroupResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['BetaGroups'], operationId: 'betaGroups-update_instance' },
  })
  .get('/v1/betaGroups/:id/app', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.betaGroupsAppGetToOneRelatedParams,
    query: V1Model.betaGroupsAppGetToOneRelatedQuery,
    response: {
      200: 'AppResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['BetaGroups'], operationId: 'betaGroups-app-get_to_one_related' },
  })
  .get('/v1/betaGroups/:id/betaTesters', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.betaGroupsBetaTestersGetToManyRelatedParams,
    query: V1Model.betaGroupsBetaTestersGetToManyRelatedQuery,
    response: {
      200: 'BetaTestersResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['BetaGroups'], operationId: 'betaGroups-betaTesters-get_to_many_related' },
  })
  .get('/v1/betaGroups/:id/builds', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.betaGroupsBuildsGetToManyRelatedParams,
    query: V1Model.betaGroupsBuildsGetToManyRelatedQuery,
    response: {
      200: 'BuildsResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['BetaGroups'], operationId: 'betaGroups-builds-get_to_many_related' },
  })
  .get('/v1/betaGroups/:id/relationships/betaTesters', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.betaGroupsBetaTestersGetToManyRelationshipParams,
    query: V1Model.betaGroupsBetaTestersGetToManyRelationshipQuery,
    response: {
      200: 'BetaGroupBetaTestersLinkagesResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['BetaGroups'],
      operationId: 'betaGroups-betaTesters-get_to_many_relationship',
    },
  })
  .post('/v1/betaGroups/:id/relationships/betaTesters', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.betaGroupsBetaTestersCreateToManyRelationshipParams,
    body: 'BetaGroupBetaTestersLinkagesRequest',
    response: { 204: t.Void(), 403: 'ErrorResponse', 404: 'ErrorResponse', 409: 'ErrorResponse' },
    detail: {
      tags: ['BetaGroups'],
      operationId: 'betaGroups-betaTesters-create_to_many_relationship',
    },
  })
  .delete('/v1/betaGroups/:id/relationships/betaTesters', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.betaGroupsBetaTestersDeleteToManyRelationshipParams,
    body: 'BetaGroupBetaTestersLinkagesRequest',
    response: { 204: t.Void(), 403: 'ErrorResponse', 404: 'ErrorResponse', 409: 'ErrorResponse' },
    detail: {
      tags: ['BetaGroups'],
      operationId: 'betaGroups-betaTesters-delete_to_many_relationship',
    },
  })
  .get('/v1/betaGroups/:id/relationships/builds', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.betaGroupsBuildsGetToManyRelationshipParams,
    query: V1Model.betaGroupsBuildsGetToManyRelationshipQuery,
    response: {
      200: 'BetaGroupBuildsLinkagesResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['BetaGroups'], operationId: 'betaGroups-builds-get_to_many_relationship' },
  })
  .post('/v1/betaGroups/:id/relationships/builds', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.betaGroupsBuildsCreateToManyRelationshipParams,
    body: 'BetaGroupBuildsLinkagesRequest',
    response: { 204: t.Void(), 403: 'ErrorResponse', 404: 'ErrorResponse', 409: 'ErrorResponse' },
    detail: { tags: ['BetaGroups'], operationId: 'betaGroups-builds-create_to_many_relationship' },
  })
  .delete('/v1/betaGroups/:id/relationships/builds', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.betaGroupsBuildsDeleteToManyRelationshipParams,
    body: 'BetaGroupBuildsLinkagesRequest',
    response: { 204: t.Void(), 403: 'ErrorResponse', 404: 'ErrorResponse', 409: 'ErrorResponse' },
    detail: { tags: ['BetaGroups'], operationId: 'betaGroups-builds-delete_to_many_relationship' },
  })
  .get('/v1/betaLicenseAgreements', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.betaLicenseAgreementsGetCollectionQuery,
    response: { 200: 'BetaLicenseAgreementsResponse', 400: 'ErrorResponse', 403: 'ErrorResponse' },
    detail: {
      tags: ['BetaLicenseAgreements'],
      operationId: 'betaLicenseAgreements-get_collection',
    },
  })
  .get('/v1/betaLicenseAgreements/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.betaLicenseAgreementsGetInstanceParams,
    query: V1Model.betaLicenseAgreementsGetInstanceQuery,
    response: {
      200: 'BetaLicenseAgreementResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['BetaLicenseAgreements'], operationId: 'betaLicenseAgreements-get_instance' },
  })
  .patch('/v1/betaLicenseAgreements/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.betaLicenseAgreementsUpdateInstanceParams,
    body: 'BetaLicenseAgreementUpdateRequest',
    response: {
      200: 'BetaLicenseAgreementResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: {
      tags: ['BetaLicenseAgreements'],
      operationId: 'betaLicenseAgreements-update_instance',
    },
  })
  .get('/v1/betaLicenseAgreements/:id/app', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.betaLicenseAgreementsAppGetToOneRelatedParams,
    query: V1Model.betaLicenseAgreementsAppGetToOneRelatedQuery,
    response: {
      200: 'AppResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['BetaLicenseAgreements'],
      operationId: 'betaLicenseAgreements-app-get_to_one_related',
    },
  })
  .post('/v1/betaTesterInvitations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BetaTesterInvitationCreateRequest',
    response: {
      201: 'BetaTesterInvitationResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: {
      tags: ['BetaTesterInvitations'],
      operationId: 'betaTesterInvitations-create_instance',
    },
  })
  .get('/v1/betaTesters', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.betaTestersGetCollectionQuery,
    response: { 200: 'BetaTestersResponse', 400: 'ErrorResponse', 403: 'ErrorResponse' },
    detail: { tags: ['BetaTesters'], operationId: 'betaTesters-get_collection' },
  })
  .post('/v1/betaTesters', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BetaTesterCreateRequest',
    response: {
      201: 'BetaTesterResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['BetaTesters'], operationId: 'betaTesters-create_instance' },
  })
  .get('/v1/betaTesters/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.betaTestersGetInstanceParams,
    query: V1Model.betaTestersGetInstanceQuery,
    response: {
      200: 'BetaTesterResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['BetaTesters'], operationId: 'betaTesters-get_instance' },
  })
  .delete('/v1/betaTesters/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.betaTestersDeleteInstanceParams,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['BetaTesters'], operationId: 'betaTesters-delete_instance' },
  })
  .get('/v1/betaTesters/:id/apps', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.betaTestersAppsGetToManyRelatedParams,
    query: V1Model.betaTestersAppsGetToManyRelatedQuery,
    response: {
      200: 'AppsResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['BetaTesters'], operationId: 'betaTesters-apps-get_to_many_related' },
  })
  .get('/v1/betaTesters/:id/betaGroups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.betaTestersBetaGroupsGetToManyRelatedParams,
    query: V1Model.betaTestersBetaGroupsGetToManyRelatedQuery,
    response: {
      200: 'BetaGroupsResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['BetaTesters'], operationId: 'betaTesters-betaGroups-get_to_many_related' },
  })
  .get('/v1/betaTesters/:id/builds', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.betaTestersBuildsGetToManyRelatedParams,
    query: V1Model.betaTestersBuildsGetToManyRelatedQuery,
    response: {
      200: 'BuildsResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['BetaTesters'], operationId: 'betaTesters-builds-get_to_many_related' },
  })
  .get('/v1/betaTesters/:id/relationships/apps', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.betaTestersAppsGetToManyRelationshipParams,
    query: V1Model.betaTestersAppsGetToManyRelationshipQuery,
    response: {
      200: 'BetaTesterAppsLinkagesResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['BetaTesters'], operationId: 'betaTesters-apps-get_to_many_relationship' },
  })
  .delete('/v1/betaTesters/:id/relationships/apps', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.betaTestersAppsDeleteToManyRelationshipParams,
    body: 'BetaTesterAppsLinkagesRequest',
    response: { 204: t.Void(), 403: 'ErrorResponse', 404: 'ErrorResponse', 409: 'ErrorResponse' },
    detail: { tags: ['BetaTesters'], operationId: 'betaTesters-apps-delete_to_many_relationship' },
  })
  .get('/v1/betaTesters/:id/relationships/betaGroups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.betaTestersBetaGroupsGetToManyRelationshipParams,
    query: V1Model.betaTestersBetaGroupsGetToManyRelationshipQuery,
    response: {
      200: 'BetaTesterBetaGroupsLinkagesResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['BetaTesters'],
      operationId: 'betaTesters-betaGroups-get_to_many_relationship',
    },
  })
  .post('/v1/betaTesters/:id/relationships/betaGroups', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.betaTestersBetaGroupsCreateToManyRelationshipParams,
    body: 'BetaTesterBetaGroupsLinkagesRequest',
    response: { 204: t.Void(), 403: 'ErrorResponse', 404: 'ErrorResponse', 409: 'ErrorResponse' },
    detail: {
      tags: ['BetaTesters'],
      operationId: 'betaTesters-betaGroups-create_to_many_relationship',
    },
  })
  .delete('/v1/betaTesters/:id/relationships/betaGroups', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.betaTestersBetaGroupsDeleteToManyRelationshipParams,
    body: 'BetaTesterBetaGroupsLinkagesRequest',
    response: { 204: t.Void(), 403: 'ErrorResponse', 404: 'ErrorResponse', 409: 'ErrorResponse' },
    detail: {
      tags: ['BetaTesters'],
      operationId: 'betaTesters-betaGroups-delete_to_many_relationship',
    },
  })
  .get('/v1/betaTesters/:id/relationships/builds', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.betaTestersBuildsGetToManyRelationshipParams,
    query: V1Model.betaTestersBuildsGetToManyRelationshipQuery,
    response: {
      200: 'BetaTesterBuildsLinkagesResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['BetaTesters'], operationId: 'betaTesters-builds-get_to_many_relationship' },
  })
  .post('/v1/betaTesters/:id/relationships/builds', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.betaTestersBuildsCreateToManyRelationshipParams,
    body: 'BetaTesterBuildsLinkagesRequest',
    response: { 204: t.Void(), 403: 'ErrorResponse', 404: 'ErrorResponse', 409: 'ErrorResponse' },
    detail: {
      tags: ['BetaTesters'],
      operationId: 'betaTesters-builds-create_to_many_relationship',
    },
  })
  .delete('/v1/betaTesters/:id/relationships/builds', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.betaTestersBuildsDeleteToManyRelationshipParams,
    body: 'BetaTesterBuildsLinkagesRequest',
    response: { 204: t.Void(), 403: 'ErrorResponse', 404: 'ErrorResponse', 409: 'ErrorResponse' },
    detail: {
      tags: ['BetaTesters'],
      operationId: 'betaTesters-builds-delete_to_many_relationship',
    },
  })
  .get('/v1/buildBetaDetails', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.buildBetaDetailsGetCollectionQuery,
    response: { 200: 'BuildBetaDetailsResponse', 400: 'ErrorResponse', 403: 'ErrorResponse' },
    detail: { tags: ['BuildBetaDetails'], operationId: 'buildBetaDetails-get_collection' },
  })
  .get('/v1/buildBetaDetails/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.buildBetaDetailsGetInstanceParams,
    query: V1Model.buildBetaDetailsGetInstanceQuery,
    response: {
      200: 'BuildBetaDetailResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['BuildBetaDetails'], operationId: 'buildBetaDetails-get_instance' },
  })
  .patch('/v1/buildBetaDetails/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.buildBetaDetailsUpdateInstanceParams,
    body: 'BuildBetaDetailUpdateRequest',
    response: {
      200: 'BuildBetaDetailResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['BuildBetaDetails'], operationId: 'buildBetaDetails-update_instance' },
  })
  .get('/v1/buildBetaDetails/:id/build', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.buildBetaDetailsBuildGetToOneRelatedParams,
    query: V1Model.buildBetaDetailsBuildGetToOneRelatedQuery,
    response: {
      200: 'BuildResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['BuildBetaDetails'],
      operationId: 'buildBetaDetails-build-get_to_one_related',
    },
  })
  .post('/v1/buildBetaNotifications', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BuildBetaNotificationCreateRequest',
    response: {
      201: 'BuildBetaNotificationResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: {
      tags: ['BuildBetaNotifications'],
      operationId: 'buildBetaNotifications-create_instance',
    },
  })
  .get('/v1/builds', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.buildsGetCollectionQuery,
    response: { 200: 'BuildsResponse', 400: 'ErrorResponse', 403: 'ErrorResponse' },
    detail: { tags: ['Builds'], operationId: 'builds-get_collection' },
  })
  .get('/v1/builds/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.buildsGetInstanceParams,
    query: V1Model.buildsGetInstanceQuery,
    response: {
      200: 'BuildResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['Builds'], operationId: 'builds-get_instance' },
  })
  .patch('/v1/builds/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.buildsUpdateInstanceParams,
    body: 'BuildUpdateRequest',
    response: {
      200: 'BuildResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['Builds'], operationId: 'builds-update_instance' },
  })
  .get('/v1/builds/:id/app', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.buildsAppGetToOneRelatedParams,
    query: V1Model.buildsAppGetToOneRelatedQuery,
    response: {
      200: 'AppResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['Builds'], operationId: 'builds-app-get_to_one_related' },
  })
  .get('/v1/builds/:id/appEncryptionDeclaration', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.buildsAppEncryptionDeclarationGetToOneRelatedParams,
    query: V1Model.buildsAppEncryptionDeclarationGetToOneRelatedQuery,
    response: {
      200: 'AppEncryptionDeclarationResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['Builds'], operationId: 'builds-appEncryptionDeclaration-get_to_one_related' },
  })
  .get('/v1/builds/:id/appStoreVersion', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.buildsAppStoreVersionGetToOneRelatedParams,
    query: V1Model.buildsAppStoreVersionGetToOneRelatedQuery,
    response: {
      200: 'AppStoreVersionResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['Builds'], operationId: 'builds-appStoreVersion-get_to_one_related' },
  })
  .get('/v1/builds/:id/betaAppReviewSubmission', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.buildsBetaAppReviewSubmissionGetToOneRelatedParams,
    query: V1Model.buildsBetaAppReviewSubmissionGetToOneRelatedQuery,
    response: {
      200: 'BetaAppReviewSubmissionResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['Builds'], operationId: 'builds-betaAppReviewSubmission-get_to_one_related' },
  })
  .get('/v1/builds/:id/betaBuildLocalizations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.buildsBetaBuildLocalizationsGetToManyRelatedParams,
    query: V1Model.buildsBetaBuildLocalizationsGetToManyRelatedQuery,
    response: {
      200: 'BetaBuildLocalizationsResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['Builds'], operationId: 'builds-betaBuildLocalizations-get_to_many_related' },
  })
  .get('/v1/builds/:id/buildBetaDetail', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.buildsBuildBetaDetailGetToOneRelatedParams,
    query: V1Model.buildsBuildBetaDetailGetToOneRelatedQuery,
    response: {
      200: 'BuildBetaDetailResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['Builds'], operationId: 'builds-buildBetaDetail-get_to_one_related' },
  })
  .get('/v1/builds/:id/diagnosticSignatures', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.buildsDiagnosticSignaturesGetToManyRelatedParams,
    query: V1Model.buildsDiagnosticSignaturesGetToManyRelatedQuery,
    response: {
      200: 'DiagnosticSignaturesResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['Builds'], operationId: 'builds-diagnosticSignatures-get_to_many_related' },
  })
  .get('/v1/builds/:id/icons', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.buildsIconsGetToManyRelatedParams,
    query: V1Model.buildsIconsGetToManyRelatedQuery,
    response: {
      200: 'BuildIconsResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['Builds'], operationId: 'builds-icons-get_to_many_related' },
  })
  .get('/v1/builds/:id/individualTesters', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.buildsIndividualTestersGetToManyRelatedParams,
    query: V1Model.buildsIndividualTestersGetToManyRelatedQuery,
    response: {
      200: 'BetaTestersResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['Builds'], operationId: 'builds-individualTesters-get_to_many_related' },
  })
  .get('/v1/builds/:id/perfPowerMetrics', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.buildsPerfPowerMetricsGetToManyRelatedParams,
    query: V1Model.buildsPerfPowerMetricsGetToManyRelatedQuery,
    response: {
      200: 'PerfPowerMetricsResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['Builds'], operationId: 'builds-perfPowerMetrics-get_to_many_related' },
  })
  .get('/v1/builds/:id/preReleaseVersion', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.buildsPreReleaseVersionGetToOneRelatedParams,
    query: V1Model.buildsPreReleaseVersionGetToOneRelatedQuery,
    response: {
      200: 'PrereleaseVersionResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['Builds'], operationId: 'builds-preReleaseVersion-get_to_one_related' },
  })
  .get('/v1/builds/:id/relationships/appEncryptionDeclaration', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.buildsAppEncryptionDeclarationGetToOneRelationshipParams,
    response: {
      200: 'BuildAppEncryptionDeclarationLinkageResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['Builds'],
      operationId: 'builds-appEncryptionDeclaration-get_to_one_relationship',
    },
  })
  .patch('/v1/builds/:id/relationships/appEncryptionDeclaration', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.buildsAppEncryptionDeclarationUpdateToOneRelationshipParams,
    body: 'BuildAppEncryptionDeclarationLinkageRequest',
    response: { 204: t.Void(), 403: 'ErrorResponse', 404: 'ErrorResponse', 409: 'ErrorResponse' },
    detail: {
      tags: ['Builds'],
      operationId: 'builds-appEncryptionDeclaration-update_to_one_relationship',
    },
  })
  .post('/v1/builds/:id/relationships/betaGroups', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.buildsBetaGroupsCreateToManyRelationshipParams,
    body: 'BuildBetaGroupsLinkagesRequest',
    response: { 204: t.Void(), 403: 'ErrorResponse', 404: 'ErrorResponse', 409: 'ErrorResponse' },
    detail: { tags: ['Builds'], operationId: 'builds-betaGroups-create_to_many_relationship' },
  })
  .delete('/v1/builds/:id/relationships/betaGroups', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.buildsBetaGroupsDeleteToManyRelationshipParams,
    body: 'BuildBetaGroupsLinkagesRequest',
    response: { 204: t.Void(), 403: 'ErrorResponse', 404: 'ErrorResponse', 409: 'ErrorResponse' },
    detail: { tags: ['Builds'], operationId: 'builds-betaGroups-delete_to_many_relationship' },
  })
  .get('/v1/builds/:id/relationships/individualTesters', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.buildsIndividualTestersGetToManyRelationshipParams,
    query: V1Model.buildsIndividualTestersGetToManyRelationshipQuery,
    response: {
      200: 'BuildIndividualTestersLinkagesResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['Builds'], operationId: 'builds-individualTesters-get_to_many_relationship' },
  })
  .post('/v1/builds/:id/relationships/individualTesters', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.buildsIndividualTestersCreateToManyRelationshipParams,
    body: 'BuildIndividualTestersLinkagesRequest',
    response: { 204: t.Void(), 403: 'ErrorResponse', 404: 'ErrorResponse', 409: 'ErrorResponse' },
    detail: {
      tags: ['Builds'],
      operationId: 'builds-individualTesters-create_to_many_relationship',
    },
  })
  .delete('/v1/builds/:id/relationships/individualTesters', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.buildsIndividualTestersDeleteToManyRelationshipParams,
    body: 'BuildIndividualTestersLinkagesRequest',
    response: { 204: t.Void(), 403: 'ErrorResponse', 404: 'ErrorResponse', 409: 'ErrorResponse' },
    detail: {
      tags: ['Builds'],
      operationId: 'builds-individualTesters-delete_to_many_relationship',
    },
  })
  .post('/v1/bundleIdCapabilities', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BundleIdCapabilityCreateRequest',
    response: {
      201: 'BundleIdCapabilityResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['BundleIdCapabilities'], operationId: 'bundleIdCapabilities-create_instance' },
  })
  .delete('/v1/bundleIdCapabilities/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.bundleIdCapabilitiesDeleteInstanceParams,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['BundleIdCapabilities'], operationId: 'bundleIdCapabilities-delete_instance' },
  })
  .patch('/v1/bundleIdCapabilities/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.bundleIdCapabilitiesUpdateInstanceParams,
    body: 'BundleIdCapabilityUpdateRequest',
    response: {
      200: 'BundleIdCapabilityResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['BundleIdCapabilities'], operationId: 'bundleIdCapabilities-update_instance' },
  })
  .get('/v1/bundleIds', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.bundleIdsGetCollectionQuery,
    response: { 200: 'BundleIdsResponse', 400: 'ErrorResponse', 403: 'ErrorResponse' },
    detail: { tags: ['BundleIds'], operationId: 'bundleIds-get_collection' },
  })
  .post('/v1/bundleIds', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BundleIdCreateRequest',
    response: {
      201: 'BundleIdResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['BundleIds'], operationId: 'bundleIds-create_instance' },
  })
  .get('/v1/bundleIds/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.bundleIdsGetInstanceParams,
    query: V1Model.bundleIdsGetInstanceQuery,
    response: {
      200: 'BundleIdResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['BundleIds'], operationId: 'bundleIds-get_instance' },
  })
  .delete('/v1/bundleIds/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.bundleIdsDeleteInstanceParams,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['BundleIds'], operationId: 'bundleIds-delete_instance' },
  })
  .patch('/v1/bundleIds/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.bundleIdsUpdateInstanceParams,
    body: 'BundleIdUpdateRequest',
    response: {
      200: 'BundleIdResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['BundleIds'], operationId: 'bundleIds-update_instance' },
  })
  .get('/v1/bundleIds/:id/app', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.bundleIdsAppGetToOneRelatedParams,
    query: V1Model.bundleIdsAppGetToOneRelatedQuery,
    response: {
      200: 'AppResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['BundleIds'], operationId: 'bundleIds-app-get_to_one_related' },
  })
  .get('/v1/bundleIds/:id/bundleIdCapabilities', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.bundleIdsBundleIdCapabilitiesGetToManyRelatedParams,
    query: V1Model.bundleIdsBundleIdCapabilitiesGetToManyRelatedQuery,
    response: {
      200: 'BundleIdCapabilitiesResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['BundleIds'],
      operationId: 'bundleIds-bundleIdCapabilities-get_to_many_related',
    },
  })
  .get('/v1/bundleIds/:id/profiles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.bundleIdsProfilesGetToManyRelatedParams,
    query: V1Model.bundleIdsProfilesGetToManyRelatedQuery,
    response: {
      200: 'ProfilesResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['BundleIds'], operationId: 'bundleIds-profiles-get_to_many_related' },
  })
  .get('/v1/certificates', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.certificatesGetCollectionQuery,
    response: { 200: 'CertificatesResponse', 400: 'ErrorResponse', 403: 'ErrorResponse' },
    detail: { tags: ['Certificates'], operationId: 'certificates-get_collection' },
  })
  .post('/v1/certificates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CertificateCreateRequest',
    response: {
      201: 'CertificateResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['Certificates'], operationId: 'certificates-create_instance' },
  })
  .get('/v1/certificates/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.certificatesGetInstanceParams,
    query: V1Model.certificatesGetInstanceQuery,
    response: {
      200: 'CertificateResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['Certificates'], operationId: 'certificates-get_instance' },
  })
  .delete('/v1/certificates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.certificatesDeleteInstanceParams,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['Certificates'], operationId: 'certificates-delete_instance' },
  })
  .get('/v1/devices', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.devicesGetCollectionQuery,
    response: { 200: 'DevicesResponse', 400: 'ErrorResponse', 403: 'ErrorResponse' },
    detail: { tags: ['Devices'], operationId: 'devices-get_collection' },
  })
  .post('/v1/devices', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeviceCreateRequest',
    response: {
      201: 'DeviceResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['Devices'], operationId: 'devices-create_instance' },
  })
  .get('/v1/devices/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.devicesGetInstanceParams,
    query: V1Model.devicesGetInstanceQuery,
    response: {
      200: 'DeviceResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['Devices'], operationId: 'devices-get_instance' },
  })
  .patch('/v1/devices/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.devicesUpdateInstanceParams,
    body: 'DeviceUpdateRequest',
    response: {
      200: 'DeviceResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['Devices'], operationId: 'devices-update_instance' },
  })
  .get('/v1/diagnosticSignatures/:id/logs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.diagnosticSignaturesLogsGetToManyRelatedParams,
    query: V1Model.diagnosticSignaturesLogsGetToManyRelatedQuery,
    response: {
      200: 'DiagnosticLogsResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['DiagnosticSignatures'],
      operationId: 'diagnosticSignatures-logs-get_to_many_related',
    },
  })
  .post('/v1/endUserLicenseAgreements', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EndUserLicenseAgreementCreateRequest',
    response: {
      201: 'EndUserLicenseAgreementResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: {
      tags: ['EndUserLicenseAgreements'],
      operationId: 'endUserLicenseAgreements-create_instance',
    },
  })
  .get('/v1/endUserLicenseAgreements/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.endUserLicenseAgreementsGetInstanceParams,
    query: V1Model.endUserLicenseAgreementsGetInstanceQuery,
    response: {
      200: 'EndUserLicenseAgreementResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['EndUserLicenseAgreements'],
      operationId: 'endUserLicenseAgreements-get_instance',
    },
  })
  .delete('/v1/endUserLicenseAgreements/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.endUserLicenseAgreementsDeleteInstanceParams,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: {
      tags: ['EndUserLicenseAgreements'],
      operationId: 'endUserLicenseAgreements-delete_instance',
    },
  })
  .patch('/v1/endUserLicenseAgreements/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.endUserLicenseAgreementsUpdateInstanceParams,
    body: 'EndUserLicenseAgreementUpdateRequest',
    response: {
      200: 'EndUserLicenseAgreementResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: {
      tags: ['EndUserLicenseAgreements'],
      operationId: 'endUserLicenseAgreements-update_instance',
    },
  })
  .get('/v1/endUserLicenseAgreements/:id/territories', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.endUserLicenseAgreementsTerritoriesGetToManyRelatedParams,
    query: V1Model.endUserLicenseAgreementsTerritoriesGetToManyRelatedQuery,
    response: {
      200: 'TerritoriesResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['EndUserLicenseAgreements'],
      operationId: 'endUserLicenseAgreements-territories-get_to_many_related',
    },
  })
  .get('/v1/financeReports', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.financeReportsGetCollectionQuery,
    response: { 200: t.Void(), 400: 'ErrorResponse', 403: 'ErrorResponse' },
    detail: { tags: ['FinanceReports'], operationId: 'financeReports-get_collection' },
  })
  .get('/v1/gameCenterEnabledVersions/:id/compatibleVersions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.gameCenterEnabledVersionsCompatibleVersionsGetToManyRelatedParams,
    query: V1Model.gameCenterEnabledVersionsCompatibleVersionsGetToManyRelatedQuery,
    response: {
      200: 'GameCenterEnabledVersionsResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['GameCenterEnabledVersions'],
      operationId: 'gameCenterEnabledVersions-compatibleVersions-get_to_many_related',
    },
  })
  .get(
    '/v1/gameCenterEnabledVersions/:id/relationships/compatibleVersions',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.gameCenterEnabledVersionsCompatibleVersionsGetToManyRelationshipParams,
      query: V1Model.gameCenterEnabledVersionsCompatibleVersionsGetToManyRelationshipQuery,
      response: {
        200: 'GameCenterEnabledVersionCompatibleVersionsLinkagesResponse',
        400: 'ErrorResponse',
        403: 'ErrorResponse',
        404: 'ErrorResponse',
      },
      detail: {
        tags: ['GameCenterEnabledVersions'],
        operationId: 'gameCenterEnabledVersions-compatibleVersions-get_to_many_relationship',
      },
    },
  )
  .post(
    '/v1/gameCenterEnabledVersions/:id/relationships/compatibleVersions',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.gameCenterEnabledVersionsCompatibleVersionsCreateToManyRelationshipParams,
      body: 'GameCenterEnabledVersionCompatibleVersionsLinkagesRequest',
      response: { 204: t.Void(), 403: 'ErrorResponse', 404: 'ErrorResponse', 409: 'ErrorResponse' },
      detail: {
        tags: ['GameCenterEnabledVersions'],
        operationId: 'gameCenterEnabledVersions-compatibleVersions-create_to_many_relationship',
      },
    },
  )
  .delete(
    '/v1/gameCenterEnabledVersions/:id/relationships/compatibleVersions',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.gameCenterEnabledVersionsCompatibleVersionsDeleteToManyRelationshipParams,
      body: 'GameCenterEnabledVersionCompatibleVersionsLinkagesRequest',
      response: { 204: t.Void(), 403: 'ErrorResponse', 404: 'ErrorResponse', 409: 'ErrorResponse' },
      detail: {
        tags: ['GameCenterEnabledVersions'],
        operationId: 'gameCenterEnabledVersions-compatibleVersions-delete_to_many_relationship',
      },
    },
  )
  .patch(
    '/v1/gameCenterEnabledVersions/:id/relationships/compatibleVersions',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.gameCenterEnabledVersionsCompatibleVersionsReplaceToManyRelationshipParams,
      body: 'GameCenterEnabledVersionCompatibleVersionsLinkagesRequest',
      response: { 204: t.Void(), 403: 'ErrorResponse', 404: 'ErrorResponse', 409: 'ErrorResponse' },
      detail: {
        tags: ['GameCenterEnabledVersions'],
        operationId: 'gameCenterEnabledVersions-compatibleVersions-replace_to_many_relationship',
      },
    },
  )
  .post('/v1/idfaDeclarations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IdfaDeclarationCreateRequest',
    response: {
      201: 'IdfaDeclarationResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['IdfaDeclarations'], operationId: 'idfaDeclarations-create_instance' },
  })
  .delete('/v1/idfaDeclarations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.idfaDeclarationsDeleteInstanceParams,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['IdfaDeclarations'], operationId: 'idfaDeclarations-delete_instance' },
  })
  .patch('/v1/idfaDeclarations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.idfaDeclarationsUpdateInstanceParams,
    body: 'IdfaDeclarationUpdateRequest',
    response: {
      200: 'IdfaDeclarationResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['IdfaDeclarations'], operationId: 'idfaDeclarations-update_instance' },
  })
  .get('/v1/inAppPurchases/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.inAppPurchasesGetInstanceParams,
    query: V1Model.inAppPurchasesGetInstanceQuery,
    response: {
      200: 'InAppPurchaseResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['InAppPurchases'], operationId: 'inAppPurchases-get_instance' },
  })
  .get('/v1/preReleaseVersions', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.preReleaseVersionsGetCollectionQuery,
    response: { 200: 'PreReleaseVersionsResponse', 400: 'ErrorResponse', 403: 'ErrorResponse' },
    detail: { tags: ['PreReleaseVersions'], operationId: 'preReleaseVersions-get_collection' },
  })
  .get('/v1/preReleaseVersions/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.preReleaseVersionsGetInstanceParams,
    query: V1Model.preReleaseVersionsGetInstanceQuery,
    response: {
      200: 'PrereleaseVersionResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['PreReleaseVersions'], operationId: 'preReleaseVersions-get_instance' },
  })
  .get('/v1/preReleaseVersions/:id/app', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.preReleaseVersionsAppGetToOneRelatedParams,
    query: V1Model.preReleaseVersionsAppGetToOneRelatedQuery,
    response: {
      200: 'AppResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['PreReleaseVersions'],
      operationId: 'preReleaseVersions-app-get_to_one_related',
    },
  })
  .get('/v1/preReleaseVersions/:id/builds', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.preReleaseVersionsBuildsGetToManyRelatedParams,
    query: V1Model.preReleaseVersionsBuildsGetToManyRelatedQuery,
    response: {
      200: 'BuildsResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['PreReleaseVersions'],
      operationId: 'preReleaseVersions-builds-get_to_many_related',
    },
  })
  .get('/v1/profiles', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.profilesGetCollectionQuery,
    response: { 200: 'ProfilesResponse', 400: 'ErrorResponse', 403: 'ErrorResponse' },
    detail: { tags: ['Profiles'], operationId: 'profiles-get_collection' },
  })
  .post('/v1/profiles', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ProfileCreateRequest',
    response: {
      201: 'ProfileResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['Profiles'], operationId: 'profiles-create_instance' },
  })
  .get('/v1/profiles/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.profilesGetInstanceParams,
    query: V1Model.profilesGetInstanceQuery,
    response: {
      200: 'ProfileResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['Profiles'], operationId: 'profiles-get_instance' },
  })
  .delete('/v1/profiles/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.profilesDeleteInstanceParams,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['Profiles'], operationId: 'profiles-delete_instance' },
  })
  .get('/v1/profiles/:id/bundleId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.profilesBundleIdGetToOneRelatedParams,
    query: V1Model.profilesBundleIdGetToOneRelatedQuery,
    response: {
      200: 'BundleIdResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['Profiles'], operationId: 'profiles-bundleId-get_to_one_related' },
  })
  .get('/v1/profiles/:id/certificates', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.profilesCertificatesGetToManyRelatedParams,
    query: V1Model.profilesCertificatesGetToManyRelatedQuery,
    response: {
      200: 'CertificatesResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['Profiles'], operationId: 'profiles-certificates-get_to_many_related' },
  })
  .get('/v1/profiles/:id/devices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.profilesDevicesGetToManyRelatedParams,
    query: V1Model.profilesDevicesGetToManyRelatedQuery,
    response: {
      200: 'DevicesResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['Profiles'], operationId: 'profiles-devices-get_to_many_related' },
  })
  .post('/v1/routingAppCoverages', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RoutingAppCoverageCreateRequest',
    response: {
      201: 'RoutingAppCoverageResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['RoutingAppCoverages'], operationId: 'routingAppCoverages-create_instance' },
  })
  .get('/v1/routingAppCoverages/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.routingAppCoveragesGetInstanceParams,
    query: V1Model.routingAppCoveragesGetInstanceQuery,
    response: {
      200: 'RoutingAppCoverageResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['RoutingAppCoverages'], operationId: 'routingAppCoverages-get_instance' },
  })
  .delete('/v1/routingAppCoverages/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.routingAppCoveragesDeleteInstanceParams,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['RoutingAppCoverages'], operationId: 'routingAppCoverages-delete_instance' },
  })
  .patch('/v1/routingAppCoverages/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.routingAppCoveragesUpdateInstanceParams,
    body: 'RoutingAppCoverageUpdateRequest',
    response: {
      200: 'RoutingAppCoverageResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['RoutingAppCoverages'], operationId: 'routingAppCoverages-update_instance' },
  })
  .get('/v1/salesReports', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.salesReportsGetCollectionQuery,
    response: { 200: t.Void(), 400: 'ErrorResponse', 403: 'ErrorResponse' },
    detail: { tags: ['SalesReports'], operationId: 'salesReports-get_collection' },
  })
  .get('/v1/territories', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.territoriesGetCollectionQuery,
    response: { 200: 'TerritoriesResponse', 400: 'ErrorResponse', 403: 'ErrorResponse' },
    detail: { tags: ['Territories'], operationId: 'territories-get_collection' },
  })
  .get('/v1/userInvitations', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.userInvitationsGetCollectionQuery,
    response: { 200: 'UserInvitationsResponse', 400: 'ErrorResponse', 403: 'ErrorResponse' },
    detail: { tags: ['UserInvitations'], operationId: 'userInvitations-get_collection' },
  })
  .post('/v1/userInvitations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserInvitationCreateRequest',
    response: {
      201: 'UserInvitationResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['UserInvitations'], operationId: 'userInvitations-create_instance' },
  })
  .get('/v1/userInvitations/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.userInvitationsGetInstanceParams,
    query: V1Model.userInvitationsGetInstanceQuery,
    response: {
      200: 'UserInvitationResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['UserInvitations'], operationId: 'userInvitations-get_instance' },
  })
  .delete('/v1/userInvitations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.userInvitationsDeleteInstanceParams,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['UserInvitations'], operationId: 'userInvitations-delete_instance' },
  })
  .get('/v1/userInvitations/:id/visibleApps', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.userInvitationsVisibleAppsGetToManyRelatedParams,
    query: V1Model.userInvitationsVisibleAppsGetToManyRelatedQuery,
    response: {
      200: 'AppsResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: {
      tags: ['UserInvitations'],
      operationId: 'userInvitations-visibleApps-get_to_many_related',
    },
  })
  .get('/v1/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.usersGetCollectionQuery,
    response: { 200: 'UsersResponse', 400: 'ErrorResponse', 403: 'ErrorResponse' },
    detail: { tags: ['Users'], operationId: 'users-get_collection' },
  })
  .get('/v1/users/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.usersGetInstanceParams,
    query: V1Model.usersGetInstanceQuery,
    response: {
      200: 'UserResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['Users'], operationId: 'users-get_instance' },
  })
  .delete('/v1/users/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.usersDeleteInstanceParams,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['Users'], operationId: 'users-delete_instance' },
  })
  .patch('/v1/users/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.usersUpdateInstanceParams,
    body: 'UserUpdateRequest',
    response: {
      200: 'UserResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: { tags: ['Users'], operationId: 'users-update_instance' },
  })
  .get('/v1/users/:id/relationships/visibleApps', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.usersVisibleAppsGetToManyRelationshipParams,
    query: V1Model.usersVisibleAppsGetToManyRelationshipQuery,
    response: {
      200: 'UserVisibleAppsLinkagesResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['Users'], operationId: 'users-visibleApps-get_to_many_relationship' },
  })
  .post('/v1/users/:id/relationships/visibleApps', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.usersVisibleAppsCreateToManyRelationshipParams,
    body: 'UserVisibleAppsLinkagesRequest',
    response: { 204: t.Void(), 403: 'ErrorResponse', 404: 'ErrorResponse', 409: 'ErrorResponse' },
    detail: { tags: ['Users'], operationId: 'users-visibleApps-create_to_many_relationship' },
  })
  .delete('/v1/users/:id/relationships/visibleApps', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.usersVisibleAppsDeleteToManyRelationshipParams,
    body: 'UserVisibleAppsLinkagesRequest',
    response: { 204: t.Void(), 403: 'ErrorResponse', 404: 'ErrorResponse', 409: 'ErrorResponse' },
    detail: { tags: ['Users'], operationId: 'users-visibleApps-delete_to_many_relationship' },
  })
  .patch('/v1/users/:id/relationships/visibleApps', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.usersVisibleAppsReplaceToManyRelationshipParams,
    body: 'UserVisibleAppsLinkagesRequest',
    response: { 204: t.Void(), 403: 'ErrorResponse', 404: 'ErrorResponse', 409: 'ErrorResponse' },
    detail: { tags: ['Users'], operationId: 'users-visibleApps-replace_to_many_relationship' },
  })
  .get('/v1/users/:id/visibleApps', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.usersVisibleAppsGetToManyRelatedParams,
    query: V1Model.usersVisibleAppsGetToManyRelatedQuery,
    response: {
      200: 'AppsResponse',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
    },
    detail: { tags: ['Users'], operationId: 'users-visibleApps-get_to_many_related' },
  })
