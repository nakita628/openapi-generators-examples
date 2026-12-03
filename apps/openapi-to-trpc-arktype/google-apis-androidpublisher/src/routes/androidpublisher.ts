import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ApkSchema,
  ApksAddExternallyHostedResponseSchema,
  ApksListResponseSchema,
  AppDetailsSchema,
  AppEditSchema,
  BasePlanSchema,
  BundleSchema,
  BundlesListResponseSchema,
  ConvertRegionPricesResponseSchema,
  DeobfuscationFilesUploadResponseSchema,
  DeviceGroupSchema,
  DeviceSpecSchema,
  DeviceTierConfigSchema,
  DeviceTierSetSchema,
  ExpansionFileSchema,
  ExpansionFilesUploadResponseSchema,
  ExternalTransactionAddressSchema,
  ExternalTransactionSchema,
  ExternalTransactionTestPurchaseSchema,
  ExternallyHostedApkSchema,
  FullRefundSchema,
  GeneratedApksListResponseSchema,
  GrantSchema,
  ImagesDeleteAllResponseSchema,
  ImagesListResponseSchema,
  ImagesUploadResponseSchema,
  InAppProductListingSchema,
  InAppProductSchema,
  InappproductsListResponseSchema,
  InternalAppSharingArtifactSchema,
  ListDeviceTierConfigsResponseSchema,
  ListSubscriptionOffersResponseSchema,
  ListSubscriptionsResponseSchema,
  ListUsersResponseSchema,
  ListingSchema,
  ListingsListResponseSchema,
  ManagedProductTaxAndComplianceSettingsSchema,
  MigrateBasePlanPricesResponseSchema,
  MoneySchema,
  OfferTagSchema,
  OneTimeExternalTransactionSchema,
  OtherRegionsSubscriptionOfferConfigSchema,
  PartialRefundSchema,
  PriceSchema,
  ProductPurchaseSchema,
  RecurringExternalTransactionSchema,
  RegionalPriceMigrationConfigSchema,
  RegionalSubscriptionOfferConfigSchema,
  RegionsVersionSchema,
  ReviewSchema,
  ReviewsListResponseSchema,
  ReviewsReplyResponseSchema,
  SubscriptionDeferralInfoSchema,
  SubscriptionListingSchema,
  SubscriptionOfferPhaseSchema,
  SubscriptionOfferSchema,
  SubscriptionOfferTargetingSchema,
  SubscriptionPurchaseSchema,
  SubscriptionPurchaseV2Schema,
  SubscriptionPurchasesDeferResponseSchema,
  SubscriptionSchema,
  SubscriptionTaxAndComplianceSettingsSchema,
  SystemApksListResponseSchema,
  TestersSchema,
  TrackCountryAvailabilitySchema,
  TrackReleaseSchema,
  TrackSchema,
  TracksListResponseSchema,
  UserCountrySetSchema,
  UserSchema,
  VariantSchema,
  VoidedPurchasesListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const androidpublisherRouter = t.router({
  postAndroidpublisherV3ApplicationsInternalappsharingPackageNameArtifactsApk: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
      }),
    )
    .output(InternalAppSharingArtifactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsInternalappsharingPackageNameArtifactsBundle: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
      }),
    )
    .output(InternalAppSharingArtifactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigs: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListDeviceTierConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigs: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        'allowUnknownDevices?': 'boolean',
        'deviceGroups?': type(DeviceGroupSchema)
          .array()
          .describe('Definition of device groups for the app.'),
        'deviceTierConfigId?': type('string').describe('Output only. The device tier config ID.'),
        'deviceTierSet?': DeviceTierSetSchema.describe(
          'Definition of the set of device tiers for the app.',
        ),
        'userCountrySets?': type(UserCountrySetSchema)
          .array()
          .describe('Definition of user country sets for the app.'),
      }),
    )
    .output(DeviceTierConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsDeviceTierConfigId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        deviceTierConfigId: 'string',
      }),
    )
    .output(DeviceTierConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameEdits: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        'expiryTimeSeconds?': type('string').describe(
          'Output only. The time (as seconds since Epoch) at which the edit will expire and will be no longer valid for use.',
        ),
        'id?': type('string').describe(
          'Output only. Identifier of the edit. Can be used in subsequent API calls.',
        ),
      }),
    )
    .output(AppEditSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        editId: 'string',
      }),
    )
    .output(AppEditSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidpublisherV3ApplicationsPackageNameEditsEditId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        editId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdApks: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        editId: 'string',
      }),
    )
    .output(ApksListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameEditsEditIdApks: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        editId: 'string',
      }),
    )
    .output(ApkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksExternallyHosted: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        editId: 'string',
        'externallyHostedApk?': ExternallyHostedApkSchema.describe(
          'The definition of the externally-hosted APK and where it is located.',
        ),
      }),
    )
    .output(ApksAddExternallyHostedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeDeobfuscationFilesDeobfuscationFileType:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          packageName: 'string',
          editId: 'string',
          apkVersionCode: 'number.integer',
          deobfuscationFileType: "'deobfuscationFileTypeUnspecified' | 'proguard' | 'nativeCode'",
        }),
      )
      .output(DeobfuscationFilesUploadResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileType:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          packageName: 'string',
          editId: 'string',
          apkVersionCode: 'number.integer',
          expansionFileType: "'expansionFileTypeUnspecified' | 'main' | 'patch'",
        }),
      )
      .output(ExpansionFileSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileType:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          packageName: 'string',
          editId: 'string',
          apkVersionCode: 'number.integer',
          expansionFileType: "'expansionFileTypeUnspecified' | 'main' | 'patch'",
          'fileSize?': type('string').describe(
            "If set, this field indicates that this APK has an expansion file uploaded to it: this APK does not reference another APK's expansion file. The field's value is the size of the uploaded expansion file in bytes.",
          ),
          'referencesVersion?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe(
            "If set, this APK's expansion file references another APK's expansion file. The file_size field will not be set.",
          ),
        }),
      )
      .output(ExpansionFileSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileType:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          packageName: 'string',
          editId: 'string',
          apkVersionCode: 'number.integer',
          expansionFileType: "'expansionFileTypeUnspecified' | 'main' | 'patch'",
        }),
      )
      .output(ExpansionFilesUploadResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileType:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          packageName: 'string',
          editId: 'string',
          apkVersionCode: 'number.integer',
          expansionFileType: "'expansionFileTypeUnspecified' | 'main' | 'patch'",
          'fileSize?': type('string').describe(
            "If set, this field indicates that this APK has an expansion file uploaded to it: this APK does not reference another APK's expansion file. The field's value is the size of the uploaded expansion file in bytes.",
          ),
          'referencesVersion?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe(
            "If set, this APK's expansion file references another APK's expansion file. The file_size field will not be set.",
          ),
        }),
      )
      .output(ExpansionFileSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdBundles: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        editId: 'string',
      }),
    )
    .output(BundlesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameEditsEditIdBundles: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        editId: 'string',
        'ackBundleInstallationWarning?': 'boolean',
        'deviceTierConfigId?': 'string',
      }),
    )
    .output(BundleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdCountryAvailabilityTrack: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        editId: 'string',
        track: 'string',
      }),
    )
    .output(TrackCountryAvailabilitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetails: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        editId: 'string',
      }),
    )
    .output(AppDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetails: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        editId: 'string',
        'contactEmail?': type('string').describe('The user-visible support email for this app.'),
        'contactPhone?': type('string').describe(
          'The user-visible support telephone number for this app.',
        ),
        'contactWebsite?': type('string').describe('The user-visible website for this app.'),
        'defaultLanguage?': type('string').describe(
          'Default language code, in BCP 47 format (eg "en-US").',
        ),
      }),
    )
    .output(AppDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetails: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        editId: 'string',
        'contactEmail?': type('string').describe('The user-visible support email for this app.'),
        'contactPhone?': type('string').describe(
          'The user-visible support telephone number for this app.',
        ),
        'contactWebsite?': type('string').describe('The user-visible website for this app.'),
        'defaultLanguage?': type('string').describe(
          'Default language code, in BCP 47 format (eg "en-US").',
        ),
      }),
    )
    .output(AppDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListings: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        editId: 'string',
      }),
    )
    .output(ListingsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListings: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        editId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguage: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        editId: 'string',
        language: 'string',
      }),
    )
    .output(ListingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguage: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        editId: 'string',
        language: 'string',
        'fullDescription?': type('string').describe('Full description of the app.'),
        'shortDescription?': type('string').describe('Short description of the app.'),
        'title?': type('string').describe('Localized title of the app.'),
        'video?': type('string').describe('URL of a promotional YouTube video for the app.'),
      }),
    )
    .output(ListingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguage: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        editId: 'string',
        language: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguage: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        editId: 'string',
        language: 'string',
        'fullDescription?': type('string').describe('Full description of the app.'),
        'shortDescription?': type('string').describe('Short description of the app.'),
        'title?': type('string').describe('Localized title of the app.'),
        'video?': type('string').describe('URL of a promotional YouTube video for the app.'),
      }),
    )
    .output(ListingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageType: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        editId: 'string',
        language: 'string',
        imageType:
          "'appImageTypeUnspecified' | 'phoneScreenshots' | 'sevenInchScreenshots' | 'tenInchScreenshots' | 'tvScreenshots' | 'wearScreenshots' | 'icon' | 'featureGraphic' | 'tvBanner'",
      }),
    )
    .output(ImagesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageType: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        editId: 'string',
        language: 'string',
        imageType:
          "'appImageTypeUnspecified' | 'phoneScreenshots' | 'sevenInchScreenshots' | 'tenInchScreenshots' | 'tvScreenshots' | 'wearScreenshots' | 'icon' | 'featureGraphic' | 'tvBanner'",
      }),
    )
    .output(ImagesUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageType: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        editId: 'string',
        language: 'string',
        imageType:
          "'appImageTypeUnspecified' | 'phoneScreenshots' | 'sevenInchScreenshots' | 'tenInchScreenshots' | 'tvScreenshots' | 'wearScreenshots' | 'icon' | 'featureGraphic' | 'tvBanner'",
      }),
    )
    .output(ImagesDeleteAllResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeImageId:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          packageName: 'string',
          editId: 'string',
          language: 'string',
          imageType:
            "'appImageTypeUnspecified' | 'phoneScreenshots' | 'sevenInchScreenshots' | 'tenInchScreenshots' | 'tvScreenshots' | 'wearScreenshots' | 'icon' | 'featureGraphic' | 'tvBanner'",
          imageId: 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrack: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        editId: 'string',
        track: 'string',
      }),
    )
    .output(TestersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrack: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        editId: 'string',
        track: 'string',
        'googleGroups?': type('string[]').describe(
          'All testing Google Groups, as email addresses.',
        ),
      }),
    )
    .output(TestersSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrack: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        editId: 'string',
        track: 'string',
        'googleGroups?': type('string[]').describe(
          'All testing Google Groups, as email addresses.',
        ),
      }),
    )
    .output(TestersSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracks: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        editId: 'string',
      }),
    )
    .output(TracksListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrack: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        editId: 'string',
        track: 'string',
      }),
    )
    .output(TrackSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrack: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        editId: 'string',
        track: 'string',
        'releases?': type(TrackReleaseSchema)
          .array()
          .describe(
            'In a read request, represents all active releases in the track. In an update request, represents desired changes.',
          ),
      }),
    )
    .output(TrackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrack: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        editId: 'string',
        track: 'string',
        'releases?': type(TrackReleaseSchema)
          .array()
          .describe(
            'In a read request, represents all active releases in the track. In an update request, represents desired changes.',
          ),
      }),
    )
    .output(TrackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameEditsEditIdCommit: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        editId: 'string',
        'changesNotSentForReview?': 'boolean',
      }),
    )
    .output(AppEditSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameEditsEditIdValidate: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        editId: 'string',
      }),
    )
    .output(AppEditSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameGeneratedApksVersionCode: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        versionCode: 'number.integer',
      }),
    )
    .output(GeneratedApksListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameGeneratedApksVersionCodeDownloadsDownloadIdDownload:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          packageName: 'string',
          versionCode: 'number.integer',
          downloadId: 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidpublisherV3ApplicationsPackageNameInappproducts: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        'maxResults?': 'number.integer',
        'startIndex?': 'number.integer',
        'token?': 'string',
      }),
    )
    .output(InappproductsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameInappproducts: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        'autoConvertMissingPrices?': 'boolean',
        'defaultLanguage?': type('string').describe(
          'Default language of the localized data, as defined by BCP-47. e.g. "en-US".',
        ),
        'defaultPrice?': PriceSchema.describe(
          "Default price. Cannot be zero, as in-app products are never free. Always in the developer's Checkout merchant currency.",
        ),
        'gracePeriod?': type('string').describe(
          'Grace period of the subscription, specified in ISO 8601 format. Allows developers to give their subscribers a grace period when the payment for the new recurrence period is declined. Acceptable values are P0D (zero days), P3D (three days), P7D (seven days), P14D (14 days), and P30D (30 days).',
        ),
        'listings?': type({ '[string]': InAppProductListingSchema }).describe(
          'List of localized title and description data. Map key is the language of the localized data, as defined by BCP-47, e.g. "en-US".',
        ),
        'managedProductTaxesAndComplianceSettings?':
          ManagedProductTaxAndComplianceSettingsSchema.describe(
            'Details about taxes and legal compliance. Only applicable to managed products.',
          ),
        'prices?': type({ '[string]': PriceSchema }).describe(
          'Prices per buyer region. None of these can be zero, as in-app products are never free. Map key is region code, as defined by ISO 3166-2.',
        ),
        'purchaseType?': type(
          "'purchaseTypeUnspecified' | 'managedUser' | 'subscription'",
        ).describe('The type of the product, e.g. a recurring subscription.'),
        'sku?': type('string').describe(
          'Stock-keeping-unit (SKU) of the product, unique within an app.',
        ),
        'status?': type("'statusUnspecified' | 'active' | 'inactive'").describe(
          "The status of the product, e.g. whether it's active.",
        ),
        'subscriptionPeriod?': type('string').describe(
          'Subscription period, specified in ISO 8601 format. Acceptable values are P1W (one week), P1M (one month), P3M (three months), P6M (six months), and P1Y (one year).',
        ),
        'subscriptionTaxesAndComplianceSettings?':
          SubscriptionTaxAndComplianceSettingsSchema.describe(
            'Details about taxes and legal compliance. Only applicable to subscription products.',
          ),
        'trialPeriod?': type('string').describe(
          'Trial period, specified in ISO 8601 format. Acceptable values are anything between P7D (seven days) and P999D (999 days).',
        ),
      }),
    )
    .output(InAppProductSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameInappproductsSku: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        sku: 'string',
      }),
    )
    .output(InAppProductSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAndroidpublisherV3ApplicationsPackageNameInappproductsSku: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        sku: 'string',
        'allowMissing?': 'boolean',
        'autoConvertMissingPrices?': 'boolean',
        'defaultLanguage?': type('string').describe(
          'Default language of the localized data, as defined by BCP-47. e.g. "en-US".',
        ),
        'defaultPrice?': PriceSchema.describe(
          "Default price. Cannot be zero, as in-app products are never free. Always in the developer's Checkout merchant currency.",
        ),
        'gracePeriod?': type('string').describe(
          'Grace period of the subscription, specified in ISO 8601 format. Allows developers to give their subscribers a grace period when the payment for the new recurrence period is declined. Acceptable values are P0D (zero days), P3D (three days), P7D (seven days), P14D (14 days), and P30D (30 days).',
        ),
        'listings?': type({ '[string]': InAppProductListingSchema }).describe(
          'List of localized title and description data. Map key is the language of the localized data, as defined by BCP-47, e.g. "en-US".',
        ),
        'managedProductTaxesAndComplianceSettings?':
          ManagedProductTaxAndComplianceSettingsSchema.describe(
            'Details about taxes and legal compliance. Only applicable to managed products.',
          ),
        'prices?': type({ '[string]': PriceSchema }).describe(
          'Prices per buyer region. None of these can be zero, as in-app products are never free. Map key is region code, as defined by ISO 3166-2.',
        ),
        'purchaseType?': type(
          "'purchaseTypeUnspecified' | 'managedUser' | 'subscription'",
        ).describe('The type of the product, e.g. a recurring subscription.'),
        'status?': type("'statusUnspecified' | 'active' | 'inactive'").describe(
          "The status of the product, e.g. whether it's active.",
        ),
        'subscriptionPeriod?': type('string').describe(
          'Subscription period, specified in ISO 8601 format. Acceptable values are P1W (one week), P1M (one month), P3M (three months), P6M (six months), and P1Y (one year).',
        ),
        'subscriptionTaxesAndComplianceSettings?':
          SubscriptionTaxAndComplianceSettingsSchema.describe(
            'Details about taxes and legal compliance. Only applicable to subscription products.',
          ),
        'trialPeriod?': type('string').describe(
          'Trial period, specified in ISO 8601 format. Acceptable values are anything between P7D (seven days) and P999D (999 days).',
        ),
      }),
    )
    .output(InAppProductSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidpublisherV3ApplicationsPackageNameInappproductsSku: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        sku: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAndroidpublisherV3ApplicationsPackageNameInappproductsSku: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        sku: 'string',
        'autoConvertMissingPrices?': 'boolean',
        'defaultLanguage?': type('string').describe(
          'Default language of the localized data, as defined by BCP-47. e.g. "en-US".',
        ),
        'defaultPrice?': PriceSchema.describe(
          "Default price. Cannot be zero, as in-app products are never free. Always in the developer's Checkout merchant currency.",
        ),
        'gracePeriod?': type('string').describe(
          'Grace period of the subscription, specified in ISO 8601 format. Allows developers to give their subscribers a grace period when the payment for the new recurrence period is declined. Acceptable values are P0D (zero days), P3D (three days), P7D (seven days), P14D (14 days), and P30D (30 days).',
        ),
        'listings?': type({ '[string]': InAppProductListingSchema }).describe(
          'List of localized title and description data. Map key is the language of the localized data, as defined by BCP-47, e.g. "en-US".',
        ),
        'managedProductTaxesAndComplianceSettings?':
          ManagedProductTaxAndComplianceSettingsSchema.describe(
            'Details about taxes and legal compliance. Only applicable to managed products.',
          ),
        'prices?': type({ '[string]': PriceSchema }).describe(
          'Prices per buyer region. None of these can be zero, as in-app products are never free. Map key is region code, as defined by ISO 3166-2.',
        ),
        'purchaseType?': type(
          "'purchaseTypeUnspecified' | 'managedUser' | 'subscription'",
        ).describe('The type of the product, e.g. a recurring subscription.'),
        'status?': type("'statusUnspecified' | 'active' | 'inactive'").describe(
          "The status of the product, e.g. whether it's active.",
        ),
        'subscriptionPeriod?': type('string').describe(
          'Subscription period, specified in ISO 8601 format. Acceptable values are P1W (one week), P1M (one month), P3M (three months), P6M (six months), and P1Y (one year).',
        ),
        'subscriptionTaxesAndComplianceSettings?':
          SubscriptionTaxAndComplianceSettingsSchema.describe(
            'Details about taxes and legal compliance. Only applicable to subscription products.',
          ),
        'trialPeriod?': type('string').describe(
          'Trial period, specified in ISO 8601 format. Acceptable values are anything between P7D (seven days) and P999D (999 days).',
        ),
      }),
    )
    .output(InAppProductSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameOrdersOrderIdRefund: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        orderId: 'string',
        'revoke?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNamePricingConvertRegionPrices: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        'price?': MoneySchema.describe(
          'The intital price to convert other regions from. Tax exclusive.',
        ),
      }),
    )
    .output(ConvertRegionPricesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensToken: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        productId: 'string',
        token: 'string',
      }),
    )
    .output(ProductPurchaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensTokenAcknowledge:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          packageName: 'string',
          productId: 'string',
          token: 'string',
          'developerPayload?': type('string').describe('Payload to attach to the purchase.'),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensTokenConsume:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          packageName: 'string',
          productId: 'string',
          token: 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensToken:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          packageName: 'string',
          subscriptionId: 'string',
          token: 'string',
        }),
      )
      .output(SubscriptionPurchaseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenAcknowledge:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          packageName: 'string',
          subscriptionId: 'string',
          token: 'string',
          'developerPayload?': type('string').describe('Payload to attach to the purchase.'),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenCancel:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          packageName: 'string',
          subscriptionId: 'string',
          token: 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenDefer:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          packageName: 'string',
          subscriptionId: 'string',
          token: 'string',
          'deferralInfo?': SubscriptionDeferralInfoSchema.describe(
            'The information about the new desired expiry time for the subscription.',
          ),
        }),
      )
      .output(SubscriptionPurchasesDeferResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenRefund:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          packageName: 'string',
          subscriptionId: 'string',
          token: 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenRevoke:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          packageName: 'string',
          subscriptionId: 'string',
          token: 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsv2TokensToken: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        token: 'string',
      }),
    )
    .output(SubscriptionPurchaseV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNamePurchasesVoidedpurchases: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        'endTime?': 'string',
        'maxResults?': 'number.integer',
        'startIndex?': 'number.integer',
        'startTime?': 'string',
        'token?': 'string',
        'type?': 'number.integer',
      }),
    )
    .output(VoidedPurchasesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameReviews: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        'maxResults?': 'number.integer',
        'startIndex?': 'number.integer',
        'token?': 'string',
        'translationLanguage?': 'string',
      }),
    )
    .output(ReviewsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameReviewsReviewId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        reviewId: 'string',
        'translationLanguage?': 'string',
      }),
    )
    .output(ReviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameReviewsReviewIdReply: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        reviewId: 'string',
        'replyText?': type('string').describe(
          'The text to set as the reply. Replies of more than approximately 350 characters will be rejected. HTML tags will be stripped.',
        ),
      }),
    )
    .output(ReviewsReplyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameSubscriptions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'showArchived?': 'boolean',
      }),
    )
    .output(ListSubscriptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameSubscriptions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        'productId?': 'string',
        'regionsVersion.version?': 'string',
        'archived?': type('boolean').describe(
          'Output only. Whether this subscription is archived. Archived subscriptions are not available to any subscriber any longer, cannot be updated, and are not returned in list requests unless the show archived flag is passed in.',
        ),
        'basePlans?': type(BasePlanSchema)
          .array()
          .describe(
            'The set of base plans for this subscription. Represents the prices and duration of the subscription if no other offers apply.',
          ),
        'listings?': type(SubscriptionListingSchema)
          .array()
          .describe(
            'Required. List of localized listings for this subscription. Must contain at least an entry for the default language of the parent app.',
          ),
        'taxAndComplianceSettings?': SubscriptionTaxAndComplianceSettingsSchema.describe(
          'Details about taxes and legal compliance.',
        ),
      }),
    )
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        productId: 'string',
      }),
    )
    .output(SubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        productId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        productId: 'string',
        'regionsVersion.version?': 'string',
        'updateMask?': 'string',
        'archived?': type('boolean').describe(
          'Output only. Whether this subscription is archived. Archived subscriptions are not available to any subscriber any longer, cannot be updated, and are not returned in list requests unless the show archived flag is passed in.',
        ),
        'basePlans?': type(BasePlanSchema)
          .array()
          .describe(
            'The set of base plans for this subscription. Represents the prices and duration of the subscription if no other offers apply.',
          ),
        'listings?': type(SubscriptionListingSchema)
          .array()
          .describe(
            'Required. List of localized listings for this subscription. Must contain at least an entry for the default language of the parent app.',
          ),
        'taxAndComplianceSettings?': SubscriptionTaxAndComplianceSettingsSchema.describe(
          'Details about taxes and legal compliance.',
        ),
      }),
    )
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanId:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          packageName: 'string',
          productId: 'string',
          basePlanId: 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffers:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          packageName: 'string',
          productId: 'string',
          basePlanId: 'string',
          'pageSize?': 'number.integer',
          'pageToken?': 'string',
        }),
      )
      .output(ListSubscriptionOffersResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffers:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          packageName: 'string',
          productId: 'string',
          basePlanId: 'string',
          'offerId?': 'string',
          'regionsVersion.version?': 'string',
          'offerTags?': type(OfferTagSchema)
            .array()
            .describe(
              'List of up to 20 custom tags specified for this offer, and returned to the app through the billing library.',
            ),
          'otherRegionsConfig?': OtherRegionsSubscriptionOfferConfigSchema.describe(
            'The configuration for any new locations Play may launch in the future.',
          ),
          'phases?': type(SubscriptionOfferPhaseSchema)
            .array()
            .describe(
              'Required. The phases of this subscription offer. Must contain at least one entry, and may contain at most five. Users will always receive all these phases in the specified order. Phases may not be added, removed, or reordered after initial creation.',
            ),
          'regionalConfigs?': type(RegionalSubscriptionOfferConfigSchema)
            .array()
            .describe(
              'Required. The region-specific configuration of this offer. Must contain at least one entry.',
            ),
          'state?': type("'STATE_UNSPECIFIED' | 'DRAFT' | 'ACTIVE' | 'INACTIVE'").describe(
            'Output only. The current state of this offer. Can be changed using Activate and Deactivate actions. NB: the base plan state supersedes this state, so an active offer may not be available if the base plan is not active.',
          ),
          'targeting?': SubscriptionOfferTargetingSchema.describe(
            'The requirements that users need to fulfil to be eligible for this offer. Represents the requirements that Play will evaluate to decide whether an offer should be returned. Developers may further filter these offers themselves.',
          ),
        }),
      )
      .output(SubscriptionOfferSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferId:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          packageName: 'string',
          productId: 'string',
          basePlanId: 'string',
          offerId: 'string',
        }),
      )
      .output(SubscriptionOfferSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferId:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          packageName: 'string',
          productId: 'string',
          basePlanId: 'string',
          offerId: 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferId:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          packageName: 'string',
          productId: 'string',
          basePlanId: 'string',
          offerId: 'string',
          'regionsVersion.version?': 'string',
          'updateMask?': 'string',
          'offerTags?': type(OfferTagSchema)
            .array()
            .describe(
              'List of up to 20 custom tags specified for this offer, and returned to the app through the billing library.',
            ),
          'otherRegionsConfig?': OtherRegionsSubscriptionOfferConfigSchema.describe(
            'The configuration for any new locations Play may launch in the future.',
          ),
          'phases?': type(SubscriptionOfferPhaseSchema)
            .array()
            .describe(
              'Required. The phases of this subscription offer. Must contain at least one entry, and may contain at most five. Users will always receive all these phases in the specified order. Phases may not be added, removed, or reordered after initial creation.',
            ),
          'regionalConfigs?': type(RegionalSubscriptionOfferConfigSchema)
            .array()
            .describe(
              'Required. The region-specific configuration of this offer. Must contain at least one entry.',
            ),
          'state?': type("'STATE_UNSPECIFIED' | 'DRAFT' | 'ACTIVE' | 'INACTIVE'").describe(
            'Output only. The current state of this offer. Can be changed using Activate and Deactivate actions. NB: the base plan state supersedes this state, so an active offer may not be available if the base plan is not active.',
          ),
          'targeting?': SubscriptionOfferTargetingSchema.describe(
            'The requirements that users need to fulfil to be eligible for this offer. Represents the requirements that Play will evaluate to decide whether an offer should be returned. Developers may further filter these offers themselves.',
          ),
        }),
      )
      .output(SubscriptionOfferSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdActivate:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          packageName: 'string',
          productId: 'string',
          basePlanId: 'string',
          offerId: 'string',
        }),
      )
      .output(SubscriptionOfferSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdDeactivate:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          packageName: 'string',
          productId: 'string',
          basePlanId: 'string',
          offerId: 'string',
        }),
      )
      .output(SubscriptionOfferSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdActivate:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          packageName: 'string',
          productId: 'string',
          basePlanId: 'string',
        }),
      )
      .output(SubscriptionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdDeactivate:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          packageName: 'string',
          productId: 'string',
          basePlanId: 'string',
        }),
      )
      .output(SubscriptionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdMigratePrices:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          packageName: 'string',
          productId: 'string',
          basePlanId: 'string',
          'regionalPriceMigrations?': type(RegionalPriceMigrationConfigSchema)
            .array()
            .describe('Required. The regional prices to update.'),
          'regionsVersion?': RegionsVersionSchema.describe(
            'Required. The version of the available regions being used for the regional_price_migrations.',
          ),
        }),
      )
      .output(MigrateBasePlanPricesResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdArchive: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        productId: 'string',
      }),
    )
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariants: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        versionCode: 'string',
      }),
    )
    .output(SystemApksListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariants: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        versionCode: 'string',
        'deviceSpec?': DeviceSpecSchema.describe('The device spec used to generate the APK.'),
        'variantId?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
          'Output only. The ID of a previously created system APK variant.',
        ),
      }),
    )
    .output(VariantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsVariantId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        packageName: 'string',
        versionCode: 'string',
        variantId: 'number.integer',
      }),
    )
    .output(VariantSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsVariantIdDownload:
    t.procedure
      .input(
        type({
          '$.xgafv?': "'1' | '2'",
          'access_token?': 'string',
          'alt?': "'json' | 'media' | 'proto'",
          'callback?': 'string',
          'fields?': 'string',
          'key?': 'string',
          'oauth_token?': 'string',
          'prettyPrint?': 'boolean',
          'quotaUser?': 'string',
          'upload_protocol?': 'string',
          'uploadType?': 'string',
          packageName: 'string',
          versionCode: 'string',
          variantId: 'number.integer',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAndroidpublisherV3Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(ExternalTransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAndroidpublisherV3Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAndroidpublisherV3Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'updateMask?': 'string',
        'accessState?': type(
          "'ACCESS_STATE_UNSPECIFIED' | 'INVITED' | 'INVITATION_EXPIRED' | 'ACCESS_GRANTED' | 'ACCESS_EXPIRED'",
        ).describe("Output only. The state of the user's access to the Play Console."),
        'developerAccountPermissions?': type(
          "'DEVELOPER_LEVEL_PERMISSION_UNSPECIFIED' | 'CAN_SEE_ALL_APPS' | 'CAN_VIEW_FINANCIAL_DATA_GLOBAL' | 'CAN_MANAGE_PERMISSIONS_GLOBAL' | 'CAN_EDIT_GAMES_GLOBAL' | 'CAN_PUBLISH_GAMES_GLOBAL' | 'CAN_REPLY_TO_REVIEWS_GLOBAL' | 'CAN_MANAGE_PUBLIC_APKS_GLOBAL' | 'CAN_MANAGE_TRACK_APKS_GLOBAL' | 'CAN_MANAGE_TRACK_USERS_GLOBAL' | 'CAN_MANAGE_PUBLIC_LISTING_GLOBAL' | 'CAN_MANAGE_DRAFT_APPS_GLOBAL' | 'CAN_CREATE_MANAGED_PLAY_APPS_GLOBAL' | 'CAN_CHANGE_MANAGED_PLAY_SETTING_GLOBAL' | 'CAN_MANAGE_ORDERS_GLOBAL' | 'CAN_MANAGE_APP_CONTENT_GLOBAL'",
        )
          .array()
          .describe('Permissions for the user which apply across the developer account.'),
        'email?': type('string').describe("Immutable. The user's email address."),
        'expirationTime?': type('string').describe(
          "The time at which the user's access expires, if set. When setting this value, it must always be in the future.",
        ),
        'grants?': type(GrantSchema)
          .array()
          .describe('Output only. Per-app permissions for the user.'),
        'partial?': type('boolean').describe(
          "Output only. Whether there are more permissions for the user that are not represented here. This can happen if the caller does not have permission to manage all apps in the account. This is also `true` if this user is the account owner. If this field is `true`, it should be taken as a signal that this user cannot be fully managed via the API. That is, the API caller is not be able to manage all of the permissions this user holds, either because it doesn't know about them or because the user is the account owner.",
        ),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3NameRefund: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'fullRefund?': FullRefundSchema.describe('A full-amount refund.'),
        'partialRefund?': PartialRefundSchema.describe('A partial refund.'),
        'refundTime?': type('string').describe(
          'Required. The time that the transaction was refunded.',
        ),
      }),
    )
    .output(ExternalTransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ParentExternalTransactions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'externalTransactionId?': 'string',
        'createTime?': type('string').describe(
          'Output only. The time when this transaction was created. This is the time when Google was notified of the transaction.',
        ),
        'currentPreTaxAmount?': PriceSchema.describe(
          'Output only. The current transaction amount before tax. This represents the current pre-tax amount including any refunds that may have been applied to this transaction.',
        ),
        'currentTaxAmount?': PriceSchema.describe(
          'Output only. The current tax amount. This represents the current tax amount including any refunds that may have been applied to this transaction.',
        ),
        'oneTimeTransaction?': OneTimeExternalTransactionSchema.describe(
          'This is a one-time transaction and not part of a subscription.',
        ),
        'originalPreTaxAmount?': PriceSchema.describe(
          'Required. The original transaction amount before taxes. This represents the pre-tax amount originally notified to Google before any refunds were applied.',
        ),
        'originalTaxAmount?': PriceSchema.describe(
          'Required. The original tax amount. This represents the tax amount originally notified to Google before any refunds were applied.',
        ),
        'packageName?': type('string').describe(
          "Output only. The resource name of the external transaction. The package name of the application the inapp products were sold (for example, 'com.some.app').",
        ),
        'recurringTransaction?': RecurringExternalTransactionSchema.describe(
          'This transaction is part of a recurring series of transactions.',
        ),
        'testPurchase?': ExternalTransactionTestPurchaseSchema.describe(
          'Output only. If set, this transaction was a test purchase. Google will not charge for a test transaction.',
        ),
        'transactionState?': type(
          "'TRANSACTION_STATE_UNSPECIFIED' | 'TRANSACTION_REPORTED' | 'TRANSACTION_CANCELED'",
        ).describe('Output only. The current state of the transaction.'),
        'transactionTime?': type('string').describe(
          'Required. The time when the transaction was completed.',
        ),
        'userTaxAddress?': ExternalTransactionAddressSchema.describe(
          'Required. User address for tax computation.',
        ),
      }),
    )
    .output(ExternalTransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ParentGrants: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'appLevelPermissions?': type(
          "'APP_LEVEL_PERMISSION_UNSPECIFIED' | 'CAN_ACCESS_APP' | 'CAN_VIEW_FINANCIAL_DATA' | 'CAN_MANAGE_PERMISSIONS' | 'CAN_REPLY_TO_REVIEWS' | 'CAN_MANAGE_PUBLIC_APKS' | 'CAN_MANAGE_TRACK_APKS' | 'CAN_MANAGE_TRACK_USERS' | 'CAN_MANAGE_PUBLIC_LISTING' | 'CAN_MANAGE_DRAFT_APPS' | 'CAN_MANAGE_ORDERS' | 'CAN_MANAGE_APP_CONTENT'",
        )
          .array()
          .describe('The permissions granted to the user for this app.'),
        'name?': type('string').describe(
          'Required. Resource name for this grant, following the pattern "developers/{developer}/users/{email}/grants/{package_name}". If this grant is for a draft app, the app ID will be used in this resource name instead of the package name.',
        ),
        'packageName?': type('string').describe(
          'Immutable. The package name of the app. This will be empty for draft apps.',
        ),
      }),
    )
    .output(GrantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAndroidpublisherV3ParentUsers: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAndroidpublisherV3ParentUsers: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'accessState?': type(
          "'ACCESS_STATE_UNSPECIFIED' | 'INVITED' | 'INVITATION_EXPIRED' | 'ACCESS_GRANTED' | 'ACCESS_EXPIRED'",
        ).describe("Output only. The state of the user's access to the Play Console."),
        'developerAccountPermissions?': type(
          "'DEVELOPER_LEVEL_PERMISSION_UNSPECIFIED' | 'CAN_SEE_ALL_APPS' | 'CAN_VIEW_FINANCIAL_DATA_GLOBAL' | 'CAN_MANAGE_PERMISSIONS_GLOBAL' | 'CAN_EDIT_GAMES_GLOBAL' | 'CAN_PUBLISH_GAMES_GLOBAL' | 'CAN_REPLY_TO_REVIEWS_GLOBAL' | 'CAN_MANAGE_PUBLIC_APKS_GLOBAL' | 'CAN_MANAGE_TRACK_APKS_GLOBAL' | 'CAN_MANAGE_TRACK_USERS_GLOBAL' | 'CAN_MANAGE_PUBLIC_LISTING_GLOBAL' | 'CAN_MANAGE_DRAFT_APPS_GLOBAL' | 'CAN_CREATE_MANAGED_PLAY_APPS_GLOBAL' | 'CAN_CHANGE_MANAGED_PLAY_SETTING_GLOBAL' | 'CAN_MANAGE_ORDERS_GLOBAL' | 'CAN_MANAGE_APP_CONTENT_GLOBAL'",
        )
          .array()
          .describe('Permissions for the user which apply across the developer account.'),
        'email?': type('string').describe("Immutable. The user's email address."),
        'expirationTime?': type('string').describe(
          "The time at which the user's access expires, if set. When setting this value, it must always be in the future.",
        ),
        'grants?': type(GrantSchema)
          .array()
          .describe('Output only. Per-app permissions for the user.'),
        'name?': type('string').describe(
          'Required. Resource name for this user, following the pattern "developers/{developer}/users/{email}".',
        ),
        'partial?': type('boolean').describe(
          "Output only. Whether there are more permissions for the user that are not represented here. This can happen if the caller does not have permission to manage all apps in the account. This is also `true` if this user is the account owner. If this field is `true`, it should be taken as a signal that this user cannot be fully managed via the API. That is, the API caller is not be able to manage all of the permissions this user holds, either because it doesn't know about them or because the user is the account owner.",
        ),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
