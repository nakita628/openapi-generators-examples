import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AgeRatingDeclarationResponseSchema,
  AppCategoriesResponseSchema,
  AppCategoryResponseSchema,
  AppEncryptionDeclarationResponseSchema,
  AppEncryptionDeclarationsResponseSchema,
  AppInfoLocalizationCreateRequestSchema,
  AppInfoLocalizationResponseSchema,
  AppInfoLocalizationsResponseSchema,
  AppInfoResponseSchema,
  AppInfosResponseSchema,
  AppPreOrderCreateRequestSchema,
  AppPreOrderResponseSchema,
  AppPreviewCreateRequestSchema,
  AppPreviewResponseSchema,
  AppPreviewSetAppPreviewsLinkagesResponseSchema,
  AppPreviewSetCreateRequestSchema,
  AppPreviewSetResponseSchema,
  AppPreviewSetsResponseSchema,
  AppPreviewsResponseSchema,
  AppPricePointResponseSchema,
  AppPricePointsResponseSchema,
  AppPriceResponseSchema,
  AppPriceTierResponseSchema,
  AppPriceTiersResponseSchema,
  AppPricesResponseSchema,
  AppResponseSchema,
  AppScreenshotCreateRequestSchema,
  AppScreenshotResponseSchema,
  AppScreenshotSetAppScreenshotsLinkagesResponseSchema,
  AppScreenshotSetCreateRequestSchema,
  AppScreenshotSetResponseSchema,
  AppScreenshotSetsResponseSchema,
  AppScreenshotsResponseSchema,
  AppStoreReviewAttachmentCreateRequestSchema,
  AppStoreReviewAttachmentResponseSchema,
  AppStoreReviewAttachmentsResponseSchema,
  AppStoreReviewDetailCreateRequestSchema,
  AppStoreReviewDetailResponseSchema,
  AppStoreVersionBuildLinkageResponseSchema,
  AppStoreVersionCreateRequestSchema,
  AppStoreVersionLocalizationCreateRequestSchema,
  AppStoreVersionLocalizationResponseSchema,
  AppStoreVersionLocalizationsResponseSchema,
  AppStoreVersionPhasedReleaseCreateRequestSchema,
  AppStoreVersionPhasedReleaseResponseSchema,
  AppStoreVersionResponseSchema,
  AppStoreVersionSubmissionCreateRequestSchema,
  AppStoreVersionSubmissionResponseSchema,
  AppStoreVersionsResponseSchema,
  AppsResponseSchema,
  BetaAppLocalizationCreateRequestSchema,
  BetaAppLocalizationResponseSchema,
  BetaAppLocalizationsResponseSchema,
  BetaAppReviewDetailResponseSchema,
  BetaAppReviewDetailsResponseSchema,
  BetaAppReviewSubmissionCreateRequestSchema,
  BetaAppReviewSubmissionResponseSchema,
  BetaAppReviewSubmissionsResponseSchema,
  BetaBuildLocalizationCreateRequestSchema,
  BetaBuildLocalizationResponseSchema,
  BetaBuildLocalizationsResponseSchema,
  BetaGroupBetaTestersLinkagesResponseSchema,
  BetaGroupBuildsLinkagesResponseSchema,
  BetaGroupCreateRequestSchema,
  BetaGroupResponseSchema,
  BetaGroupsResponseSchema,
  BetaLicenseAgreementResponseSchema,
  BetaLicenseAgreementsResponseSchema,
  BetaTesterAppsLinkagesResponseSchema,
  BetaTesterBetaGroupsLinkagesResponseSchema,
  BetaTesterBuildsLinkagesResponseSchema,
  BetaTesterCreateRequestSchema,
  BetaTesterInvitationCreateRequestSchema,
  BetaTesterInvitationResponseSchema,
  BetaTesterResponseSchema,
  BetaTestersResponseSchema,
  BuildAppEncryptionDeclarationLinkageResponseSchema,
  BuildBetaDetailResponseSchema,
  BuildBetaDetailsResponseSchema,
  BuildBetaNotificationCreateRequestSchema,
  BuildBetaNotificationResponseSchema,
  BuildIconsResponseSchema,
  BuildIndividualTestersLinkagesResponseSchema,
  BuildResponseSchema,
  BuildsResponseSchema,
  BundleIdCapabilitiesResponseSchema,
  BundleIdCapabilityCreateRequestSchema,
  BundleIdCapabilityResponseSchema,
  BundleIdCreateRequestSchema,
  BundleIdResponseSchema,
  BundleIdsResponseSchema,
  CapabilitySettingSchema,
  CapabilityTypeSchema,
  CertificateCreateRequestSchema,
  CertificateResponseSchema,
  CertificatesResponseSchema,
  DeviceCreateRequestSchema,
  DeviceResponseSchema,
  DevicesResponseSchema,
  DiagnosticLogsResponseSchema,
  DiagnosticSignaturesResponseSchema,
  EndUserLicenseAgreementCreateRequestSchema,
  EndUserLicenseAgreementResponseSchema,
  GameCenterEnabledVersionCompatibleVersionsLinkagesResponseSchema,
  GameCenterEnabledVersionsResponseSchema,
  IdfaDeclarationCreateRequestSchema,
  IdfaDeclarationResponseSchema,
  InAppPurchaseResponseSchema,
  InAppPurchasesResponseSchema,
  KidsAgeBandSchema,
  PerfPowerMetricsResponseSchema,
  PhasedReleaseStateSchema,
  PreReleaseVersionsResponseSchema,
  PrereleaseVersionResponseSchema,
  ProfileCreateRequestSchema,
  ProfileResponseSchema,
  ProfilesResponseSchema,
  RoutingAppCoverageCreateRequestSchema,
  RoutingAppCoverageResponseSchema,
  TerritoriesResponseSchema,
  TerritoryResponseSchema,
  UserInvitationCreateRequestSchema,
  UserInvitationResponseSchema,
  UserInvitationsResponseSchema,
  UserResponseSchema,
  UserRoleSchema,
  UserVisibleAppsLinkagesResponseSchema,
  UsersResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  patchV1AgeRatingDeclarationsId: t.procedure
    .input(
      type({
        id: 'string',
        data: type({
          'attributes?': type({
            'alcoholTobaccoOrDrugUseOrReferences?':
              "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
            'contests?': "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
            'gambling?': 'boolean',
            'gamblingAndContests?': 'boolean',
            'gamblingSimulated?': "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
            'horrorOrFearThemes?': "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
            'kidsAgeBand?': KidsAgeBandSchema,
            'matureOrSuggestiveThemes?': "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
            'medicalOrTreatmentInformation?':
              "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
            'profanityOrCrudeHumor?': "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
            'seventeenPlus?': 'boolean',
            'sexualContentGraphicAndNudity?':
              "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
            'sexualContentOrNudity?': "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
            'unrestrictedWebAccess?': 'boolean',
            'violenceCartoonOrFantasy?': "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
            'violenceRealistic?': "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
            'violenceRealisticProlongedGraphicOrSadistic?':
              "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
          }),
          id: 'string',
          type: "'ageRatingDeclarations'",
        }),
      }),
    )
    .output(AgeRatingDeclarationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppCategories: t.procedure
    .input(
      type({
        'filter[platforms]?': type("'IOS' | 'MAC_OS' | 'TV_OS'").array(),
        'exists[parent]?': 'string[]',
        'fields[appCategories]?': type("'parent' | 'platforms' | 'subcategories'").array(),
        'limit?': 'number.integer <= 200',
        'include?': type("'parent' | 'subcategories'").array(),
        'limit[subcategories]?': 'number.integer <= 50',
      }),
    )
    .output(AppCategoriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppCategoriesId: t.procedure
    .input(
      type({
        id: 'string',
        'fields[appCategories]?': type("'parent' | 'platforms' | 'subcategories'").array(),
        'include?': type("'parent' | 'subcategories'").array(),
        'limit[subcategories]?': 'number.integer <= 50',
      }),
    )
    .output(AppCategoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppCategoriesIdParent: t.procedure
    .input(
      type({
        id: 'string',
        'fields[appCategories]?': type("'parent' | 'platforms' | 'subcategories'").array(),
      }),
    )
    .output(AppCategoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppCategoriesIdSubcategories: t.procedure
    .input(
      type({
        id: 'string',
        'fields[appCategories]?': type("'parent' | 'platforms' | 'subcategories'").array(),
        'limit?': 'number.integer <= 200',
      }),
    )
    .output(AppCategoriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppEncryptionDeclarations: t.procedure
    .input(
      type({
        'filter[platform]?': type("'IOS' | 'MAC_OS' | 'TV_OS'").array(),
        'filter[app]?': 'string[]',
        'filter[builds]?': 'string[]',
        'fields[appEncryptionDeclarations]?': type(
          "'app' | 'appEncryptionDeclarationState' | 'availableOnFrenchStore' | 'builds' | 'codeValue' | 'containsProprietaryCryptography' | 'containsThirdPartyCryptography' | 'documentName' | 'documentType' | 'documentUrl' | 'exempt' | 'platform' | 'uploadedDate' | 'usesEncryption'",
        ).array(),
        'limit?': 'number.integer <= 200',
        'include?': "'app'[]",
        'fields[apps]?': type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      }),
    )
    .output(AppEncryptionDeclarationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppEncryptionDeclarationsId: t.procedure
    .input(
      type({
        id: 'string',
        'fields[appEncryptionDeclarations]?': type(
          "'app' | 'appEncryptionDeclarationState' | 'availableOnFrenchStore' | 'builds' | 'codeValue' | 'containsProprietaryCryptography' | 'containsThirdPartyCryptography' | 'documentName' | 'documentType' | 'documentUrl' | 'exempt' | 'platform' | 'uploadedDate' | 'usesEncryption'",
        ).array(),
        'include?': "'app'[]",
        'fields[apps]?': type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      }),
    )
    .output(AppEncryptionDeclarationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppEncryptionDeclarationsIdApp: t.procedure
    .input(
      type({
        id: 'string',
        'fields[apps]?': type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      }),
    )
    .output(AppResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppEncryptionDeclarationsIdRelationshipsBuilds: t.procedure
    .input(type({ id: 'string', data: type(type({ id: 'string', type: "'builds'" })).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppInfoLocalizations: t.procedure
    .input(AppInfoLocalizationCreateRequestSchema)
    .output(AppInfoLocalizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppInfoLocalizationsId: t.procedure
    .input(
      type({
        id: 'string',
        'fields[appInfoLocalizations]?': type(
          "'appInfo' | 'locale' | 'name' | 'privacyPolicyText' | 'privacyPolicyUrl' | 'subtitle'",
        ).array(),
        'include?': "'appInfo'[]",
      }),
    )
    .output(AppInfoLocalizationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppInfoLocalizationsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1AppInfoLocalizationsId: t.procedure
    .input(
      type({
        id: 'string',
        data: type({
          'attributes?': type({
            'name?': 'string',
            'privacyPolicyText?': 'string',
            'privacyPolicyUrl?': 'string',
            'subtitle?': 'string',
          }),
          id: 'string',
          type: "'appInfoLocalizations'",
        }),
      }),
    )
    .output(AppInfoLocalizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppInfosId: t.procedure
    .input(
      type({
        id: 'string',
        'fields[appInfos]?': type(
          "'ageRatingDeclaration' | 'app' | 'appInfoLocalizations' | 'appStoreAgeRating' | 'appStoreState' | 'brazilAgeRating' | 'kidsAgeBand' | 'primaryCategory' | 'primarySubcategoryOne' | 'primarySubcategoryTwo' | 'secondaryCategory' | 'secondarySubcategoryOne' | 'secondarySubcategoryTwo'",
        ).array(),
        'include?': type(
          "'ageRatingDeclaration' | 'app' | 'appInfoLocalizations' | 'primaryCategory' | 'primarySubcategoryOne' | 'primarySubcategoryTwo' | 'secondaryCategory' | 'secondarySubcategoryOne' | 'secondarySubcategoryTwo'",
        ).array(),
        'fields[ageRatingDeclarations]?': type(
          type.enumerated(
            'alcoholTobaccoOrDrugUseOrReferences',
            'contests',
            'gambling',
            'gamblingAndContests',
            'gamblingSimulated',
            'horrorOrFearThemes',
            'kidsAgeBand',
            'matureOrSuggestiveThemes',
            'medicalOrTreatmentInformation',
            'profanityOrCrudeHumor',
            'seventeenPlus',
            'sexualContentGraphicAndNudity',
            'sexualContentOrNudity',
            'unrestrictedWebAccess',
            'violenceCartoonOrFantasy',
            'violenceRealistic',
            'violenceRealisticProlongedGraphicOrSadistic',
          ),
        ).array(),
        'fields[appCategories]?': type("'parent' | 'platforms' | 'subcategories'").array(),
        'fields[appInfoLocalizations]?': type(
          "'appInfo' | 'locale' | 'name' | 'privacyPolicyText' | 'privacyPolicyUrl' | 'subtitle'",
        ).array(),
        'limit[appInfoLocalizations]?': 'number.integer <= 50',
      }),
    )
    .output(AppInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AppInfosId: t.procedure
    .input(
      type({
        id: 'string',
        data: type({
          id: 'string',
          'relationships?': type({
            'primaryCategory?': type({ 'data?': type({ id: 'string', type: "'appCategories'" }) }),
            'primarySubcategoryOne?': type({
              'data?': type({ id: 'string', type: "'appCategories'" }),
            }),
            'primarySubcategoryTwo?': type({
              'data?': type({ id: 'string', type: "'appCategories'" }),
            }),
            'secondaryCategory?': type({
              'data?': type({ id: 'string', type: "'appCategories'" }),
            }),
            'secondarySubcategoryOne?': type({
              'data?': type({ id: 'string', type: "'appCategories'" }),
            }),
            'secondarySubcategoryTwo?': type({
              'data?': type({ id: 'string', type: "'appCategories'" }),
            }),
          }),
          type: "'appInfos'",
        }),
      }),
    )
    .output(AppInfoResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppInfosIdAgeRatingDeclaration: t.procedure
    .input(
      type({
        id: 'string',
        'fields[ageRatingDeclarations]?': type(
          type.enumerated(
            'alcoholTobaccoOrDrugUseOrReferences',
            'contests',
            'gambling',
            'gamblingAndContests',
            'gamblingSimulated',
            'horrorOrFearThemes',
            'kidsAgeBand',
            'matureOrSuggestiveThemes',
            'medicalOrTreatmentInformation',
            'profanityOrCrudeHumor',
            'seventeenPlus',
            'sexualContentGraphicAndNudity',
            'sexualContentOrNudity',
            'unrestrictedWebAccess',
            'violenceCartoonOrFantasy',
            'violenceRealistic',
            'violenceRealisticProlongedGraphicOrSadistic',
          ),
        ).array(),
      }),
    )
    .output(AgeRatingDeclarationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppInfosIdAppInfoLocalizations: t.procedure
    .input(
      type({
        id: 'string',
        'filter[locale]?': 'string[]',
        'fields[appInfos]?': type(
          "'ageRatingDeclaration' | 'app' | 'appInfoLocalizations' | 'appStoreAgeRating' | 'appStoreState' | 'brazilAgeRating' | 'kidsAgeBand' | 'primaryCategory' | 'primarySubcategoryOne' | 'primarySubcategoryTwo' | 'secondaryCategory' | 'secondarySubcategoryOne' | 'secondarySubcategoryTwo'",
        ).array(),
        'fields[appInfoLocalizations]?': type(
          "'appInfo' | 'locale' | 'name' | 'privacyPolicyText' | 'privacyPolicyUrl' | 'subtitle'",
        ).array(),
        'limit?': 'number.integer <= 200',
        'include?': "'appInfo'[]",
      }),
    )
    .output(AppInfoLocalizationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppInfosIdPrimaryCategory: t.procedure
    .input(
      type({
        id: 'string',
        'fields[appCategories]?': type("'parent' | 'platforms' | 'subcategories'").array(),
      }),
    )
    .output(AppCategoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppInfosIdPrimarySubcategoryOne: t.procedure
    .input(
      type({
        id: 'string',
        'fields[appCategories]?': type("'parent' | 'platforms' | 'subcategories'").array(),
      }),
    )
    .output(AppCategoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppInfosIdPrimarySubcategoryTwo: t.procedure
    .input(
      type({
        id: 'string',
        'fields[appCategories]?': type("'parent' | 'platforms' | 'subcategories'").array(),
      }),
    )
    .output(AppCategoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppInfosIdSecondaryCategory: t.procedure
    .input(
      type({
        id: 'string',
        'fields[appCategories]?': type("'parent' | 'platforms' | 'subcategories'").array(),
      }),
    )
    .output(AppCategoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppInfosIdSecondarySubcategoryOne: t.procedure
    .input(
      type({
        id: 'string',
        'fields[appCategories]?': type("'parent' | 'platforms' | 'subcategories'").array(),
      }),
    )
    .output(AppCategoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppInfosIdSecondarySubcategoryTwo: t.procedure
    .input(
      type({
        id: 'string',
        'fields[appCategories]?': type("'parent' | 'platforms' | 'subcategories'").array(),
      }),
    )
    .output(AppCategoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppPreOrders: t.procedure
    .input(AppPreOrderCreateRequestSchema)
    .output(AppPreOrderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppPreOrdersId: t.procedure
    .input(
      type({
        id: 'string',
        'fields[appPreOrders]?': type("'app' | 'appReleaseDate' | 'preOrderAvailableDate'").array(),
        'include?': "'app'[]",
      }),
    )
    .output(AppPreOrderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppPreOrdersId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1AppPreOrdersId: t.procedure
    .input(
      type({
        id: 'string',
        data: type({
          'attributes?': type({
            'appReleaseDate?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          }),
          id: 'string',
          type: "'appPreOrders'",
        }),
      }),
    )
    .output(AppPreOrderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppPreviewSets: t.procedure
    .input(AppPreviewSetCreateRequestSchema)
    .output(AppPreviewSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppPreviewSetsId: t.procedure
    .input(
      type({
        id: 'string',
        'fields[appPreviewSets]?': type(
          "'appPreviews' | 'appStoreVersionLocalization' | 'previewType'",
        ).array(),
        'include?': type("'appPreviews' | 'appStoreVersionLocalization'").array(),
        'fields[appPreviews]?': type(
          "'appPreviewSet' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'mimeType' | 'previewFrameTimeCode' | 'previewImage' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded' | 'videoUrl'",
        ).array(),
        'limit[appPreviews]?': 'number.integer <= 50',
      }),
    )
    .output(AppPreviewSetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppPreviewSetsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AppPreviewSetsIdAppPreviews: t.procedure
    .input(
      type({
        id: 'string',
        'fields[appPreviews]?': type(
          "'appPreviewSet' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'mimeType' | 'previewFrameTimeCode' | 'previewImage' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded' | 'videoUrl'",
        ).array(),
        'fields[appPreviewSets]?': type(
          "'appPreviews' | 'appStoreVersionLocalization' | 'previewType'",
        ).array(),
        'limit?': 'number.integer <= 200',
        'include?': "'appPreviewSet'[]",
      }),
    )
    .output(AppPreviewsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppPreviewSetsIdRelationshipsAppPreviews: t.procedure
    .input(type({ id: 'string', 'limit?': 'number.integer <= 200' }))
    .output(AppPreviewSetAppPreviewsLinkagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AppPreviewSetsIdRelationshipsAppPreviews: t.procedure
    .input(
      type({ id: 'string', data: type(type({ id: 'string', type: "'appPreviews'" })).array() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppPreviews: t.procedure
    .input(AppPreviewCreateRequestSchema)
    .output(AppPreviewResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppPreviewsId: t.procedure
    .input(
      type({
        id: 'string',
        'fields[appPreviews]?': type(
          "'appPreviewSet' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'mimeType' | 'previewFrameTimeCode' | 'previewImage' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded' | 'videoUrl'",
        ).array(),
        'include?': "'appPreviewSet'[]",
      }),
    )
    .output(AppPreviewResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppPreviewsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1AppPreviewsId: t.procedure
    .input(
      type({
        id: 'string',
        data: type({
          'attributes?': type({
            'previewFrameTimeCode?': 'string',
            'sourceFileChecksum?': 'string',
            'uploaded?': 'boolean',
          }),
          id: 'string',
          type: "'appPreviews'",
        }),
      }),
    )
    .output(AppPreviewResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppPricePoints: t.procedure
    .input(
      type({
        'filter[priceTier]?': 'string[]',
        'filter[territory]?': 'string[]',
        'fields[appPricePoints]?': type(
          "'customerPrice' | 'priceTier' | 'proceeds' | 'territory'",
        ).array(),
        'limit?': 'number.integer <= 200',
        'include?': type("'priceTier' | 'territory'").array(),
        'fields[territories]?': "'currency'[]",
      }),
    )
    .output(AppPricePointsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppPricePointsId: t.procedure
    .input(
      type({
        id: 'string',
        'fields[appPricePoints]?': type(
          "'customerPrice' | 'priceTier' | 'proceeds' | 'territory'",
        ).array(),
        'include?': type("'priceTier' | 'territory'").array(),
        'fields[territories]?': "'currency'[]",
      }),
    )
    .output(AppPricePointResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppPricePointsIdTerritory: t.procedure
    .input(type({ id: 'string', 'fields[territories]?': "'currency'[]" }))
    .output(TerritoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppPriceTiers: t.procedure
    .input(
      type({
        'filter[id]?': 'string[]',
        'fields[appPriceTiers]?': "'pricePoints'[]",
        'limit?': 'number.integer <= 200',
        'include?': "'pricePoints'[]",
        'fields[appPricePoints]?': type(
          "'customerPrice' | 'priceTier' | 'proceeds' | 'territory'",
        ).array(),
        'limit[pricePoints]?': 'number.integer <= 50',
      }),
    )
    .output(AppPriceTiersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppPriceTiersId: t.procedure
    .input(
      type({
        id: 'string',
        'fields[appPriceTiers]?': "'pricePoints'[]",
        'include?': "'pricePoints'[]",
        'fields[appPricePoints]?': type(
          "'customerPrice' | 'priceTier' | 'proceeds' | 'territory'",
        ).array(),
        'limit[pricePoints]?': 'number.integer <= 50',
      }),
    )
    .output(AppPriceTierResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppPriceTiersIdPricePoints: t.procedure
    .input(
      type({
        id: 'string',
        'fields[appPricePoints]?': type(
          "'customerPrice' | 'priceTier' | 'proceeds' | 'territory'",
        ).array(),
        'limit?': 'number.integer <= 200',
      }),
    )
    .output(AppPricePointsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppPricesId: t.procedure
    .input(
      type({
        id: 'string',
        'fields[appPrices]?': type("'app' | 'priceTier'").array(),
        'include?': type("'app' | 'priceTier'").array(),
      }),
    )
    .output(AppPriceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppScreenshotSets: t.procedure
    .input(AppScreenshotSetCreateRequestSchema)
    .output(AppScreenshotSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppScreenshotSetsId: t.procedure
    .input(
      type({
        id: 'string',
        'fields[appScreenshotSets]?': type(
          "'appScreenshots' | 'appStoreVersionLocalization' | 'screenshotDisplayType'",
        ).array(),
        'include?': type("'appScreenshots' | 'appStoreVersionLocalization'").array(),
        'fields[appScreenshots]?': type(
          "'appScreenshotSet' | 'assetDeliveryState' | 'assetToken' | 'assetType' | 'fileName' | 'fileSize' | 'imageAsset' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
        ).array(),
        'limit[appScreenshots]?': 'number.integer <= 50',
      }),
    )
    .output(AppScreenshotSetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppScreenshotSetsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AppScreenshotSetsIdAppScreenshots: t.procedure
    .input(
      type({
        id: 'string',
        'fields[appScreenshotSets]?': type(
          "'appScreenshots' | 'appStoreVersionLocalization' | 'screenshotDisplayType'",
        ).array(),
        'fields[appScreenshots]?': type(
          "'appScreenshotSet' | 'assetDeliveryState' | 'assetToken' | 'assetType' | 'fileName' | 'fileSize' | 'imageAsset' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
        ).array(),
        'limit?': 'number.integer <= 200',
        'include?': "'appScreenshotSet'[]",
      }),
    )
    .output(AppScreenshotsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppScreenshotSetsIdRelationshipsAppScreenshots: t.procedure
    .input(type({ id: 'string', 'limit?': 'number.integer <= 200' }))
    .output(AppScreenshotSetAppScreenshotsLinkagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AppScreenshotSetsIdRelationshipsAppScreenshots: t.procedure
    .input(
      type({ id: 'string', data: type(type({ id: 'string', type: "'appScreenshots'" })).array() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppScreenshots: t.procedure
    .input(AppScreenshotCreateRequestSchema)
    .output(AppScreenshotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppScreenshotsId: t.procedure
    .input(
      type({
        id: 'string',
        'fields[appScreenshots]?': type(
          "'appScreenshotSet' | 'assetDeliveryState' | 'assetToken' | 'assetType' | 'fileName' | 'fileSize' | 'imageAsset' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
        ).array(),
        'include?': "'appScreenshotSet'[]",
      }),
    )
    .output(AppScreenshotResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppScreenshotsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1AppScreenshotsId: t.procedure
    .input(
      type({
        id: 'string',
        data: type({
          'attributes?': type({ 'sourceFileChecksum?': 'string', 'uploaded?': 'boolean' }),
          id: 'string',
          type: "'appScreenshots'",
        }),
      }),
    )
    .output(AppScreenshotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppStoreReviewAttachments: t.procedure
    .input(AppStoreReviewAttachmentCreateRequestSchema)
    .output(AppStoreReviewAttachmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreReviewAttachmentsId: t.procedure
    .input(
      type({
        id: 'string',
        'fields[appStoreReviewAttachments]?': type(
          "'appStoreReviewDetail' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
        ).array(),
        'include?': "'appStoreReviewDetail'[]",
      }),
    )
    .output(AppStoreReviewAttachmentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppStoreReviewAttachmentsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1AppStoreReviewAttachmentsId: t.procedure
    .input(
      type({
        id: 'string',
        data: type({
          'attributes?': type({ 'sourceFileChecksum?': 'string', 'uploaded?': 'boolean' }),
          id: 'string',
          type: "'appStoreReviewAttachments'",
        }),
      }),
    )
    .output(AppStoreReviewAttachmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppStoreReviewDetails: t.procedure
    .input(AppStoreReviewDetailCreateRequestSchema)
    .output(AppStoreReviewDetailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreReviewDetailsId: t.procedure
    .input(
      type({
        id: 'string',
        'fields[appStoreReviewDetails]?': type(
          "'appStoreReviewAttachments' | 'appStoreVersion' | 'contactEmail' | 'contactFirstName' | 'contactLastName' | 'contactPhone' | 'demoAccountName' | 'demoAccountPassword' | 'demoAccountRequired' | 'notes'",
        ).array(),
        'include?': type("'appStoreReviewAttachments' | 'appStoreVersion'").array(),
        'fields[appStoreReviewAttachments]?': type(
          "'appStoreReviewDetail' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
        ).array(),
        'limit[appStoreReviewAttachments]?': 'number.integer <= 50',
      }),
    )
    .output(AppStoreReviewDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AppStoreReviewDetailsId: t.procedure
    .input(
      type({
        id: 'string',
        data: type({
          'attributes?': type({
            'contactEmail?': 'string',
            'contactFirstName?': 'string',
            'contactLastName?': 'string',
            'contactPhone?': 'string',
            'demoAccountName?': 'string',
            'demoAccountPassword?': 'string',
            'demoAccountRequired?': 'boolean',
            'notes?': 'string',
          }),
          id: 'string',
          type: "'appStoreReviewDetails'",
        }),
      }),
    )
    .output(AppStoreReviewDetailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreReviewDetailsIdAppStoreReviewAttachments: t.procedure
    .input(
      type({
        id: 'string',
        'fields[appStoreReviewDetails]?': type(
          "'appStoreReviewAttachments' | 'appStoreVersion' | 'contactEmail' | 'contactFirstName' | 'contactLastName' | 'contactPhone' | 'demoAccountName' | 'demoAccountPassword' | 'demoAccountRequired' | 'notes'",
        ).array(),
        'fields[appStoreReviewAttachments]?': type(
          "'appStoreReviewDetail' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
        ).array(),
        'limit?': 'number.integer <= 200',
        'include?': "'appStoreReviewDetail'[]",
      }),
    )
    .output(AppStoreReviewAttachmentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppStoreVersionLocalizations: t.procedure
    .input(AppStoreVersionLocalizationCreateRequestSchema)
    .output(AppStoreVersionLocalizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionLocalizationsId: t.procedure
    .input(
      type({
        id: 'string',
        'fields[appStoreVersionLocalizations]?': type(
          "'appPreviewSets' | 'appScreenshotSets' | 'appStoreVersion' | 'description' | 'keywords' | 'locale' | 'marketingUrl' | 'promotionalText' | 'supportUrl' | 'whatsNew'",
        ).array(),
        'include?': type("'appPreviewSets' | 'appScreenshotSets' | 'appStoreVersion'").array(),
        'fields[appScreenshotSets]?': type(
          "'appScreenshots' | 'appStoreVersionLocalization' | 'screenshotDisplayType'",
        ).array(),
        'fields[appPreviewSets]?': type(
          "'appPreviews' | 'appStoreVersionLocalization' | 'previewType'",
        ).array(),
        'limit[appPreviewSets]?': 'number.integer <= 50',
        'limit[appScreenshotSets]?': 'number.integer <= 50',
      }),
    )
    .output(AppStoreVersionLocalizationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppStoreVersionLocalizationsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1AppStoreVersionLocalizationsId: t.procedure
    .input(
      type({
        id: 'string',
        data: type({
          'attributes?': type({
            'description?': 'string',
            'keywords?': 'string',
            'marketingUrl?': 'string.url',
            'promotionalText?': 'string',
            'supportUrl?': 'string.url',
            'whatsNew?': 'string',
          }),
          id: 'string',
          type: "'appStoreVersionLocalizations'",
        }),
      }),
    )
    .output(AppStoreVersionLocalizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionLocalizationsIdAppPreviewSets: t.procedure
    .input(
      type({
        id: 'string',
        'filter[previewType]?': type(
          "'IPHONE_65' | 'IPHONE_58' | 'IPHONE_55' | 'IPHONE_47' | 'IPHONE_40' | 'IPHONE_35' | 'IPAD_PRO_3GEN_129' | 'IPAD_PRO_3GEN_11' | 'IPAD_PRO_129' | 'IPAD_105' | 'IPAD_97' | 'DESKTOP' | 'WATCH_SERIES_4' | 'WATCH_SERIES_3' | 'APPLE_TV'",
        ).array(),
        'fields[appStoreVersionLocalizations]?': type(
          "'appPreviewSets' | 'appScreenshotSets' | 'appStoreVersion' | 'description' | 'keywords' | 'locale' | 'marketingUrl' | 'promotionalText' | 'supportUrl' | 'whatsNew'",
        ).array(),
        'fields[appPreviews]?': type(
          "'appPreviewSet' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'mimeType' | 'previewFrameTimeCode' | 'previewImage' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded' | 'videoUrl'",
        ).array(),
        'fields[appPreviewSets]?': type(
          "'appPreviews' | 'appStoreVersionLocalization' | 'previewType'",
        ).array(),
        'limit?': 'number.integer <= 200',
        'include?': type("'appPreviews' | 'appStoreVersionLocalization'").array(),
      }),
    )
    .output(AppPreviewSetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionLocalizationsIdAppScreenshotSets: t.procedure
    .input(
      type({
        id: 'string',
        'filter[screenshotDisplayType]?': type(
          type.enumerated(
            'APP_IPHONE_65',
            'APP_IPHONE_58',
            'APP_IPHONE_55',
            'APP_IPHONE_47',
            'APP_IPHONE_40',
            'APP_IPHONE_35',
            'APP_IPAD_PRO_3GEN_129',
            'APP_IPAD_PRO_3GEN_11',
            'APP_IPAD_PRO_129',
            'APP_IPAD_105',
            'APP_IPAD_97',
            'APP_DESKTOP',
            'APP_WATCH_SERIES_4',
            'APP_WATCH_SERIES_3',
            'APP_APPLE_TV',
            'IMESSAGE_APP_IPHONE_65',
            'IMESSAGE_APP_IPHONE_58',
            'IMESSAGE_APP_IPHONE_55',
            'IMESSAGE_APP_IPHONE_47',
            'IMESSAGE_APP_IPHONE_40',
            'IMESSAGE_APP_IPAD_PRO_3GEN_129',
            'IMESSAGE_APP_IPAD_PRO_3GEN_11',
            'IMESSAGE_APP_IPAD_PRO_129',
            'IMESSAGE_APP_IPAD_105',
            'IMESSAGE_APP_IPAD_97',
          ),
        ).array(),
        'fields[appStoreVersionLocalizations]?': type(
          "'appPreviewSets' | 'appScreenshotSets' | 'appStoreVersion' | 'description' | 'keywords' | 'locale' | 'marketingUrl' | 'promotionalText' | 'supportUrl' | 'whatsNew'",
        ).array(),
        'fields[appScreenshotSets]?': type(
          "'appScreenshots' | 'appStoreVersionLocalization' | 'screenshotDisplayType'",
        ).array(),
        'fields[appScreenshots]?': type(
          "'appScreenshotSet' | 'assetDeliveryState' | 'assetToken' | 'assetType' | 'fileName' | 'fileSize' | 'imageAsset' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
        ).array(),
        'limit?': 'number.integer <= 200',
        'include?': type("'appScreenshots' | 'appStoreVersionLocalization'").array(),
      }),
    )
    .output(AppScreenshotSetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppStoreVersionPhasedReleases: t.procedure
    .input(AppStoreVersionPhasedReleaseCreateRequestSchema)
    .output(AppStoreVersionPhasedReleaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppStoreVersionPhasedReleasesId: t.procedure
    .input(type({ id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AppStoreVersionPhasedReleasesId: t.procedure
    .input(
      type({
        id: 'string',
        data: type({
          'attributes?': type({ 'phasedReleaseState?': PhasedReleaseStateSchema }),
          id: 'string',
          type: "'appStoreVersionPhasedReleases'",
        }),
      }),
    )
    .output(AppStoreVersionPhasedReleaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppStoreVersionSubmissions: t.procedure
    .input(AppStoreVersionSubmissionCreateRequestSchema)
    .output(AppStoreVersionSubmissionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppStoreVersionSubmissionsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1AppStoreVersions: t.procedure
    .input(AppStoreVersionCreateRequestSchema)
    .output(AppStoreVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionsId: t.procedure
    .input(
      type({
        id: 'string',
        'fields[appStoreVersions]?': type(
          type.enumerated(
            'ageRatingDeclaration',
            'app',
            'appStoreReviewDetail',
            'appStoreState',
            'appStoreVersionLocalizations',
            'appStoreVersionPhasedRelease',
            'appStoreVersionSubmission',
            'build',
            'copyright',
            'createdDate',
            'downloadable',
            'earliestReleaseDate',
            'idfaDeclaration',
            'platform',
            'releaseType',
            'routingAppCoverage',
            'usesIdfa',
            'versionString',
          ),
        ).array(),
        'include?': type(
          "'ageRatingDeclaration' | 'app' | 'appStoreReviewDetail' | 'appStoreVersionLocalizations' | 'appStoreVersionPhasedRelease' | 'appStoreVersionSubmission' | 'build' | 'idfaDeclaration' | 'routingAppCoverage'",
        ).array(),
        'fields[appStoreVersionLocalizations]?': type(
          "'appPreviewSets' | 'appScreenshotSets' | 'appStoreVersion' | 'description' | 'keywords' | 'locale' | 'marketingUrl' | 'promotionalText' | 'supportUrl' | 'whatsNew'",
        ).array(),
        'fields[idfaDeclarations]?': type(
          "'appStoreVersion' | 'attributesActionWithPreviousAd' | 'attributesAppInstallationToPreviousAd' | 'honorsLimitedAdTracking' | 'servesAds'",
        ).array(),
        'fields[routingAppCoverages]?': type(
          "'appStoreVersion' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
        ).array(),
        'fields[appStoreVersionPhasedReleases]?': type(
          "'appStoreVersion' | 'currentDayNumber' | 'phasedReleaseState' | 'startDate' | 'totalPauseDuration'",
        ).array(),
        'fields[ageRatingDeclarations]?': type(
          "'alcoholTobaccoOrDrugUseOrReferences' | 'gamblingAndContests' | 'gamblingSimulated' | 'horrorOrFearThemes' | 'kidsAgeBand' | 'matureOrSuggestiveThemes' | 'medicalOrTreatmentInformation' | 'profanityOrCrudeHumor' | 'sexualContentGraphicAndNudity' | 'sexualContentOrNudity' | 'unrestrictedWebAccess' | 'violenceCartoonOrFantasy' | 'violenceRealistic' | 'violenceRealisticProlongedGraphicOrSadistic'",
        ).array(),
        'fields[appStoreReviewDetails]?': type(
          "'appStoreReviewAttachments' | 'appStoreVersion' | 'contactEmail' | 'contactFirstName' | 'contactLastName' | 'contactPhone' | 'demoAccountName' | 'demoAccountPassword' | 'demoAccountRequired' | 'notes'",
        ).array(),
        'fields[builds]?': type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
        'fields[appStoreVersionSubmissions]?': "'appStoreVersion'[]",
        'limit[appStoreVersionLocalizations]?': 'number.integer <= 50',
      }),
    )
    .output(AppStoreVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppStoreVersionsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1AppStoreVersionsId: t.procedure
    .input(
      type({
        id: 'string',
        data: type({
          'attributes?': type({
            'copyright?': 'string',
            'downloadable?': 'boolean',
            'earliestReleaseDate?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'releaseType?': "'MANUAL' | 'AFTER_APPROVAL' | 'SCHEDULED'",
            'usesIdfa?': 'boolean',
            'versionString?': 'string',
          }),
          id: 'string',
          'relationships?': type({
            'build?': type({ 'data?': type({ id: 'string', type: "'builds'" }) }),
          }),
          type: "'appStoreVersions'",
        }),
      }),
    )
    .output(AppStoreVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionsIdAgeRatingDeclaration: t.procedure
    .input(
      type({
        id: 'string',
        'fields[ageRatingDeclarations]?': type(
          "'alcoholTobaccoOrDrugUseOrReferences' | 'gamblingAndContests' | 'gamblingSimulated' | 'horrorOrFearThemes' | 'kidsAgeBand' | 'matureOrSuggestiveThemes' | 'medicalOrTreatmentInformation' | 'profanityOrCrudeHumor' | 'sexualContentGraphicAndNudity' | 'sexualContentOrNudity' | 'unrestrictedWebAccess' | 'violenceCartoonOrFantasy' | 'violenceRealistic' | 'violenceRealisticProlongedGraphicOrSadistic'",
        ).array(),
      }),
    )
    .output(AgeRatingDeclarationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionsIdAppStoreReviewDetail: t.procedure
    .input(
      type({
        id: 'string',
        'fields[appStoreReviewDetails]?': type(
          "'appStoreReviewAttachments' | 'appStoreVersion' | 'contactEmail' | 'contactFirstName' | 'contactLastName' | 'contactPhone' | 'demoAccountName' | 'demoAccountPassword' | 'demoAccountRequired' | 'notes'",
        ).array(),
        'fields[appStoreVersions]?': type(
          type.enumerated(
            'ageRatingDeclaration',
            'app',
            'appStoreReviewDetail',
            'appStoreState',
            'appStoreVersionLocalizations',
            'appStoreVersionPhasedRelease',
            'appStoreVersionSubmission',
            'build',
            'copyright',
            'createdDate',
            'downloadable',
            'earliestReleaseDate',
            'idfaDeclaration',
            'platform',
            'releaseType',
            'routingAppCoverage',
            'usesIdfa',
            'versionString',
          ),
        ).array(),
        'fields[appStoreReviewAttachments]?': type(
          "'appStoreReviewDetail' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
        ).array(),
        'include?': type("'appStoreReviewAttachments' | 'appStoreVersion'").array(),
      }),
    )
    .output(AppStoreReviewDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionsIdAppStoreVersionLocalizations: t.procedure
    .input(
      type({
        id: 'string',
        'fields[appStoreVersionLocalizations]?': type(
          "'appPreviewSets' | 'appScreenshotSets' | 'appStoreVersion' | 'description' | 'keywords' | 'locale' | 'marketingUrl' | 'promotionalText' | 'supportUrl' | 'whatsNew'",
        ).array(),
        'limit?': 'number.integer <= 200',
      }),
    )
    .output(AppStoreVersionLocalizationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionsIdAppStoreVersionPhasedRelease: t.procedure
    .input(
      type({
        id: 'string',
        'fields[appStoreVersionPhasedReleases]?': type(
          "'appStoreVersion' | 'currentDayNumber' | 'phasedReleaseState' | 'startDate' | 'totalPauseDuration'",
        ).array(),
      }),
    )
    .output(AppStoreVersionPhasedReleaseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionsIdAppStoreVersionSubmission: t.procedure
    .input(
      type({
        id: 'string',
        'fields[appStoreVersions]?': type(
          type.enumerated(
            'ageRatingDeclaration',
            'app',
            'appStoreReviewDetail',
            'appStoreState',
            'appStoreVersionLocalizations',
            'appStoreVersionPhasedRelease',
            'appStoreVersionSubmission',
            'build',
            'copyright',
            'createdDate',
            'downloadable',
            'earliestReleaseDate',
            'idfaDeclaration',
            'platform',
            'releaseType',
            'routingAppCoverage',
            'usesIdfa',
            'versionString',
          ),
        ).array(),
        'fields[appStoreVersionSubmissions]?': "'appStoreVersion'[]",
        'include?': "'appStoreVersion'[]",
      }),
    )
    .output(AppStoreVersionSubmissionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionsIdBuild: t.procedure
    .input(
      type({
        id: 'string',
        'fields[builds]?': type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
      }),
    )
    .output(BuildResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionsIdIdfaDeclaration: t.procedure
    .input(
      type({
        id: 'string',
        'fields[idfaDeclarations]?': type(
          "'appStoreVersion' | 'attributesActionWithPreviousAd' | 'attributesAppInstallationToPreviousAd' | 'honorsLimitedAdTracking' | 'servesAds'",
        ).array(),
      }),
    )
    .output(IdfaDeclarationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionsIdRelationshipsBuild: t.procedure
    .input(type({ id: 'string' }))
    .output(AppStoreVersionBuildLinkageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AppStoreVersionsIdRelationshipsBuild: t.procedure
    .input(type({ id: 'string', data: type({ id: 'string', type: "'builds'" }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionsIdRoutingAppCoverage: t.procedure
    .input(
      type({
        id: 'string',
        'fields[routingAppCoverages]?': type(
          "'appStoreVersion' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
        ).array(),
      }),
    )
    .output(RoutingAppCoverageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Apps: t.procedure
    .input(
      type({
        'filter[appStoreVersions.appStoreState]?': type(
          type.enumerated(
            'DEVELOPER_REMOVED_FROM_SALE',
            'DEVELOPER_REJECTED',
            'IN_REVIEW',
            'INVALID_BINARY',
            'METADATA_REJECTED',
            'PENDING_APPLE_RELEASE',
            'PENDING_CONTRACT',
            'PENDING_DEVELOPER_RELEASE',
            'PREPARE_FOR_SUBMISSION',
            'PREORDER_READY_FOR_SALE',
            'PROCESSING_FOR_APP_STORE',
            'READY_FOR_SALE',
            'REJECTED',
            'REMOVED_FROM_SALE',
            'WAITING_FOR_EXPORT_COMPLIANCE',
            'WAITING_FOR_REVIEW',
            'REPLACED_WITH_NEW_VERSION',
          ),
        ).array(),
        'filter[appStoreVersions.platform]?': type("'IOS' | 'MAC_OS' | 'TV_OS'").array(),
        'filter[bundleId]?': 'string[]',
        'filter[name]?': 'string[]',
        'filter[sku]?': 'string[]',
        'filter[appStoreVersions]?': 'string[]',
        'filter[id]?': 'string[]',
        'exists[gameCenterEnabledVersions]?': 'string[]',
        'sort?': type("'bundleId' | '-bundleId' | 'name' | '-name' | 'sku' | '-sku'").array(),
        'fields[apps]?': type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
        'limit?': 'number.integer <= 200',
        'include?': type(
          "'appInfos' | 'appStoreVersions' | 'availableTerritories' | 'betaAppLocalizations' | 'betaAppReviewDetail' | 'betaGroups' | 'betaLicenseAgreement' | 'builds' | 'endUserLicenseAgreement' | 'gameCenterEnabledVersions' | 'inAppPurchases' | 'preOrder' | 'preReleaseVersions' | 'prices'",
        ).array(),
        'fields[betaGroups]?': type(
          "'app' | 'betaTesters' | 'builds' | 'createdDate' | 'feedbackEnabled' | 'isInternalGroup' | 'name' | 'publicLink' | 'publicLinkEnabled' | 'publicLinkId' | 'publicLinkLimit' | 'publicLinkLimitEnabled'",
        ).array(),
        'fields[perfPowerMetrics]?': type("'deviceType' | 'metricType' | 'platform'").array(),
        'fields[appInfos]?': type(
          "'ageRatingDeclaration' | 'app' | 'appInfoLocalizations' | 'appStoreAgeRating' | 'appStoreState' | 'brazilAgeRating' | 'kidsAgeBand' | 'primaryCategory' | 'primarySubcategoryOne' | 'primarySubcategoryTwo' | 'secondaryCategory' | 'secondarySubcategoryOne' | 'secondarySubcategoryTwo'",
        ).array(),
        'fields[appPreOrders]?': type("'app' | 'appReleaseDate' | 'preOrderAvailableDate'").array(),
        'fields[preReleaseVersions]?': type("'app' | 'builds' | 'platform' | 'version'").array(),
        'fields[appPrices]?': type("'app' | 'priceTier'").array(),
        'fields[inAppPurchases]?': type(
          "'apps' | 'inAppPurchaseType' | 'productId' | 'referenceName' | 'state'",
        ).array(),
        'fields[betaAppReviewDetails]?': type(
          "'app' | 'contactEmail' | 'contactFirstName' | 'contactLastName' | 'contactPhone' | 'demoAccountName' | 'demoAccountPassword' | 'demoAccountRequired' | 'notes'",
        ).array(),
        'fields[territories]?': "'currency'[]",
        'fields[gameCenterEnabledVersions]?': type(
          "'app' | 'compatibleVersions' | 'iconAsset' | 'platform' | 'versionString'",
        ).array(),
        'fields[appStoreVersions]?': type(
          type.enumerated(
            'ageRatingDeclaration',
            'app',
            'appStoreReviewDetail',
            'appStoreState',
            'appStoreVersionLocalizations',
            'appStoreVersionPhasedRelease',
            'appStoreVersionSubmission',
            'build',
            'copyright',
            'createdDate',
            'downloadable',
            'earliestReleaseDate',
            'idfaDeclaration',
            'platform',
            'releaseType',
            'routingAppCoverage',
            'usesIdfa',
            'versionString',
          ),
        ).array(),
        'fields[builds]?': type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
        'fields[betaAppLocalizations]?': type(
          "'app' | 'description' | 'feedbackEmail' | 'locale' | 'marketingUrl' | 'privacyPolicyUrl' | 'tvOsPrivacyPolicy'",
        ).array(),
        'fields[betaLicenseAgreements]?': type("'agreementText' | 'app'").array(),
        'fields[endUserLicenseAgreements]?': type(
          "'agreementText' | 'app' | 'territories'",
        ).array(),
        'limit[appInfos]?': 'number.integer <= 50',
        'limit[appStoreVersions]?': 'number.integer <= 50',
        'limit[availableTerritories]?': 'number.integer <= 50',
        'limit[betaAppLocalizations]?': 'number.integer <= 50',
        'limit[betaGroups]?': 'number.integer <= 50',
        'limit[builds]?': 'number.integer <= 50',
        'limit[gameCenterEnabledVersions]?': 'number.integer <= 50',
        'limit[inAppPurchases]?': 'number.integer <= 50',
        'limit[preReleaseVersions]?': 'number.integer <= 50',
        'limit[prices]?': 'number.integer <= 50',
      }),
    )
    .output(AppsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsId: t.procedure
    .input(
      type({
        id: 'string',
        'fields[apps]?': type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
        'include?': type(
          "'appInfos' | 'appStoreVersions' | 'availableTerritories' | 'betaAppLocalizations' | 'betaAppReviewDetail' | 'betaGroups' | 'betaLicenseAgreement' | 'builds' | 'endUserLicenseAgreement' | 'gameCenterEnabledVersions' | 'inAppPurchases' | 'preOrder' | 'preReleaseVersions' | 'prices'",
        ).array(),
        'fields[betaGroups]?': type(
          "'app' | 'betaTesters' | 'builds' | 'createdDate' | 'feedbackEnabled' | 'isInternalGroup' | 'name' | 'publicLink' | 'publicLinkEnabled' | 'publicLinkId' | 'publicLinkLimit' | 'publicLinkLimitEnabled'",
        ).array(),
        'fields[perfPowerMetrics]?': type("'deviceType' | 'metricType' | 'platform'").array(),
        'fields[appInfos]?': type(
          "'ageRatingDeclaration' | 'app' | 'appInfoLocalizations' | 'appStoreAgeRating' | 'appStoreState' | 'brazilAgeRating' | 'kidsAgeBand' | 'primaryCategory' | 'primarySubcategoryOne' | 'primarySubcategoryTwo' | 'secondaryCategory' | 'secondarySubcategoryOne' | 'secondarySubcategoryTwo'",
        ).array(),
        'fields[appPreOrders]?': type("'app' | 'appReleaseDate' | 'preOrderAvailableDate'").array(),
        'fields[preReleaseVersions]?': type("'app' | 'builds' | 'platform' | 'version'").array(),
        'fields[appPrices]?': type("'app' | 'priceTier'").array(),
        'fields[inAppPurchases]?': type(
          "'apps' | 'inAppPurchaseType' | 'productId' | 'referenceName' | 'state'",
        ).array(),
        'fields[betaAppReviewDetails]?': type(
          "'app' | 'contactEmail' | 'contactFirstName' | 'contactLastName' | 'contactPhone' | 'demoAccountName' | 'demoAccountPassword' | 'demoAccountRequired' | 'notes'",
        ).array(),
        'fields[territories]?': "'currency'[]",
        'fields[gameCenterEnabledVersions]?': type(
          "'app' | 'compatibleVersions' | 'iconAsset' | 'platform' | 'versionString'",
        ).array(),
        'fields[appStoreVersions]?': type(
          type.enumerated(
            'ageRatingDeclaration',
            'app',
            'appStoreReviewDetail',
            'appStoreState',
            'appStoreVersionLocalizations',
            'appStoreVersionPhasedRelease',
            'appStoreVersionSubmission',
            'build',
            'copyright',
            'createdDate',
            'downloadable',
            'earliestReleaseDate',
            'idfaDeclaration',
            'platform',
            'releaseType',
            'routingAppCoverage',
            'usesIdfa',
            'versionString',
          ),
        ).array(),
        'fields[builds]?': type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
        'fields[betaAppLocalizations]?': type(
          "'app' | 'description' | 'feedbackEmail' | 'locale' | 'marketingUrl' | 'privacyPolicyUrl' | 'tvOsPrivacyPolicy'",
        ).array(),
        'fields[betaLicenseAgreements]?': type("'agreementText' | 'app'").array(),
        'fields[endUserLicenseAgreements]?': type(
          "'agreementText' | 'app' | 'territories'",
        ).array(),
        'limit[appInfos]?': 'number.integer <= 50',
        'limit[appStoreVersions]?': 'number.integer <= 50',
        'limit[availableTerritories]?': 'number.integer <= 50',
        'limit[betaAppLocalizations]?': 'number.integer <= 50',
        'limit[betaGroups]?': 'number.integer <= 50',
        'limit[builds]?': 'number.integer <= 50',
        'limit[gameCenterEnabledVersions]?': 'number.integer <= 50',
        'limit[inAppPurchases]?': 'number.integer <= 50',
        'limit[preReleaseVersions]?': 'number.integer <= 50',
        'limit[prices]?': 'number.integer <= 50',
      }),
    )
    .output(AppResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AppsId: t.procedure
    .input(
      type({
        id: 'string',
        data: type({
          'attributes?': type({
            'availableInNewTerritories?': 'boolean',
            'bundleId?': 'string',
            'contentRightsDeclaration?':
              "'DOES_NOT_USE_THIRD_PARTY_CONTENT' | 'USES_THIRD_PARTY_CONTENT'",
            'primaryLocale?': 'string',
          }),
          id: 'string',
          'relationships?': type({
            'availableTerritories?': type({
              'data?': type(type({ id: 'string', type: "'territories'" })).array(),
            }),
            'prices?': type({ 'data?': type(type({ id: 'string', type: "'appPrices'" })).array() }),
          }),
          type: "'apps'",
        }),
      }),
    )
    .output(AppResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdAppInfos: t.procedure
    .input(
      type({
        id: 'string',
        'fields[ageRatingDeclarations]?': type(
          type.enumerated(
            'alcoholTobaccoOrDrugUseOrReferences',
            'contests',
            'gambling',
            'gamblingAndContests',
            'gamblingSimulated',
            'horrorOrFearThemes',
            'kidsAgeBand',
            'matureOrSuggestiveThemes',
            'medicalOrTreatmentInformation',
            'profanityOrCrudeHumor',
            'seventeenPlus',
            'sexualContentGraphicAndNudity',
            'sexualContentOrNudity',
            'unrestrictedWebAccess',
            'violenceCartoonOrFantasy',
            'violenceRealistic',
            'violenceRealisticProlongedGraphicOrSadistic',
          ),
        ).array(),
        'fields[appInfos]?': type(
          "'ageRatingDeclaration' | 'app' | 'appInfoLocalizations' | 'appStoreAgeRating' | 'appStoreState' | 'brazilAgeRating' | 'kidsAgeBand' | 'primaryCategory' | 'primarySubcategoryOne' | 'primarySubcategoryTwo' | 'secondaryCategory' | 'secondarySubcategoryOne' | 'secondarySubcategoryTwo'",
        ).array(),
        'fields[appCategories]?': type("'parent' | 'platforms' | 'subcategories'").array(),
        'fields[appInfoLocalizations]?': type(
          "'appInfo' | 'locale' | 'name' | 'privacyPolicyText' | 'privacyPolicyUrl' | 'subtitle'",
        ).array(),
        'fields[apps]?': type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
        'limit?': 'number.integer <= 200',
        'include?': type(
          "'app' | 'appInfoLocalizations' | 'primaryCategory' | 'primarySubcategoryOne' | 'primarySubcategoryTwo' | 'secondaryCategory' | 'secondarySubcategoryOne' | 'secondarySubcategoryTwo'",
        ).array(),
      }),
    )
    .output(AppInfosResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdAppStoreVersions: t.procedure
    .input(
      type({
        id: 'string',
        'filter[appStoreState]?': type(
          type.enumerated(
            'DEVELOPER_REMOVED_FROM_SALE',
            'DEVELOPER_REJECTED',
            'IN_REVIEW',
            'INVALID_BINARY',
            'METADATA_REJECTED',
            'PENDING_APPLE_RELEASE',
            'PENDING_CONTRACT',
            'PENDING_DEVELOPER_RELEASE',
            'PREPARE_FOR_SUBMISSION',
            'PREORDER_READY_FOR_SALE',
            'PROCESSING_FOR_APP_STORE',
            'READY_FOR_SALE',
            'REJECTED',
            'REMOVED_FROM_SALE',
            'WAITING_FOR_EXPORT_COMPLIANCE',
            'WAITING_FOR_REVIEW',
            'REPLACED_WITH_NEW_VERSION',
          ),
        ).array(),
        'filter[platform]?': type("'IOS' | 'MAC_OS' | 'TV_OS'").array(),
        'filter[versionString]?': 'string[]',
        'filter[id]?': 'string[]',
        'fields[idfaDeclarations]?': type(
          "'appStoreVersion' | 'attributesActionWithPreviousAd' | 'attributesAppInstallationToPreviousAd' | 'honorsLimitedAdTracking' | 'servesAds'",
        ).array(),
        'fields[appStoreVersionLocalizations]?': type(
          "'appPreviewSets' | 'appScreenshotSets' | 'appStoreVersion' | 'description' | 'keywords' | 'locale' | 'marketingUrl' | 'promotionalText' | 'supportUrl' | 'whatsNew'",
        ).array(),
        'fields[routingAppCoverages]?': type(
          "'appStoreVersion' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
        ).array(),
        'fields[appStoreVersionPhasedReleases]?': type(
          "'appStoreVersion' | 'currentDayNumber' | 'phasedReleaseState' | 'startDate' | 'totalPauseDuration'",
        ).array(),
        'fields[ageRatingDeclarations]?': type(
          "'alcoholTobaccoOrDrugUseOrReferences' | 'gamblingAndContests' | 'gamblingSimulated' | 'horrorOrFearThemes' | 'kidsAgeBand' | 'matureOrSuggestiveThemes' | 'medicalOrTreatmentInformation' | 'profanityOrCrudeHumor' | 'sexualContentGraphicAndNudity' | 'sexualContentOrNudity' | 'unrestrictedWebAccess' | 'violenceCartoonOrFantasy' | 'violenceRealistic' | 'violenceRealisticProlongedGraphicOrSadistic'",
        ).array(),
        'fields[appStoreReviewDetails]?': type(
          "'appStoreReviewAttachments' | 'appStoreVersion' | 'contactEmail' | 'contactFirstName' | 'contactLastName' | 'contactPhone' | 'demoAccountName' | 'demoAccountPassword' | 'demoAccountRequired' | 'notes'",
        ).array(),
        'fields[appStoreVersions]?': type(
          type.enumerated(
            'ageRatingDeclaration',
            'app',
            'appStoreReviewDetail',
            'appStoreState',
            'appStoreVersionLocalizations',
            'appStoreVersionPhasedRelease',
            'appStoreVersionSubmission',
            'build',
            'copyright',
            'createdDate',
            'downloadable',
            'earliestReleaseDate',
            'idfaDeclaration',
            'platform',
            'releaseType',
            'routingAppCoverage',
            'usesIdfa',
            'versionString',
          ),
        ).array(),
        'fields[builds]?': type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
        'fields[appStoreVersionSubmissions]?': "'appStoreVersion'[]",
        'fields[apps]?': type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
        'limit?': 'number.integer <= 200',
        'include?': type(
          "'ageRatingDeclaration' | 'app' | 'appStoreReviewDetail' | 'appStoreVersionLocalizations' | 'appStoreVersionPhasedRelease' | 'appStoreVersionSubmission' | 'build' | 'idfaDeclaration' | 'routingAppCoverage'",
        ).array(),
      }),
    )
    .output(AppStoreVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdAvailableTerritories: t.procedure
    .input(
      type({
        id: 'string',
        'fields[territories]?': "'currency'[]",
        'limit?': 'number.integer <= 200',
      }),
    )
    .output(TerritoriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdBetaAppLocalizations: t.procedure
    .input(
      type({
        id: 'string',
        'fields[betaAppLocalizations]?': type(
          "'app' | 'description' | 'feedbackEmail' | 'locale' | 'marketingUrl' | 'privacyPolicyUrl' | 'tvOsPrivacyPolicy'",
        ).array(),
        'limit?': 'number.integer <= 200',
      }),
    )
    .output(BetaAppLocalizationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdBetaAppReviewDetail: t.procedure
    .input(
      type({
        id: 'string',
        'fields[betaAppReviewDetails]?': type(
          "'app' | 'contactEmail' | 'contactFirstName' | 'contactLastName' | 'contactPhone' | 'demoAccountName' | 'demoAccountPassword' | 'demoAccountRequired' | 'notes'",
        ).array(),
      }),
    )
    .output(BetaAppReviewDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdBetaGroups: t.procedure
    .input(
      type({
        id: 'string',
        'fields[betaGroups]?': type(
          "'app' | 'betaTesters' | 'builds' | 'createdDate' | 'feedbackEnabled' | 'isInternalGroup' | 'name' | 'publicLink' | 'publicLinkEnabled' | 'publicLinkId' | 'publicLinkLimit' | 'publicLinkLimitEnabled'",
        ).array(),
        'limit?': 'number.integer <= 200',
      }),
    )
    .output(BetaGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdBetaLicenseAgreement: t.procedure
    .input(
      type({
        id: 'string',
        'fields[betaLicenseAgreements]?': type("'agreementText' | 'app'").array(),
      }),
    )
    .output(BetaLicenseAgreementResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdBuilds: t.procedure
    .input(
      type({
        id: 'string',
        'fields[builds]?': type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
        'limit?': 'number.integer <= 200',
      }),
    )
    .output(BuildsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdEndUserLicenseAgreement: t.procedure
    .input(
      type({
        id: 'string',
        'fields[endUserLicenseAgreements]?': type(
          "'agreementText' | 'app' | 'territories'",
        ).array(),
      }),
    )
    .output(EndUserLicenseAgreementResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdGameCenterEnabledVersions: t.procedure
    .input(
      type({
        id: 'string',
        'filter[platform]?': type("'IOS' | 'MAC_OS' | 'TV_OS'").array(),
        'filter[versionString]?': 'string[]',
        'filter[id]?': 'string[]',
        'sort?': type("'versionString' | '-versionString'").array(),
        'fields[gameCenterEnabledVersions]?': type(
          "'app' | 'compatibleVersions' | 'iconAsset' | 'platform' | 'versionString'",
        ).array(),
        'fields[apps]?': type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
        'limit?': 'number.integer <= 200',
        'include?': type("'app' | 'compatibleVersions'").array(),
      }),
    )
    .output(GameCenterEnabledVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdInAppPurchases: t.procedure
    .input(
      type({
        id: 'string',
        'filter[inAppPurchaseType]?': type(
          "'AUTOMATICALLY_RENEWABLE_SUBSCRIPTION' | 'NON_CONSUMABLE' | 'CONSUMABLE' | 'NON_RENEWING_SUBSCRIPTION' | 'FREE_SUBSCRIPTION'",
        ).array(),
        'filter[canBeSubmitted]?': 'string[]',
        'sort?': type(
          "'inAppPurchaseType' | '-inAppPurchaseType' | 'productId' | '-productId' | 'referenceName' | '-referenceName'",
        ).array(),
        'fields[inAppPurchases]?': type(
          "'apps' | 'inAppPurchaseType' | 'productId' | 'referenceName' | 'state'",
        ).array(),
        'fields[apps]?': type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
        'limit?': 'number.integer <= 200',
        'include?': "'apps'[]",
      }),
    )
    .output(InAppPurchasesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdPerfPowerMetrics: t.procedure
    .input(
      type({
        id: 'string',
        'filter[deviceType]?': 'string[]',
        'filter[metricType]?': type(
          "'DISK' | 'HANG' | 'BATTERY' | 'LAUNCH' | 'MEMORY' | 'ANIMATION' | 'TERMINATION'",
        ).array(),
        'filter[platform]?': "'IOS'[]",
      }),
    )
    .output(PerfPowerMetricsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdPreOrder: t.procedure
    .input(
      type({
        id: 'string',
        'fields[appPreOrders]?': type("'app' | 'appReleaseDate' | 'preOrderAvailableDate'").array(),
      }),
    )
    .output(AppPreOrderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdPreReleaseVersions: t.procedure
    .input(
      type({
        id: 'string',
        'fields[preReleaseVersions]?': type("'app' | 'builds' | 'platform' | 'version'").array(),
        'limit?': 'number.integer <= 200',
      }),
    )
    .output(PreReleaseVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdPrices: t.procedure
    .input(
      type({
        id: 'string',
        'fields[appPrices]?': type("'app' | 'priceTier'").array(),
        'fields[appPriceTiers]?': "'pricePoints'[]",
        'fields[apps]?': type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
        'limit?': 'number.integer <= 200',
        'include?': type("'app' | 'priceTier'").array(),
      }),
    )
    .output(AppPricesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppsIdRelationshipsBetaTesters: t.procedure
    .input(
      type({ id: 'string', data: type(type({ id: 'string', type: "'betaTesters'" })).array() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaAppLocalizations: t.procedure
    .input(
      type({
        'filter[locale]?': 'string[]',
        'filter[app]?': 'string[]',
        'fields[betaAppLocalizations]?': type(
          "'app' | 'description' | 'feedbackEmail' | 'locale' | 'marketingUrl' | 'privacyPolicyUrl' | 'tvOsPrivacyPolicy'",
        ).array(),
        'limit?': 'number.integer <= 200',
        'include?': "'app'[]",
        'fields[apps]?': type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      }),
    )
    .output(BetaAppLocalizationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BetaAppLocalizations: t.procedure
    .input(BetaAppLocalizationCreateRequestSchema)
    .output(BetaAppLocalizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaAppLocalizationsId: t.procedure
    .input(
      type({
        id: 'string',
        'fields[betaAppLocalizations]?': type(
          "'app' | 'description' | 'feedbackEmail' | 'locale' | 'marketingUrl' | 'privacyPolicyUrl' | 'tvOsPrivacyPolicy'",
        ).array(),
        'include?': "'app'[]",
        'fields[apps]?': type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      }),
    )
    .output(BetaAppLocalizationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BetaAppLocalizationsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1BetaAppLocalizationsId: t.procedure
    .input(
      type({
        id: 'string',
        data: type({
          'attributes?': type({
            'description?': 'string',
            'feedbackEmail?': 'string',
            'marketingUrl?': 'string',
            'privacyPolicyUrl?': 'string',
            'tvOsPrivacyPolicy?': 'string',
          }),
          id: 'string',
          type: "'betaAppLocalizations'",
        }),
      }),
    )
    .output(BetaAppLocalizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaAppLocalizationsIdApp: t.procedure
    .input(
      type({
        id: 'string',
        'fields[apps]?': type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      }),
    )
    .output(AppResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaAppReviewDetails: t.procedure
    .input(
      type({
        'filter[app]': 'string[]',
        'fields[betaAppReviewDetails]?': type(
          "'app' | 'contactEmail' | 'contactFirstName' | 'contactLastName' | 'contactPhone' | 'demoAccountName' | 'demoAccountPassword' | 'demoAccountRequired' | 'notes'",
        ).array(),
        'limit?': 'number.integer <= 200',
        'include?': "'app'[]",
        'fields[apps]?': type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      }),
    )
    .output(BetaAppReviewDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaAppReviewDetailsId: t.procedure
    .input(
      type({
        id: 'string',
        'fields[betaAppReviewDetails]?': type(
          "'app' | 'contactEmail' | 'contactFirstName' | 'contactLastName' | 'contactPhone' | 'demoAccountName' | 'demoAccountPassword' | 'demoAccountRequired' | 'notes'",
        ).array(),
        'include?': "'app'[]",
        'fields[apps]?': type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      }),
    )
    .output(BetaAppReviewDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1BetaAppReviewDetailsId: t.procedure
    .input(
      type({
        id: 'string',
        data: type({
          'attributes?': type({
            'contactEmail?': 'string',
            'contactFirstName?': 'string',
            'contactLastName?': 'string',
            'contactPhone?': 'string',
            'demoAccountName?': 'string',
            'demoAccountPassword?': 'string',
            'demoAccountRequired?': 'boolean',
            'notes?': 'string',
          }),
          id: 'string',
          type: "'betaAppReviewDetails'",
        }),
      }),
    )
    .output(BetaAppReviewDetailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaAppReviewDetailsIdApp: t.procedure
    .input(
      type({
        id: 'string',
        'fields[apps]?': type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      }),
    )
    .output(AppResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaAppReviewSubmissions: t.procedure
    .input(
      type({
        'filter[betaReviewState]?': type(
          "'WAITING_FOR_REVIEW' | 'IN_REVIEW' | 'REJECTED' | 'APPROVED'",
        ).array(),
        'filter[build]': 'string[]',
        'fields[betaAppReviewSubmissions]?': type("'betaReviewState' | 'build'").array(),
        'limit?': 'number.integer <= 200',
        'include?': "'build'[]",
        'fields[builds]?': type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
      }),
    )
    .output(BetaAppReviewSubmissionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BetaAppReviewSubmissions: t.procedure
    .input(BetaAppReviewSubmissionCreateRequestSchema)
    .output(BetaAppReviewSubmissionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaAppReviewSubmissionsId: t.procedure
    .input(
      type({
        id: 'string',
        'fields[betaAppReviewSubmissions]?': type("'betaReviewState' | 'build'").array(),
        'include?': "'build'[]",
        'fields[builds]?': type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
      }),
    )
    .output(BetaAppReviewSubmissionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaAppReviewSubmissionsIdBuild: t.procedure
    .input(
      type({
        id: 'string',
        'fields[builds]?': type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
      }),
    )
    .output(BuildResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaBuildLocalizations: t.procedure
    .input(
      type({
        'filter[locale]?': 'string[]',
        'filter[build]?': 'string[]',
        'fields[betaBuildLocalizations]?': type("'build' | 'locale' | 'whatsNew'").array(),
        'limit?': 'number.integer <= 200',
        'include?': "'build'[]",
        'fields[builds]?': type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
      }),
    )
    .output(BetaBuildLocalizationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BetaBuildLocalizations: t.procedure
    .input(BetaBuildLocalizationCreateRequestSchema)
    .output(BetaBuildLocalizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaBuildLocalizationsId: t.procedure
    .input(
      type({
        id: 'string',
        'fields[betaBuildLocalizations]?': type("'build' | 'locale' | 'whatsNew'").array(),
        'include?': "'build'[]",
        'fields[builds]?': type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
      }),
    )
    .output(BetaBuildLocalizationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BetaBuildLocalizationsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1BetaBuildLocalizationsId: t.procedure
    .input(
      type({
        id: 'string',
        data: type({
          'attributes?': type({ 'whatsNew?': 'string' }),
          id: 'string',
          type: "'betaBuildLocalizations'",
        }),
      }),
    )
    .output(BetaBuildLocalizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaBuildLocalizationsIdBuild: t.procedure
    .input(
      type({
        id: 'string',
        'fields[builds]?': type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
      }),
    )
    .output(BuildResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaGroups: t.procedure
    .input(
      type({
        'filter[isInternalGroup]?': 'string[]',
        'filter[name]?': 'string[]',
        'filter[publicLink]?': 'string[]',
        'filter[publicLinkEnabled]?': 'string[]',
        'filter[publicLinkLimitEnabled]?': 'string[]',
        'filter[app]?': 'string[]',
        'filter[builds]?': 'string[]',
        'filter[id]?': 'string[]',
        'sort?': type(
          "'createdDate' | '-createdDate' | 'name' | '-name' | 'publicLinkEnabled' | '-publicLinkEnabled' | 'publicLinkLimit' | '-publicLinkLimit'",
        ).array(),
        'fields[betaGroups]?': type(
          "'app' | 'betaTesters' | 'builds' | 'createdDate' | 'feedbackEnabled' | 'isInternalGroup' | 'name' | 'publicLink' | 'publicLinkEnabled' | 'publicLinkId' | 'publicLinkLimit' | 'publicLinkLimitEnabled'",
        ).array(),
        'limit?': 'number.integer <= 200',
        'include?': type("'app' | 'betaTesters' | 'builds'").array(),
        'fields[builds]?': type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
        'fields[betaTesters]?': type(
          "'apps' | 'betaGroups' | 'builds' | 'email' | 'firstName' | 'inviteType' | 'lastName'",
        ).array(),
        'fields[apps]?': type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
        'limit[betaTesters]?': 'number.integer <= 50',
        'limit[builds]?': 'number.integer <= 1000',
      }),
    )
    .output(BetaGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BetaGroups: t.procedure
    .input(BetaGroupCreateRequestSchema)
    .output(BetaGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaGroupsId: t.procedure
    .input(
      type({
        id: 'string',
        'fields[betaGroups]?': type(
          "'app' | 'betaTesters' | 'builds' | 'createdDate' | 'feedbackEnabled' | 'isInternalGroup' | 'name' | 'publicLink' | 'publicLinkEnabled' | 'publicLinkId' | 'publicLinkLimit' | 'publicLinkLimitEnabled'",
        ).array(),
        'include?': type("'app' | 'betaTesters' | 'builds'").array(),
        'fields[builds]?': type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
        'fields[betaTesters]?': type(
          "'apps' | 'betaGroups' | 'builds' | 'email' | 'firstName' | 'inviteType' | 'lastName'",
        ).array(),
        'fields[apps]?': type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
        'limit[betaTesters]?': 'number.integer <= 50',
        'limit[builds]?': 'number.integer <= 1000',
      }),
    )
    .output(BetaGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BetaGroupsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1BetaGroupsId: t.procedure
    .input(
      type({
        id: 'string',
        data: type({
          'attributes?': type({
            'feedbackEnabled?': 'boolean',
            'name?': 'string',
            'publicLinkEnabled?': 'boolean',
            'publicLinkLimit?': 'number.integer',
            'publicLinkLimitEnabled?': 'boolean',
          }),
          id: 'string',
          type: "'betaGroups'",
        }),
      }),
    )
    .output(BetaGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaGroupsIdApp: t.procedure
    .input(
      type({
        id: 'string',
        'fields[apps]?': type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      }),
    )
    .output(AppResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaGroupsIdBetaTesters: t.procedure
    .input(
      type({
        id: 'string',
        'fields[betaTesters]?': type(
          "'apps' | 'betaGroups' | 'builds' | 'email' | 'firstName' | 'inviteType' | 'lastName'",
        ).array(),
        'limit?': 'number.integer <= 200',
      }),
    )
    .output(BetaTestersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaGroupsIdBuilds: t.procedure
    .input(
      type({
        id: 'string',
        'fields[builds]?': type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
        'limit?': 'number.integer <= 200',
      }),
    )
    .output(BuildsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaGroupsIdRelationshipsBetaTesters: t.procedure
    .input(type({ id: 'string', 'limit?': 'number.integer <= 200' }))
    .output(BetaGroupBetaTestersLinkagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BetaGroupsIdRelationshipsBetaTesters: t.procedure
    .input(
      type({ id: 'string', data: type(type({ id: 'string', type: "'betaTesters'" })).array() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BetaGroupsIdRelationshipsBetaTesters: t.procedure
    .input(
      type({ id: 'string', data: type(type({ id: 'string', type: "'betaTesters'" })).array() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaGroupsIdRelationshipsBuilds: t.procedure
    .input(type({ id: 'string', 'limit?': 'number.integer <= 200' }))
    .output(BetaGroupBuildsLinkagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BetaGroupsIdRelationshipsBuilds: t.procedure
    .input(type({ id: 'string', data: type(type({ id: 'string', type: "'builds'" })).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BetaGroupsIdRelationshipsBuilds: t.procedure
    .input(type({ id: 'string', data: type(type({ id: 'string', type: "'builds'" })).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaLicenseAgreements: t.procedure
    .input(
      type({
        'filter[app]?': 'string[]',
        'fields[betaLicenseAgreements]?': type("'agreementText' | 'app'").array(),
        'limit?': 'number.integer <= 200',
        'include?': "'app'[]",
        'fields[apps]?': type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      }),
    )
    .output(BetaLicenseAgreementsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaLicenseAgreementsId: t.procedure
    .input(
      type({
        id: 'string',
        'fields[betaLicenseAgreements]?': type("'agreementText' | 'app'").array(),
        'include?': "'app'[]",
        'fields[apps]?': type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      }),
    )
    .output(BetaLicenseAgreementResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1BetaLicenseAgreementsId: t.procedure
    .input(
      type({
        id: 'string',
        data: type({
          'attributes?': type({ 'agreementText?': 'string' }),
          id: 'string',
          type: "'betaLicenseAgreements'",
        }),
      }),
    )
    .output(BetaLicenseAgreementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaLicenseAgreementsIdApp: t.procedure
    .input(
      type({
        id: 'string',
        'fields[apps]?': type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      }),
    )
    .output(AppResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BetaTesterInvitations: t.procedure
    .input(BetaTesterInvitationCreateRequestSchema)
    .output(BetaTesterInvitationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaTesters: t.procedure
    .input(
      type({
        'filter[email]?': 'string[]',
        'filter[firstName]?': 'string[]',
        'filter[inviteType]?': type("'EMAIL' | 'PUBLIC_LINK'").array(),
        'filter[lastName]?': 'string[]',
        'filter[apps]?': 'string[]',
        'filter[betaGroups]?': 'string[]',
        'filter[builds]?': 'string[]',
        'sort?': type(
          "'email' | '-email' | 'firstName' | '-firstName' | 'inviteType' | '-inviteType' | 'lastName' | '-lastName'",
        ).array(),
        'fields[betaTesters]?': type(
          "'apps' | 'betaGroups' | 'builds' | 'email' | 'firstName' | 'inviteType' | 'lastName'",
        ).array(),
        'limit?': 'number.integer <= 200',
        'include?': type("'apps' | 'betaGroups' | 'builds'").array(),
        'fields[betaGroups]?': type(
          "'app' | 'betaTesters' | 'builds' | 'createdDate' | 'feedbackEnabled' | 'isInternalGroup' | 'name' | 'publicLink' | 'publicLinkEnabled' | 'publicLinkId' | 'publicLinkLimit' | 'publicLinkLimitEnabled'",
        ).array(),
        'fields[builds]?': type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
        'fields[apps]?': type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
        'limit[apps]?': 'number.integer <= 50',
        'limit[betaGroups]?': 'number.integer <= 50',
        'limit[builds]?': 'number.integer <= 50',
      }),
    )
    .output(BetaTestersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BetaTesters: t.procedure
    .input(BetaTesterCreateRequestSchema)
    .output(BetaTesterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaTestersId: t.procedure
    .input(
      type({
        id: 'string',
        'fields[betaTesters]?': type(
          "'apps' | 'betaGroups' | 'builds' | 'email' | 'firstName' | 'inviteType' | 'lastName'",
        ).array(),
        'include?': type("'apps' | 'betaGroups' | 'builds'").array(),
        'fields[betaGroups]?': type(
          "'app' | 'betaTesters' | 'builds' | 'createdDate' | 'feedbackEnabled' | 'isInternalGroup' | 'name' | 'publicLink' | 'publicLinkEnabled' | 'publicLinkId' | 'publicLinkLimit' | 'publicLinkLimitEnabled'",
        ).array(),
        'fields[builds]?': type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
        'fields[apps]?': type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
        'limit[apps]?': 'number.integer <= 50',
        'limit[betaGroups]?': 'number.integer <= 50',
        'limit[builds]?': 'number.integer <= 50',
      }),
    )
    .output(BetaTesterResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BetaTestersId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1BetaTestersIdApps: t.procedure
    .input(
      type({
        id: 'string',
        'fields[apps]?': type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
        'limit?': 'number.integer <= 200',
      }),
    )
    .output(AppsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaTestersIdBetaGroups: t.procedure
    .input(
      type({
        id: 'string',
        'fields[betaGroups]?': type(
          "'app' | 'betaTesters' | 'builds' | 'createdDate' | 'feedbackEnabled' | 'isInternalGroup' | 'name' | 'publicLink' | 'publicLinkEnabled' | 'publicLinkId' | 'publicLinkLimit' | 'publicLinkLimitEnabled'",
        ).array(),
        'limit?': 'number.integer <= 200',
      }),
    )
    .output(BetaGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaTestersIdBuilds: t.procedure
    .input(
      type({
        id: 'string',
        'fields[builds]?': type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
        'limit?': 'number.integer <= 200',
      }),
    )
    .output(BuildsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaTestersIdRelationshipsApps: t.procedure
    .input(type({ id: 'string', 'limit?': 'number.integer <= 200' }))
    .output(BetaTesterAppsLinkagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BetaTestersIdRelationshipsApps: t.procedure
    .input(type({ id: 'string', data: type(type({ id: 'string', type: "'apps'" })).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaTestersIdRelationshipsBetaGroups: t.procedure
    .input(type({ id: 'string', 'limit?': 'number.integer <= 200' }))
    .output(BetaTesterBetaGroupsLinkagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BetaTestersIdRelationshipsBetaGroups: t.procedure
    .input(type({ id: 'string', data: type(type({ id: 'string', type: "'betaGroups'" })).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BetaTestersIdRelationshipsBetaGroups: t.procedure
    .input(type({ id: 'string', data: type(type({ id: 'string', type: "'betaGroups'" })).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaTestersIdRelationshipsBuilds: t.procedure
    .input(type({ id: 'string', 'limit?': 'number.integer <= 200' }))
    .output(BetaTesterBuildsLinkagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BetaTestersIdRelationshipsBuilds: t.procedure
    .input(type({ id: 'string', data: type(type({ id: 'string', type: "'builds'" })).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BetaTestersIdRelationshipsBuilds: t.procedure
    .input(type({ id: 'string', data: type(type({ id: 'string', type: "'builds'" })).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildBetaDetails: t.procedure
    .input(
      type({
        'filter[build]?': 'string[]',
        'filter[id]?': 'string[]',
        'fields[buildBetaDetails]?': type(
          "'autoNotifyEnabled' | 'build' | 'externalBuildState' | 'internalBuildState'",
        ).array(),
        'limit?': 'number.integer <= 200',
        'include?': "'build'[]",
        'fields[builds]?': type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
      }),
    )
    .output(BuildBetaDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildBetaDetailsId: t.procedure
    .input(
      type({
        id: 'string',
        'fields[buildBetaDetails]?': type(
          "'autoNotifyEnabled' | 'build' | 'externalBuildState' | 'internalBuildState'",
        ).array(),
        'include?': "'build'[]",
        'fields[builds]?': type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
      }),
    )
    .output(BuildBetaDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1BuildBetaDetailsId: t.procedure
    .input(
      type({
        id: 'string',
        data: type({
          'attributes?': type({ 'autoNotifyEnabled?': 'boolean' }),
          id: 'string',
          type: "'buildBetaDetails'",
        }),
      }),
    )
    .output(BuildBetaDetailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildBetaDetailsIdBuild: t.procedure
    .input(
      type({
        id: 'string',
        'fields[builds]?': type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
      }),
    )
    .output(BuildResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BuildBetaNotifications: t.procedure
    .input(BuildBetaNotificationCreateRequestSchema)
    .output(BuildBetaNotificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Builds: t.procedure
    .input(
      type({
        'filter[betaAppReviewSubmission.betaReviewState]?': type(
          "'WAITING_FOR_REVIEW' | 'IN_REVIEW' | 'REJECTED' | 'APPROVED'",
        ).array(),
        'filter[expired]?': 'string[]',
        'filter[preReleaseVersion.platform]?': type("'IOS' | 'MAC_OS' | 'TV_OS'").array(),
        'filter[preReleaseVersion.version]?': 'string[]',
        'filter[processingState]?': type("'PROCESSING' | 'FAILED' | 'INVALID' | 'VALID'").array(),
        'filter[usesNonExemptEncryption]?': 'string[]',
        'filter[version]?': 'string[]',
        'filter[app]?': 'string[]',
        'filter[appStoreVersion]?': 'string[]',
        'filter[betaGroups]?': 'string[]',
        'filter[preReleaseVersion]?': 'string[]',
        'filter[id]?': 'string[]',
        'sort?': type(
          "'preReleaseVersion' | '-preReleaseVersion' | 'uploadedDate' | '-uploadedDate' | 'version' | '-version'",
        ).array(),
        'fields[builds]?': type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
        'limit?': 'number.integer <= 200',
        'include?': type(
          "'app' | 'appEncryptionDeclaration' | 'appStoreVersion' | 'betaAppReviewSubmission' | 'betaBuildLocalizations' | 'buildBetaDetail' | 'icons' | 'individualTesters' | 'preReleaseVersion'",
        ).array(),
        'fields[appEncryptionDeclarations]?': type(
          "'app' | 'appEncryptionDeclarationState' | 'availableOnFrenchStore' | 'builds' | 'codeValue' | 'containsProprietaryCryptography' | 'containsThirdPartyCryptography' | 'documentName' | 'documentType' | 'documentUrl' | 'exempt' | 'platform' | 'uploadedDate' | 'usesEncryption'",
        ).array(),
        'fields[betaAppReviewSubmissions]?': type("'betaReviewState' | 'build'").array(),
        'fields[buildBetaDetails]?': type(
          "'autoNotifyEnabled' | 'build' | 'externalBuildState' | 'internalBuildState'",
        ).array(),
        'fields[buildIcons]?': type("'iconAsset' | 'iconType'").array(),
        'fields[perfPowerMetrics]?': type("'deviceType' | 'metricType' | 'platform'").array(),
        'fields[preReleaseVersions]?': type("'app' | 'builds' | 'platform' | 'version'").array(),
        'fields[appStoreVersions]?': type(
          type.enumerated(
            'ageRatingDeclaration',
            'app',
            'appStoreReviewDetail',
            'appStoreState',
            'appStoreVersionLocalizations',
            'appStoreVersionPhasedRelease',
            'appStoreVersionSubmission',
            'build',
            'copyright',
            'createdDate',
            'downloadable',
            'earliestReleaseDate',
            'idfaDeclaration',
            'platform',
            'releaseType',
            'routingAppCoverage',
            'usesIdfa',
            'versionString',
          ),
        ).array(),
        'fields[diagnosticSignatures]?': type(
          "'diagnosticType' | 'logs' | 'signature' | 'weight'",
        ).array(),
        'fields[betaTesters]?': type(
          "'apps' | 'betaGroups' | 'builds' | 'email' | 'firstName' | 'inviteType' | 'lastName'",
        ).array(),
        'fields[betaBuildLocalizations]?': type("'build' | 'locale' | 'whatsNew'").array(),
        'fields[apps]?': type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
        'limit[betaBuildLocalizations]?': 'number.integer <= 50',
        'limit[icons]?': 'number.integer <= 50',
        'limit[individualTesters]?': 'number.integer <= 50',
      }),
    )
    .output(BuildsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsId: t.procedure
    .input(
      type({
        id: 'string',
        'fields[builds]?': type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
        'include?': type(
          "'app' | 'appEncryptionDeclaration' | 'appStoreVersion' | 'betaAppReviewSubmission' | 'betaBuildLocalizations' | 'buildBetaDetail' | 'icons' | 'individualTesters' | 'preReleaseVersion'",
        ).array(),
        'fields[appEncryptionDeclarations]?': type(
          "'app' | 'appEncryptionDeclarationState' | 'availableOnFrenchStore' | 'builds' | 'codeValue' | 'containsProprietaryCryptography' | 'containsThirdPartyCryptography' | 'documentName' | 'documentType' | 'documentUrl' | 'exempt' | 'platform' | 'uploadedDate' | 'usesEncryption'",
        ).array(),
        'fields[betaAppReviewSubmissions]?': type("'betaReviewState' | 'build'").array(),
        'fields[buildBetaDetails]?': type(
          "'autoNotifyEnabled' | 'build' | 'externalBuildState' | 'internalBuildState'",
        ).array(),
        'fields[buildIcons]?': type("'iconAsset' | 'iconType'").array(),
        'fields[perfPowerMetrics]?': type("'deviceType' | 'metricType' | 'platform'").array(),
        'fields[preReleaseVersions]?': type("'app' | 'builds' | 'platform' | 'version'").array(),
        'fields[appStoreVersions]?': type(
          type.enumerated(
            'ageRatingDeclaration',
            'app',
            'appStoreReviewDetail',
            'appStoreState',
            'appStoreVersionLocalizations',
            'appStoreVersionPhasedRelease',
            'appStoreVersionSubmission',
            'build',
            'copyright',
            'createdDate',
            'downloadable',
            'earliestReleaseDate',
            'idfaDeclaration',
            'platform',
            'releaseType',
            'routingAppCoverage',
            'usesIdfa',
            'versionString',
          ),
        ).array(),
        'fields[diagnosticSignatures]?': type(
          "'diagnosticType' | 'logs' | 'signature' | 'weight'",
        ).array(),
        'fields[betaTesters]?': type(
          "'apps' | 'betaGroups' | 'builds' | 'email' | 'firstName' | 'inviteType' | 'lastName'",
        ).array(),
        'fields[betaBuildLocalizations]?': type("'build' | 'locale' | 'whatsNew'").array(),
        'fields[apps]?': type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
        'limit[betaBuildLocalizations]?': 'number.integer <= 50',
        'limit[icons]?': 'number.integer <= 50',
        'limit[individualTesters]?': 'number.integer <= 50',
      }),
    )
    .output(BuildResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1BuildsId: t.procedure
    .input(
      type({
        id: 'string',
        data: type({
          'attributes?': type({ 'expired?': 'boolean', 'usesNonExemptEncryption?': 'boolean' }),
          id: 'string',
          'relationships?': type({
            'appEncryptionDeclaration?': type({
              'data?': type({ id: 'string', type: "'appEncryptionDeclarations'" }),
            }),
          }),
          type: "'builds'",
        }),
      }),
    )
    .output(BuildResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdApp: t.procedure
    .input(
      type({
        id: 'string',
        'fields[apps]?': type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      }),
    )
    .output(AppResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdAppEncryptionDeclaration: t.procedure
    .input(
      type({
        id: 'string',
        'fields[appEncryptionDeclarations]?': type(
          "'app' | 'appEncryptionDeclarationState' | 'availableOnFrenchStore' | 'builds' | 'codeValue' | 'containsProprietaryCryptography' | 'containsThirdPartyCryptography' | 'documentName' | 'documentType' | 'documentUrl' | 'exempt' | 'platform' | 'uploadedDate' | 'usesEncryption'",
        ).array(),
      }),
    )
    .output(AppEncryptionDeclarationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdAppStoreVersion: t.procedure
    .input(
      type({
        id: 'string',
        'fields[appStoreVersions]?': type(
          type.enumerated(
            'ageRatingDeclaration',
            'app',
            'appStoreReviewDetail',
            'appStoreState',
            'appStoreVersionLocalizations',
            'appStoreVersionPhasedRelease',
            'appStoreVersionSubmission',
            'build',
            'copyright',
            'createdDate',
            'downloadable',
            'earliestReleaseDate',
            'idfaDeclaration',
            'platform',
            'releaseType',
            'routingAppCoverage',
            'usesIdfa',
            'versionString',
          ),
        ).array(),
      }),
    )
    .output(AppStoreVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdBetaAppReviewSubmission: t.procedure
    .input(
      type({
        id: 'string',
        'fields[betaAppReviewSubmissions]?': type("'betaReviewState' | 'build'").array(),
      }),
    )
    .output(BetaAppReviewSubmissionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdBetaBuildLocalizations: t.procedure
    .input(
      type({
        id: 'string',
        'fields[betaBuildLocalizations]?': type("'build' | 'locale' | 'whatsNew'").array(),
        'limit?': 'number.integer <= 200',
      }),
    )
    .output(BetaBuildLocalizationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdBuildBetaDetail: t.procedure
    .input(
      type({
        id: 'string',
        'fields[buildBetaDetails]?': type(
          "'autoNotifyEnabled' | 'build' | 'externalBuildState' | 'internalBuildState'",
        ).array(),
      }),
    )
    .output(BuildBetaDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdDiagnosticSignatures: t.procedure
    .input(
      type({
        id: 'string',
        'filter[diagnosticType]?': "'DISK_WRITES'[]",
        'fields[diagnosticSignatures]?': type(
          "'diagnosticType' | 'logs' | 'signature' | 'weight'",
        ).array(),
        'limit?': 'number.integer <= 200',
      }),
    )
    .output(DiagnosticSignaturesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdIcons: t.procedure
    .input(
      type({
        id: 'string',
        'fields[buildIcons]?': type("'iconAsset' | 'iconType'").array(),
        'limit?': 'number.integer <= 200',
      }),
    )
    .output(BuildIconsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdIndividualTesters: t.procedure
    .input(
      type({
        id: 'string',
        'fields[betaTesters]?': type(
          "'apps' | 'betaGroups' | 'builds' | 'email' | 'firstName' | 'inviteType' | 'lastName'",
        ).array(),
        'limit?': 'number.integer <= 200',
      }),
    )
    .output(BetaTestersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdPerfPowerMetrics: t.procedure
    .input(
      type({
        id: 'string',
        'filter[deviceType]?': 'string[]',
        'filter[metricType]?': type(
          "'DISK' | 'HANG' | 'BATTERY' | 'LAUNCH' | 'MEMORY' | 'ANIMATION' | 'TERMINATION'",
        ).array(),
        'filter[platform]?': "'IOS'[]",
      }),
    )
    .output(PerfPowerMetricsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdPreReleaseVersion: t.procedure
    .input(
      type({
        id: 'string',
        'fields[preReleaseVersions]?': type("'app' | 'builds' | 'platform' | 'version'").array(),
      }),
    )
    .output(PrereleaseVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdRelationshipsAppEncryptionDeclaration: t.procedure
    .input(type({ id: 'string' }))
    .output(BuildAppEncryptionDeclarationLinkageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1BuildsIdRelationshipsAppEncryptionDeclaration: t.procedure
    .input(
      type({ id: 'string', data: type({ id: 'string', type: "'appEncryptionDeclarations'" }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BuildsIdRelationshipsBetaGroups: t.procedure
    .input(type({ id: 'string', data: type(type({ id: 'string', type: "'betaGroups'" })).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BuildsIdRelationshipsBetaGroups: t.procedure
    .input(type({ id: 'string', data: type(type({ id: 'string', type: "'betaGroups'" })).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdRelationshipsIndividualTesters: t.procedure
    .input(type({ id: 'string', 'limit?': 'number.integer <= 200' }))
    .output(BuildIndividualTestersLinkagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BuildsIdRelationshipsIndividualTesters: t.procedure
    .input(
      type({ id: 'string', data: type(type({ id: 'string', type: "'betaTesters'" })).array() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BuildsIdRelationshipsIndividualTesters: t.procedure
    .input(
      type({ id: 'string', data: type(type({ id: 'string', type: "'betaTesters'" })).array() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BundleIdCapabilities: t.procedure
    .input(BundleIdCapabilityCreateRequestSchema)
    .output(BundleIdCapabilityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BundleIdCapabilitiesId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1BundleIdCapabilitiesId: t.procedure
    .input(
      type({
        id: 'string',
        data: type({
          'attributes?': type({
            'capabilityType?': CapabilityTypeSchema,
            'settings?': type(CapabilitySettingSchema).array(),
          }),
          id: 'string',
          type: "'bundleIdCapabilities'",
        }),
      }),
    )
    .output(BundleIdCapabilityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BundleIds: t.procedure
    .input(
      type({
        'filter[identifier]?': 'string[]',
        'filter[name]?': 'string[]',
        'filter[platform]?': type("'IOS' | 'MAC_OS'").array(),
        'filter[seedId]?': 'string[]',
        'filter[id]?': 'string[]',
        'sort?': type(
          "'id' | '-id' | 'identifier' | '-identifier' | 'name' | '-name' | 'platform' | '-platform' | 'seedId' | '-seedId'",
        ).array(),
        'fields[bundleIds]?': type(
          "'app' | 'bundleIdCapabilities' | 'identifier' | 'name' | 'platform' | 'profiles' | 'seedId'",
        ).array(),
        'limit?': 'number.integer <= 200',
        'include?': type("'app' | 'bundleIdCapabilities' | 'profiles'").array(),
        'fields[bundleIdCapabilities]?': type("'bundleId' | 'capabilityType' | 'settings'").array(),
        'fields[profiles]?': type(
          "'bundleId' | 'certificates' | 'createdDate' | 'devices' | 'expirationDate' | 'name' | 'platform' | 'profileContent' | 'profileState' | 'profileType' | 'uuid'",
        ).array(),
        'fields[apps]?': type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
        'limit[bundleIdCapabilities]?': 'number.integer <= 50',
        'limit[profiles]?': 'number.integer <= 50',
      }),
    )
    .output(BundleIdsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BundleIds: t.procedure
    .input(BundleIdCreateRequestSchema)
    .output(BundleIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BundleIdsId: t.procedure
    .input(
      type({
        id: 'string',
        'fields[bundleIds]?': type(
          "'app' | 'bundleIdCapabilities' | 'identifier' | 'name' | 'platform' | 'profiles' | 'seedId'",
        ).array(),
        'include?': type("'app' | 'bundleIdCapabilities' | 'profiles'").array(),
        'fields[bundleIdCapabilities]?': type("'bundleId' | 'capabilityType' | 'settings'").array(),
        'fields[profiles]?': type(
          "'bundleId' | 'certificates' | 'createdDate' | 'devices' | 'expirationDate' | 'name' | 'platform' | 'profileContent' | 'profileState' | 'profileType' | 'uuid'",
        ).array(),
        'fields[apps]?': type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
        'limit[bundleIdCapabilities]?': 'number.integer <= 50',
        'limit[profiles]?': 'number.integer <= 50',
      }),
    )
    .output(BundleIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BundleIdsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1BundleIdsId: t.procedure
    .input(
      type({
        id: 'string',
        data: type({
          'attributes?': type({ 'name?': 'string' }),
          id: 'string',
          type: "'bundleIds'",
        }),
      }),
    )
    .output(BundleIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BundleIdsIdApp: t.procedure
    .input(
      type({
        id: 'string',
        'fields[apps]?': type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      }),
    )
    .output(AppResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BundleIdsIdBundleIdCapabilities: t.procedure
    .input(
      type({
        id: 'string',
        'fields[bundleIdCapabilities]?': type("'bundleId' | 'capabilityType' | 'settings'").array(),
        'limit?': 'number.integer <= 200',
      }),
    )
    .output(BundleIdCapabilitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BundleIdsIdProfiles: t.procedure
    .input(
      type({
        id: 'string',
        'fields[profiles]?': type(
          "'bundleId' | 'certificates' | 'createdDate' | 'devices' | 'expirationDate' | 'name' | 'platform' | 'profileContent' | 'profileState' | 'profileType' | 'uuid'",
        ).array(),
        'limit?': 'number.integer <= 200',
      }),
    )
    .output(ProfilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Certificates: t.procedure
    .input(
      type({
        'filter[certificateType]?': type(
          "'IOS_DEVELOPMENT' | 'IOS_DISTRIBUTION' | 'MAC_APP_DISTRIBUTION' | 'MAC_INSTALLER_DISTRIBUTION' | 'MAC_APP_DEVELOPMENT' | 'DEVELOPER_ID_KEXT' | 'DEVELOPER_ID_APPLICATION' | 'DEVELOPMENT' | 'DISTRIBUTION'",
        ).array(),
        'filter[displayName]?': 'string[]',
        'filter[serialNumber]?': 'string[]',
        'filter[id]?': 'string[]',
        'sort?': type(
          "'certificateType' | '-certificateType' | 'displayName' | '-displayName' | 'id' | '-id' | 'serialNumber' | '-serialNumber'",
        ).array(),
        'fields[certificates]?': type(
          "'certificateContent' | 'certificateType' | 'csrContent' | 'displayName' | 'expirationDate' | 'name' | 'platform' | 'serialNumber'",
        ).array(),
        'limit?': 'number.integer <= 200',
      }),
    )
    .output(CertificatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Certificates: t.procedure
    .input(CertificateCreateRequestSchema)
    .output(CertificateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CertificatesId: t.procedure
    .input(
      type({
        id: 'string',
        'fields[certificates]?': type(
          "'certificateContent' | 'certificateType' | 'csrContent' | 'displayName' | 'expirationDate' | 'name' | 'platform' | 'serialNumber'",
        ).array(),
      }),
    )
    .output(CertificateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CertificatesId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Devices: t.procedure
    .input(
      type({
        'filter[name]?': 'string[]',
        'filter[platform]?': type("'IOS' | 'MAC_OS'").array(),
        'filter[status]?': type("'ENABLED' | 'DISABLED'").array(),
        'filter[udid]?': 'string[]',
        'filter[id]?': 'string[]',
        'sort?': type(
          "'id' | '-id' | 'name' | '-name' | 'platform' | '-platform' | 'status' | '-status' | 'udid' | '-udid'",
        ).array(),
        'fields[devices]?': type(
          "'addedDate' | 'deviceClass' | 'model' | 'name' | 'platform' | 'status' | 'udid'",
        ).array(),
        'limit?': 'number.integer <= 200',
      }),
    )
    .output(DevicesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Devices: t.procedure
    .input(DeviceCreateRequestSchema)
    .output(DeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DevicesId: t.procedure
    .input(
      type({
        id: 'string',
        'fields[devices]?': type(
          "'addedDate' | 'deviceClass' | 'model' | 'name' | 'platform' | 'status' | 'udid'",
        ).array(),
      }),
    )
    .output(DeviceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1DevicesId: t.procedure
    .input(
      type({
        id: 'string',
        data: type({
          'attributes?': type({ 'name?': 'string', 'status?': "'ENABLED' | 'DISABLED'" }),
          id: 'string',
          type: "'devices'",
        }),
      }),
    )
    .output(DeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DiagnosticSignaturesIdLogs: t.procedure
    .input(type({ id: 'string', 'limit?': 'number.integer <= 200' }))
    .output(DiagnosticLogsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EndUserLicenseAgreements: t.procedure
    .input(EndUserLicenseAgreementCreateRequestSchema)
    .output(EndUserLicenseAgreementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EndUserLicenseAgreementsId: t.procedure
    .input(
      type({
        id: 'string',
        'fields[endUserLicenseAgreements]?': type(
          "'agreementText' | 'app' | 'territories'",
        ).array(),
        'include?': type("'app' | 'territories'").array(),
        'fields[territories]?': "'currency'[]",
        'limit[territories]?': 'number.integer <= 50',
      }),
    )
    .output(EndUserLicenseAgreementResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1EndUserLicenseAgreementsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1EndUserLicenseAgreementsId: t.procedure
    .input(
      type({
        id: 'string',
        data: type({
          'attributes?': type({ 'agreementText?': 'string' }),
          id: 'string',
          'relationships?': type({
            'territories?': type({
              'data?': type(type({ id: 'string', type: "'territories'" })).array(),
            }),
          }),
          type: "'endUserLicenseAgreements'",
        }),
      }),
    )
    .output(EndUserLicenseAgreementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EndUserLicenseAgreementsIdTerritories: t.procedure
    .input(
      type({
        id: 'string',
        'fields[territories]?': "'currency'[]",
        'limit?': 'number.integer <= 200',
      }),
    )
    .output(TerritoriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FinanceReports: t.procedure
    .input(
      type({
        'filter[regionCode]': 'string[]',
        'filter[reportDate]': 'string[]',
        'filter[reportType]': type("'FINANCIAL' | 'FINANCE_DETAIL'").array(),
        'filter[vendorNumber]': 'string[]',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GameCenterEnabledVersionsIdCompatibleVersions: t.procedure
    .input(
      type({
        id: 'string',
        'filter[platform]?': type("'IOS' | 'MAC_OS' | 'TV_OS'").array(),
        'filter[versionString]?': 'string[]',
        'filter[app]?': 'string[]',
        'filter[id]?': 'string[]',
        'sort?': type("'versionString' | '-versionString'").array(),
        'fields[gameCenterEnabledVersions]?': type(
          "'app' | 'compatibleVersions' | 'iconAsset' | 'platform' | 'versionString'",
        ).array(),
        'fields[apps]?': type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
        'limit?': 'number.integer <= 200',
        'include?': type("'app' | 'compatibleVersions'").array(),
      }),
    )
    .output(GameCenterEnabledVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersions: t.procedure
    .input(type({ id: 'string', 'limit?': 'number.integer <= 200' }))
    .output(GameCenterEnabledVersionCompatibleVersionsLinkagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersions: t.procedure
    .input(
      type({
        id: 'string',
        data: type(type({ id: 'string', type: "'gameCenterEnabledVersions'" })).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersions: t.procedure
    .input(
      type({
        id: 'string',
        data: type(type({ id: 'string', type: "'gameCenterEnabledVersions'" })).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersions: t.procedure
    .input(
      type({
        id: 'string',
        data: type(type({ id: 'string', type: "'gameCenterEnabledVersions'" })).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IdfaDeclarations: t.procedure
    .input(IdfaDeclarationCreateRequestSchema)
    .output(IdfaDeclarationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1IdfaDeclarationsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1IdfaDeclarationsId: t.procedure
    .input(
      type({
        id: 'string',
        data: type({
          'attributes?': type({
            'attributesActionWithPreviousAd?': 'boolean',
            'attributesAppInstallationToPreviousAd?': 'boolean',
            'honorsLimitedAdTracking?': 'boolean',
            'servesAds?': 'boolean',
          }),
          id: 'string',
          type: "'idfaDeclarations'",
        }),
      }),
    )
    .output(IdfaDeclarationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InAppPurchasesId: t.procedure
    .input(
      type({
        id: 'string',
        'fields[inAppPurchases]?': type(
          "'apps' | 'inAppPurchaseType' | 'productId' | 'referenceName' | 'state'",
        ).array(),
        'include?': "'apps'[]",
        'limit[apps]?': 'number.integer <= 50',
      }),
    )
    .output(InAppPurchaseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PreReleaseVersions: t.procedure
    .input(
      type({
        'filter[builds.expired]?': 'string[]',
        'filter[builds.processingState]?': type(
          "'PROCESSING' | 'FAILED' | 'INVALID' | 'VALID'",
        ).array(),
        'filter[platform]?': type("'IOS' | 'MAC_OS' | 'TV_OS'").array(),
        'filter[version]?': 'string[]',
        'filter[app]?': 'string[]',
        'filter[builds]?': 'string[]',
        'sort?': type("'version' | '-version'").array(),
        'fields[preReleaseVersions]?': type("'app' | 'builds' | 'platform' | 'version'").array(),
        'limit?': 'number.integer <= 200',
        'include?': type("'app' | 'builds'").array(),
        'fields[builds]?': type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
        'fields[apps]?': type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
        'limit[builds]?': 'number.integer <= 50',
      }),
    )
    .output(PreReleaseVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PreReleaseVersionsId: t.procedure
    .input(
      type({
        id: 'string',
        'fields[preReleaseVersions]?': type("'app' | 'builds' | 'platform' | 'version'").array(),
        'include?': type("'app' | 'builds'").array(),
        'fields[builds]?': type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
        'fields[apps]?': type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
        'limit[builds]?': 'number.integer <= 50',
      }),
    )
    .output(PrereleaseVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PreReleaseVersionsIdApp: t.procedure
    .input(
      type({
        id: 'string',
        'fields[apps]?': type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      }),
    )
    .output(AppResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PreReleaseVersionsIdBuilds: t.procedure
    .input(
      type({
        id: 'string',
        'fields[builds]?': type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
        'limit?': 'number.integer <= 200',
      }),
    )
    .output(BuildsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Profiles: t.procedure
    .input(
      type({
        'filter[name]?': 'string[]',
        'filter[profileState]?': type("'ACTIVE' | 'INVALID'").array(),
        'filter[profileType]?': type(
          "'IOS_APP_DEVELOPMENT' | 'IOS_APP_STORE' | 'IOS_APP_ADHOC' | 'IOS_APP_INHOUSE' | 'MAC_APP_DEVELOPMENT' | 'MAC_APP_STORE' | 'MAC_APP_DIRECT' | 'TVOS_APP_DEVELOPMENT' | 'TVOS_APP_STORE' | 'TVOS_APP_ADHOC' | 'TVOS_APP_INHOUSE' | 'MAC_CATALYST_APP_DEVELOPMENT' | 'MAC_CATALYST_APP_STORE' | 'MAC_CATALYST_APP_DIRECT'",
        ).array(),
        'filter[id]?': 'string[]',
        'sort?': type(
          "'id' | '-id' | 'name' | '-name' | 'profileState' | '-profileState' | 'profileType' | '-profileType'",
        ).array(),
        'fields[profiles]?': type(
          "'bundleId' | 'certificates' | 'createdDate' | 'devices' | 'expirationDate' | 'name' | 'platform' | 'profileContent' | 'profileState' | 'profileType' | 'uuid'",
        ).array(),
        'limit?': 'number.integer <= 200',
        'include?': type("'bundleId' | 'certificates' | 'devices'").array(),
        'fields[certificates]?': type(
          "'certificateContent' | 'certificateType' | 'csrContent' | 'displayName' | 'expirationDate' | 'name' | 'platform' | 'serialNumber'",
        ).array(),
        'fields[devices]?': type(
          "'addedDate' | 'deviceClass' | 'model' | 'name' | 'platform' | 'status' | 'udid'",
        ).array(),
        'fields[bundleIds]?': type(
          "'app' | 'bundleIdCapabilities' | 'identifier' | 'name' | 'platform' | 'profiles' | 'seedId'",
        ).array(),
        'limit[certificates]?': 'number.integer <= 50',
        'limit[devices]?': 'number.integer <= 50',
      }),
    )
    .output(ProfilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Profiles: t.procedure
    .input(ProfileCreateRequestSchema)
    .output(ProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProfilesId: t.procedure
    .input(
      type({
        id: 'string',
        'fields[profiles]?': type(
          "'bundleId' | 'certificates' | 'createdDate' | 'devices' | 'expirationDate' | 'name' | 'platform' | 'profileContent' | 'profileState' | 'profileType' | 'uuid'",
        ).array(),
        'include?': type("'bundleId' | 'certificates' | 'devices'").array(),
        'fields[certificates]?': type(
          "'certificateContent' | 'certificateType' | 'csrContent' | 'displayName' | 'expirationDate' | 'name' | 'platform' | 'serialNumber'",
        ).array(),
        'fields[devices]?': type(
          "'addedDate' | 'deviceClass' | 'model' | 'name' | 'platform' | 'status' | 'udid'",
        ).array(),
        'fields[bundleIds]?': type(
          "'app' | 'bundleIdCapabilities' | 'identifier' | 'name' | 'platform' | 'profiles' | 'seedId'",
        ).array(),
        'limit[certificates]?': 'number.integer <= 50',
        'limit[devices]?': 'number.integer <= 50',
      }),
    )
    .output(ProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProfilesId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ProfilesIdBundleId: t.procedure
    .input(
      type({
        id: 'string',
        'fields[bundleIds]?': type(
          "'app' | 'bundleIdCapabilities' | 'identifier' | 'name' | 'platform' | 'profiles' | 'seedId'",
        ).array(),
      }),
    )
    .output(BundleIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProfilesIdCertificates: t.procedure
    .input(
      type({
        id: 'string',
        'fields[certificates]?': type(
          "'certificateContent' | 'certificateType' | 'csrContent' | 'displayName' | 'expirationDate' | 'name' | 'platform' | 'serialNumber'",
        ).array(),
        'limit?': 'number.integer <= 200',
      }),
    )
    .output(CertificatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProfilesIdDevices: t.procedure
    .input(
      type({
        id: 'string',
        'fields[devices]?': type(
          "'addedDate' | 'deviceClass' | 'model' | 'name' | 'platform' | 'status' | 'udid'",
        ).array(),
        'limit?': 'number.integer <= 200',
      }),
    )
    .output(DevicesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RoutingAppCoverages: t.procedure
    .input(RoutingAppCoverageCreateRequestSchema)
    .output(RoutingAppCoverageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RoutingAppCoveragesId: t.procedure
    .input(
      type({
        id: 'string',
        'fields[routingAppCoverages]?': type(
          "'appStoreVersion' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
        ).array(),
        'include?': "'appStoreVersion'[]",
      }),
    )
    .output(RoutingAppCoverageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RoutingAppCoveragesId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1RoutingAppCoveragesId: t.procedure
    .input(
      type({
        id: 'string',
        data: type({
          'attributes?': type({ 'sourceFileChecksum?': 'string', 'uploaded?': 'boolean' }),
          id: 'string',
          type: "'routingAppCoverages'",
        }),
      }),
    )
    .output(RoutingAppCoverageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SalesReports: t.procedure
    .input(
      type({
        'filter[frequency]': type("'DAILY' | 'WEEKLY' | 'MONTHLY' | 'YEARLY'").array(),
        'filter[reportDate]?': 'string[]',
        'filter[reportSubType]': type("'SUMMARY' | 'DETAILED' | 'OPT_IN'").array(),
        'filter[reportType]': type(
          "'SALES' | 'PRE_ORDER' | 'NEWSSTAND' | 'SUBSCRIPTION' | 'SUBSCRIPTION_EVENT' | 'SUBSCRIBER'",
        ).array(),
        'filter[vendorNumber]': 'string[]',
        'filter[version]?': 'string[]',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Territories: t.procedure
    .input(type({ 'fields[territories]?': "'currency'[]", 'limit?': 'number.integer <= 200' }))
    .output(TerritoriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UserInvitations: t.procedure
    .input(
      type({
        'filter[email]?': 'string[]',
        'filter[roles]?': type(
          "'ADMIN' | 'FINANCE' | 'TECHNICAL' | 'ACCOUNT_HOLDER' | 'READ_ONLY' | 'SALES' | 'MARKETING' | 'APP_MANAGER' | 'DEVELOPER' | 'ACCESS_TO_REPORTS' | 'CUSTOMER_SUPPORT' | 'CREATE_APPS' | 'CLOUD_MANAGED_DEVELOPER_ID' | 'CLOUD_MANAGED_APP_DISTRIBUTION'",
        ).array(),
        'filter[visibleApps]?': 'string[]',
        'sort?': type("'email' | '-email' | 'lastName' | '-lastName'").array(),
        'fields[userInvitations]?': type(
          "'allAppsVisible' | 'email' | 'expirationDate' | 'firstName' | 'lastName' | 'provisioningAllowed' | 'roles' | 'visibleApps'",
        ).array(),
        'limit?': 'number.integer <= 200',
        'include?': "'visibleApps'[]",
        'fields[apps]?': type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
        'limit[visibleApps]?': 'number.integer <= 50',
      }),
    )
    .output(UserInvitationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UserInvitations: t.procedure
    .input(UserInvitationCreateRequestSchema)
    .output(UserInvitationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UserInvitationsId: t.procedure
    .input(
      type({
        id: 'string',
        'fields[userInvitations]?': type(
          "'allAppsVisible' | 'email' | 'expirationDate' | 'firstName' | 'lastName' | 'provisioningAllowed' | 'roles' | 'visibleApps'",
        ).array(),
        'include?': "'visibleApps'[]",
        'fields[apps]?': type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
        'limit[visibleApps]?': 'number.integer <= 50',
      }),
    )
    .output(UserInvitationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1UserInvitationsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1UserInvitationsIdVisibleApps: t.procedure
    .input(
      type({
        id: 'string',
        'fields[apps]?': type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
        'limit?': 'number.integer <= 200',
      }),
    )
    .output(AppsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Users: t.procedure
    .input(
      type({
        'filter[roles]?': type(
          "'ADMIN' | 'FINANCE' | 'TECHNICAL' | 'ACCOUNT_HOLDER' | 'READ_ONLY' | 'SALES' | 'MARKETING' | 'APP_MANAGER' | 'DEVELOPER' | 'ACCESS_TO_REPORTS' | 'CUSTOMER_SUPPORT' | 'CREATE_APPS' | 'CLOUD_MANAGED_DEVELOPER_ID' | 'CLOUD_MANAGED_APP_DISTRIBUTION'",
        ).array(),
        'filter[username]?': 'string[]',
        'filter[visibleApps]?': 'string[]',
        'sort?': type("'lastName' | '-lastName' | 'username' | '-username'").array(),
        'fields[users]?': type(
          "'allAppsVisible' | 'firstName' | 'lastName' | 'provisioningAllowed' | 'roles' | 'username' | 'visibleApps'",
        ).array(),
        'limit?': 'number.integer <= 200',
        'include?': "'visibleApps'[]",
        'fields[apps]?': type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
        'limit[visibleApps]?': 'number.integer <= 50',
      }),
    )
    .output(UsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersId: t.procedure
    .input(
      type({
        id: 'string',
        'fields[users]?': type(
          "'allAppsVisible' | 'firstName' | 'lastName' | 'provisioningAllowed' | 'roles' | 'username' | 'visibleApps'",
        ).array(),
        'include?': "'visibleApps'[]",
        'fields[apps]?': type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
        'limit[visibleApps]?': 'number.integer <= 50',
      }),
    )
    .output(UserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1UsersId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1UsersId: t.procedure
    .input(
      type({
        id: 'string',
        data: type({
          'attributes?': type({
            'allAppsVisible?': 'boolean',
            'provisioningAllowed?': 'boolean',
            'roles?': type(UserRoleSchema).array(),
          }),
          id: 'string',
          'relationships?': type({
            'visibleApps?': type({ 'data?': type(type({ id: 'string', type: "'apps'" })).array() }),
          }),
          type: "'users'",
        }),
      }),
    )
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersIdRelationshipsVisibleApps: t.procedure
    .input(type({ id: 'string', 'limit?': 'number.integer <= 200' }))
    .output(UserVisibleAppsLinkagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UsersIdRelationshipsVisibleApps: t.procedure
    .input(type({ id: 'string', data: type(type({ id: 'string', type: "'apps'" })).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1UsersIdRelationshipsVisibleApps: t.procedure
    .input(type({ id: 'string', data: type(type({ id: 'string', type: "'apps'" })).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1UsersIdRelationshipsVisibleApps: t.procedure
    .input(type({ id: 'string', data: type(type({ id: 'string', type: "'apps'" })).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersIdVisibleApps: t.procedure
    .input(
      type({
        id: 'string',
        'fields[apps]?': type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
        'limit?': 'number.integer <= 200',
      }),
    )
    .output(AppsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
