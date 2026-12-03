import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', AgeRatingDeclarationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appCategories',
    sValidator(
      'query',
      v.partial(
        v.object({
          'filter[platforms]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['IOS', 'MAC_OS', 'TV_OS'])),
          ),
          'exists[parent]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'fields[appCategories]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['parent', 'subcategories'])),
          ),
          'limit[subcategories]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appCategories/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[appCategories]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['parent', 'subcategories'])),
          ),
          'limit[subcategories]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appCategories/:id/parent',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[appCategories]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appCategories/:id/subcategories',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[appCategories]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appEncryptionDeclarations',
    sValidator(
      'query',
      v.partial(
        v.object({
          'filter[platform]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['IOS', 'MAC_OS', 'TV_OS'])),
          ),
          'filter[app]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[builds]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'fields[appEncryptionDeclarations]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'app',
                'appEncryptionDeclarationState',
                'availableOnFrenchStore',
                'builds',
                'codeValue',
                'containsProprietaryCryptography',
                'containsThirdPartyCryptography',
                'documentName',
                'documentType',
                'documentUrl',
                'exempt',
                'platform',
                'uploadedDate',
                'usesEncryption',
              ]),
            ),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('app')),
          ),
          'fields[apps]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appEncryptionDeclarations/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[appEncryptionDeclarations]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'app',
                'appEncryptionDeclarationState',
                'availableOnFrenchStore',
                'builds',
                'codeValue',
                'containsProprietaryCryptography',
                'containsThirdPartyCryptography',
                'documentName',
                'documentType',
                'documentUrl',
                'exempt',
                'platform',
                'uploadedDate',
                'usesEncryption',
              ]),
            ),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('app')),
          ),
          'fields[apps]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appEncryptionDeclarations/:id/app',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[apps]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/appEncryptionDeclarations/:id/relationships/builds',
    sValidator('param', v.object({ id: v.string() })),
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
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[appInfoLocalizations]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appInfo',
                'locale',
                'name',
                'privacyPolicyText',
                'privacyPolicyUrl',
                'subtitle',
              ]),
            ),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('appInfo')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/appInfoLocalizations/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appInfoLocalizations/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', AppInfoLocalizationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[appInfos]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'ageRatingDeclaration',
                'app',
                'appInfoLocalizations',
                'appStoreAgeRating',
                'appStoreState',
                'brazilAgeRating',
                'kidsAgeBand',
                'primaryCategory',
                'primarySubcategoryOne',
                'primarySubcategoryTwo',
                'secondaryCategory',
                'secondarySubcategoryOne',
                'secondarySubcategoryTwo',
              ]),
            ),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'ageRatingDeclaration',
                'app',
                'appInfoLocalizations',
                'primaryCategory',
                'primarySubcategoryOne',
                'primarySubcategoryTwo',
                'secondaryCategory',
                'secondarySubcategoryOne',
                'secondarySubcategoryTwo',
              ]),
            ),
          ),
          'fields[ageRatingDeclarations]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          'fields[appCategories]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
          ),
          'fields[appInfoLocalizations]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appInfo',
                'locale',
                'name',
                'privacyPolicyText',
                'privacyPolicyUrl',
                'subtitle',
              ]),
            ),
          ),
          'limit[appInfoLocalizations]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appInfos/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', AppInfoUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id/ageRatingDeclaration',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[ageRatingDeclarations]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id/appInfoLocalizations',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'filter[locale]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'fields[appInfos]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'ageRatingDeclaration',
                'app',
                'appInfoLocalizations',
                'appStoreAgeRating',
                'appStoreState',
                'brazilAgeRating',
                'kidsAgeBand',
                'primaryCategory',
                'primarySubcategoryOne',
                'primarySubcategoryTwo',
                'secondaryCategory',
                'secondarySubcategoryOne',
                'secondarySubcategoryTwo',
              ]),
            ),
          ),
          'fields[appInfoLocalizations]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appInfo',
                'locale',
                'name',
                'privacyPolicyText',
                'privacyPolicyUrl',
                'subtitle',
              ]),
            ),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('appInfo')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id/primaryCategory',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[appCategories]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id/primarySubcategoryOne',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[appCategories]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id/primarySubcategoryTwo',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[appCategories]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id/secondaryCategory',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[appCategories]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id/secondarySubcategoryOne',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[appCategories]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id/secondarySubcategoryTwo',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[appCategories]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/appPreOrders', sValidator('json', AppPreOrderCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/appPreOrders/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[appPreOrders]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'appReleaseDate', 'preOrderAvailableDate'])),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('app')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/appPreOrders/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/appPreOrders/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', AppPreOrderUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/appPreviewSets', sValidator('json', AppPreviewSetCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/appPreviewSets/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[appPreviewSets]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['appPreviews', 'appStoreVersionLocalization', 'previewType'])),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['appPreviews', 'appStoreVersionLocalization'])),
          ),
          'fields[appPreviews]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appPreviewSet',
                'assetDeliveryState',
                'fileName',
                'fileSize',
                'mimeType',
                'previewFrameTimeCode',
                'previewImage',
                'sourceFileChecksum',
                'uploadOperations',
                'uploaded',
                'videoUrl',
              ]),
            ),
          ),
          'limit[appPreviews]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/appPreviewSets/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/appPreviewSets/:id/appPreviews',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[appPreviews]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appPreviewSet',
                'assetDeliveryState',
                'fileName',
                'fileSize',
                'mimeType',
                'previewFrameTimeCode',
                'previewImage',
                'sourceFileChecksum',
                'uploadOperations',
                'uploaded',
                'videoUrl',
              ]),
            ),
          ),
          'fields[appPreviewSets]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['appPreviews', 'appStoreVersionLocalization', 'previewType'])),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('appPreviewSet')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPreviewSets/:id/relationships/appPreviews',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appPreviewSets/:id/relationships/appPreviews',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', AppPreviewSetAppPreviewsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/appPreviews', sValidator('json', AppPreviewCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/appPreviews/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[appPreviews]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appPreviewSet',
                'assetDeliveryState',
                'fileName',
                'fileSize',
                'mimeType',
                'previewFrameTimeCode',
                'previewImage',
                'sourceFileChecksum',
                'uploadOperations',
                'uploaded',
                'videoUrl',
              ]),
            ),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('appPreviewSet')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/appPreviews/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/appPreviews/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', AppPreviewUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPricePoints',
    sValidator(
      'query',
      v.partial(
        v.object({
          'filter[priceTier]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[territory]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'fields[appPricePoints]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['customerPrice', 'priceTier', 'proceeds', 'territory'])),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['priceTier', 'territory'])),
          ),
          'fields[territories]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('currency')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPricePoints/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[appPricePoints]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['customerPrice', 'priceTier', 'proceeds', 'territory'])),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['priceTier', 'territory'])),
          ),
          'fields[territories]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('currency')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPricePoints/:id/territory',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[territories]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('currency')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPriceTiers',
    sValidator(
      'query',
      v.partial(
        v.object({
          'filter[id]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'fields[appPriceTiers]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('pricePoints')),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('pricePoints')),
          ),
          'fields[appPricePoints]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['customerPrice', 'priceTier', 'proceeds', 'territory'])),
          ),
          'limit[pricePoints]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPriceTiers/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[appPriceTiers]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('pricePoints')),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('pricePoints')),
          ),
          'fields[appPricePoints]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['customerPrice', 'priceTier', 'proceeds', 'territory'])),
          ),
          'limit[pricePoints]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPriceTiers/:id/pricePoints',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[appPricePoints]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['customerPrice', 'priceTier', 'proceeds', 'territory'])),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPrices/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[appPrices]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'priceTier'])),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'priceTier'])),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/appScreenshotSets', sValidator('json', AppScreenshotSetCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/appScreenshotSets/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[appScreenshotSets]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appScreenshots',
                'appStoreVersionLocalization',
                'screenshotDisplayType',
              ]),
            ),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['appScreenshots', 'appStoreVersionLocalization'])),
          ),
          'fields[appScreenshots]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appScreenshotSet',
                'assetDeliveryState',
                'assetToken',
                'assetType',
                'fileName',
                'fileSize',
                'imageAsset',
                'sourceFileChecksum',
                'uploadOperations',
                'uploaded',
              ]),
            ),
          ),
          'limit[appScreenshots]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/appScreenshotSets/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/appScreenshotSets/:id/appScreenshots',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[appScreenshotSets]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appScreenshots',
                'appStoreVersionLocalization',
                'screenshotDisplayType',
              ]),
            ),
          ),
          'fields[appScreenshots]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appScreenshotSet',
                'assetDeliveryState',
                'assetToken',
                'assetType',
                'fileName',
                'fileSize',
                'imageAsset',
                'sourceFileChecksum',
                'uploadOperations',
                'uploaded',
              ]),
            ),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('appScreenshotSet')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appScreenshotSets/:id/relationships/appScreenshots',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appScreenshotSets/:id/relationships/appScreenshots',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', AppScreenshotSetAppScreenshotsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/appScreenshots', sValidator('json', AppScreenshotCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/appScreenshots/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[appScreenshots]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appScreenshotSet',
                'assetDeliveryState',
                'assetToken',
                'assetType',
                'fileName',
                'fileSize',
                'imageAsset',
                'sourceFileChecksum',
                'uploadOperations',
                'uploaded',
              ]),
            ),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('appScreenshotSet')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/appScreenshots/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/appScreenshots/:id',
    sValidator('param', v.object({ id: v.string() })),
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
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[appStoreReviewAttachments]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appStoreReviewDetail',
                'assetDeliveryState',
                'fileName',
                'fileSize',
                'sourceFileChecksum',
                'uploadOperations',
                'uploaded',
              ]),
            ),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('appStoreReviewDetail')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/appStoreReviewAttachments/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appStoreReviewAttachments/:id',
    sValidator('param', v.object({ id: v.string() })),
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
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[appStoreReviewDetails]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appStoreReviewAttachments',
                'appStoreVersion',
                'contactEmail',
                'contactFirstName',
                'contactLastName',
                'contactPhone',
                'demoAccountName',
                'demoAccountPassword',
                'demoAccountRequired',
                'notes',
              ]),
            ),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['appStoreReviewAttachments', 'appStoreVersion'])),
          ),
          'fields[appStoreReviewAttachments]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appStoreReviewDetail',
                'assetDeliveryState',
                'fileName',
                'fileSize',
                'sourceFileChecksum',
                'uploadOperations',
                'uploaded',
              ]),
            ),
          ),
          'limit[appStoreReviewAttachments]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appStoreReviewDetails/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', AppStoreReviewDetailUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreReviewDetails/:id/appStoreReviewAttachments',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[appStoreReviewDetails]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appStoreReviewAttachments',
                'appStoreVersion',
                'contactEmail',
                'contactFirstName',
                'contactLastName',
                'contactPhone',
                'demoAccountName',
                'demoAccountPassword',
                'demoAccountRequired',
                'notes',
              ]),
            ),
          ),
          'fields[appStoreReviewAttachments]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appStoreReviewDetail',
                'assetDeliveryState',
                'fileName',
                'fileSize',
                'sourceFileChecksum',
                'uploadOperations',
                'uploaded',
              ]),
            ),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('appStoreReviewDetail')),
          ),
        }),
      ),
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
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[appStoreVersionLocalizations]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appPreviewSets',
                'appScreenshotSets',
                'appStoreVersion',
                'description',
                'keywords',
                'locale',
                'marketingUrl',
                'promotionalText',
                'supportUrl',
                'whatsNew',
              ]),
            ),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['appPreviewSets', 'appScreenshotSets', 'appStoreVersion'])),
          ),
          'fields[appScreenshotSets]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appScreenshots',
                'appStoreVersionLocalization',
                'screenshotDisplayType',
              ]),
            ),
          ),
          'fields[appPreviewSets]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['appPreviews', 'appStoreVersionLocalization', 'previewType'])),
          ),
          'limit[appPreviewSets]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
          'limit[appScreenshotSets]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/appStoreVersionLocalizations/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appStoreVersionLocalizations/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', AppStoreVersionLocalizationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersionLocalizations/:id/appPreviewSets',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'filter[previewType]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'IPHONE_65',
                'IPHONE_58',
                'IPHONE_55',
                'IPHONE_47',
                'IPHONE_40',
                'IPHONE_35',
                'IPAD_PRO_3GEN_129',
                'IPAD_PRO_3GEN_11',
                'IPAD_PRO_129',
                'IPAD_105',
                'IPAD_97',
                'DESKTOP',
                'WATCH_SERIES_4',
                'WATCH_SERIES_3',
                'APPLE_TV',
              ]),
            ),
          ),
          'fields[appStoreVersionLocalizations]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appPreviewSets',
                'appScreenshotSets',
                'appStoreVersion',
                'description',
                'keywords',
                'locale',
                'marketingUrl',
                'promotionalText',
                'supportUrl',
                'whatsNew',
              ]),
            ),
          ),
          'fields[appPreviews]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appPreviewSet',
                'assetDeliveryState',
                'fileName',
                'fileSize',
                'mimeType',
                'previewFrameTimeCode',
                'previewImage',
                'sourceFileChecksum',
                'uploadOperations',
                'uploaded',
                'videoUrl',
              ]),
            ),
          ),
          'fields[appPreviewSets]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['appPreviews', 'appStoreVersionLocalization', 'previewType'])),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['appPreviews', 'appStoreVersionLocalization'])),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersionLocalizations/:id/appScreenshotSets',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'filter[screenshotDisplayType]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          'fields[appStoreVersionLocalizations]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appPreviewSets',
                'appScreenshotSets',
                'appStoreVersion',
                'description',
                'keywords',
                'locale',
                'marketingUrl',
                'promotionalText',
                'supportUrl',
                'whatsNew',
              ]),
            ),
          ),
          'fields[appScreenshotSets]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appScreenshots',
                'appStoreVersionLocalization',
                'screenshotDisplayType',
              ]),
            ),
          ),
          'fields[appScreenshots]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appScreenshotSet',
                'assetDeliveryState',
                'assetToken',
                'assetType',
                'fileName',
                'fileSize',
                'imageAsset',
                'sourceFileChecksum',
                'uploadOperations',
                'uploaded',
              ]),
            ),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['appScreenshots', 'appStoreVersionLocalization'])),
          ),
        }),
      ),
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
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appStoreVersionPhasedReleases/:id',
    sValidator('param', v.object({ id: v.string() })),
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
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/appStoreVersions', sValidator('json', AppStoreVersionCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/appStoreVersions/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[appStoreVersions]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'ageRatingDeclaration',
                'app',
                'appStoreReviewDetail',
                'appStoreVersionLocalizations',
                'appStoreVersionPhasedRelease',
                'appStoreVersionSubmission',
                'build',
                'idfaDeclaration',
                'routingAppCoverage',
              ]),
            ),
          ),
          'fields[appStoreVersionLocalizations]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appPreviewSets',
                'appScreenshotSets',
                'appStoreVersion',
                'description',
                'keywords',
                'locale',
                'marketingUrl',
                'promotionalText',
                'supportUrl',
                'whatsNew',
              ]),
            ),
          ),
          'fields[idfaDeclarations]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appStoreVersion',
                'attributesActionWithPreviousAd',
                'attributesAppInstallationToPreviousAd',
                'honorsLimitedAdTracking',
                'servesAds',
              ]),
            ),
          ),
          'fields[routingAppCoverages]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appStoreVersion',
                'assetDeliveryState',
                'fileName',
                'fileSize',
                'sourceFileChecksum',
                'uploadOperations',
                'uploaded',
              ]),
            ),
          ),
          'fields[appStoreVersionPhasedReleases]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appStoreVersion',
                'currentDayNumber',
                'phasedReleaseState',
                'startDate',
                'totalPauseDuration',
              ]),
            ),
          ),
          'fields[ageRatingDeclarations]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'alcoholTobaccoOrDrugUseOrReferences',
                'gamblingAndContests',
                'gamblingSimulated',
                'horrorOrFearThemes',
                'kidsAgeBand',
                'matureOrSuggestiveThemes',
                'medicalOrTreatmentInformation',
                'profanityOrCrudeHumor',
                'sexualContentGraphicAndNudity',
                'sexualContentOrNudity',
                'unrestrictedWebAccess',
                'violenceCartoonOrFantasy',
                'violenceRealistic',
                'violenceRealisticProlongedGraphicOrSadistic',
              ]),
            ),
          ),
          'fields[appStoreReviewDetails]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appStoreReviewAttachments',
                'appStoreVersion',
                'contactEmail',
                'contactFirstName',
                'contactLastName',
                'contactPhone',
                'demoAccountName',
                'demoAccountPassword',
                'demoAccountRequired',
                'notes',
              ]),
            ),
          ),
          'fields[builds]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          'fields[appStoreVersionSubmissions]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('appStoreVersion')),
          ),
          'limit[appStoreVersionLocalizations]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/appStoreVersions/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/appStoreVersions/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', AppStoreVersionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersions/:id/ageRatingDeclaration',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[ageRatingDeclarations]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'alcoholTobaccoOrDrugUseOrReferences',
                'gamblingAndContests',
                'gamblingSimulated',
                'horrorOrFearThemes',
                'kidsAgeBand',
                'matureOrSuggestiveThemes',
                'medicalOrTreatmentInformation',
                'profanityOrCrudeHumor',
                'sexualContentGraphicAndNudity',
                'sexualContentOrNudity',
                'unrestrictedWebAccess',
                'violenceCartoonOrFantasy',
                'violenceRealistic',
                'violenceRealisticProlongedGraphicOrSadistic',
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersions/:id/appStoreReviewDetail',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[appStoreReviewDetails]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appStoreReviewAttachments',
                'appStoreVersion',
                'contactEmail',
                'contactFirstName',
                'contactLastName',
                'contactPhone',
                'demoAccountName',
                'demoAccountPassword',
                'demoAccountRequired',
                'notes',
              ]),
            ),
          ),
          'fields[appStoreVersions]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          'fields[appStoreReviewAttachments]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appStoreReviewDetail',
                'assetDeliveryState',
                'fileName',
                'fileSize',
                'sourceFileChecksum',
                'uploadOperations',
                'uploaded',
              ]),
            ),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['appStoreReviewAttachments', 'appStoreVersion'])),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersions/:id/appStoreVersionLocalizations',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[appStoreVersionLocalizations]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appPreviewSets',
                'appScreenshotSets',
                'appStoreVersion',
                'description',
                'keywords',
                'locale',
                'marketingUrl',
                'promotionalText',
                'supportUrl',
                'whatsNew',
              ]),
            ),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersions/:id/appStoreVersionPhasedRelease',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[appStoreVersionPhasedReleases]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appStoreVersion',
                'currentDayNumber',
                'phasedReleaseState',
                'startDate',
                'totalPauseDuration',
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersions/:id/appStoreVersionSubmission',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[appStoreVersions]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          'fields[appStoreVersionSubmissions]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('appStoreVersion')),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('appStoreVersion')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersions/:id/build',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[builds]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersions/:id/idfaDeclaration',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[idfaDeclarations]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appStoreVersion',
                'attributesActionWithPreviousAd',
                'attributesAppInstallationToPreviousAd',
                'honorsLimitedAdTracking',
                'servesAds',
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersions/:id/relationships/build',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appStoreVersions/:id/relationships/build',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', AppStoreVersionBuildLinkageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersions/:id/routingAppCoverage',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[routingAppCoverages]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appStoreVersion',
                'assetDeliveryState',
                'fileName',
                'fileSize',
                'sourceFileChecksum',
                'uploadOperations',
                'uploaded',
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps',
    sValidator(
      'query',
      v.partial(
        v.object({
          'filter[appStoreVersions.appStoreState]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          'filter[appStoreVersions.platform]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['IOS', 'MAC_OS', 'TV_OS'])),
          ),
          'filter[bundleId]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[name]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[sku]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[appStoreVersions]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[id]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'exists[gameCenterEnabledVersions]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['bundleId', '-bundleId', 'name', '-name', 'sku', '-sku'])),
          ),
          'fields[apps]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appInfos',
                'appStoreVersions',
                'availableTerritories',
                'betaAppLocalizations',
                'betaAppReviewDetail',
                'betaGroups',
                'betaLicenseAgreement',
                'builds',
                'endUserLicenseAgreement',
                'gameCenterEnabledVersions',
                'inAppPurchases',
                'preOrder',
                'preReleaseVersions',
                'prices',
              ]),
            ),
          ),
          'fields[betaGroups]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'app',
                'betaTesters',
                'builds',
                'createdDate',
                'feedbackEnabled',
                'isInternalGroup',
                'name',
                'publicLink',
                'publicLinkEnabled',
                'publicLinkId',
                'publicLinkLimit',
                'publicLinkLimitEnabled',
              ]),
            ),
          ),
          'fields[perfPowerMetrics]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['deviceType', 'metricType', 'platform'])),
          ),
          'fields[appInfos]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'ageRatingDeclaration',
                'app',
                'appInfoLocalizations',
                'appStoreAgeRating',
                'appStoreState',
                'brazilAgeRating',
                'kidsAgeBand',
                'primaryCategory',
                'primarySubcategoryOne',
                'primarySubcategoryTwo',
                'secondaryCategory',
                'secondarySubcategoryOne',
                'secondarySubcategoryTwo',
              ]),
            ),
          ),
          'fields[appPreOrders]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'appReleaseDate', 'preOrderAvailableDate'])),
          ),
          'fields[preReleaseVersions]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'builds', 'platform', 'version'])),
          ),
          'fields[appPrices]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'priceTier'])),
          ),
          'fields[inAppPurchases]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist(['apps', 'inAppPurchaseType', 'productId', 'referenceName', 'state']),
            ),
          ),
          'fields[betaAppReviewDetails]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'app',
                'contactEmail',
                'contactFirstName',
                'contactLastName',
                'contactPhone',
                'demoAccountName',
                'demoAccountPassword',
                'demoAccountRequired',
                'notes',
              ]),
            ),
          ),
          'fields[territories]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('currency')),
          ),
          'fields[gameCenterEnabledVersions]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist(['app', 'compatibleVersions', 'iconAsset', 'platform', 'versionString']),
            ),
          ),
          'fields[appStoreVersions]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          'fields[builds]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          'fields[betaAppLocalizations]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'app',
                'description',
                'feedbackEmail',
                'locale',
                'marketingUrl',
                'privacyPolicyUrl',
                'tvOsPrivacyPolicy',
              ]),
            ),
          ),
          'fields[betaLicenseAgreements]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['agreementText', 'app'])),
          ),
          'fields[endUserLicenseAgreements]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['agreementText', 'app', 'territories'])),
          ),
          'limit[appInfos]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
          'limit[appStoreVersions]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
          'limit[availableTerritories]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
          'limit[betaAppLocalizations]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
          'limit[betaGroups]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
          'limit[builds]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
          'limit[gameCenterEnabledVersions]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
          'limit[inAppPurchases]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
          'limit[preReleaseVersions]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
          'limit[prices]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[apps]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appInfos',
                'appStoreVersions',
                'availableTerritories',
                'betaAppLocalizations',
                'betaAppReviewDetail',
                'betaGroups',
                'betaLicenseAgreement',
                'builds',
                'endUserLicenseAgreement',
                'gameCenterEnabledVersions',
                'inAppPurchases',
                'preOrder',
                'preReleaseVersions',
                'prices',
              ]),
            ),
          ),
          'fields[betaGroups]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'app',
                'betaTesters',
                'builds',
                'createdDate',
                'feedbackEnabled',
                'isInternalGroup',
                'name',
                'publicLink',
                'publicLinkEnabled',
                'publicLinkId',
                'publicLinkLimit',
                'publicLinkLimitEnabled',
              ]),
            ),
          ),
          'fields[perfPowerMetrics]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['deviceType', 'metricType', 'platform'])),
          ),
          'fields[appInfos]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'ageRatingDeclaration',
                'app',
                'appInfoLocalizations',
                'appStoreAgeRating',
                'appStoreState',
                'brazilAgeRating',
                'kidsAgeBand',
                'primaryCategory',
                'primarySubcategoryOne',
                'primarySubcategoryTwo',
                'secondaryCategory',
                'secondarySubcategoryOne',
                'secondarySubcategoryTwo',
              ]),
            ),
          ),
          'fields[appPreOrders]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'appReleaseDate', 'preOrderAvailableDate'])),
          ),
          'fields[preReleaseVersions]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'builds', 'platform', 'version'])),
          ),
          'fields[appPrices]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'priceTier'])),
          ),
          'fields[inAppPurchases]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist(['apps', 'inAppPurchaseType', 'productId', 'referenceName', 'state']),
            ),
          ),
          'fields[betaAppReviewDetails]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'app',
                'contactEmail',
                'contactFirstName',
                'contactLastName',
                'contactPhone',
                'demoAccountName',
                'demoAccountPassword',
                'demoAccountRequired',
                'notes',
              ]),
            ),
          ),
          'fields[territories]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('currency')),
          ),
          'fields[gameCenterEnabledVersions]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist(['app', 'compatibleVersions', 'iconAsset', 'platform', 'versionString']),
            ),
          ),
          'fields[appStoreVersions]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          'fields[builds]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          'fields[betaAppLocalizations]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'app',
                'description',
                'feedbackEmail',
                'locale',
                'marketingUrl',
                'privacyPolicyUrl',
                'tvOsPrivacyPolicy',
              ]),
            ),
          ),
          'fields[betaLicenseAgreements]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['agreementText', 'app'])),
          ),
          'fields[endUserLicenseAgreements]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['agreementText', 'app', 'territories'])),
          ),
          'limit[appInfos]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
          'limit[appStoreVersions]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
          'limit[availableTerritories]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
          'limit[betaAppLocalizations]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
          'limit[betaGroups]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
          'limit[builds]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
          'limit[gameCenterEnabledVersions]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
          'limit[inAppPurchases]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
          'limit[preReleaseVersions]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
          'limit[prices]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/apps/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', AppUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/appInfos',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[ageRatingDeclarations]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          'fields[appInfos]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'ageRatingDeclaration',
                'app',
                'appInfoLocalizations',
                'appStoreAgeRating',
                'appStoreState',
                'brazilAgeRating',
                'kidsAgeBand',
                'primaryCategory',
                'primarySubcategoryOne',
                'primarySubcategoryTwo',
                'secondaryCategory',
                'secondarySubcategoryOne',
                'secondarySubcategoryTwo',
              ]),
            ),
          ),
          'fields[appCategories]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
          ),
          'fields[appInfoLocalizations]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appInfo',
                'locale',
                'name',
                'privacyPolicyText',
                'privacyPolicyUrl',
                'subtitle',
              ]),
            ),
          ),
          'fields[apps]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'app',
                'appInfoLocalizations',
                'primaryCategory',
                'primarySubcategoryOne',
                'primarySubcategoryTwo',
                'secondaryCategory',
                'secondarySubcategoryOne',
                'secondarySubcategoryTwo',
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/appStoreVersions',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'filter[appStoreState]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          'filter[platform]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['IOS', 'MAC_OS', 'TV_OS'])),
          ),
          'filter[versionString]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[id]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'fields[idfaDeclarations]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appStoreVersion',
                'attributesActionWithPreviousAd',
                'attributesAppInstallationToPreviousAd',
                'honorsLimitedAdTracking',
                'servesAds',
              ]),
            ),
          ),
          'fields[appStoreVersionLocalizations]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appPreviewSets',
                'appScreenshotSets',
                'appStoreVersion',
                'description',
                'keywords',
                'locale',
                'marketingUrl',
                'promotionalText',
                'supportUrl',
                'whatsNew',
              ]),
            ),
          ),
          'fields[routingAppCoverages]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appStoreVersion',
                'assetDeliveryState',
                'fileName',
                'fileSize',
                'sourceFileChecksum',
                'uploadOperations',
                'uploaded',
              ]),
            ),
          ),
          'fields[appStoreVersionPhasedReleases]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appStoreVersion',
                'currentDayNumber',
                'phasedReleaseState',
                'startDate',
                'totalPauseDuration',
              ]),
            ),
          ),
          'fields[ageRatingDeclarations]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'alcoholTobaccoOrDrugUseOrReferences',
                'gamblingAndContests',
                'gamblingSimulated',
                'horrorOrFearThemes',
                'kidsAgeBand',
                'matureOrSuggestiveThemes',
                'medicalOrTreatmentInformation',
                'profanityOrCrudeHumor',
                'sexualContentGraphicAndNudity',
                'sexualContentOrNudity',
                'unrestrictedWebAccess',
                'violenceCartoonOrFantasy',
                'violenceRealistic',
                'violenceRealisticProlongedGraphicOrSadistic',
              ]),
            ),
          ),
          'fields[appStoreReviewDetails]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appStoreReviewAttachments',
                'appStoreVersion',
                'contactEmail',
                'contactFirstName',
                'contactLastName',
                'contactPhone',
                'demoAccountName',
                'demoAccountPassword',
                'demoAccountRequired',
                'notes',
              ]),
            ),
          ),
          'fields[appStoreVersions]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          'fields[builds]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          'fields[appStoreVersionSubmissions]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('appStoreVersion')),
          ),
          'fields[apps]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'ageRatingDeclaration',
                'app',
                'appStoreReviewDetail',
                'appStoreVersionLocalizations',
                'appStoreVersionPhasedRelease',
                'appStoreVersionSubmission',
                'build',
                'idfaDeclaration',
                'routingAppCoverage',
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/availableTerritories',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[territories]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('currency')),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/betaAppLocalizations',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[betaAppLocalizations]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'app',
                'description',
                'feedbackEmail',
                'locale',
                'marketingUrl',
                'privacyPolicyUrl',
                'tvOsPrivacyPolicy',
              ]),
            ),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/betaAppReviewDetail',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[betaAppReviewDetails]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'app',
                'contactEmail',
                'contactFirstName',
                'contactLastName',
                'contactPhone',
                'demoAccountName',
                'demoAccountPassword',
                'demoAccountRequired',
                'notes',
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/betaGroups',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[betaGroups]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'app',
                'betaTesters',
                'builds',
                'createdDate',
                'feedbackEnabled',
                'isInternalGroup',
                'name',
                'publicLink',
                'publicLinkEnabled',
                'publicLinkId',
                'publicLinkLimit',
                'publicLinkLimitEnabled',
              ]),
            ),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/betaLicenseAgreement',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[betaLicenseAgreements]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['agreementText', 'app'])),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/builds',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[builds]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/endUserLicenseAgreement',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[endUserLicenseAgreements]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['agreementText', 'app', 'territories'])),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/gameCenterEnabledVersions',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'filter[platform]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['IOS', 'MAC_OS', 'TV_OS'])),
          ),
          'filter[versionString]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[id]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['versionString', '-versionString'])),
          ),
          'fields[gameCenterEnabledVersions]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist(['app', 'compatibleVersions', 'iconAsset', 'platform', 'versionString']),
            ),
          ),
          'fields[apps]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'compatibleVersions'])),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/inAppPurchases',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'filter[inAppPurchaseType]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'AUTOMATICALLY_RENEWABLE_SUBSCRIPTION',
                'NON_CONSUMABLE',
                'CONSUMABLE',
                'NON_RENEWING_SUBSCRIPTION',
                'FREE_SUBSCRIPTION',
              ]),
            ),
          ),
          'filter[canBeSubmitted]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'inAppPurchaseType',
                '-inAppPurchaseType',
                'productId',
                '-productId',
                'referenceName',
                '-referenceName',
              ]),
            ),
          ),
          'fields[inAppPurchases]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist(['apps', 'inAppPurchaseType', 'productId', 'referenceName', 'state']),
            ),
          ),
          'fields[apps]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('apps')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/perfPowerMetrics',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'filter[deviceType]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[metricType]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'DISK',
                'HANG',
                'BATTERY',
                'LAUNCH',
                'MEMORY',
                'ANIMATION',
                'TERMINATION',
              ]),
            ),
          ),
          'filter[platform]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('IOS')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/preOrder',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[appPreOrders]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'appReleaseDate', 'preOrderAvailableDate'])),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/preReleaseVersions',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[preReleaseVersions]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'builds', 'platform', 'version'])),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/prices',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[appPrices]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'priceTier'])),
          ),
          'fields[appPriceTiers]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('pricePoints')),
          ),
          'fields[apps]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'priceTier'])),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/apps/:id/relationships/betaTesters',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', AppBetaTestersLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaAppLocalizations',
    sValidator(
      'query',
      v.partial(
        v.object({
          'filter[locale]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[app]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'fields[betaAppLocalizations]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'app',
                'description',
                'feedbackEmail',
                'locale',
                'marketingUrl',
                'privacyPolicyUrl',
                'tvOsPrivacyPolicy',
              ]),
            ),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('app')),
          ),
          'fields[apps]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
        }),
      ),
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
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[betaAppLocalizations]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'app',
                'description',
                'feedbackEmail',
                'locale',
                'marketingUrl',
                'privacyPolicyUrl',
                'tvOsPrivacyPolicy',
              ]),
            ),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('app')),
          ),
          'fields[apps]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/betaAppLocalizations/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/betaAppLocalizations/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', BetaAppLocalizationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaAppLocalizations/:id/app',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[apps]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaAppReviewDetails',
    sValidator(
      'query',
      v.object({
        'filter[app]': v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        'fields[betaAppReviewDetails]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'app',
                'contactEmail',
                'contactFirstName',
                'contactLastName',
                'contactPhone',
                'demoAccountName',
                'demoAccountPassword',
                'demoAccountRequired',
                'notes',
              ]),
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('app')),
          ),
        ),
        'fields[apps]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaAppReviewDetails/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[betaAppReviewDetails]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'app',
                'contactEmail',
                'contactFirstName',
                'contactLastName',
                'contactPhone',
                'demoAccountName',
                'demoAccountPassword',
                'demoAccountRequired',
                'notes',
              ]),
            ),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('app')),
          ),
          'fields[apps]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/betaAppReviewDetails/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', BetaAppReviewDetailUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaAppReviewDetails/:id/app',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[apps]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaAppReviewSubmissions',
    sValidator(
      'query',
      v.object({
        'filter[betaReviewState]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['WAITING_FOR_REVIEW', 'IN_REVIEW', 'REJECTED', 'APPROVED'])),
          ),
        ),
        'filter[build]': v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        'fields[betaAppReviewSubmissions]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['betaReviewState', 'build'])),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('build')),
          ),
        ),
        'fields[builds]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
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
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[betaAppReviewSubmissions]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['betaReviewState', 'build'])),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('build')),
          ),
          'fields[builds]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaAppReviewSubmissions/:id/build',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[builds]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaBuildLocalizations',
    sValidator(
      'query',
      v.partial(
        v.object({
          'filter[locale]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[build]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'fields[betaBuildLocalizations]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['build', 'locale', 'whatsNew'])),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('build')),
          ),
          'fields[builds]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
        }),
      ),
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
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[betaBuildLocalizations]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['build', 'locale', 'whatsNew'])),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('build')),
          ),
          'fields[builds]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/betaBuildLocalizations/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/betaBuildLocalizations/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', BetaBuildLocalizationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaBuildLocalizations/:id/build',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[builds]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaGroups',
    sValidator(
      'query',
      v.partial(
        v.object({
          'filter[isInternalGroup]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[name]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[publicLink]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[publicLinkEnabled]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[publicLinkLimitEnabled]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[app]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[builds]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[id]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'createdDate',
                '-createdDate',
                'name',
                '-name',
                'publicLinkEnabled',
                '-publicLinkEnabled',
                'publicLinkLimit',
                '-publicLinkLimit',
              ]),
            ),
          ),
          'fields[betaGroups]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'app',
                'betaTesters',
                'builds',
                'createdDate',
                'feedbackEnabled',
                'isInternalGroup',
                'name',
                'publicLink',
                'publicLinkEnabled',
                'publicLinkId',
                'publicLinkLimit',
                'publicLinkLimitEnabled',
              ]),
            ),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'betaTesters', 'builds'])),
          ),
          'fields[builds]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          'fields[betaTesters]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'apps',
                'betaGroups',
                'builds',
                'email',
                'firstName',
                'inviteType',
                'lastName',
              ]),
            ),
          ),
          'fields[apps]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          'limit[betaTesters]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
          'limit[builds]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(1000),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/betaGroups', sValidator('json', BetaGroupCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/betaGroups/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[betaGroups]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'app',
                'betaTesters',
                'builds',
                'createdDate',
                'feedbackEnabled',
                'isInternalGroup',
                'name',
                'publicLink',
                'publicLinkEnabled',
                'publicLinkId',
                'publicLinkLimit',
                'publicLinkLimitEnabled',
              ]),
            ),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'betaTesters', 'builds'])),
          ),
          'fields[builds]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          'fields[betaTesters]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'apps',
                'betaGroups',
                'builds',
                'email',
                'firstName',
                'inviteType',
                'lastName',
              ]),
            ),
          ),
          'fields[apps]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          'limit[betaTesters]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
          'limit[builds]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(1000),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/betaGroups/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/betaGroups/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', BetaGroupUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaGroups/:id/app',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[apps]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaGroups/:id/betaTesters',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[betaTesters]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'apps',
                'betaGroups',
                'builds',
                'email',
                'firstName',
                'inviteType',
                'lastName',
              ]),
            ),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaGroups/:id/builds',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[builds]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaGroups/:id/relationships/betaTesters',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/betaGroups/:id/relationships/betaTesters',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', BetaGroupBetaTestersLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/betaGroups/:id/relationships/betaTesters',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', BetaGroupBetaTestersLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaGroups/:id/relationships/builds',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/betaGroups/:id/relationships/builds',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', BetaGroupBuildsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/betaGroups/:id/relationships/builds',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', BetaGroupBuildsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaLicenseAgreements',
    sValidator(
      'query',
      v.partial(
        v.object({
          'filter[app]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'fields[betaLicenseAgreements]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['agreementText', 'app'])),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('app')),
          ),
          'fields[apps]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaLicenseAgreements/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[betaLicenseAgreements]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['agreementText', 'app'])),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('app')),
          ),
          'fields[apps]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/betaLicenseAgreements/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', BetaLicenseAgreementUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaLicenseAgreements/:id/app',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[apps]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          'filter[email]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[firstName]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[inviteType]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['EMAIL', 'PUBLIC_LINK'])),
          ),
          'filter[lastName]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[apps]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[betaGroups]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[builds]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'email',
                '-email',
                'firstName',
                '-firstName',
                'inviteType',
                '-inviteType',
                'lastName',
                '-lastName',
              ]),
            ),
          ),
          'fields[betaTesters]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'apps',
                'betaGroups',
                'builds',
                'email',
                'firstName',
                'inviteType',
                'lastName',
              ]),
            ),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['apps', 'betaGroups', 'builds'])),
          ),
          'fields[betaGroups]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'app',
                'betaTesters',
                'builds',
                'createdDate',
                'feedbackEnabled',
                'isInternalGroup',
                'name',
                'publicLink',
                'publicLinkEnabled',
                'publicLinkId',
                'publicLinkLimit',
                'publicLinkLimitEnabled',
              ]),
            ),
          ),
          'fields[builds]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          'fields[apps]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          'limit[apps]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
          'limit[betaGroups]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
          'limit[builds]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/betaTesters', sValidator('json', BetaTesterCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/betaTesters/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[betaTesters]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'apps',
                'betaGroups',
                'builds',
                'email',
                'firstName',
                'inviteType',
                'lastName',
              ]),
            ),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['apps', 'betaGroups', 'builds'])),
          ),
          'fields[betaGroups]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'app',
                'betaTesters',
                'builds',
                'createdDate',
                'feedbackEnabled',
                'isInternalGroup',
                'name',
                'publicLink',
                'publicLinkEnabled',
                'publicLinkId',
                'publicLinkLimit',
                'publicLinkLimitEnabled',
              ]),
            ),
          ),
          'fields[builds]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          'fields[apps]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          'limit[apps]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
          'limit[betaGroups]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
          'limit[builds]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/betaTesters/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/betaTesters/:id/apps',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[apps]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaTesters/:id/betaGroups',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[betaGroups]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'app',
                'betaTesters',
                'builds',
                'createdDate',
                'feedbackEnabled',
                'isInternalGroup',
                'name',
                'publicLink',
                'publicLinkEnabled',
                'publicLinkId',
                'publicLinkLimit',
                'publicLinkLimitEnabled',
              ]),
            ),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaTesters/:id/builds',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[builds]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaTesters/:id/relationships/apps',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/betaTesters/:id/relationships/apps',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', BetaTesterAppsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaTesters/:id/relationships/betaGroups',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/betaTesters/:id/relationships/betaGroups',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', BetaTesterBetaGroupsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/betaTesters/:id/relationships/betaGroups',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', BetaTesterBetaGroupsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaTesters/:id/relationships/builds',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/betaTesters/:id/relationships/builds',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', BetaTesterBuildsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/betaTesters/:id/relationships/builds',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', BetaTesterBuildsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/buildBetaDetails',
    sValidator(
      'query',
      v.partial(
        v.object({
          'filter[build]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[id]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'fields[buildBetaDetails]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'autoNotifyEnabled',
                'build',
                'externalBuildState',
                'internalBuildState',
              ]),
            ),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('build')),
          ),
          'fields[builds]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/buildBetaDetails/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[buildBetaDetails]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'autoNotifyEnabled',
                'build',
                'externalBuildState',
                'internalBuildState',
              ]),
            ),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('build')),
          ),
          'fields[builds]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/buildBetaDetails/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', BuildBetaDetailUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/buildBetaDetails/:id/build',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[builds]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          'filter[betaAppReviewSubmission.betaReviewState]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['WAITING_FOR_REVIEW', 'IN_REVIEW', 'REJECTED', 'APPROVED'])),
          ),
          'filter[expired]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[preReleaseVersion.platform]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['IOS', 'MAC_OS', 'TV_OS'])),
          ),
          'filter[preReleaseVersion.version]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[processingState]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['PROCESSING', 'FAILED', 'INVALID', 'VALID'])),
          ),
          'filter[usesNonExemptEncryption]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[version]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[app]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[appStoreVersion]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[betaGroups]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[preReleaseVersion]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[id]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'preReleaseVersion',
                '-preReleaseVersion',
                'uploadedDate',
                '-uploadedDate',
                'version',
                '-version',
              ]),
            ),
          ),
          'fields[builds]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'app',
                'appEncryptionDeclaration',
                'appStoreVersion',
                'betaAppReviewSubmission',
                'betaBuildLocalizations',
                'buildBetaDetail',
                'icons',
                'individualTesters',
                'preReleaseVersion',
              ]),
            ),
          ),
          'fields[appEncryptionDeclarations]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'app',
                'appEncryptionDeclarationState',
                'availableOnFrenchStore',
                'builds',
                'codeValue',
                'containsProprietaryCryptography',
                'containsThirdPartyCryptography',
                'documentName',
                'documentType',
                'documentUrl',
                'exempt',
                'platform',
                'uploadedDate',
                'usesEncryption',
              ]),
            ),
          ),
          'fields[betaAppReviewSubmissions]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['betaReviewState', 'build'])),
          ),
          'fields[buildBetaDetails]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'autoNotifyEnabled',
                'build',
                'externalBuildState',
                'internalBuildState',
              ]),
            ),
          ),
          'fields[buildIcons]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['iconAsset', 'iconType'])),
          ),
          'fields[perfPowerMetrics]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['deviceType', 'metricType', 'platform'])),
          ),
          'fields[preReleaseVersions]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'builds', 'platform', 'version'])),
          ),
          'fields[appStoreVersions]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          'fields[diagnosticSignatures]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['diagnosticType', 'logs', 'signature', 'weight'])),
          ),
          'fields[betaTesters]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'apps',
                'betaGroups',
                'builds',
                'email',
                'firstName',
                'inviteType',
                'lastName',
              ]),
            ),
          ),
          'fields[betaBuildLocalizations]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['build', 'locale', 'whatsNew'])),
          ),
          'fields[apps]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          'limit[betaBuildLocalizations]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
          'limit[icons]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
          'limit[individualTesters]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[builds]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'app',
                'appEncryptionDeclaration',
                'appStoreVersion',
                'betaAppReviewSubmission',
                'betaBuildLocalizations',
                'buildBetaDetail',
                'icons',
                'individualTesters',
                'preReleaseVersion',
              ]),
            ),
          ),
          'fields[appEncryptionDeclarations]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'app',
                'appEncryptionDeclarationState',
                'availableOnFrenchStore',
                'builds',
                'codeValue',
                'containsProprietaryCryptography',
                'containsThirdPartyCryptography',
                'documentName',
                'documentType',
                'documentUrl',
                'exempt',
                'platform',
                'uploadedDate',
                'usesEncryption',
              ]),
            ),
          ),
          'fields[betaAppReviewSubmissions]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['betaReviewState', 'build'])),
          ),
          'fields[buildBetaDetails]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'autoNotifyEnabled',
                'build',
                'externalBuildState',
                'internalBuildState',
              ]),
            ),
          ),
          'fields[buildIcons]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['iconAsset', 'iconType'])),
          ),
          'fields[perfPowerMetrics]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['deviceType', 'metricType', 'platform'])),
          ),
          'fields[preReleaseVersions]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'builds', 'platform', 'version'])),
          ),
          'fields[appStoreVersions]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          'fields[diagnosticSignatures]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['diagnosticType', 'logs', 'signature', 'weight'])),
          ),
          'fields[betaTesters]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'apps',
                'betaGroups',
                'builds',
                'email',
                'firstName',
                'inviteType',
                'lastName',
              ]),
            ),
          ),
          'fields[betaBuildLocalizations]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['build', 'locale', 'whatsNew'])),
          ),
          'fields[apps]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          'limit[betaBuildLocalizations]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
          'limit[icons]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
          'limit[individualTesters]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/builds/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', BuildUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/app',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[apps]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/appEncryptionDeclaration',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[appEncryptionDeclarations]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'app',
                'appEncryptionDeclarationState',
                'availableOnFrenchStore',
                'builds',
                'codeValue',
                'containsProprietaryCryptography',
                'containsThirdPartyCryptography',
                'documentName',
                'documentType',
                'documentUrl',
                'exempt',
                'platform',
                'uploadedDate',
                'usesEncryption',
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/appStoreVersion',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[appStoreVersions]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/betaAppReviewSubmission',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[betaAppReviewSubmissions]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['betaReviewState', 'build'])),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/betaBuildLocalizations',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[betaBuildLocalizations]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['build', 'locale', 'whatsNew'])),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/buildBetaDetail',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[buildBetaDetails]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'autoNotifyEnabled',
                'build',
                'externalBuildState',
                'internalBuildState',
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/diagnosticSignatures',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'filter[diagnosticType]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('DISK_WRITES')),
          ),
          'fields[diagnosticSignatures]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['diagnosticType', 'logs', 'signature', 'weight'])),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/icons',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[buildIcons]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['iconAsset', 'iconType'])),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/individualTesters',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[betaTesters]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'apps',
                'betaGroups',
                'builds',
                'email',
                'firstName',
                'inviteType',
                'lastName',
              ]),
            ),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/perfPowerMetrics',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'filter[deviceType]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[metricType]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'DISK',
                'HANG',
                'BATTERY',
                'LAUNCH',
                'MEMORY',
                'ANIMATION',
                'TERMINATION',
              ]),
            ),
          ),
          'filter[platform]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('IOS')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/preReleaseVersion',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[preReleaseVersions]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'builds', 'platform', 'version'])),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/relationships/appEncryptionDeclaration',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/builds/:id/relationships/appEncryptionDeclaration',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', BuildAppEncryptionDeclarationLinkageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/builds/:id/relationships/betaGroups',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', BuildBetaGroupsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/builds/:id/relationships/betaGroups',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', BuildBetaGroupsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/relationships/individualTesters',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/builds/:id/relationships/individualTesters',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', BuildIndividualTestersLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/builds/:id/relationships/individualTesters',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', BuildIndividualTestersLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/bundleIdCapabilities',
    sValidator('json', BundleIdCapabilityCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/bundleIdCapabilities/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/bundleIdCapabilities/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', BundleIdCapabilityUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/bundleIds',
    sValidator(
      'query',
      v.partial(
        v.object({
          'filter[identifier]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[name]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[platform]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['IOS', 'MAC_OS'])),
          ),
          'filter[seedId]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[id]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'id',
                '-id',
                'identifier',
                '-identifier',
                'name',
                '-name',
                'platform',
                '-platform',
                'seedId',
                '-seedId',
              ]),
            ),
          ),
          'fields[bundleIds]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'app',
                'bundleIdCapabilities',
                'identifier',
                'name',
                'platform',
                'profiles',
                'seedId',
              ]),
            ),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'bundleIdCapabilities', 'profiles'])),
          ),
          'fields[bundleIdCapabilities]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['bundleId', 'capabilityType', 'settings'])),
          ),
          'fields[profiles]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'bundleId',
                'certificates',
                'createdDate',
                'devices',
                'expirationDate',
                'name',
                'platform',
                'profileContent',
                'profileState',
                'profileType',
                'uuid',
              ]),
            ),
          ),
          'fields[apps]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          'limit[bundleIdCapabilities]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
          'limit[profiles]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/bundleIds', sValidator('json', BundleIdCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/bundleIds/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[bundleIds]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'app',
                'bundleIdCapabilities',
                'identifier',
                'name',
                'platform',
                'profiles',
                'seedId',
              ]),
            ),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'bundleIdCapabilities', 'profiles'])),
          ),
          'fields[bundleIdCapabilities]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['bundleId', 'capabilityType', 'settings'])),
          ),
          'fields[profiles]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'bundleId',
                'certificates',
                'createdDate',
                'devices',
                'expirationDate',
                'name',
                'platform',
                'profileContent',
                'profileState',
                'profileType',
                'uuid',
              ]),
            ),
          ),
          'fields[apps]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          'limit[bundleIdCapabilities]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
          'limit[profiles]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/bundleIds/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/bundleIds/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', BundleIdUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/bundleIds/:id/app',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[apps]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/bundleIds/:id/bundleIdCapabilities',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[bundleIdCapabilities]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['bundleId', 'capabilityType', 'settings'])),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/bundleIds/:id/profiles',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[profiles]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'bundleId',
                'certificates',
                'createdDate',
                'devices',
                'expirationDate',
                'name',
                'platform',
                'profileContent',
                'profileState',
                'profileType',
                'uuid',
              ]),
            ),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/certificates',
    sValidator(
      'query',
      v.partial(
        v.object({
          'filter[certificateType]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'IOS_DEVELOPMENT',
                'IOS_DISTRIBUTION',
                'MAC_APP_DISTRIBUTION',
                'MAC_INSTALLER_DISTRIBUTION',
                'MAC_APP_DEVELOPMENT',
                'DEVELOPER_ID_KEXT',
                'DEVELOPER_ID_APPLICATION',
                'DEVELOPMENT',
                'DISTRIBUTION',
              ]),
            ),
          ),
          'filter[displayName]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[serialNumber]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[id]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'certificateType',
                '-certificateType',
                'displayName',
                '-displayName',
                'id',
                '-id',
                'serialNumber',
                '-serialNumber',
              ]),
            ),
          ),
          'fields[certificates]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'certificateContent',
                'certificateType',
                'csrContent',
                'displayName',
                'expirationDate',
                'name',
                'platform',
                'serialNumber',
              ]),
            ),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/certificates', sValidator('json', CertificateCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/certificates/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[certificates]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'certificateContent',
                'certificateType',
                'csrContent',
                'displayName',
                'expirationDate',
                'name',
                'platform',
                'serialNumber',
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/certificates/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/devices',
    sValidator(
      'query',
      v.partial(
        v.object({
          'filter[name]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[platform]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['IOS', 'MAC_OS'])),
          ),
          'filter[status]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['ENABLED', 'DISABLED'])),
          ),
          'filter[udid]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[id]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'id',
                '-id',
                'name',
                '-name',
                'platform',
                '-platform',
                'status',
                '-status',
                'udid',
                '-udid',
              ]),
            ),
          ),
          'fields[devices]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'addedDate',
                'deviceClass',
                'model',
                'name',
                'platform',
                'status',
                'udid',
              ]),
            ),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/devices', sValidator('json', DeviceCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/devices/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[devices]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'addedDate',
                'deviceClass',
                'model',
                'name',
                'platform',
                'status',
                'udid',
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/devices/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', DeviceUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/diagnosticSignatures/:id/logs',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        }),
      ),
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
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[endUserLicenseAgreements]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['agreementText', 'app', 'territories'])),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'territories'])),
          ),
          'fields[territories]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('currency')),
          ),
          'limit[territories]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/endUserLicenseAgreements/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/endUserLicenseAgreements/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', EndUserLicenseAgreementUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/endUserLicenseAgreements/:id/territories',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[territories]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('currency')),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/financeReports',
    sValidator(
      'query',
      v.object({
        'filter[regionCode]': v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        'filter[reportDate]': v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        'filter[reportType]': v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['FINANCIAL', 'FINANCE_DETAIL'])),
        ),
        'filter[vendorNumber]': v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/gameCenterEnabledVersions/:id/compatibleVersions',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'filter[platform]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['IOS', 'MAC_OS', 'TV_OS'])),
          ),
          'filter[versionString]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[app]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[id]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['versionString', '-versionString'])),
          ),
          'fields[gameCenterEnabledVersions]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist(['app', 'compatibleVersions', 'iconAsset', 'platform', 'versionString']),
            ),
          ),
          'fields[apps]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'compatibleVersions'])),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/gameCenterEnabledVersions/:id/relationships/compatibleVersions',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/gameCenterEnabledVersions/:id/relationships/compatibleVersions',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/gameCenterEnabledVersions/:id/relationships/compatibleVersions',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/gameCenterEnabledVersions/:id/relationships/compatibleVersions',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/idfaDeclarations', sValidator('json', IdfaDeclarationCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/v1/idfaDeclarations/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/idfaDeclarations/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', IdfaDeclarationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/inAppPurchases/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[inAppPurchases]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist(['apps', 'inAppPurchaseType', 'productId', 'referenceName', 'state']),
            ),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('apps')),
          ),
          'limit[apps]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/preReleaseVersions',
    sValidator(
      'query',
      v.partial(
        v.object({
          'filter[builds.expired]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[builds.processingState]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['PROCESSING', 'FAILED', 'INVALID', 'VALID'])),
          ),
          'filter[platform]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['IOS', 'MAC_OS', 'TV_OS'])),
          ),
          'filter[version]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[app]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[builds]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['version', '-version'])),
          ),
          'fields[preReleaseVersions]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'builds', 'platform', 'version'])),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'builds'])),
          ),
          'fields[builds]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          'fields[apps]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          'limit[builds]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/preReleaseVersions/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[preReleaseVersions]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'builds', 'platform', 'version'])),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['app', 'builds'])),
          ),
          'fields[builds]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          'fields[apps]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          'limit[builds]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/preReleaseVersions/:id/app',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[apps]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/preReleaseVersions/:id/builds',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[builds]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/profiles',
    sValidator(
      'query',
      v.partial(
        v.object({
          'filter[name]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[profileState]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['ACTIVE', 'INVALID'])),
          ),
          'filter[profileType]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'IOS_APP_DEVELOPMENT',
                'IOS_APP_STORE',
                'IOS_APP_ADHOC',
                'IOS_APP_INHOUSE',
                'MAC_APP_DEVELOPMENT',
                'MAC_APP_STORE',
                'MAC_APP_DIRECT',
                'TVOS_APP_DEVELOPMENT',
                'TVOS_APP_STORE',
                'TVOS_APP_ADHOC',
                'TVOS_APP_INHOUSE',
                'MAC_CATALYST_APP_DEVELOPMENT',
                'MAC_CATALYST_APP_STORE',
                'MAC_CATALYST_APP_DIRECT',
              ]),
            ),
          ),
          'filter[id]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'id',
                '-id',
                'name',
                '-name',
                'profileState',
                '-profileState',
                'profileType',
                '-profileType',
              ]),
            ),
          ),
          'fields[profiles]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'bundleId',
                'certificates',
                'createdDate',
                'devices',
                'expirationDate',
                'name',
                'platform',
                'profileContent',
                'profileState',
                'profileType',
                'uuid',
              ]),
            ),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['bundleId', 'certificates', 'devices'])),
          ),
          'fields[certificates]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'certificateContent',
                'certificateType',
                'csrContent',
                'displayName',
                'expirationDate',
                'name',
                'platform',
                'serialNumber',
              ]),
            ),
          ),
          'fields[devices]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'addedDate',
                'deviceClass',
                'model',
                'name',
                'platform',
                'status',
                'udid',
              ]),
            ),
          ),
          'fields[bundleIds]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'app',
                'bundleIdCapabilities',
                'identifier',
                'name',
                'platform',
                'profiles',
                'seedId',
              ]),
            ),
          ),
          'limit[certificates]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
          'limit[devices]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/profiles', sValidator('json', ProfileCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/profiles/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[profiles]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'bundleId',
                'certificates',
                'createdDate',
                'devices',
                'expirationDate',
                'name',
                'platform',
                'profileContent',
                'profileState',
                'profileType',
                'uuid',
              ]),
            ),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['bundleId', 'certificates', 'devices'])),
          ),
          'fields[certificates]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'certificateContent',
                'certificateType',
                'csrContent',
                'displayName',
                'expirationDate',
                'name',
                'platform',
                'serialNumber',
              ]),
            ),
          ),
          'fields[devices]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'addedDate',
                'deviceClass',
                'model',
                'name',
                'platform',
                'status',
                'udid',
              ]),
            ),
          ),
          'fields[bundleIds]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'app',
                'bundleIdCapabilities',
                'identifier',
                'name',
                'platform',
                'profiles',
                'seedId',
              ]),
            ),
          ),
          'limit[certificates]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
          'limit[devices]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/profiles/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/profiles/:id/bundleId',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[bundleIds]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'app',
                'bundleIdCapabilities',
                'identifier',
                'name',
                'platform',
                'profiles',
                'seedId',
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/profiles/:id/certificates',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[certificates]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'certificateContent',
                'certificateType',
                'csrContent',
                'displayName',
                'expirationDate',
                'name',
                'platform',
                'serialNumber',
              ]),
            ),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/profiles/:id/devices',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[devices]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'addedDate',
                'deviceClass',
                'model',
                'name',
                'platform',
                'status',
                'udid',
              ]),
            ),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        }),
      ),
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
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[routingAppCoverages]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'appStoreVersion',
                'assetDeliveryState',
                'fileName',
                'fileSize',
                'sourceFileChecksum',
                'uploadOperations',
                'uploaded',
              ]),
            ),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('appStoreVersion')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/routingAppCoverages/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/routingAppCoverages/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', RoutingAppCoverageUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/salesReports',
    sValidator(
      'query',
      v.object({
        'filter[frequency]': v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY'])),
        ),
        'filter[reportDate]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filter[reportSubType]': v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['SUMMARY', 'DETAILED', 'OPT_IN'])),
        ),
        'filter[reportType]': v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'SALES',
              'PRE_ORDER',
              'NEWSSTAND',
              'SUBSCRIPTION',
              'SUBSCRIPTION_EVENT',
              'SUBSCRIBER',
            ]),
          ),
        ),
        'filter[vendorNumber]': v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        'filter[version]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/territories',
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[territories]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('currency')),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/userInvitations',
    sValidator(
      'query',
      v.partial(
        v.object({
          'filter[email]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[roles]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'ADMIN',
                'FINANCE',
                'TECHNICAL',
                'ACCOUNT_HOLDER',
                'READ_ONLY',
                'SALES',
                'MARKETING',
                'APP_MANAGER',
                'DEVELOPER',
                'ACCESS_TO_REPORTS',
                'CUSTOMER_SUPPORT',
                'CREATE_APPS',
                'CLOUD_MANAGED_DEVELOPER_ID',
                'CLOUD_MANAGED_APP_DISTRIBUTION',
              ]),
            ),
          ),
          'filter[visibleApps]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['email', '-email', 'lastName', '-lastName'])),
          ),
          'fields[userInvitations]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'allAppsVisible',
                'email',
                'expirationDate',
                'firstName',
                'lastName',
                'provisioningAllowed',
                'roles',
                'visibleApps',
              ]),
            ),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('visibleApps')),
          ),
          'fields[apps]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          'limit[visibleApps]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/userInvitations', sValidator('json', UserInvitationCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/userInvitations/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[userInvitations]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'allAppsVisible',
                'email',
                'expirationDate',
                'firstName',
                'lastName',
                'provisioningAllowed',
                'roles',
                'visibleApps',
              ]),
            ),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('visibleApps')),
          ),
          'fields[apps]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          'limit[visibleApps]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/userInvitations/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/userInvitations/:id/visibleApps',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[apps]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users',
    sValidator(
      'query',
      v.partial(
        v.object({
          'filter[roles]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'ADMIN',
                'FINANCE',
                'TECHNICAL',
                'ACCOUNT_HOLDER',
                'READ_ONLY',
                'SALES',
                'MARKETING',
                'APP_MANAGER',
                'DEVELOPER',
                'ACCESS_TO_REPORTS',
                'CUSTOMER_SUPPORT',
                'CREATE_APPS',
                'CLOUD_MANAGED_DEVELOPER_ID',
                'CLOUD_MANAGED_APP_DISTRIBUTION',
              ]),
            ),
          ),
          'filter[username]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'filter[visibleApps]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['lastName', '-lastName', 'username', '-username'])),
          ),
          'fields[users]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'allAppsVisible',
                'firstName',
                'lastName',
                'provisioningAllowed',
                'roles',
                'username',
                'visibleApps',
              ]),
            ),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('visibleApps')),
          ),
          'fields[apps]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          'limit[visibleApps]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[users]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'allAppsVisible',
                'firstName',
                'lastName',
                'provisioningAllowed',
                'roles',
                'username',
                'visibleApps',
              ]),
            ),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('visibleApps')),
          ),
          'fields[apps]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          'limit[visibleApps]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/users/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/users/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', UserUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:id/relationships/visibleApps',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users/:id/relationships/visibleApps',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', UserVisibleAppsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/users/:id/relationships/visibleApps',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', UserVisibleAppsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/users/:id/relationships/visibleApps',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', UserVisibleAppsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:id/visibleApps',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'fields[apps]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
              ]),
            ),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
