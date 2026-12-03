import { Elysia, t } from 'elysia'
import {
  AcquisitionTargetingRuleSchema,
  ApkSchema,
  ApkBinarySchema,
  ApksAddExternallyHostedRequestSchema,
  ApksAddExternallyHostedResponseSchema,
  ApksListResponseSchema,
  AppDetailsSchema,
  AppEditSchema,
  AutoRenewingBasePlanTypeSchema,
  AutoRenewingPlanSchema,
  BasePlanSchema,
  BundleSchema,
  BundlesListResponseSchema,
  CancelSurveyResultSchema,
  CanceledStateContextSchema,
  CommentSchema,
  ConvertRegionPricesRequestSchema,
  ConvertRegionPricesResponseSchema,
  ConvertedOtherRegionsPriceSchema,
  ConvertedRegionPriceSchema,
  CountryTargetingSchema,
  DeobfuscationFileSchema,
  DeobfuscationFilesUploadResponseSchema,
  DeveloperCommentSchema,
  DeveloperInitiatedCancellationSchema,
  DeviceGroupSchema,
  DeviceIdSchema,
  DeviceMetadataSchema,
  DeviceRamSchema,
  DeviceSelectorSchema,
  DeviceSpecSchema,
  DeviceTierSchema,
  DeviceTierConfigSchema,
  DeviceTierSetSchema,
  ExpansionFileSchema,
  ExpansionFilesUploadResponseSchema,
  ExternalAccountIdentifiersSchema,
  ExternalSubscriptionSchema,
  ExternalTransactionSchema,
  ExternalTransactionAddressSchema,
  ExternalTransactionTestPurchaseSchema,
  ExternallyHostedApkSchema,
  GeneratedApksListResponseSchema,
  GeneratedApksPerSigningKeySchema,
  GeneratedAssetPackSliceSchema,
  GeneratedSplitApkSchema,
  GeneratedStandaloneApkSchema,
  GeneratedUniversalApkSchema,
  GrantSchema,
  ImageSchema,
  ImagesDeleteAllResponseSchema,
  ImagesListResponseSchema,
  ImagesUploadResponseSchema,
  InAppProductSchema,
  InAppProductListingSchema,
  InappproductsListResponseSchema,
  InternalAppSharingArtifactSchema,
  IntroductoryPriceInfoSchema,
  ListDeviceTierConfigsResponseSchema,
  ListSubscriptionOffersResponseSchema,
  ListSubscriptionsResponseSchema,
  ListUsersResponseSchema,
  ListingSchema,
  ListingsListResponseSchema,
  LocalizedTextSchema,
  ManagedProductTaxAndComplianceSettingsSchema,
  MoneySchema,
  OfferDetailsSchema,
  OfferTagSchema,
  OneTimeExternalTransactionSchema,
  OtherRegionsBasePlanConfigSchema,
  OtherRegionsSubscriptionOfferConfigSchema,
  OtherRegionsSubscriptionOfferPhaseConfigSchema,
  OtherRegionsSubscriptionOfferPhasePricesSchema,
  PageInfoSchema,
  PausedStateContextSchema,
  PrepaidBasePlanTypeSchema,
  PrepaidPlanSchema,
  PriceSchema,
  ProductPurchaseSchema,
  RecurringExternalTransactionSchema,
  RegionalBasePlanConfigSchema,
  RegionalSubscriptionOfferConfigSchema,
  RegionalSubscriptionOfferPhaseConfigSchema,
  RegionalTaxRateInfoSchema,
  ReplacementCancellationSchema,
  ReviewSchema,
  ReviewsListResponseSchema,
  SubscribeWithGoogleInfoSchema,
  SubscriptionSchema,
  SubscriptionCancelSurveyResultSchema,
  SubscriptionItemPriceChangeDetailsSchema,
  SubscriptionListingSchema,
  SubscriptionOfferSchema,
  SubscriptionOfferPhaseSchema,
  SubscriptionOfferTargetingSchema,
  SubscriptionPriceChangeSchema,
  SubscriptionPurchaseSchema,
  SubscriptionPurchaseLineItemSchema,
  SubscriptionPurchaseV2Schema,
  SubscriptionTaxAndComplianceSettingsSchema,
  SystemApksListResponseSchema,
  SystemFeatureSchema,
  SystemInitiatedCancellationSchema,
  TargetingRuleScopeSchema,
  TestPurchaseSchema,
  TestersSchema,
  TimestampSchema,
  TokenPaginationSchema,
  TrackSchema,
  TrackCountryAvailabilitySchema,
  TrackReleaseSchema,
  TrackTargetedCountrySchema,
  TracksListResponseSchema,
  UpgradeTargetingRuleSchema,
  UserSchema,
  UserCommentSchema,
  UserCountrySetSchema,
  UserInitiatedCancellationSchema,
  UsesPermissionSchema,
  VariantSchema,
  VoidedPurchaseSchema,
  VoidedPurchasesListResponseSchema,
} from '../../components/schemas'
import { AndroidpublisherModel } from './model'

export const androidpublisher = new Elysia()
  .model({
    AcquisitionTargetingRule: AcquisitionTargetingRuleSchema,
    Apk: ApkSchema,
    ApkBinary: ApkBinarySchema,
    ApksAddExternallyHostedRequest: ApksAddExternallyHostedRequestSchema,
    ApksAddExternallyHostedResponse: ApksAddExternallyHostedResponseSchema,
    ApksListResponse: ApksListResponseSchema,
    AppDetails: AppDetailsSchema,
    AppEdit: AppEditSchema,
    AutoRenewingBasePlanType: AutoRenewingBasePlanTypeSchema,
    AutoRenewingPlan: AutoRenewingPlanSchema,
    BasePlan: BasePlanSchema,
    Bundle: BundleSchema,
    BundlesListResponse: BundlesListResponseSchema,
    CancelSurveyResult: CancelSurveyResultSchema,
    CanceledStateContext: CanceledStateContextSchema,
    Comment: CommentSchema,
    ConvertRegionPricesRequest: ConvertRegionPricesRequestSchema,
    ConvertRegionPricesResponse: ConvertRegionPricesResponseSchema,
    ConvertedOtherRegionsPrice: ConvertedOtherRegionsPriceSchema,
    ConvertedRegionPrice: ConvertedRegionPriceSchema,
    CountryTargeting: CountryTargetingSchema,
    DeobfuscationFile: DeobfuscationFileSchema,
    DeobfuscationFilesUploadResponse: DeobfuscationFilesUploadResponseSchema,
    DeveloperComment: DeveloperCommentSchema,
    DeveloperInitiatedCancellation: DeveloperInitiatedCancellationSchema,
    DeviceGroup: DeviceGroupSchema,
    DeviceId: DeviceIdSchema,
    DeviceMetadata: DeviceMetadataSchema,
    DeviceRam: DeviceRamSchema,
    DeviceSelector: DeviceSelectorSchema,
    DeviceSpec: DeviceSpecSchema,
    DeviceTier: DeviceTierSchema,
    DeviceTierConfig: DeviceTierConfigSchema,
    DeviceTierSet: DeviceTierSetSchema,
    ExpansionFile: ExpansionFileSchema,
    ExpansionFilesUploadResponse: ExpansionFilesUploadResponseSchema,
    ExternalAccountIdentifiers: ExternalAccountIdentifiersSchema,
    ExternalSubscription: ExternalSubscriptionSchema,
    ExternalTransaction: ExternalTransactionSchema,
    ExternalTransactionAddress: ExternalTransactionAddressSchema,
    ExternalTransactionTestPurchase: ExternalTransactionTestPurchaseSchema,
    ExternallyHostedApk: ExternallyHostedApkSchema,
    GeneratedApksListResponse: GeneratedApksListResponseSchema,
    GeneratedApksPerSigningKey: GeneratedApksPerSigningKeySchema,
    GeneratedAssetPackSlice: GeneratedAssetPackSliceSchema,
    GeneratedSplitApk: GeneratedSplitApkSchema,
    GeneratedStandaloneApk: GeneratedStandaloneApkSchema,
    GeneratedUniversalApk: GeneratedUniversalApkSchema,
    Grant: GrantSchema,
    Image: ImageSchema,
    ImagesDeleteAllResponse: ImagesDeleteAllResponseSchema,
    ImagesListResponse: ImagesListResponseSchema,
    ImagesUploadResponse: ImagesUploadResponseSchema,
    InAppProduct: InAppProductSchema,
    InAppProductListing: InAppProductListingSchema,
    InappproductsListResponse: InappproductsListResponseSchema,
    InternalAppSharingArtifact: InternalAppSharingArtifactSchema,
    IntroductoryPriceInfo: IntroductoryPriceInfoSchema,
    ListDeviceTierConfigsResponse: ListDeviceTierConfigsResponseSchema,
    ListSubscriptionOffersResponse: ListSubscriptionOffersResponseSchema,
    ListSubscriptionsResponse: ListSubscriptionsResponseSchema,
    ListUsersResponse: ListUsersResponseSchema,
    Listing: ListingSchema,
    ListingsListResponse: ListingsListResponseSchema,
    LocalizedText: LocalizedTextSchema,
    ManagedProductTaxAndComplianceSettings: ManagedProductTaxAndComplianceSettingsSchema,
    Money: MoneySchema,
    OfferDetails: OfferDetailsSchema,
    OfferTag: OfferTagSchema,
    OneTimeExternalTransaction: OneTimeExternalTransactionSchema,
    OtherRegionsBasePlanConfig: OtherRegionsBasePlanConfigSchema,
    OtherRegionsSubscriptionOfferConfig: OtherRegionsSubscriptionOfferConfigSchema,
    OtherRegionsSubscriptionOfferPhaseConfig: OtherRegionsSubscriptionOfferPhaseConfigSchema,
    OtherRegionsSubscriptionOfferPhasePrices: OtherRegionsSubscriptionOfferPhasePricesSchema,
    PageInfo: PageInfoSchema,
    PausedStateContext: PausedStateContextSchema,
    PrepaidBasePlanType: PrepaidBasePlanTypeSchema,
    PrepaidPlan: PrepaidPlanSchema,
    Price: PriceSchema,
    ProductPurchase: ProductPurchaseSchema,
    RecurringExternalTransaction: RecurringExternalTransactionSchema,
    RegionalBasePlanConfig: RegionalBasePlanConfigSchema,
    RegionalSubscriptionOfferConfig: RegionalSubscriptionOfferConfigSchema,
    RegionalSubscriptionOfferPhaseConfig: RegionalSubscriptionOfferPhaseConfigSchema,
    RegionalTaxRateInfo: RegionalTaxRateInfoSchema,
    ReplacementCancellation: ReplacementCancellationSchema,
    Review: ReviewSchema,
    ReviewsListResponse: ReviewsListResponseSchema,
    SubscribeWithGoogleInfo: SubscribeWithGoogleInfoSchema,
    Subscription: SubscriptionSchema,
    SubscriptionCancelSurveyResult: SubscriptionCancelSurveyResultSchema,
    SubscriptionItemPriceChangeDetails: SubscriptionItemPriceChangeDetailsSchema,
    SubscriptionListing: SubscriptionListingSchema,
    SubscriptionOffer: SubscriptionOfferSchema,
    SubscriptionOfferPhase: SubscriptionOfferPhaseSchema,
    SubscriptionOfferTargeting: SubscriptionOfferTargetingSchema,
    SubscriptionPriceChange: SubscriptionPriceChangeSchema,
    SubscriptionPurchase: SubscriptionPurchaseSchema,
    SubscriptionPurchaseLineItem: SubscriptionPurchaseLineItemSchema,
    SubscriptionPurchaseV2: SubscriptionPurchaseV2Schema,
    SubscriptionTaxAndComplianceSettings: SubscriptionTaxAndComplianceSettingsSchema,
    SystemApksListResponse: SystemApksListResponseSchema,
    SystemFeature: SystemFeatureSchema,
    SystemInitiatedCancellation: SystemInitiatedCancellationSchema,
    TargetingRuleScope: TargetingRuleScopeSchema,
    TestPurchase: TestPurchaseSchema,
    Testers: TestersSchema,
    Timestamp: TimestampSchema,
    TokenPagination: TokenPaginationSchema,
    Track: TrackSchema,
    TrackCountryAvailability: TrackCountryAvailabilitySchema,
    TrackRelease: TrackReleaseSchema,
    TrackTargetedCountry: TrackTargetedCountrySchema,
    TracksListResponse: TracksListResponseSchema,
    UpgradeTargetingRule: UpgradeTargetingRuleSchema,
    User: UserSchema,
    UserComment: UserCommentSchema,
    UserCountrySet: UserCountrySetSchema,
    UserInitiatedCancellation: UserInitiatedCancellationSchema,
    UsesPermission: UsesPermissionSchema,
    Variant: VariantSchema,
    VoidedPurchase: VoidedPurchaseSchema,
    VoidedPurchasesListResponse: VoidedPurchasesListResponseSchema,
  })
  .post(
    '/androidpublisher/v3/applications/internalappsharing/:packageName/artifacts/apk',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherInternalappsharingartifactsUploadapkParams,
      query: AndroidpublisherModel.androidpublisherInternalappsharingartifactsUploadapkQuery,
      response: { 200: 'InternalAppSharingArtifact' },
      detail: {
        tags: ['internalappsharingartifacts'],
        description:
          'Uploads an APK to internal app sharing. If you are using the Google API client libraries, please increase the timeout of the http request before calling this endpoint (a timeout of 2 minutes is recommended). See [Timeouts and Errors](https://developers.google.com/api-client-library/java/google-api-java-client/errors) for an example in java.',
        operationId: 'androidpublisher.internalappsharingartifacts.uploadapk',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .post(
    '/androidpublisher/v3/applications/internalappsharing/:packageName/artifacts/bundle',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherInternalappsharingartifactsUploadbundleParams,
      query: AndroidpublisherModel.androidpublisherInternalappsharingartifactsUploadbundleQuery,
      response: { 200: 'InternalAppSharingArtifact' },
      detail: {
        tags: ['internalappsharingartifacts'],
        description:
          'Uploads an app bundle to internal app sharing. If you are using the Google API client libraries, please increase the timeout of the http request before calling this endpoint (a timeout of 2 minutes is recommended). See [Timeouts and Errors](https://developers.google.com/api-client-library/java/google-api-java-client/errors) for an example in java.',
        operationId: 'androidpublisher.internalappsharingartifacts.uploadbundle',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/deviceTierConfigs',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherApplicationsDeviceTierConfigsListParams,
      query: AndroidpublisherModel.androidpublisherApplicationsDeviceTierConfigsListQuery,
      response: { 200: 'ListDeviceTierConfigsResponse' },
      detail: {
        tags: ['applications'],
        description: 'Returns created device tier configs, ordered by descending creation time.',
        operationId: 'androidpublisher.applications.deviceTierConfigs.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .post(
    '/androidpublisher/v3/applications/:packageName/deviceTierConfigs',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherApplicationsDeviceTierConfigsCreateParams,
      query: AndroidpublisherModel.androidpublisherApplicationsDeviceTierConfigsCreateQuery,
      body: 'DeviceTierConfig',
      response: { 200: 'DeviceTierConfig' },
      detail: {
        tags: ['applications'],
        description: 'Creates a new device tier config for an app.',
        operationId: 'androidpublisher.applications.deviceTierConfigs.create',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/deviceTierConfigs/:deviceTierConfigId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherApplicationsDeviceTierConfigsGetParams,
      query: AndroidpublisherModel.androidpublisherApplicationsDeviceTierConfigsGetQuery,
      response: { 200: 'DeviceTierConfig' },
      detail: {
        tags: ['applications'],
        description: 'Returns a particular device tier config.',
        operationId: 'androidpublisher.applications.deviceTierConfigs.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .post('/androidpublisher/v3/applications/:packageName/edits', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AndroidpublisherModel.androidpublisherEditsInsertParams,
    query: AndroidpublisherModel.androidpublisherEditsInsertQuery,
    body: 'AppEdit',
    response: { 200: 'AppEdit' },
    detail: {
      tags: ['edits'],
      description: 'Creates a new edit for an app.',
      operationId: 'androidpublisher.edits.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
          Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
        },
      ],
    },
  })
  .get('/androidpublisher/v3/applications/:packageName/edits/:editId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AndroidpublisherModel.androidpublisherEditsGetParams,
    query: AndroidpublisherModel.androidpublisherEditsGetQuery,
    response: { 200: 'AppEdit' },
    detail: {
      tags: ['edits'],
      description: 'Gets an app edit.',
      operationId: 'androidpublisher.edits.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
          Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
        },
      ],
    },
  })
  .delete(
    '/androidpublisher/v3/applications/:packageName/edits/:editId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherEditsDeleteParams,
      query: AndroidpublisherModel.androidpublisherEditsDeleteQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['edits'],
        description: 'Deletes an app edit.',
        operationId: 'androidpublisher.edits.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/apks',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherEditsApksListParams,
      query: AndroidpublisherModel.androidpublisherEditsApksListQuery,
      response: { 200: 'ApksListResponse' },
      detail: {
        tags: ['edits'],
        description: 'Lists all current APKs of the app and edit.',
        operationId: 'androidpublisher.edits.apks.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .post(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/apks',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherEditsApksUploadParams,
      query: AndroidpublisherModel.androidpublisherEditsApksUploadQuery,
      response: { 200: 'Apk' },
      detail: {
        tags: ['edits'],
        description: 'Uploads an APK and adds to the current edit.',
        operationId: 'androidpublisher.edits.apks.upload',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .post(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/apks/externallyHosted',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherEditsApksAddexternallyhostedParams,
      query: AndroidpublisherModel.androidpublisherEditsApksAddexternallyhostedQuery,
      body: 'ApksAddExternallyHostedRequest',
      response: { 200: 'ApksAddExternallyHostedResponse' },
      detail: {
        tags: ['edits'],
        description:
          'Creates a new APK without uploading the APK itself to Google Play, instead hosting the APK at a specified URL. This function is only available to organizations using Managed Play whose application is configured to restrict distribution to the organizations.',
        operationId: 'androidpublisher.edits.apks.addexternallyhosted',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .post(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/apks/:apkVersionCode/deobfuscationFiles/:deobfuscationFileType',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherEditsDeobfuscationfilesUploadParams,
      query: AndroidpublisherModel.androidpublisherEditsDeobfuscationfilesUploadQuery,
      response: { 200: 'DeobfuscationFilesUploadResponse' },
      detail: {
        tags: ['edits'],
        description: 'Uploads a new deobfuscation file and attaches to the specified APK.',
        operationId: 'androidpublisher.edits.deobfuscationfiles.upload',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/apks/:apkVersionCode/expansionFiles/:expansionFileType',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherEditsExpansionfilesGetParams,
      query: AndroidpublisherModel.androidpublisherEditsExpansionfilesGetQuery,
      response: { 200: 'ExpansionFile' },
      detail: {
        tags: ['edits'],
        description: 'Fetches the expansion file configuration for the specified APK.',
        operationId: 'androidpublisher.edits.expansionfiles.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .put(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/apks/:apkVersionCode/expansionFiles/:expansionFileType',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherEditsExpansionfilesUpdateParams,
      query: AndroidpublisherModel.androidpublisherEditsExpansionfilesUpdateQuery,
      body: 'ExpansionFile',
      response: { 200: 'ExpansionFile' },
      detail: {
        tags: ['edits'],
        description:
          "Updates the APK's expansion file configuration to reference another APK's expansion file. To add a new expansion file use the Upload method.",
        operationId: 'androidpublisher.edits.expansionfiles.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .post(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/apks/:apkVersionCode/expansionFiles/:expansionFileType',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherEditsExpansionfilesUploadParams,
      query: AndroidpublisherModel.androidpublisherEditsExpansionfilesUploadQuery,
      response: { 200: 'ExpansionFilesUploadResponse' },
      detail: {
        tags: ['edits'],
        description: 'Uploads a new expansion file and attaches to the specified APK.',
        operationId: 'androidpublisher.edits.expansionfiles.upload',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .patch(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/apks/:apkVersionCode/expansionFiles/:expansionFileType',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherEditsExpansionfilesPatchParams,
      query: AndroidpublisherModel.androidpublisherEditsExpansionfilesPatchQuery,
      body: 'ExpansionFile',
      response: { 200: 'ExpansionFile' },
      detail: {
        tags: ['edits'],
        description:
          "Patches the APK's expansion file configuration to reference another APK's expansion file. To add a new expansion file use the Upload method.",
        operationId: 'androidpublisher.edits.expansionfiles.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/bundles',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherEditsBundlesListParams,
      query: AndroidpublisherModel.androidpublisherEditsBundlesListQuery,
      response: { 200: 'BundlesListResponse' },
      detail: {
        tags: ['edits'],
        description: 'Lists all current Android App Bundles of the app and edit.',
        operationId: 'androidpublisher.edits.bundles.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .post(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/bundles',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherEditsBundlesUploadParams,
      query: AndroidpublisherModel.androidpublisherEditsBundlesUploadQuery,
      response: { 200: 'Bundle' },
      detail: {
        tags: ['edits'],
        description:
          'Uploads a new Android App Bundle to this edit. If you are using the Google API client libraries, please increase the timeout of the http request before calling this endpoint (a timeout of 2 minutes is recommended). See [Timeouts and Errors](https://developers.google.com/api-client-library/java/google-api-java-client/errors) for an example in java.',
        operationId: 'androidpublisher.edits.bundles.upload',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/countryAvailability/:track',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherEditsCountryavailabilityGetParams,
      query: AndroidpublisherModel.androidpublisherEditsCountryavailabilityGetQuery,
      response: { 200: 'TrackCountryAvailability' },
      detail: {
        tags: ['edits'],
        description: 'Gets country availability.',
        operationId: 'androidpublisher.edits.countryavailability.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/details',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherEditsDetailsGetParams,
      query: AndroidpublisherModel.androidpublisherEditsDetailsGetQuery,
      response: { 200: 'AppDetails' },
      detail: {
        tags: ['edits'],
        description: 'Gets details of an app.',
        operationId: 'androidpublisher.edits.details.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .put(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/details',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherEditsDetailsUpdateParams,
      query: AndroidpublisherModel.androidpublisherEditsDetailsUpdateQuery,
      body: 'AppDetails',
      response: { 200: 'AppDetails' },
      detail: {
        tags: ['edits'],
        description: 'Updates details of an app.',
        operationId: 'androidpublisher.edits.details.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .patch(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/details',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherEditsDetailsPatchParams,
      query: AndroidpublisherModel.androidpublisherEditsDetailsPatchQuery,
      body: 'AppDetails',
      response: { 200: 'AppDetails' },
      detail: {
        tags: ['edits'],
        description: 'Patches details of an app.',
        operationId: 'androidpublisher.edits.details.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/listings',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherEditsListingsListParams,
      query: AndroidpublisherModel.androidpublisherEditsListingsListQuery,
      response: { 200: 'ListingsListResponse' },
      detail: {
        tags: ['edits'],
        description: 'Lists all localized store listings.',
        operationId: 'androidpublisher.edits.listings.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .delete(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/listings',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherEditsListingsDeleteallParams,
      query: AndroidpublisherModel.androidpublisherEditsListingsDeleteallQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['edits'],
        description: 'Deletes all store listings.',
        operationId: 'androidpublisher.edits.listings.deleteall',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/listings/:language',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherEditsListingsGetParams,
      query: AndroidpublisherModel.androidpublisherEditsListingsGetQuery,
      response: { 200: 'Listing' },
      detail: {
        tags: ['edits'],
        description: 'Gets a localized store listing.',
        operationId: 'androidpublisher.edits.listings.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .put(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/listings/:language',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherEditsListingsUpdateParams,
      query: AndroidpublisherModel.androidpublisherEditsListingsUpdateQuery,
      body: 'Listing',
      response: { 200: 'Listing' },
      detail: {
        tags: ['edits'],
        description: 'Creates or updates a localized store listing.',
        operationId: 'androidpublisher.edits.listings.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .delete(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/listings/:language',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherEditsListingsDeleteParams,
      query: AndroidpublisherModel.androidpublisherEditsListingsDeleteQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['edits'],
        description: 'Deletes a localized store listing.',
        operationId: 'androidpublisher.edits.listings.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .patch(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/listings/:language',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherEditsListingsPatchParams,
      query: AndroidpublisherModel.androidpublisherEditsListingsPatchQuery,
      body: 'Listing',
      response: { 200: 'Listing' },
      detail: {
        tags: ['edits'],
        description: 'Patches a localized store listing.',
        operationId: 'androidpublisher.edits.listings.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/listings/:language/:imageType',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherEditsImagesListParams,
      query: AndroidpublisherModel.androidpublisherEditsImagesListQuery,
      response: { 200: 'ImagesListResponse' },
      detail: {
        tags: ['edits'],
        description: 'Lists all images. The response may be empty.',
        operationId: 'androidpublisher.edits.images.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .post(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/listings/:language/:imageType',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherEditsImagesUploadParams,
      query: AndroidpublisherModel.androidpublisherEditsImagesUploadQuery,
      response: { 200: 'ImagesUploadResponse' },
      detail: {
        tags: ['edits'],
        description:
          'Uploads an image of the specified language and image type, and adds to the edit.',
        operationId: 'androidpublisher.edits.images.upload',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .delete(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/listings/:language/:imageType',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherEditsImagesDeleteallParams,
      query: AndroidpublisherModel.androidpublisherEditsImagesDeleteallQuery,
      response: { 200: 'ImagesDeleteAllResponse' },
      detail: {
        tags: ['edits'],
        description:
          'Deletes all images for the specified language and image type. Returns an empty response if no images are found.',
        operationId: 'androidpublisher.edits.images.deleteall',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .delete(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/listings/:language/:imageType/:imageId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherEditsImagesDeleteParams,
      query: AndroidpublisherModel.androidpublisherEditsImagesDeleteQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['edits'],
        description: 'Deletes the image (specified by id) from the edit.',
        operationId: 'androidpublisher.edits.images.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/testers/:track',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherEditsTestersGetParams,
      query: AndroidpublisherModel.androidpublisherEditsTestersGetQuery,
      response: { 200: 'Testers' },
      detail: {
        tags: ['edits'],
        description: 'Gets testers. Note: Testers resource does not support email lists.',
        operationId: 'androidpublisher.edits.testers.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .put(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/testers/:track',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherEditsTestersUpdateParams,
      query: AndroidpublisherModel.androidpublisherEditsTestersUpdateQuery,
      body: 'Testers',
      response: { 200: 'Testers' },
      detail: {
        tags: ['edits'],
        description: 'Updates testers. Note: Testers resource does not support email lists.',
        operationId: 'androidpublisher.edits.testers.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .patch(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/testers/:track',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherEditsTestersPatchParams,
      query: AndroidpublisherModel.androidpublisherEditsTestersPatchQuery,
      body: 'Testers',
      response: { 200: 'Testers' },
      detail: {
        tags: ['edits'],
        description: 'Patches testers. Note: Testers resource does not support email lists.',
        operationId: 'androidpublisher.edits.testers.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/tracks',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherEditsTracksListParams,
      query: AndroidpublisherModel.androidpublisherEditsTracksListQuery,
      response: { 200: 'TracksListResponse' },
      detail: {
        tags: ['edits'],
        description: 'Lists all tracks.',
        operationId: 'androidpublisher.edits.tracks.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/tracks/:track',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherEditsTracksGetParams,
      query: AndroidpublisherModel.androidpublisherEditsTracksGetQuery,
      response: { 200: 'Track' },
      detail: {
        tags: ['edits'],
        description: 'Gets a track.',
        operationId: 'androidpublisher.edits.tracks.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .put(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/tracks/:track',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherEditsTracksUpdateParams,
      query: AndroidpublisherModel.androidpublisherEditsTracksUpdateQuery,
      body: 'Track',
      response: { 200: 'Track' },
      detail: {
        tags: ['edits'],
        description: 'Updates a track.',
        operationId: 'androidpublisher.edits.tracks.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .patch(
    '/androidpublisher/v3/applications/:packageName/edits/:editId/tracks/:track',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherEditsTracksPatchParams,
      query: AndroidpublisherModel.androidpublisherEditsTracksPatchQuery,
      body: 'Track',
      response: { 200: 'Track' },
      detail: {
        tags: ['edits'],
        description: 'Patches a track.',
        operationId: 'androidpublisher.edits.tracks.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/generatedApks/:versionCode',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherGeneratedapksListParams,
      query: AndroidpublisherModel.androidpublisherGeneratedapksListQuery,
      response: { 200: 'GeneratedApksListResponse' },
      detail: {
        tags: ['generatedapks'],
        description:
          'Returns download metadata for all APKs that were generated from a given app bundle.',
        operationId: 'androidpublisher.generatedapks.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .get('/androidpublisher/v3/applications/:packageName/inappproducts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AndroidpublisherModel.androidpublisherInappproductsListParams,
    query: AndroidpublisherModel.androidpublisherInappproductsListQuery,
    response: { 200: 'InappproductsListResponse' },
    detail: {
      tags: ['inappproducts'],
      description:
        'Lists all in-app products - both managed products and subscriptions. If an app has a large number of in-app products, the response may be paginated. In this case the response field `tokenPagination.nextPageToken` will be set and the caller should provide its value as a `token` request parameter to retrieve the next page.',
      operationId: 'androidpublisher.inappproducts.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
          Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
        },
      ],
    },
  })
  .post(
    '/androidpublisher/v3/applications/:packageName/inappproducts',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherInappproductsInsertParams,
      query: AndroidpublisherModel.androidpublisherInappproductsInsertQuery,
      body: 'InAppProduct',
      response: { 200: 'InAppProduct' },
      detail: {
        tags: ['inappproducts'],
        description: 'Creates an in-app product (i.e. a managed product or a subscription).',
        operationId: 'androidpublisher.inappproducts.insert',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/inappproducts/:sku',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherInappproductsGetParams,
      query: AndroidpublisherModel.androidpublisherInappproductsGetQuery,
      response: { 200: 'InAppProduct' },
      detail: {
        tags: ['inappproducts'],
        description: 'Gets an in-app product, which can be a managed product or a subscription.',
        operationId: 'androidpublisher.inappproducts.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .put(
    '/androidpublisher/v3/applications/:packageName/inappproducts/:sku',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherInappproductsUpdateParams,
      query: AndroidpublisherModel.androidpublisherInappproductsUpdateQuery,
      body: 'InAppProduct',
      response: { 200: 'InAppProduct' },
      detail: {
        tags: ['inappproducts'],
        description: 'Updates an in-app product (i.e. a managed product or a subscription).',
        operationId: 'androidpublisher.inappproducts.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .delete(
    '/androidpublisher/v3/applications/:packageName/inappproducts/:sku',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherInappproductsDeleteParams,
      query: AndroidpublisherModel.androidpublisherInappproductsDeleteQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['inappproducts'],
        description: 'Deletes an in-app product (i.e. a managed product or a subscription).',
        operationId: 'androidpublisher.inappproducts.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .patch(
    '/androidpublisher/v3/applications/:packageName/inappproducts/:sku',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherInappproductsPatchParams,
      query: AndroidpublisherModel.androidpublisherInappproductsPatchQuery,
      body: 'InAppProduct',
      response: { 200: 'InAppProduct' },
      detail: {
        tags: ['inappproducts'],
        description: 'Patches an in-app product (i.e. a managed product or a subscription).',
        operationId: 'androidpublisher.inappproducts.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .post(
    '/androidpublisher/v3/applications/:packageName/pricing:convertRegionPrices',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherMonetizationConvertRegionPricesParams,
      query: AndroidpublisherModel.androidpublisherMonetizationConvertRegionPricesQuery,
      body: 'ConvertRegionPricesRequest',
      response: { 200: 'ConvertRegionPricesResponse' },
      detail: {
        tags: ['monetization'],
        description:
          "Calculates the region prices, using today's exchange rate and country-specific pricing patterns, based on the price in the request for a set of regions.",
        operationId: 'androidpublisher.monetization.convertRegionPrices',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/purchases/products/:productId/tokens/:token',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherPurchasesProductsGetParams,
      query: AndroidpublisherModel.androidpublisherPurchasesProductsGetQuery,
      response: { 200: 'ProductPurchase' },
      detail: {
        tags: ['purchases'],
        description: 'Checks the purchase and consumption status of an inapp item.',
        operationId: 'androidpublisher.purchases.products.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/purchases/subscriptions/:subscriptionId/tokens/:token',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherPurchasesSubscriptionsGetParams,
      query: AndroidpublisherModel.androidpublisherPurchasesSubscriptionsGetQuery,
      response: { 200: 'SubscriptionPurchase' },
      detail: {
        tags: ['purchases'],
        description:
          "Checks whether a user's subscription purchase is valid and returns its expiry time.",
        operationId: 'androidpublisher.purchases.subscriptions.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/purchases/subscriptionsv2/tokens/:token',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherPurchasesSubscriptionsv2GetParams,
      query: AndroidpublisherModel.androidpublisherPurchasesSubscriptionsv2GetQuery,
      response: { 200: 'SubscriptionPurchaseV2' },
      detail: {
        tags: ['purchases'],
        description: 'Get metadata about a subscription',
        operationId: 'androidpublisher.purchases.subscriptionsv2.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/purchases/voidedpurchases',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherPurchasesVoidedpurchasesListParams,
      query: AndroidpublisherModel.androidpublisherPurchasesVoidedpurchasesListQuery,
      response: { 200: 'VoidedPurchasesListResponse' },
      detail: {
        tags: ['purchases'],
        description: 'Lists the purchases that were canceled, refunded or charged-back.',
        operationId: 'androidpublisher.purchases.voidedpurchases.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .get('/androidpublisher/v3/applications/:packageName/reviews', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AndroidpublisherModel.androidpublisherReviewsListParams,
    query: AndroidpublisherModel.androidpublisherReviewsListQuery,
    response: { 200: 'ReviewsListResponse' },
    detail: {
      tags: ['reviews'],
      description: 'Lists all reviews.',
      operationId: 'androidpublisher.reviews.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
          Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
        },
      ],
    },
  })
  .get(
    '/androidpublisher/v3/applications/:packageName/reviews/:reviewId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherReviewsGetParams,
      query: AndroidpublisherModel.androidpublisherReviewsGetQuery,
      response: { 200: 'Review' },
      detail: {
        tags: ['reviews'],
        description: 'Gets a single review.',
        operationId: 'androidpublisher.reviews.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .get('/androidpublisher/v3/applications/:packageName/subscriptions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AndroidpublisherModel.androidpublisherMonetizationSubscriptionsListParams,
    query: AndroidpublisherModel.androidpublisherMonetizationSubscriptionsListQuery,
    response: { 200: 'ListSubscriptionsResponse' },
    detail: {
      tags: ['monetization'],
      description: 'Lists all subscriptions under a given app.',
      operationId: 'androidpublisher.monetization.subscriptions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
          Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
        },
      ],
    },
  })
  .post(
    '/androidpublisher/v3/applications/:packageName/subscriptions',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherMonetizationSubscriptionsCreateParams,
      query: AndroidpublisherModel.androidpublisherMonetizationSubscriptionsCreateQuery,
      body: 'Subscription',
      response: { 200: 'Subscription' },
      detail: {
        tags: ['monetization'],
        description:
          'Creates a new subscription. Newly added base plans will remain in draft state until activated.',
        operationId: 'androidpublisher.monetization.subscriptions.create',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/subscriptions/:productId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherMonetizationSubscriptionsGetParams,
      query: AndroidpublisherModel.androidpublisherMonetizationSubscriptionsGetQuery,
      response: { 200: 'Subscription' },
      detail: {
        tags: ['monetization'],
        description: 'Reads a single subscription.',
        operationId: 'androidpublisher.monetization.subscriptions.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .delete(
    '/androidpublisher/v3/applications/:packageName/subscriptions/:productId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherMonetizationSubscriptionsDeleteParams,
      query: AndroidpublisherModel.androidpublisherMonetizationSubscriptionsDeleteQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['monetization'],
        description:
          'Deletes a subscription. A subscription can only be deleted if it has never had a base plan published.',
        operationId: 'androidpublisher.monetization.subscriptions.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .patch(
    '/androidpublisher/v3/applications/:packageName/subscriptions/:productId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherMonetizationSubscriptionsPatchParams,
      query: AndroidpublisherModel.androidpublisherMonetizationSubscriptionsPatchQuery,
      body: 'Subscription',
      response: { 200: 'Subscription' },
      detail: {
        tags: ['monetization'],
        description: 'Updates an existing subscription.',
        operationId: 'androidpublisher.monetization.subscriptions.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .delete(
    '/androidpublisher/v3/applications/:packageName/subscriptions/:productId/basePlans/:basePlanId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherMonetizationSubscriptionsBasePlansDeleteParams,
      query: AndroidpublisherModel.androidpublisherMonetizationSubscriptionsBasePlansDeleteQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['monetization'],
        description:
          'Deletes a base plan. Can only be done for draft base plans. This action is irreversible.',
        operationId: 'androidpublisher.monetization.subscriptions.basePlans.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/subscriptions/:productId/basePlans/:basePlanId/offers',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        AndroidpublisherModel.androidpublisherMonetizationSubscriptionsBasePlansOffersListParams,
      query:
        AndroidpublisherModel.androidpublisherMonetizationSubscriptionsBasePlansOffersListQuery,
      response: { 200: 'ListSubscriptionOffersResponse' },
      detail: {
        tags: ['monetization'],
        description: 'Lists all offers under a given subscription.',
        operationId: 'androidpublisher.monetization.subscriptions.basePlans.offers.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .post(
    '/androidpublisher/v3/applications/:packageName/subscriptions/:productId/basePlans/:basePlanId/offers',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params:
        AndroidpublisherModel.androidpublisherMonetizationSubscriptionsBasePlansOffersCreateParams,
      query:
        AndroidpublisherModel.androidpublisherMonetizationSubscriptionsBasePlansOffersCreateQuery,
      body: 'SubscriptionOffer',
      response: { 200: 'SubscriptionOffer' },
      detail: {
        tags: ['monetization'],
        description:
          'Creates a new subscription offer. Only auto-renewing base plans can have subscription offers. The offer state will be DRAFT until it is activated.',
        operationId: 'androidpublisher.monetization.subscriptions.basePlans.offers.create',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/subscriptions/:productId/basePlans/:basePlanId/offers/:offerId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        AndroidpublisherModel.androidpublisherMonetizationSubscriptionsBasePlansOffersGetParams,
      query: AndroidpublisherModel.androidpublisherMonetizationSubscriptionsBasePlansOffersGetQuery,
      response: { 200: 'SubscriptionOffer' },
      detail: {
        tags: ['monetization'],
        description: 'Reads a single offer',
        operationId: 'androidpublisher.monetization.subscriptions.basePlans.offers.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .delete(
    '/androidpublisher/v3/applications/:packageName/subscriptions/:productId/basePlans/:basePlanId/offers/:offerId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        AndroidpublisherModel.androidpublisherMonetizationSubscriptionsBasePlansOffersDeleteParams,
      query:
        AndroidpublisherModel.androidpublisherMonetizationSubscriptionsBasePlansOffersDeleteQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['monetization'],
        description:
          'Deletes a subscription offer. Can only be done for draft offers. This action is irreversible.',
        operationId: 'androidpublisher.monetization.subscriptions.basePlans.offers.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .patch(
    '/androidpublisher/v3/applications/:packageName/subscriptions/:productId/basePlans/:basePlanId/offers/:offerId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params:
        AndroidpublisherModel.androidpublisherMonetizationSubscriptionsBasePlansOffersPatchParams,
      query:
        AndroidpublisherModel.androidpublisherMonetizationSubscriptionsBasePlansOffersPatchQuery,
      body: 'SubscriptionOffer',
      response: { 200: 'SubscriptionOffer' },
      detail: {
        tags: ['monetization'],
        description: 'Updates an existing subscription offer.',
        operationId: 'androidpublisher.monetization.subscriptions.basePlans.offers.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/systemApks/:versionCode/variants',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherSystemapksVariantsListParams,
      query: AndroidpublisherModel.androidpublisherSystemapksVariantsListQuery,
      response: { 200: 'SystemApksListResponse' },
      detail: {
        tags: ['systemapks'],
        description: 'Returns the list of previously created system APK variants.',
        operationId: 'androidpublisher.systemapks.variants.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .post(
    '/androidpublisher/v3/applications/:packageName/systemApks/:versionCode/variants',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherSystemapksVariantsCreateParams,
      query: AndroidpublisherModel.androidpublisherSystemapksVariantsCreateQuery,
      body: 'Variant',
      response: { 200: 'Variant' },
      detail: {
        tags: ['systemapks'],
        description:
          'Creates an APK which is suitable for inclusion in a system image from an already uploaded Android App Bundle.',
        operationId: 'androidpublisher.systemapks.variants.create',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .get(
    '/androidpublisher/v3/applications/:packageName/systemApks/:versionCode/variants/:variantId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AndroidpublisherModel.androidpublisherSystemapksVariantsGetParams,
      query: AndroidpublisherModel.androidpublisherSystemapksVariantsGetQuery,
      response: { 200: 'Variant' },
      detail: {
        tags: ['systemapks'],
        description: 'Returns a previously created system APK variant.',
        operationId: 'androidpublisher.systemapks.variants.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .get('/androidpublisher/v3/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AndroidpublisherModel.androidpublisherExternaltransactionsGetexternaltransactionParams,
    query: AndroidpublisherModel.androidpublisherExternaltransactionsGetexternaltransactionQuery,
    response: { 200: 'ExternalTransaction' },
    detail: {
      tags: ['externaltransactions'],
      description: 'Gets an existing external transaction.',
      operationId: 'androidpublisher.externaltransactions.getexternaltransaction',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
          Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
        },
      ],
    },
  })
  .delete('/androidpublisher/v3/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AndroidpublisherModel.androidpublisherUsersDeleteParams,
    query: AndroidpublisherModel.androidpublisherUsersDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['users'],
      description: 'Removes all access for the user to the given developer account.',
      operationId: 'androidpublisher.users.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
          Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
        },
      ],
    },
  })
  .patch('/androidpublisher/v3/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AndroidpublisherModel.androidpublisherUsersPatchParams,
    query: AndroidpublisherModel.androidpublisherUsersPatchQuery,
    body: 'User',
    response: { 200: 'User' },
    detail: {
      tags: ['users'],
      description: 'Updates access for the user to the developer account.',
      operationId: 'androidpublisher.users.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
          Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
        },
      ],
    },
  })
  .post('/androidpublisher/v3/:parent/externalTransactions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params:
      AndroidpublisherModel.androidpublisherExternaltransactionsCreateexternaltransactionParams,
    query: AndroidpublisherModel.androidpublisherExternaltransactionsCreateexternaltransactionQuery,
    body: 'ExternalTransaction',
    response: { 200: 'ExternalTransaction' },
    detail: {
      tags: ['externaltransactions'],
      description: 'Creates a new external transaction.',
      operationId: 'androidpublisher.externaltransactions.createexternaltransaction',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
          Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
        },
      ],
    },
  })
  .post('/androidpublisher/v3/:parent/grants', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AndroidpublisherModel.androidpublisherGrantsCreateParams,
    query: AndroidpublisherModel.androidpublisherGrantsCreateQuery,
    body: 'Grant',
    response: { 200: 'Grant' },
    detail: {
      tags: ['grants'],
      description: 'Grant access for a user to the given package.',
      operationId: 'androidpublisher.grants.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
          Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
        },
      ],
    },
  })
  .get('/androidpublisher/v3/:parent/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AndroidpublisherModel.androidpublisherUsersListParams,
    query: AndroidpublisherModel.androidpublisherUsersListQuery,
    response: { 200: 'ListUsersResponse' },
    detail: {
      tags: ['users'],
      description: 'Lists all users with access to a developer account.',
      operationId: 'androidpublisher.users.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
          Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
        },
      ],
    },
  })
  .post('/androidpublisher/v3/:parent/users', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AndroidpublisherModel.androidpublisherUsersCreateParams,
    query: AndroidpublisherModel.androidpublisherUsersCreateQuery,
    body: 'User',
    response: { 200: 'User' },
    detail: {
      tags: ['users'],
      description: 'Grant access for a user to the given developer account.',
      operationId: 'androidpublisher.users.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
          Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
        },
      ],
    },
  })
