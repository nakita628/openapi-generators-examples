import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AgeRatingDeclarationUpdateRequestSchema,
  AppBetaTestersLinkagesRequestSchema,
  AppEncryptionDeclarationBuildsLinkagesRequestSchema,
  AppInfoLocalizationCreateRequestSchema,
  AppInfoLocalizationUpdateRequestSchema,
  AppInfoUpdateRequestSchema,
  AppPreOrderCreateRequestSchema,
  AppPreOrderUpdateRequestSchema,
  AppPreviewCreateRequestSchema,
  AppPreviewSetAppPreviewsLinkagesRequestSchema,
  AppPreviewSetCreateRequestSchema,
  AppPreviewUpdateRequestSchema,
  AppScreenshotCreateRequestSchema,
  AppScreenshotSetAppScreenshotsLinkagesRequestSchema,
  AppScreenshotSetCreateRequestSchema,
  AppScreenshotUpdateRequestSchema,
  AppStoreReviewAttachmentCreateRequestSchema,
  AppStoreReviewAttachmentUpdateRequestSchema,
  AppStoreReviewDetailCreateRequestSchema,
  AppStoreReviewDetailUpdateRequestSchema,
  AppStoreVersionBuildLinkageRequestSchema,
  AppStoreVersionCreateRequestSchema,
  AppStoreVersionLocalizationCreateRequestSchema,
  AppStoreVersionLocalizationUpdateRequestSchema,
  AppStoreVersionPhasedReleaseCreateRequestSchema,
  AppStoreVersionPhasedReleaseUpdateRequestSchema,
  AppStoreVersionSubmissionCreateRequestSchema,
  AppStoreVersionUpdateRequestSchema,
  AppUpdateRequestSchema,
  BetaAppLocalizationCreateRequestSchema,
  BetaAppLocalizationUpdateRequestSchema,
  BetaAppReviewDetailUpdateRequestSchema,
  BetaAppReviewSubmissionCreateRequestSchema,
  BetaBuildLocalizationCreateRequestSchema,
  BetaBuildLocalizationUpdateRequestSchema,
  BetaGroupBetaTestersLinkagesRequestSchema,
  BetaGroupBuildsLinkagesRequestSchema,
  BetaGroupCreateRequestSchema,
  BetaGroupUpdateRequestSchema,
  BetaLicenseAgreementUpdateRequestSchema,
  BetaTesterAppsLinkagesRequestSchema,
  BetaTesterBetaGroupsLinkagesRequestSchema,
  BetaTesterBuildsLinkagesRequestSchema,
  BetaTesterCreateRequestSchema,
  BetaTesterInvitationCreateRequestSchema,
  BuildAppEncryptionDeclarationLinkageRequestSchema,
  BuildBetaDetailUpdateRequestSchema,
  BuildBetaGroupsLinkagesRequestSchema,
  BuildBetaNotificationCreateRequestSchema,
  BuildIndividualTestersLinkagesRequestSchema,
  BuildUpdateRequestSchema,
  BundleIdCapabilityCreateRequestSchema,
  BundleIdCapabilityUpdateRequestSchema,
  BundleIdCreateRequestSchema,
  BundleIdUpdateRequestSchema,
  CertificateCreateRequestSchema,
  DeviceCreateRequestSchema,
  DeviceUpdateRequestSchema,
  EndUserLicenseAgreementCreateRequestSchema,
  EndUserLicenseAgreementUpdateRequestSchema,
  GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema,
  IdfaDeclarationCreateRequestSchema,
  IdfaDeclarationUpdateRequestSchema,
  ProfileCreateRequestSchema,
  RoutingAppCoverageCreateRequestSchema,
  RoutingAppCoverageUpdateRequestSchema,
  UserInvitationCreateRequestSchema,
  UserUpdateRequestSchema,
  UserVisibleAppsLinkagesRequestSchema,
} from '../components'

export const v1Handler = new Hono()
  .patch(
    '/v1/ageRatingDeclarations/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', AgeRatingDeclarationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appCategories',
    sValidator(
      'query',
      type({
        'filter[platforms]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'IOS' | 'MAC_OS' | 'TV_OS'").array(),
        ),
        'exists[parent]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'fields[appCategories]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'parent' | 'platforms' | 'subcategories'").array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'parent' | 'subcategories'").array(),
        ),
        'limit[subcategories]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appCategories/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[appCategories]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'parent' | 'platforms' | 'subcategories'").array(),
        ),
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'parent' | 'subcategories'").array(),
        ),
        'limit[subcategories]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appCategories/:id/parent',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[appCategories]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'parent' | 'platforms' | 'subcategories'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appCategories/:id/subcategories',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[appCategories]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'parent' | 'platforms' | 'subcategories'").array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appEncryptionDeclarations',
    sValidator(
      'query',
      type({
        'filter[platform]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'IOS' | 'MAC_OS' | 'TV_OS'").array(),
        ),
        'filter[app]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[builds]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'fields[appEncryptionDeclarations]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'app' | 'appEncryptionDeclarationState' | 'availableOnFrenchStore' | 'builds' | 'codeValue' | 'containsProprietaryCryptography' | 'containsThirdPartyCryptography' | 'documentName' | 'documentType' | 'documentUrl' | 'exempt' | 'platform' | 'uploadedDate' | 'usesEncryption'",
          ).array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'app'[]"),
        'fields[apps]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appEncryptionDeclarations/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[appEncryptionDeclarations]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'app' | 'appEncryptionDeclarationState' | 'availableOnFrenchStore' | 'builds' | 'codeValue' | 'containsProprietaryCryptography' | 'containsThirdPartyCryptography' | 'documentName' | 'documentType' | 'documentUrl' | 'exempt' | 'platform' | 'uploadedDate' | 'usesEncryption'",
          ).array(),
        ),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'app'[]"),
        'fields[apps]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appEncryptionDeclarations/:id/app',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[apps]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/appEncryptionDeclarations/:id/relationships/builds',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', AppEncryptionDeclarationBuildsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/appInfoLocalizations',
    sValidator('json', AppInfoLocalizationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfoLocalizations/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[appInfoLocalizations]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appInfo' | 'locale' | 'name' | 'privacyPolicyText' | 'privacyPolicyUrl' | 'subtitle'",
          ).array(),
        ),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'appInfo'[]"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/appInfoLocalizations/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/appInfoLocalizations/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', AppInfoLocalizationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[appInfos]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'ageRatingDeclaration' | 'app' | 'appInfoLocalizations' | 'appStoreAgeRating' | 'appStoreState' | 'brazilAgeRating' | 'kidsAgeBand' | 'primaryCategory' | 'primarySubcategoryOne' | 'primarySubcategoryTwo' | 'secondaryCategory' | 'secondarySubcategoryOne' | 'secondarySubcategoryTwo'",
          ).array(),
        ),
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'ageRatingDeclaration' | 'app' | 'appInfoLocalizations' | 'primaryCategory' | 'primarySubcategoryOne' | 'primarySubcategoryTwo' | 'secondaryCategory' | 'secondarySubcategoryOne' | 'secondarySubcategoryTwo'",
          ).array(),
        ),
        'fields[ageRatingDeclarations]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'fields[appCategories]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'parent' | 'platforms' | 'subcategories'").array(),
        ),
        'fields[appInfoLocalizations]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appInfo' | 'locale' | 'name' | 'privacyPolicyText' | 'privacyPolicyUrl' | 'subtitle'",
          ).array(),
        ),
        'limit[appInfoLocalizations]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appInfos/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', AppInfoUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id/ageRatingDeclaration',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[ageRatingDeclarations]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id/appInfoLocalizations',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'filter[locale]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'fields[appInfos]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'ageRatingDeclaration' | 'app' | 'appInfoLocalizations' | 'appStoreAgeRating' | 'appStoreState' | 'brazilAgeRating' | 'kidsAgeBand' | 'primaryCategory' | 'primarySubcategoryOne' | 'primarySubcategoryTwo' | 'secondaryCategory' | 'secondarySubcategoryOne' | 'secondarySubcategoryTwo'",
          ).array(),
        ),
        'fields[appInfoLocalizations]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appInfo' | 'locale' | 'name' | 'privacyPolicyText' | 'privacyPolicyUrl' | 'subtitle'",
          ).array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'appInfo'[]"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id/primaryCategory',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[appCategories]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'parent' | 'platforms' | 'subcategories'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id/primarySubcategoryOne',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[appCategories]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'parent' | 'platforms' | 'subcategories'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id/primarySubcategoryTwo',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[appCategories]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'parent' | 'platforms' | 'subcategories'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id/secondaryCategory',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[appCategories]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'parent' | 'platforms' | 'subcategories'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id/secondarySubcategoryOne',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[appCategories]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'parent' | 'platforms' | 'subcategories'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id/secondarySubcategoryTwo',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[appCategories]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'parent' | 'platforms' | 'subcategories'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/appPreOrders', sValidator('json', AppPreOrderCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/appPreOrders/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[appPreOrders]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'app' | 'appReleaseDate' | 'preOrderAvailableDate'").array(),
        ),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'app'[]"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/appPreOrders/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/appPreOrders/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', AppPreOrderUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/appPreviewSets', sValidator('json', AppPreviewSetCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/appPreviewSets/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[appPreviewSets]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'appPreviews' | 'appStoreVersionLocalization' | 'previewType'").array(),
        ),
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'appPreviews' | 'appStoreVersionLocalization'").array(),
        ),
        'fields[appPreviews]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appPreviewSet' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'mimeType' | 'previewFrameTimeCode' | 'previewImage' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded' | 'videoUrl'",
          ).array(),
        ),
        'limit[appPreviews]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/appPreviewSets/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/appPreviewSets/:id/appPreviews',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[appPreviews]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appPreviewSet' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'mimeType' | 'previewFrameTimeCode' | 'previewImage' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded' | 'videoUrl'",
          ).array(),
        ),
        'fields[appPreviewSets]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'appPreviews' | 'appStoreVersionLocalization' | 'previewType'").array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'appPreviewSet'[]"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPreviewSets/:id/relationships/appPreviews',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appPreviewSets/:id/relationships/appPreviews',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', AppPreviewSetAppPreviewsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/appPreviews', sValidator('json', AppPreviewCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/appPreviews/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[appPreviews]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appPreviewSet' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'mimeType' | 'previewFrameTimeCode' | 'previewImage' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded' | 'videoUrl'",
          ).array(),
        ),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'appPreviewSet'[]"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/appPreviews/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/appPreviews/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', AppPreviewUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPricePoints',
    sValidator(
      'query',
      type({
        'filter[priceTier]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[territory]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'fields[appPricePoints]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'customerPrice' | 'priceTier' | 'proceeds' | 'territory'").array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'priceTier' | 'territory'").array(),
        ),
        'fields[territories]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'currency'[]"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPricePoints/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[appPricePoints]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'customerPrice' | 'priceTier' | 'proceeds' | 'territory'").array(),
        ),
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'priceTier' | 'territory'").array(),
        ),
        'fields[territories]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'currency'[]"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPricePoints/:id/territory',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[territories]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'currency'[]"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPriceTiers',
    sValidator(
      'query',
      type({
        'filter[id]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'fields[appPriceTiers]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'pricePoints'[]"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'pricePoints'[]"),
        'fields[appPricePoints]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'customerPrice' | 'priceTier' | 'proceeds' | 'territory'").array(),
        ),
        'limit[pricePoints]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPriceTiers/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[appPriceTiers]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'pricePoints'[]"),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'pricePoints'[]"),
        'fields[appPricePoints]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'customerPrice' | 'priceTier' | 'proceeds' | 'territory'").array(),
        ),
        'limit[pricePoints]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPriceTiers/:id/pricePoints',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[appPricePoints]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'customerPrice' | 'priceTier' | 'proceeds' | 'territory'").array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPrices/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[appPrices]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'app' | 'priceTier'").array(),
        ),
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'app' | 'priceTier'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/appScreenshotSets', sValidator('json', AppScreenshotSetCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/appScreenshotSets/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[appScreenshotSets]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appScreenshots' | 'appStoreVersionLocalization' | 'screenshotDisplayType'",
          ).array(),
        ),
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'appScreenshots' | 'appStoreVersionLocalization'").array(),
        ),
        'fields[appScreenshots]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appScreenshotSet' | 'assetDeliveryState' | 'assetToken' | 'assetType' | 'fileName' | 'fileSize' | 'imageAsset' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
          ).array(),
        ),
        'limit[appScreenshots]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/appScreenshotSets/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/appScreenshotSets/:id/appScreenshots',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[appScreenshotSets]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appScreenshots' | 'appStoreVersionLocalization' | 'screenshotDisplayType'",
          ).array(),
        ),
        'fields[appScreenshots]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appScreenshotSet' | 'assetDeliveryState' | 'assetToken' | 'assetType' | 'fileName' | 'fileSize' | 'imageAsset' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
          ).array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'appScreenshotSet'[]"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appScreenshotSets/:id/relationships/appScreenshots',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appScreenshotSets/:id/relationships/appScreenshots',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', AppScreenshotSetAppScreenshotsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/appScreenshots', sValidator('json', AppScreenshotCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/appScreenshots/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[appScreenshots]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appScreenshotSet' | 'assetDeliveryState' | 'assetToken' | 'assetType' | 'fileName' | 'fileSize' | 'imageAsset' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
          ).array(),
        ),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'appScreenshotSet'[]"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/appScreenshots/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/appScreenshots/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', AppScreenshotUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/appStoreReviewAttachments',
    sValidator('json', AppStoreReviewAttachmentCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreReviewAttachments/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[appStoreReviewAttachments]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appStoreReviewDetail' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
          ).array(),
        ),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'appStoreReviewDetail'[]"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/appStoreReviewAttachments/:id',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appStoreReviewAttachments/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', AppStoreReviewAttachmentUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/appStoreReviewDetails',
    sValidator('json', AppStoreReviewDetailCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreReviewDetails/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[appStoreReviewDetails]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appStoreReviewAttachments' | 'appStoreVersion' | 'contactEmail' | 'contactFirstName' | 'contactLastName' | 'contactPhone' | 'demoAccountName' | 'demoAccountPassword' | 'demoAccountRequired' | 'notes'",
          ).array(),
        ),
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'appStoreReviewAttachments' | 'appStoreVersion'").array(),
        ),
        'fields[appStoreReviewAttachments]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appStoreReviewDetail' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
          ).array(),
        ),
        'limit[appStoreReviewAttachments]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appStoreReviewDetails/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', AppStoreReviewDetailUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreReviewDetails/:id/appStoreReviewAttachments',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[appStoreReviewDetails]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appStoreReviewAttachments' | 'appStoreVersion' | 'contactEmail' | 'contactFirstName' | 'contactLastName' | 'contactPhone' | 'demoAccountName' | 'demoAccountPassword' | 'demoAccountRequired' | 'notes'",
          ).array(),
        ),
        'fields[appStoreReviewAttachments]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appStoreReviewDetail' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
          ).array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'appStoreReviewDetail'[]"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/appStoreVersionLocalizations',
    sValidator('json', AppStoreVersionLocalizationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersionLocalizations/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[appStoreVersionLocalizations]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appPreviewSets' | 'appScreenshotSets' | 'appStoreVersion' | 'description' | 'keywords' | 'locale' | 'marketingUrl' | 'promotionalText' | 'supportUrl' | 'whatsNew'",
          ).array(),
        ),
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'appPreviewSets' | 'appScreenshotSets' | 'appStoreVersion'").array(),
        ),
        'fields[appScreenshotSets]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appScreenshots' | 'appStoreVersionLocalization' | 'screenshotDisplayType'",
          ).array(),
        ),
        'fields[appPreviewSets]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'appPreviews' | 'appStoreVersionLocalization' | 'previewType'").array(),
        ),
        'limit[appPreviewSets]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[appScreenshotSets]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/appStoreVersionLocalizations/:id',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appStoreVersionLocalizations/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', AppStoreVersionLocalizationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersionLocalizations/:id/appPreviewSets',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'filter[previewType]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'IPHONE_65' | 'IPHONE_58' | 'IPHONE_55' | 'IPHONE_47' | 'IPHONE_40' | 'IPHONE_35' | 'IPAD_PRO_3GEN_129' | 'IPAD_PRO_3GEN_11' | 'IPAD_PRO_129' | 'IPAD_105' | 'IPAD_97' | 'DESKTOP' | 'WATCH_SERIES_4' | 'WATCH_SERIES_3' | 'APPLE_TV'",
          ).array(),
        ),
        'fields[appStoreVersionLocalizations]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appPreviewSets' | 'appScreenshotSets' | 'appStoreVersion' | 'description' | 'keywords' | 'locale' | 'marketingUrl' | 'promotionalText' | 'supportUrl' | 'whatsNew'",
          ).array(),
        ),
        'fields[appPreviews]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appPreviewSet' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'mimeType' | 'previewFrameTimeCode' | 'previewImage' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded' | 'videoUrl'",
          ).array(),
        ),
        'fields[appPreviewSets]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'appPreviews' | 'appStoreVersionLocalization' | 'previewType'").array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'appPreviews' | 'appStoreVersionLocalization'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersionLocalizations/:id/appScreenshotSets',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'filter[screenshotDisplayType]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'fields[appStoreVersionLocalizations]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appPreviewSets' | 'appScreenshotSets' | 'appStoreVersion' | 'description' | 'keywords' | 'locale' | 'marketingUrl' | 'promotionalText' | 'supportUrl' | 'whatsNew'",
          ).array(),
        ),
        'fields[appScreenshotSets]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appScreenshots' | 'appStoreVersionLocalization' | 'screenshotDisplayType'",
          ).array(),
        ),
        'fields[appScreenshots]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appScreenshotSet' | 'assetDeliveryState' | 'assetToken' | 'assetType' | 'fileName' | 'fileSize' | 'imageAsset' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
          ).array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'appScreenshots' | 'appStoreVersionLocalization'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/appStoreVersionPhasedReleases',
    sValidator('json', AppStoreVersionPhasedReleaseCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/appStoreVersionPhasedReleases/:id',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appStoreVersionPhasedReleases/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', AppStoreVersionPhasedReleaseUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/appStoreVersionSubmissions',
    sValidator('json', AppStoreVersionSubmissionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/appStoreVersionSubmissions/:id',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/appStoreVersions', sValidator('json', AppStoreVersionCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/appStoreVersions/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[appStoreVersions]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'ageRatingDeclaration' | 'app' | 'appStoreReviewDetail' | 'appStoreVersionLocalizations' | 'appStoreVersionPhasedRelease' | 'appStoreVersionSubmission' | 'build' | 'idfaDeclaration' | 'routingAppCoverage'",
          ).array(),
        ),
        'fields[appStoreVersionLocalizations]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appPreviewSets' | 'appScreenshotSets' | 'appStoreVersion' | 'description' | 'keywords' | 'locale' | 'marketingUrl' | 'promotionalText' | 'supportUrl' | 'whatsNew'",
          ).array(),
        ),
        'fields[idfaDeclarations]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appStoreVersion' | 'attributesActionWithPreviousAd' | 'attributesAppInstallationToPreviousAd' | 'honorsLimitedAdTracking' | 'servesAds'",
          ).array(),
        ),
        'fields[routingAppCoverages]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appStoreVersion' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
          ).array(),
        ),
        'fields[appStoreVersionPhasedReleases]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appStoreVersion' | 'currentDayNumber' | 'phasedReleaseState' | 'startDate' | 'totalPauseDuration'",
          ).array(),
        ),
        'fields[ageRatingDeclarations]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'alcoholTobaccoOrDrugUseOrReferences' | 'gamblingAndContests' | 'gamblingSimulated' | 'horrorOrFearThemes' | 'kidsAgeBand' | 'matureOrSuggestiveThemes' | 'medicalOrTreatmentInformation' | 'profanityOrCrudeHumor' | 'sexualContentGraphicAndNudity' | 'sexualContentOrNudity' | 'unrestrictedWebAccess' | 'violenceCartoonOrFantasy' | 'violenceRealistic' | 'violenceRealisticProlongedGraphicOrSadistic'",
          ).array(),
        ),
        'fields[appStoreReviewDetails]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appStoreReviewAttachments' | 'appStoreVersion' | 'contactEmail' | 'contactFirstName' | 'contactLastName' | 'contactPhone' | 'demoAccountName' | 'demoAccountPassword' | 'demoAccountRequired' | 'notes'",
          ).array(),
        ),
        'fields[builds]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'fields[appStoreVersionSubmissions]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'appStoreVersion'[]"),
        'limit[appStoreVersionLocalizations]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/appStoreVersions/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/appStoreVersions/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', AppStoreVersionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersions/:id/ageRatingDeclaration',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[ageRatingDeclarations]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'alcoholTobaccoOrDrugUseOrReferences' | 'gamblingAndContests' | 'gamblingSimulated' | 'horrorOrFearThemes' | 'kidsAgeBand' | 'matureOrSuggestiveThemes' | 'medicalOrTreatmentInformation' | 'profanityOrCrudeHumor' | 'sexualContentGraphicAndNudity' | 'sexualContentOrNudity' | 'unrestrictedWebAccess' | 'violenceCartoonOrFantasy' | 'violenceRealistic' | 'violenceRealisticProlongedGraphicOrSadistic'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersions/:id/appStoreReviewDetail',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[appStoreReviewDetails]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appStoreReviewAttachments' | 'appStoreVersion' | 'contactEmail' | 'contactFirstName' | 'contactLastName' | 'contactPhone' | 'demoAccountName' | 'demoAccountPassword' | 'demoAccountRequired' | 'notes'",
          ).array(),
        ),
        'fields[appStoreVersions]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'fields[appStoreReviewAttachments]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appStoreReviewDetail' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
          ).array(),
        ),
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'appStoreReviewAttachments' | 'appStoreVersion'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersions/:id/appStoreVersionLocalizations',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[appStoreVersionLocalizations]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appPreviewSets' | 'appScreenshotSets' | 'appStoreVersion' | 'description' | 'keywords' | 'locale' | 'marketingUrl' | 'promotionalText' | 'supportUrl' | 'whatsNew'",
          ).array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersions/:id/appStoreVersionPhasedRelease',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[appStoreVersionPhasedReleases]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appStoreVersion' | 'currentDayNumber' | 'phasedReleaseState' | 'startDate' | 'totalPauseDuration'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersions/:id/appStoreVersionSubmission',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[appStoreVersions]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'fields[appStoreVersionSubmissions]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'appStoreVersion'[]"),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'appStoreVersion'[]"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersions/:id/build',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[builds]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersions/:id/idfaDeclaration',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[idfaDeclarations]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appStoreVersion' | 'attributesActionWithPreviousAd' | 'attributesAppInstallationToPreviousAd' | 'honorsLimitedAdTracking' | 'servesAds'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersions/:id/relationships/build',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appStoreVersions/:id/relationships/build',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', AppStoreVersionBuildLinkageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersions/:id/routingAppCoverage',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[routingAppCoverages]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appStoreVersion' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps',
    sValidator(
      'query',
      type({
        'filter[appStoreVersions.appStoreState]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'filter[appStoreVersions.platform]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'IOS' | 'MAC_OS' | 'TV_OS'").array(),
        ),
        'filter[bundleId]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[name]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[sku]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[appStoreVersions]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[id]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'exists[gameCenterEnabledVersions]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'sort?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'bundleId' | '-bundleId' | 'name' | '-name' | 'sku' | '-sku'").array(),
        ),
        'fields[apps]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appInfos' | 'appStoreVersions' | 'availableTerritories' | 'betaAppLocalizations' | 'betaAppReviewDetail' | 'betaGroups' | 'betaLicenseAgreement' | 'builds' | 'endUserLicenseAgreement' | 'gameCenterEnabledVersions' | 'inAppPurchases' | 'preOrder' | 'preReleaseVersions' | 'prices'",
          ).array(),
        ),
        'fields[betaGroups]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'app' | 'betaTesters' | 'builds' | 'createdDate' | 'feedbackEnabled' | 'isInternalGroup' | 'name' | 'publicLink' | 'publicLinkEnabled' | 'publicLinkId' | 'publicLinkLimit' | 'publicLinkLimitEnabled'",
          ).array(),
        ),
        'fields[perfPowerMetrics]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'deviceType' | 'metricType' | 'platform'").array(),
        ),
        'fields[appInfos]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'ageRatingDeclaration' | 'app' | 'appInfoLocalizations' | 'appStoreAgeRating' | 'appStoreState' | 'brazilAgeRating' | 'kidsAgeBand' | 'primaryCategory' | 'primarySubcategoryOne' | 'primarySubcategoryTwo' | 'secondaryCategory' | 'secondarySubcategoryOne' | 'secondarySubcategoryTwo'",
          ).array(),
        ),
        'fields[appPreOrders]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'app' | 'appReleaseDate' | 'preOrderAvailableDate'").array(),
        ),
        'fields[preReleaseVersions]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'app' | 'builds' | 'platform' | 'version'").array(),
        ),
        'fields[appPrices]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'app' | 'priceTier'").array(),
        ),
        'fields[inAppPurchases]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'apps' | 'inAppPurchaseType' | 'productId' | 'referenceName' | 'state'").array(),
        ),
        'fields[betaAppReviewDetails]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'app' | 'contactEmail' | 'contactFirstName' | 'contactLastName' | 'contactPhone' | 'demoAccountName' | 'demoAccountPassword' | 'demoAccountRequired' | 'notes'",
          ).array(),
        ),
        'fields[territories]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'currency'[]"),
        'fields[gameCenterEnabledVersions]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'app' | 'compatibleVersions' | 'iconAsset' | 'platform' | 'versionString'").array(),
        ),
        'fields[appStoreVersions]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'fields[builds]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'fields[betaAppLocalizations]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'app' | 'description' | 'feedbackEmail' | 'locale' | 'marketingUrl' | 'privacyPolicyUrl' | 'tvOsPrivacyPolicy'",
          ).array(),
        ),
        'fields[betaLicenseAgreements]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'agreementText' | 'app'").array(),
        ),
        'fields[endUserLicenseAgreements]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'agreementText' | 'app' | 'territories'").array(),
        ),
        'limit[appInfos]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[appStoreVersions]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[availableTerritories]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[betaAppLocalizations]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[betaGroups]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[builds]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[gameCenterEnabledVersions]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[inAppPurchases]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[preReleaseVersions]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[prices]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[apps]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appInfos' | 'appStoreVersions' | 'availableTerritories' | 'betaAppLocalizations' | 'betaAppReviewDetail' | 'betaGroups' | 'betaLicenseAgreement' | 'builds' | 'endUserLicenseAgreement' | 'gameCenterEnabledVersions' | 'inAppPurchases' | 'preOrder' | 'preReleaseVersions' | 'prices'",
          ).array(),
        ),
        'fields[betaGroups]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'app' | 'betaTesters' | 'builds' | 'createdDate' | 'feedbackEnabled' | 'isInternalGroup' | 'name' | 'publicLink' | 'publicLinkEnabled' | 'publicLinkId' | 'publicLinkLimit' | 'publicLinkLimitEnabled'",
          ).array(),
        ),
        'fields[perfPowerMetrics]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'deviceType' | 'metricType' | 'platform'").array(),
        ),
        'fields[appInfos]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'ageRatingDeclaration' | 'app' | 'appInfoLocalizations' | 'appStoreAgeRating' | 'appStoreState' | 'brazilAgeRating' | 'kidsAgeBand' | 'primaryCategory' | 'primarySubcategoryOne' | 'primarySubcategoryTwo' | 'secondaryCategory' | 'secondarySubcategoryOne' | 'secondarySubcategoryTwo'",
          ).array(),
        ),
        'fields[appPreOrders]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'app' | 'appReleaseDate' | 'preOrderAvailableDate'").array(),
        ),
        'fields[preReleaseVersions]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'app' | 'builds' | 'platform' | 'version'").array(),
        ),
        'fields[appPrices]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'app' | 'priceTier'").array(),
        ),
        'fields[inAppPurchases]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'apps' | 'inAppPurchaseType' | 'productId' | 'referenceName' | 'state'").array(),
        ),
        'fields[betaAppReviewDetails]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'app' | 'contactEmail' | 'contactFirstName' | 'contactLastName' | 'contactPhone' | 'demoAccountName' | 'demoAccountPassword' | 'demoAccountRequired' | 'notes'",
          ).array(),
        ),
        'fields[territories]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'currency'[]"),
        'fields[gameCenterEnabledVersions]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'app' | 'compatibleVersions' | 'iconAsset' | 'platform' | 'versionString'").array(),
        ),
        'fields[appStoreVersions]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'fields[builds]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'fields[betaAppLocalizations]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'app' | 'description' | 'feedbackEmail' | 'locale' | 'marketingUrl' | 'privacyPolicyUrl' | 'tvOsPrivacyPolicy'",
          ).array(),
        ),
        'fields[betaLicenseAgreements]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'agreementText' | 'app'").array(),
        ),
        'fields[endUserLicenseAgreements]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'agreementText' | 'app' | 'territories'").array(),
        ),
        'limit[appInfos]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[appStoreVersions]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[availableTerritories]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[betaAppLocalizations]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[betaGroups]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[builds]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[gameCenterEnabledVersions]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[inAppPurchases]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[preReleaseVersions]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[prices]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/apps/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', AppUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/appInfos',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[ageRatingDeclarations]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'fields[appInfos]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'ageRatingDeclaration' | 'app' | 'appInfoLocalizations' | 'appStoreAgeRating' | 'appStoreState' | 'brazilAgeRating' | 'kidsAgeBand' | 'primaryCategory' | 'primarySubcategoryOne' | 'primarySubcategoryTwo' | 'secondaryCategory' | 'secondarySubcategoryOne' | 'secondarySubcategoryTwo'",
          ).array(),
        ),
        'fields[appCategories]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'parent' | 'platforms' | 'subcategories'").array(),
        ),
        'fields[appInfoLocalizations]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appInfo' | 'locale' | 'name' | 'privacyPolicyText' | 'privacyPolicyUrl' | 'subtitle'",
          ).array(),
        ),
        'fields[apps]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'app' | 'appInfoLocalizations' | 'primaryCategory' | 'primarySubcategoryOne' | 'primarySubcategoryTwo' | 'secondaryCategory' | 'secondarySubcategoryOne' | 'secondarySubcategoryTwo'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/appStoreVersions',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'filter[appStoreState]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'filter[platform]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'IOS' | 'MAC_OS' | 'TV_OS'").array(),
        ),
        'filter[versionString]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[id]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'fields[idfaDeclarations]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appStoreVersion' | 'attributesActionWithPreviousAd' | 'attributesAppInstallationToPreviousAd' | 'honorsLimitedAdTracking' | 'servesAds'",
          ).array(),
        ),
        'fields[appStoreVersionLocalizations]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appPreviewSets' | 'appScreenshotSets' | 'appStoreVersion' | 'description' | 'keywords' | 'locale' | 'marketingUrl' | 'promotionalText' | 'supportUrl' | 'whatsNew'",
          ).array(),
        ),
        'fields[routingAppCoverages]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appStoreVersion' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
          ).array(),
        ),
        'fields[appStoreVersionPhasedReleases]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appStoreVersion' | 'currentDayNumber' | 'phasedReleaseState' | 'startDate' | 'totalPauseDuration'",
          ).array(),
        ),
        'fields[ageRatingDeclarations]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'alcoholTobaccoOrDrugUseOrReferences' | 'gamblingAndContests' | 'gamblingSimulated' | 'horrorOrFearThemes' | 'kidsAgeBand' | 'matureOrSuggestiveThemes' | 'medicalOrTreatmentInformation' | 'profanityOrCrudeHumor' | 'sexualContentGraphicAndNudity' | 'sexualContentOrNudity' | 'unrestrictedWebAccess' | 'violenceCartoonOrFantasy' | 'violenceRealistic' | 'violenceRealisticProlongedGraphicOrSadistic'",
          ).array(),
        ),
        'fields[appStoreReviewDetails]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appStoreReviewAttachments' | 'appStoreVersion' | 'contactEmail' | 'contactFirstName' | 'contactLastName' | 'contactPhone' | 'demoAccountName' | 'demoAccountPassword' | 'demoAccountRequired' | 'notes'",
          ).array(),
        ),
        'fields[appStoreVersions]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'fields[builds]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'fields[appStoreVersionSubmissions]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'appStoreVersion'[]"),
        'fields[apps]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'ageRatingDeclaration' | 'app' | 'appStoreReviewDetail' | 'appStoreVersionLocalizations' | 'appStoreVersionPhasedRelease' | 'appStoreVersionSubmission' | 'build' | 'idfaDeclaration' | 'routingAppCoverage'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/availableTerritories',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[territories]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'currency'[]"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/betaAppLocalizations',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[betaAppLocalizations]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'app' | 'description' | 'feedbackEmail' | 'locale' | 'marketingUrl' | 'privacyPolicyUrl' | 'tvOsPrivacyPolicy'",
          ).array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/betaAppReviewDetail',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[betaAppReviewDetails]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'app' | 'contactEmail' | 'contactFirstName' | 'contactLastName' | 'contactPhone' | 'demoAccountName' | 'demoAccountPassword' | 'demoAccountRequired' | 'notes'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/betaGroups',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[betaGroups]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'app' | 'betaTesters' | 'builds' | 'createdDate' | 'feedbackEnabled' | 'isInternalGroup' | 'name' | 'publicLink' | 'publicLinkEnabled' | 'publicLinkId' | 'publicLinkLimit' | 'publicLinkLimitEnabled'",
          ).array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/betaLicenseAgreement',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[betaLicenseAgreements]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'agreementText' | 'app'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/builds',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[builds]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/endUserLicenseAgreement',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[endUserLicenseAgreements]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'agreementText' | 'app' | 'territories'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/gameCenterEnabledVersions',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'filter[platform]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'IOS' | 'MAC_OS' | 'TV_OS'").array(),
        ),
        'filter[versionString]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[id]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'sort?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'versionString' | '-versionString'").array(),
        ),
        'fields[gameCenterEnabledVersions]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'app' | 'compatibleVersions' | 'iconAsset' | 'platform' | 'versionString'").array(),
        ),
        'fields[apps]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'app' | 'compatibleVersions'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/inAppPurchases',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'filter[inAppPurchaseType]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'AUTOMATICALLY_RENEWABLE_SUBSCRIPTION' | 'NON_CONSUMABLE' | 'CONSUMABLE' | 'NON_RENEWING_SUBSCRIPTION' | 'FREE_SUBSCRIPTION'",
          ).array(),
        ),
        'filter[canBeSubmitted]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'sort?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'inAppPurchaseType' | '-inAppPurchaseType' | 'productId' | '-productId' | 'referenceName' | '-referenceName'",
          ).array(),
        ),
        'fields[inAppPurchases]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'apps' | 'inAppPurchaseType' | 'productId' | 'referenceName' | 'state'").array(),
        ),
        'fields[apps]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'apps'[]"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/perfPowerMetrics',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'filter[deviceType]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[metricType]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'DISK' | 'HANG' | 'BATTERY' | 'LAUNCH' | 'MEMORY' | 'ANIMATION' | 'TERMINATION'",
          ).array(),
        ),
        'filter[platform]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'IOS'[]"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/preOrder',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[appPreOrders]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'app' | 'appReleaseDate' | 'preOrderAvailableDate'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/preReleaseVersions',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[preReleaseVersions]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'app' | 'builds' | 'platform' | 'version'").array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/prices',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[appPrices]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'app' | 'priceTier'").array(),
        ),
        'fields[appPriceTiers]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'pricePoints'[]"),
        'fields[apps]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'app' | 'priceTier'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/apps/:id/relationships/betaTesters',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', AppBetaTestersLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaAppLocalizations',
    sValidator(
      'query',
      type({
        'filter[locale]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[app]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'fields[betaAppLocalizations]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'app' | 'description' | 'feedbackEmail' | 'locale' | 'marketingUrl' | 'privacyPolicyUrl' | 'tvOsPrivacyPolicy'",
          ).array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'app'[]"),
        'fields[apps]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/betaAppLocalizations',
    sValidator('json', BetaAppLocalizationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaAppLocalizations/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[betaAppLocalizations]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'app' | 'description' | 'feedbackEmail' | 'locale' | 'marketingUrl' | 'privacyPolicyUrl' | 'tvOsPrivacyPolicy'",
          ).array(),
        ),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'app'[]"),
        'fields[apps]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/betaAppLocalizations/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/betaAppLocalizations/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', BetaAppLocalizationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaAppLocalizations/:id/app',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[apps]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaAppReviewDetails',
    sValidator(
      'query',
      type({
        'filter[app]': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'fields[betaAppReviewDetails]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'app' | 'contactEmail' | 'contactFirstName' | 'contactLastName' | 'contactPhone' | 'demoAccountName' | 'demoAccountPassword' | 'demoAccountRequired' | 'notes'",
          ).array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'app'[]"),
        'fields[apps]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaAppReviewDetails/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[betaAppReviewDetails]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'app' | 'contactEmail' | 'contactFirstName' | 'contactLastName' | 'contactPhone' | 'demoAccountName' | 'demoAccountPassword' | 'demoAccountRequired' | 'notes'",
          ).array(),
        ),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'app'[]"),
        'fields[apps]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/betaAppReviewDetails/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', BetaAppReviewDetailUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaAppReviewDetails/:id/app',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[apps]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaAppReviewSubmissions',
    sValidator(
      'query',
      type({
        'filter[betaReviewState]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'WAITING_FOR_REVIEW' | 'IN_REVIEW' | 'REJECTED' | 'APPROVED'").array(),
        ),
        'filter[build]': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'fields[betaAppReviewSubmissions]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'betaReviewState' | 'build'").array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'build'[]"),
        'fields[builds]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/betaAppReviewSubmissions',
    sValidator('json', BetaAppReviewSubmissionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaAppReviewSubmissions/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[betaAppReviewSubmissions]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'betaReviewState' | 'build'").array(),
        ),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'build'[]"),
        'fields[builds]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaAppReviewSubmissions/:id/build',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[builds]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaBuildLocalizations',
    sValidator(
      'query',
      type({
        'filter[locale]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[build]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'fields[betaBuildLocalizations]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'build' | 'locale' | 'whatsNew'").array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'build'[]"),
        'fields[builds]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/betaBuildLocalizations',
    sValidator('json', BetaBuildLocalizationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaBuildLocalizations/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[betaBuildLocalizations]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'build' | 'locale' | 'whatsNew'").array(),
        ),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'build'[]"),
        'fields[builds]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/betaBuildLocalizations/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/betaBuildLocalizations/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', BetaBuildLocalizationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaBuildLocalizations/:id/build',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[builds]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaGroups',
    sValidator(
      'query',
      type({
        'filter[isInternalGroup]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[name]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[publicLink]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[publicLinkEnabled]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[publicLinkLimitEnabled]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[app]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[builds]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[id]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'sort?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'createdDate' | '-createdDate' | 'name' | '-name' | 'publicLinkEnabled' | '-publicLinkEnabled' | 'publicLinkLimit' | '-publicLinkLimit'",
          ).array(),
        ),
        'fields[betaGroups]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'app' | 'betaTesters' | 'builds' | 'createdDate' | 'feedbackEnabled' | 'isInternalGroup' | 'name' | 'publicLink' | 'publicLinkEnabled' | 'publicLinkId' | 'publicLinkLimit' | 'publicLinkLimitEnabled'",
          ).array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'app' | 'betaTesters' | 'builds'").array(),
        ),
        'fields[builds]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'fields[betaTesters]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'apps' | 'betaGroups' | 'builds' | 'email' | 'firstName' | 'inviteType' | 'lastName'",
          ).array(),
        ),
        'fields[apps]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'limit[betaTesters]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[builds]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 1000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/betaGroups', sValidator('json', BetaGroupCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/betaGroups/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[betaGroups]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'app' | 'betaTesters' | 'builds' | 'createdDate' | 'feedbackEnabled' | 'isInternalGroup' | 'name' | 'publicLink' | 'publicLinkEnabled' | 'publicLinkId' | 'publicLinkLimit' | 'publicLinkLimitEnabled'",
          ).array(),
        ),
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'app' | 'betaTesters' | 'builds'").array(),
        ),
        'fields[builds]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'fields[betaTesters]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'apps' | 'betaGroups' | 'builds' | 'email' | 'firstName' | 'inviteType' | 'lastName'",
          ).array(),
        ),
        'fields[apps]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'limit[betaTesters]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[builds]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 1000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/betaGroups/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/betaGroups/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', BetaGroupUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaGroups/:id/app',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[apps]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaGroups/:id/betaTesters',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[betaTesters]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'apps' | 'betaGroups' | 'builds' | 'email' | 'firstName' | 'inviteType' | 'lastName'",
          ).array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaGroups/:id/builds',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[builds]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaGroups/:id/relationships/betaTesters',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/betaGroups/:id/relationships/betaTesters',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', BetaGroupBetaTestersLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/betaGroups/:id/relationships/betaTesters',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', BetaGroupBetaTestersLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaGroups/:id/relationships/builds',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/betaGroups/:id/relationships/builds',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', BetaGroupBuildsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/betaGroups/:id/relationships/builds',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', BetaGroupBuildsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaLicenseAgreements',
    sValidator(
      'query',
      type({
        'filter[app]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'fields[betaLicenseAgreements]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'agreementText' | 'app'").array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'app'[]"),
        'fields[apps]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaLicenseAgreements/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[betaLicenseAgreements]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'agreementText' | 'app'").array(),
        ),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'app'[]"),
        'fields[apps]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/betaLicenseAgreements/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', BetaLicenseAgreementUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaLicenseAgreements/:id/app',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[apps]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/betaTesterInvitations',
    sValidator('json', BetaTesterInvitationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaTesters',
    sValidator(
      'query',
      type({
        'filter[email]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[firstName]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[inviteType]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'EMAIL' | 'PUBLIC_LINK'").array(),
        ),
        'filter[lastName]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[apps]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[betaGroups]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[builds]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'sort?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'email' | '-email' | 'firstName' | '-firstName' | 'inviteType' | '-inviteType' | 'lastName' | '-lastName'",
          ).array(),
        ),
        'fields[betaTesters]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'apps' | 'betaGroups' | 'builds' | 'email' | 'firstName' | 'inviteType' | 'lastName'",
          ).array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'apps' | 'betaGroups' | 'builds'").array(),
        ),
        'fields[betaGroups]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'app' | 'betaTesters' | 'builds' | 'createdDate' | 'feedbackEnabled' | 'isInternalGroup' | 'name' | 'publicLink' | 'publicLinkEnabled' | 'publicLinkId' | 'publicLinkLimit' | 'publicLinkLimitEnabled'",
          ).array(),
        ),
        'fields[builds]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'fields[apps]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'limit[apps]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[betaGroups]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[builds]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/betaTesters', sValidator('json', BetaTesterCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/betaTesters/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[betaTesters]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'apps' | 'betaGroups' | 'builds' | 'email' | 'firstName' | 'inviteType' | 'lastName'",
          ).array(),
        ),
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'apps' | 'betaGroups' | 'builds'").array(),
        ),
        'fields[betaGroups]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'app' | 'betaTesters' | 'builds' | 'createdDate' | 'feedbackEnabled' | 'isInternalGroup' | 'name' | 'publicLink' | 'publicLinkEnabled' | 'publicLinkId' | 'publicLinkLimit' | 'publicLinkLimitEnabled'",
          ).array(),
        ),
        'fields[builds]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'fields[apps]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'limit[apps]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[betaGroups]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[builds]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/betaTesters/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/betaTesters/:id/apps',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[apps]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaTesters/:id/betaGroups',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[betaGroups]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'app' | 'betaTesters' | 'builds' | 'createdDate' | 'feedbackEnabled' | 'isInternalGroup' | 'name' | 'publicLink' | 'publicLinkEnabled' | 'publicLinkId' | 'publicLinkLimit' | 'publicLinkLimitEnabled'",
          ).array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaTesters/:id/builds',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[builds]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaTesters/:id/relationships/apps',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/betaTesters/:id/relationships/apps',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', BetaTesterAppsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaTesters/:id/relationships/betaGroups',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/betaTesters/:id/relationships/betaGroups',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', BetaTesterBetaGroupsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/betaTesters/:id/relationships/betaGroups',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', BetaTesterBetaGroupsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaTesters/:id/relationships/builds',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/betaTesters/:id/relationships/builds',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', BetaTesterBuildsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/betaTesters/:id/relationships/builds',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', BetaTesterBuildsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/buildBetaDetails',
    sValidator(
      'query',
      type({
        'filter[build]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[id]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'fields[buildBetaDetails]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'autoNotifyEnabled' | 'build' | 'externalBuildState' | 'internalBuildState'",
          ).array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'build'[]"),
        'fields[builds]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/buildBetaDetails/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[buildBetaDetails]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'autoNotifyEnabled' | 'build' | 'externalBuildState' | 'internalBuildState'",
          ).array(),
        ),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'build'[]"),
        'fields[builds]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/buildBetaDetails/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', BuildBetaDetailUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/buildBetaDetails/:id/build',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[builds]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/buildBetaNotifications',
    sValidator('json', BuildBetaNotificationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds',
    sValidator(
      'query',
      type({
        'filter[betaAppReviewSubmission.betaReviewState]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'WAITING_FOR_REVIEW' | 'IN_REVIEW' | 'REJECTED' | 'APPROVED'").array(),
        ),
        'filter[expired]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[preReleaseVersion.platform]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'IOS' | 'MAC_OS' | 'TV_OS'").array(),
        ),
        'filter[preReleaseVersion.version]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[processingState]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'PROCESSING' | 'FAILED' | 'INVALID' | 'VALID'").array(),
        ),
        'filter[usesNonExemptEncryption]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[version]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[app]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[appStoreVersion]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[betaGroups]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[preReleaseVersion]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[id]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'sort?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'preReleaseVersion' | '-preReleaseVersion' | 'uploadedDate' | '-uploadedDate' | 'version' | '-version'",
          ).array(),
        ),
        'fields[builds]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'app' | 'appEncryptionDeclaration' | 'appStoreVersion' | 'betaAppReviewSubmission' | 'betaBuildLocalizations' | 'buildBetaDetail' | 'icons' | 'individualTesters' | 'preReleaseVersion'",
          ).array(),
        ),
        'fields[appEncryptionDeclarations]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'app' | 'appEncryptionDeclarationState' | 'availableOnFrenchStore' | 'builds' | 'codeValue' | 'containsProprietaryCryptography' | 'containsThirdPartyCryptography' | 'documentName' | 'documentType' | 'documentUrl' | 'exempt' | 'platform' | 'uploadedDate' | 'usesEncryption'",
          ).array(),
        ),
        'fields[betaAppReviewSubmissions]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'betaReviewState' | 'build'").array(),
        ),
        'fields[buildBetaDetails]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'autoNotifyEnabled' | 'build' | 'externalBuildState' | 'internalBuildState'",
          ).array(),
        ),
        'fields[buildIcons]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'iconAsset' | 'iconType'").array(),
        ),
        'fields[perfPowerMetrics]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'deviceType' | 'metricType' | 'platform'").array(),
        ),
        'fields[preReleaseVersions]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'app' | 'builds' | 'platform' | 'version'").array(),
        ),
        'fields[appStoreVersions]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'fields[diagnosticSignatures]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'diagnosticType' | 'logs' | 'signature' | 'weight'").array(),
        ),
        'fields[betaTesters]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'apps' | 'betaGroups' | 'builds' | 'email' | 'firstName' | 'inviteType' | 'lastName'",
          ).array(),
        ),
        'fields[betaBuildLocalizations]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'build' | 'locale' | 'whatsNew'").array(),
        ),
        'fields[apps]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'limit[betaBuildLocalizations]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[icons]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[individualTesters]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[builds]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'app' | 'appEncryptionDeclaration' | 'appStoreVersion' | 'betaAppReviewSubmission' | 'betaBuildLocalizations' | 'buildBetaDetail' | 'icons' | 'individualTesters' | 'preReleaseVersion'",
          ).array(),
        ),
        'fields[appEncryptionDeclarations]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'app' | 'appEncryptionDeclarationState' | 'availableOnFrenchStore' | 'builds' | 'codeValue' | 'containsProprietaryCryptography' | 'containsThirdPartyCryptography' | 'documentName' | 'documentType' | 'documentUrl' | 'exempt' | 'platform' | 'uploadedDate' | 'usesEncryption'",
          ).array(),
        ),
        'fields[betaAppReviewSubmissions]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'betaReviewState' | 'build'").array(),
        ),
        'fields[buildBetaDetails]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'autoNotifyEnabled' | 'build' | 'externalBuildState' | 'internalBuildState'",
          ).array(),
        ),
        'fields[buildIcons]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'iconAsset' | 'iconType'").array(),
        ),
        'fields[perfPowerMetrics]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'deviceType' | 'metricType' | 'platform'").array(),
        ),
        'fields[preReleaseVersions]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'app' | 'builds' | 'platform' | 'version'").array(),
        ),
        'fields[appStoreVersions]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'fields[diagnosticSignatures]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'diagnosticType' | 'logs' | 'signature' | 'weight'").array(),
        ),
        'fields[betaTesters]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'apps' | 'betaGroups' | 'builds' | 'email' | 'firstName' | 'inviteType' | 'lastName'",
          ).array(),
        ),
        'fields[betaBuildLocalizations]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'build' | 'locale' | 'whatsNew'").array(),
        ),
        'fields[apps]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'limit[betaBuildLocalizations]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[icons]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[individualTesters]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/builds/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', BuildUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/app',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[apps]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/appEncryptionDeclaration',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[appEncryptionDeclarations]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'app' | 'appEncryptionDeclarationState' | 'availableOnFrenchStore' | 'builds' | 'codeValue' | 'containsProprietaryCryptography' | 'containsThirdPartyCryptography' | 'documentName' | 'documentType' | 'documentUrl' | 'exempt' | 'platform' | 'uploadedDate' | 'usesEncryption'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/appStoreVersion',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[appStoreVersions]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/betaAppReviewSubmission',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[betaAppReviewSubmissions]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'betaReviewState' | 'build'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/betaBuildLocalizations',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[betaBuildLocalizations]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'build' | 'locale' | 'whatsNew'").array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/buildBetaDetail',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[buildBetaDetails]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'autoNotifyEnabled' | 'build' | 'externalBuildState' | 'internalBuildState'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/diagnosticSignatures',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'filter[diagnosticType]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'DISK_WRITES'[]"),
        'fields[diagnosticSignatures]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'diagnosticType' | 'logs' | 'signature' | 'weight'").array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/icons',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[buildIcons]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'iconAsset' | 'iconType'").array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/individualTesters',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[betaTesters]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'apps' | 'betaGroups' | 'builds' | 'email' | 'firstName' | 'inviteType' | 'lastName'",
          ).array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/perfPowerMetrics',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'filter[deviceType]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[metricType]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'DISK' | 'HANG' | 'BATTERY' | 'LAUNCH' | 'MEMORY' | 'ANIMATION' | 'TERMINATION'",
          ).array(),
        ),
        'filter[platform]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'IOS'[]"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/preReleaseVersion',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[preReleaseVersions]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'app' | 'builds' | 'platform' | 'version'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/relationships/appEncryptionDeclaration',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/builds/:id/relationships/appEncryptionDeclaration',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', BuildAppEncryptionDeclarationLinkageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/builds/:id/relationships/betaGroups',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', BuildBetaGroupsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/builds/:id/relationships/betaGroups',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', BuildBetaGroupsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/relationships/individualTesters',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/builds/:id/relationships/individualTesters',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', BuildIndividualTestersLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/builds/:id/relationships/individualTesters',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', BuildIndividualTestersLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/bundleIdCapabilities',
    sValidator('json', BundleIdCapabilityCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/bundleIdCapabilities/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/bundleIdCapabilities/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', BundleIdCapabilityUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/bundleIds',
    sValidator(
      'query',
      type({
        'filter[identifier]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[name]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[platform]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'IOS' | 'MAC_OS'").array(),
        ),
        'filter[seedId]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[id]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'sort?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | '-id' | 'identifier' | '-identifier' | 'name' | '-name' | 'platform' | '-platform' | 'seedId' | '-seedId'",
          ).array(),
        ),
        'fields[bundleIds]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'app' | 'bundleIdCapabilities' | 'identifier' | 'name' | 'platform' | 'profiles' | 'seedId'",
          ).array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'app' | 'bundleIdCapabilities' | 'profiles'").array(),
        ),
        'fields[bundleIdCapabilities]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'bundleId' | 'capabilityType' | 'settings'").array(),
        ),
        'fields[profiles]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'bundleId' | 'certificates' | 'createdDate' | 'devices' | 'expirationDate' | 'name' | 'platform' | 'profileContent' | 'profileState' | 'profileType' | 'uuid'",
          ).array(),
        ),
        'fields[apps]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'limit[bundleIdCapabilities]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[profiles]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/bundleIds', sValidator('json', BundleIdCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/bundleIds/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[bundleIds]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'app' | 'bundleIdCapabilities' | 'identifier' | 'name' | 'platform' | 'profiles' | 'seedId'",
          ).array(),
        ),
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'app' | 'bundleIdCapabilities' | 'profiles'").array(),
        ),
        'fields[bundleIdCapabilities]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'bundleId' | 'capabilityType' | 'settings'").array(),
        ),
        'fields[profiles]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'bundleId' | 'certificates' | 'createdDate' | 'devices' | 'expirationDate' | 'name' | 'platform' | 'profileContent' | 'profileState' | 'profileType' | 'uuid'",
          ).array(),
        ),
        'fields[apps]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'limit[bundleIdCapabilities]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[profiles]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/bundleIds/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/bundleIds/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', BundleIdUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/bundleIds/:id/app',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[apps]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/bundleIds/:id/bundleIdCapabilities',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[bundleIdCapabilities]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'bundleId' | 'capabilityType' | 'settings'").array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/bundleIds/:id/profiles',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[profiles]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'bundleId' | 'certificates' | 'createdDate' | 'devices' | 'expirationDate' | 'name' | 'platform' | 'profileContent' | 'profileState' | 'profileType' | 'uuid'",
          ).array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/certificates',
    sValidator(
      'query',
      type({
        'filter[certificateType]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'IOS_DEVELOPMENT' | 'IOS_DISTRIBUTION' | 'MAC_APP_DISTRIBUTION' | 'MAC_INSTALLER_DISTRIBUTION' | 'MAC_APP_DEVELOPMENT' | 'DEVELOPER_ID_KEXT' | 'DEVELOPER_ID_APPLICATION' | 'DEVELOPMENT' | 'DISTRIBUTION'",
          ).array(),
        ),
        'filter[displayName]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[serialNumber]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[id]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'sort?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'certificateType' | '-certificateType' | 'displayName' | '-displayName' | 'id' | '-id' | 'serialNumber' | '-serialNumber'",
          ).array(),
        ),
        'fields[certificates]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'certificateContent' | 'certificateType' | 'csrContent' | 'displayName' | 'expirationDate' | 'name' | 'platform' | 'serialNumber'",
          ).array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/certificates', sValidator('json', CertificateCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/certificates/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[certificates]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'certificateContent' | 'certificateType' | 'csrContent' | 'displayName' | 'expirationDate' | 'name' | 'platform' | 'serialNumber'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/certificates/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/devices',
    sValidator(
      'query',
      type({
        'filter[name]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[platform]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'IOS' | 'MAC_OS'").array(),
        ),
        'filter[status]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'ENABLED' | 'DISABLED'").array(),
        ),
        'filter[udid]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[id]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'sort?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | '-id' | 'name' | '-name' | 'platform' | '-platform' | 'status' | '-status' | 'udid' | '-udid'",
          ).array(),
        ),
        'fields[devices]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'addedDate' | 'deviceClass' | 'model' | 'name' | 'platform' | 'status' | 'udid'",
          ).array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/devices', sValidator('json', DeviceCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/devices/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[devices]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'addedDate' | 'deviceClass' | 'model' | 'name' | 'platform' | 'status' | 'udid'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/devices/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', DeviceUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/diagnosticSignatures/:id/logs',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/endUserLicenseAgreements',
    sValidator('json', EndUserLicenseAgreementCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/endUserLicenseAgreements/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[endUserLicenseAgreements]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'agreementText' | 'app' | 'territories'").array(),
        ),
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'app' | 'territories'").array(),
        ),
        'fields[territories]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'currency'[]"),
        'limit[territories]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/endUserLicenseAgreements/:id',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/endUserLicenseAgreements/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', EndUserLicenseAgreementUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/endUserLicenseAgreements/:id/territories',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[territories]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'currency'[]"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/financeReports',
    sValidator(
      'query',
      type({
        'filter[regionCode]': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[reportDate]': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[reportType]': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'FINANCIAL' | 'FINANCE_DETAIL'").array(),
        ),
        'filter[vendorNumber]': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/gameCenterEnabledVersions/:id/compatibleVersions',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'filter[platform]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'IOS' | 'MAC_OS' | 'TV_OS'").array(),
        ),
        'filter[versionString]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[app]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[id]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'sort?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'versionString' | '-versionString'").array(),
        ),
        'fields[gameCenterEnabledVersions]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'app' | 'compatibleVersions' | 'iconAsset' | 'platform' | 'versionString'").array(),
        ),
        'fields[apps]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'app' | 'compatibleVersions'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/gameCenterEnabledVersions/:id/relationships/compatibleVersions',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/gameCenterEnabledVersions/:id/relationships/compatibleVersions',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/gameCenterEnabledVersions/:id/relationships/compatibleVersions',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/gameCenterEnabledVersions/:id/relationships/compatibleVersions',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/idfaDeclarations', sValidator('json', IdfaDeclarationCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/v1/idfaDeclarations/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/idfaDeclarations/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', IdfaDeclarationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/inAppPurchases/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[inAppPurchases]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'apps' | 'inAppPurchaseType' | 'productId' | 'referenceName' | 'state'").array(),
        ),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'apps'[]"),
        'limit[apps]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/preReleaseVersions',
    sValidator(
      'query',
      type({
        'filter[builds.expired]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[builds.processingState]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'PROCESSING' | 'FAILED' | 'INVALID' | 'VALID'").array(),
        ),
        'filter[platform]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'IOS' | 'MAC_OS' | 'TV_OS'").array(),
        ),
        'filter[version]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[app]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[builds]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'sort?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'version' | '-version'").array(),
        ),
        'fields[preReleaseVersions]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'app' | 'builds' | 'platform' | 'version'").array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'app' | 'builds'").array(),
        ),
        'fields[builds]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'fields[apps]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'limit[builds]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/preReleaseVersions/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[preReleaseVersions]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'app' | 'builds' | 'platform' | 'version'").array(),
        ),
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'app' | 'builds'").array(),
        ),
        'fields[builds]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'fields[apps]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'limit[builds]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/preReleaseVersions/:id/app',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[apps]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/preReleaseVersions/:id/builds',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[builds]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/profiles',
    sValidator(
      'query',
      type({
        'filter[name]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[profileState]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'ACTIVE' | 'INVALID'").array(),
        ),
        'filter[profileType]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'IOS_APP_DEVELOPMENT' | 'IOS_APP_STORE' | 'IOS_APP_ADHOC' | 'IOS_APP_INHOUSE' | 'MAC_APP_DEVELOPMENT' | 'MAC_APP_STORE' | 'MAC_APP_DIRECT' | 'TVOS_APP_DEVELOPMENT' | 'TVOS_APP_STORE' | 'TVOS_APP_ADHOC' | 'TVOS_APP_INHOUSE' | 'MAC_CATALYST_APP_DEVELOPMENT' | 'MAC_CATALYST_APP_STORE' | 'MAC_CATALYST_APP_DIRECT'",
          ).array(),
        ),
        'filter[id]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'sort?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | '-id' | 'name' | '-name' | 'profileState' | '-profileState' | 'profileType' | '-profileType'",
          ).array(),
        ),
        'fields[profiles]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'bundleId' | 'certificates' | 'createdDate' | 'devices' | 'expirationDate' | 'name' | 'platform' | 'profileContent' | 'profileState' | 'profileType' | 'uuid'",
          ).array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'bundleId' | 'certificates' | 'devices'").array(),
        ),
        'fields[certificates]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'certificateContent' | 'certificateType' | 'csrContent' | 'displayName' | 'expirationDate' | 'name' | 'platform' | 'serialNumber'",
          ).array(),
        ),
        'fields[devices]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'addedDate' | 'deviceClass' | 'model' | 'name' | 'platform' | 'status' | 'udid'",
          ).array(),
        ),
        'fields[bundleIds]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'app' | 'bundleIdCapabilities' | 'identifier' | 'name' | 'platform' | 'profiles' | 'seedId'",
          ).array(),
        ),
        'limit[certificates]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[devices]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/profiles', sValidator('json', ProfileCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/profiles/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[profiles]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'bundleId' | 'certificates' | 'createdDate' | 'devices' | 'expirationDate' | 'name' | 'platform' | 'profileContent' | 'profileState' | 'profileType' | 'uuid'",
          ).array(),
        ),
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'bundleId' | 'certificates' | 'devices'").array(),
        ),
        'fields[certificates]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'certificateContent' | 'certificateType' | 'csrContent' | 'displayName' | 'expirationDate' | 'name' | 'platform' | 'serialNumber'",
          ).array(),
        ),
        'fields[devices]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'addedDate' | 'deviceClass' | 'model' | 'name' | 'platform' | 'status' | 'udid'",
          ).array(),
        ),
        'fields[bundleIds]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'app' | 'bundleIdCapabilities' | 'identifier' | 'name' | 'platform' | 'profiles' | 'seedId'",
          ).array(),
        ),
        'limit[certificates]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
        'limit[devices]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/profiles/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/profiles/:id/bundleId',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[bundleIds]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'app' | 'bundleIdCapabilities' | 'identifier' | 'name' | 'platform' | 'profiles' | 'seedId'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/profiles/:id/certificates',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[certificates]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'certificateContent' | 'certificateType' | 'csrContent' | 'displayName' | 'expirationDate' | 'name' | 'platform' | 'serialNumber'",
          ).array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/profiles/:id/devices',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[devices]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'addedDate' | 'deviceClass' | 'model' | 'name' | 'platform' | 'status' | 'udid'",
          ).array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/routingAppCoverages',
    sValidator('json', RoutingAppCoverageCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/routingAppCoverages/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[routingAppCoverages]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appStoreVersion' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
          ).array(),
        ),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'appStoreVersion'[]"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/routingAppCoverages/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/routingAppCoverages/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', RoutingAppCoverageUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/salesReports',
    sValidator(
      'query',
      type({
        'filter[frequency]': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'DAILY' | 'WEEKLY' | 'MONTHLY' | 'YEARLY'").array(),
        ),
        'filter[reportDate]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[reportSubType]': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'SUMMARY' | 'DETAILED' | 'OPT_IN'").array(),
        ),
        'filter[reportType]': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'SALES' | 'PRE_ORDER' | 'NEWSSTAND' | 'SUBSCRIPTION' | 'SUBSCRIPTION_EVENT' | 'SUBSCRIBER'",
          ).array(),
        ),
        'filter[vendorNumber]': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[version]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/territories',
    sValidator(
      'query',
      type({
        'fields[territories]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'currency'[]"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/userInvitations',
    sValidator(
      'query',
      type({
        'filter[email]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[roles]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'ADMIN' | 'FINANCE' | 'TECHNICAL' | 'ACCOUNT_HOLDER' | 'READ_ONLY' | 'SALES' | 'MARKETING' | 'APP_MANAGER' | 'DEVELOPER' | 'ACCESS_TO_REPORTS' | 'CUSTOMER_SUPPORT' | 'CREATE_APPS' | 'CLOUD_MANAGED_DEVELOPER_ID' | 'CLOUD_MANAGED_APP_DISTRIBUTION'",
          ).array(),
        ),
        'filter[visibleApps]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'sort?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'email' | '-email' | 'lastName' | '-lastName'").array(),
        ),
        'fields[userInvitations]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'allAppsVisible' | 'email' | 'expirationDate' | 'firstName' | 'lastName' | 'provisioningAllowed' | 'roles' | 'visibleApps'",
          ).array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'visibleApps'[]"),
        'fields[apps]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'limit[visibleApps]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/userInvitations', sValidator('json', UserInvitationCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/userInvitations/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[userInvitations]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'allAppsVisible' | 'email' | 'expirationDate' | 'firstName' | 'lastName' | 'provisioningAllowed' | 'roles' | 'visibleApps'",
          ).array(),
        ),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'visibleApps'[]"),
        'fields[apps]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'limit[visibleApps]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/userInvitations/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/userInvitations/:id/visibleApps',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[apps]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users',
    sValidator(
      'query',
      type({
        'filter[roles]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'ADMIN' | 'FINANCE' | 'TECHNICAL' | 'ACCOUNT_HOLDER' | 'READ_ONLY' | 'SALES' | 'MARKETING' | 'APP_MANAGER' | 'DEVELOPER' | 'ACCESS_TO_REPORTS' | 'CUSTOMER_SUPPORT' | 'CREATE_APPS' | 'CLOUD_MANAGED_DEVELOPER_ID' | 'CLOUD_MANAGED_APP_DISTRIBUTION'",
          ).array(),
        ),
        'filter[username]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[visibleApps]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'sort?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'lastName' | '-lastName' | 'username' | '-username'").array(),
        ),
        'fields[users]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'allAppsVisible' | 'firstName' | 'lastName' | 'provisioningAllowed' | 'roles' | 'username' | 'visibleApps'",
          ).array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'visibleApps'[]"),
        'fields[apps]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'limit[visibleApps]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[users]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'allAppsVisible' | 'firstName' | 'lastName' | 'provisioningAllowed' | 'roles' | 'username' | 'visibleApps'",
          ).array(),
        ),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'visibleApps'[]"),
        'fields[apps]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'limit[visibleApps]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/users/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/users/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', UserUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:id/relationships/visibleApps',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users/:id/relationships/visibleApps',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', UserVisibleAppsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/users/:id/relationships/visibleApps',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', UserVisibleAppsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/users/:id/relationships/visibleApps',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', UserVisibleAppsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:id/visibleApps',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields[apps]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
