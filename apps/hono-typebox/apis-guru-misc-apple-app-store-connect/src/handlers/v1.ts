import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', AgeRatingDeclarationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appCategories',
    tbValidator(
      'query',
      Type.Object({
        'filter[platforms]': Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('IOS'), Type.Literal('MAC_OS'), Type.Literal('TV_OS')]),
          ),
        ),
        'exists[parent]': Type.Optional(Type.Array(Type.String())),
        'fields[appCategories]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('parent'),
              Type.Literal('platforms'),
              Type.Literal('subcategories'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include: Type.Optional(
          Type.Array(Type.Union([Type.Literal('parent'), Type.Literal('subcategories')])),
        ),
        'limit[subcategories]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appCategories/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[appCategories]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('parent'),
              Type.Literal('platforms'),
              Type.Literal('subcategories'),
            ]),
          ),
        ),
        include: Type.Optional(
          Type.Array(Type.Union([Type.Literal('parent'), Type.Literal('subcategories')])),
        ),
        'limit[subcategories]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appCategories/:id/parent',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[appCategories]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('parent'),
              Type.Literal('platforms'),
              Type.Literal('subcategories'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appCategories/:id/subcategories',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[appCategories]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('parent'),
              Type.Literal('platforms'),
              Type.Literal('subcategories'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appEncryptionDeclarations',
    tbValidator(
      'query',
      Type.Object({
        'filter[platform]': Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('IOS'), Type.Literal('MAC_OS'), Type.Literal('TV_OS')]),
          ),
        ),
        'filter[app]': Type.Optional(Type.Array(Type.String())),
        'filter[builds]': Type.Optional(Type.Array(Type.String())),
        'fields[appEncryptionDeclarations]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('appEncryptionDeclarationState'),
              Type.Literal('availableOnFrenchStore'),
              Type.Literal('builds'),
              Type.Literal('codeValue'),
              Type.Literal('containsProprietaryCryptography'),
              Type.Literal('containsThirdPartyCryptography'),
              Type.Literal('documentName'),
              Type.Literal('documentType'),
              Type.Literal('documentUrl'),
              Type.Literal('exempt'),
              Type.Literal('platform'),
              Type.Literal('uploadedDate'),
              Type.Literal('usesEncryption'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include: Type.Optional(Type.Array(Type.Literal('app'))),
        'fields[apps]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfos'),
              Type.Literal('appStoreVersions'),
              Type.Literal('availableInNewTerritories'),
              Type.Literal('availableTerritories'),
              Type.Literal('betaAppLocalizations'),
              Type.Literal('betaAppReviewDetail'),
              Type.Literal('betaGroups'),
              Type.Literal('betaLicenseAgreement'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('bundleId'),
              Type.Literal('contentRightsDeclaration'),
              Type.Literal('endUserLicenseAgreement'),
              Type.Literal('gameCenterEnabledVersions'),
              Type.Literal('inAppPurchases'),
              Type.Literal('isOrEverWasMadeForKids'),
              Type.Literal('name'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preOrder'),
              Type.Literal('preReleaseVersions'),
              Type.Literal('prices'),
              Type.Literal('primaryLocale'),
              Type.Literal('sku'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appEncryptionDeclarations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[appEncryptionDeclarations]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('appEncryptionDeclarationState'),
              Type.Literal('availableOnFrenchStore'),
              Type.Literal('builds'),
              Type.Literal('codeValue'),
              Type.Literal('containsProprietaryCryptography'),
              Type.Literal('containsThirdPartyCryptography'),
              Type.Literal('documentName'),
              Type.Literal('documentType'),
              Type.Literal('documentUrl'),
              Type.Literal('exempt'),
              Type.Literal('platform'),
              Type.Literal('uploadedDate'),
              Type.Literal('usesEncryption'),
            ]),
          ),
        ),
        include: Type.Optional(Type.Array(Type.Literal('app'))),
        'fields[apps]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfos'),
              Type.Literal('appStoreVersions'),
              Type.Literal('availableInNewTerritories'),
              Type.Literal('availableTerritories'),
              Type.Literal('betaAppLocalizations'),
              Type.Literal('betaAppReviewDetail'),
              Type.Literal('betaGroups'),
              Type.Literal('betaLicenseAgreement'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('bundleId'),
              Type.Literal('contentRightsDeclaration'),
              Type.Literal('endUserLicenseAgreement'),
              Type.Literal('gameCenterEnabledVersions'),
              Type.Literal('inAppPurchases'),
              Type.Literal('isOrEverWasMadeForKids'),
              Type.Literal('name'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preOrder'),
              Type.Literal('preReleaseVersions'),
              Type.Literal('prices'),
              Type.Literal('primaryLocale'),
              Type.Literal('sku'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appEncryptionDeclarations/:id/app',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[apps]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfos'),
              Type.Literal('appStoreVersions'),
              Type.Literal('availableInNewTerritories'),
              Type.Literal('availableTerritories'),
              Type.Literal('betaAppLocalizations'),
              Type.Literal('betaAppReviewDetail'),
              Type.Literal('betaGroups'),
              Type.Literal('betaLicenseAgreement'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('bundleId'),
              Type.Literal('contentRightsDeclaration'),
              Type.Literal('endUserLicenseAgreement'),
              Type.Literal('gameCenterEnabledVersions'),
              Type.Literal('inAppPurchases'),
              Type.Literal('isOrEverWasMadeForKids'),
              Type.Literal('name'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preOrder'),
              Type.Literal('preReleaseVersions'),
              Type.Literal('prices'),
              Type.Literal('primaryLocale'),
              Type.Literal('sku'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/appEncryptionDeclarations/:id/relationships/builds',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', AppEncryptionDeclarationBuildsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/appInfoLocalizations',
    tbValidator('json', AppInfoLocalizationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfoLocalizations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[appInfoLocalizations]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfo'),
              Type.Literal('locale'),
              Type.Literal('name'),
              Type.Literal('privacyPolicyText'),
              Type.Literal('privacyPolicyUrl'),
              Type.Literal('subtitle'),
            ]),
          ),
        ),
        include: Type.Optional(Type.Array(Type.Literal('appInfo'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/appInfoLocalizations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appInfoLocalizations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', AppInfoLocalizationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[appInfos]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('ageRatingDeclaration'),
              Type.Literal('app'),
              Type.Literal('appInfoLocalizations'),
              Type.Literal('appStoreAgeRating'),
              Type.Literal('appStoreState'),
              Type.Literal('brazilAgeRating'),
              Type.Literal('kidsAgeBand'),
              Type.Literal('primaryCategory'),
              Type.Literal('primarySubcategoryOne'),
              Type.Literal('primarySubcategoryTwo'),
              Type.Literal('secondaryCategory'),
              Type.Literal('secondarySubcategoryOne'),
              Type.Literal('secondarySubcategoryTwo'),
            ]),
          ),
        ),
        include: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('ageRatingDeclaration'),
              Type.Literal('app'),
              Type.Literal('appInfoLocalizations'),
              Type.Literal('primaryCategory'),
              Type.Literal('primarySubcategoryOne'),
              Type.Literal('primarySubcategoryTwo'),
              Type.Literal('secondaryCategory'),
              Type.Literal('secondarySubcategoryOne'),
              Type.Literal('secondarySubcategoryTwo'),
            ]),
          ),
        ),
        'fields[ageRatingDeclarations]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('alcoholTobaccoOrDrugUseOrReferences'),
              Type.Literal('contests'),
              Type.Literal('gambling'),
              Type.Literal('gamblingAndContests'),
              Type.Literal('gamblingSimulated'),
              Type.Literal('horrorOrFearThemes'),
              Type.Literal('kidsAgeBand'),
              Type.Literal('matureOrSuggestiveThemes'),
              Type.Literal('medicalOrTreatmentInformation'),
              Type.Literal('profanityOrCrudeHumor'),
              Type.Literal('seventeenPlus'),
              Type.Literal('sexualContentGraphicAndNudity'),
              Type.Literal('sexualContentOrNudity'),
              Type.Literal('unrestrictedWebAccess'),
              Type.Literal('violenceCartoonOrFantasy'),
              Type.Literal('violenceRealistic'),
              Type.Literal('violenceRealisticProlongedGraphicOrSadistic'),
            ]),
          ),
        ),
        'fields[appCategories]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('parent'),
              Type.Literal('platforms'),
              Type.Literal('subcategories'),
            ]),
          ),
        ),
        'fields[appInfoLocalizations]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfo'),
              Type.Literal('locale'),
              Type.Literal('name'),
              Type.Literal('privacyPolicyText'),
              Type.Literal('privacyPolicyUrl'),
              Type.Literal('subtitle'),
            ]),
          ),
        ),
        'limit[appInfoLocalizations]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appInfos/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', AppInfoUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id/ageRatingDeclaration',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[ageRatingDeclarations]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('alcoholTobaccoOrDrugUseOrReferences'),
              Type.Literal('contests'),
              Type.Literal('gambling'),
              Type.Literal('gamblingAndContests'),
              Type.Literal('gamblingSimulated'),
              Type.Literal('horrorOrFearThemes'),
              Type.Literal('kidsAgeBand'),
              Type.Literal('matureOrSuggestiveThemes'),
              Type.Literal('medicalOrTreatmentInformation'),
              Type.Literal('profanityOrCrudeHumor'),
              Type.Literal('seventeenPlus'),
              Type.Literal('sexualContentGraphicAndNudity'),
              Type.Literal('sexualContentOrNudity'),
              Type.Literal('unrestrictedWebAccess'),
              Type.Literal('violenceCartoonOrFantasy'),
              Type.Literal('violenceRealistic'),
              Type.Literal('violenceRealisticProlongedGraphicOrSadistic'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id/appInfoLocalizations',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'filter[locale]': Type.Optional(Type.Array(Type.String())),
        'fields[appInfos]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('ageRatingDeclaration'),
              Type.Literal('app'),
              Type.Literal('appInfoLocalizations'),
              Type.Literal('appStoreAgeRating'),
              Type.Literal('appStoreState'),
              Type.Literal('brazilAgeRating'),
              Type.Literal('kidsAgeBand'),
              Type.Literal('primaryCategory'),
              Type.Literal('primarySubcategoryOne'),
              Type.Literal('primarySubcategoryTwo'),
              Type.Literal('secondaryCategory'),
              Type.Literal('secondarySubcategoryOne'),
              Type.Literal('secondarySubcategoryTwo'),
            ]),
          ),
        ),
        'fields[appInfoLocalizations]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfo'),
              Type.Literal('locale'),
              Type.Literal('name'),
              Type.Literal('privacyPolicyText'),
              Type.Literal('privacyPolicyUrl'),
              Type.Literal('subtitle'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include: Type.Optional(Type.Array(Type.Literal('appInfo'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id/primaryCategory',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[appCategories]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('parent'),
              Type.Literal('platforms'),
              Type.Literal('subcategories'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id/primarySubcategoryOne',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[appCategories]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('parent'),
              Type.Literal('platforms'),
              Type.Literal('subcategories'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id/primarySubcategoryTwo',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[appCategories]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('parent'),
              Type.Literal('platforms'),
              Type.Literal('subcategories'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id/secondaryCategory',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[appCategories]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('parent'),
              Type.Literal('platforms'),
              Type.Literal('subcategories'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id/secondarySubcategoryOne',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[appCategories]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('parent'),
              Type.Literal('platforms'),
              Type.Literal('subcategories'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id/secondarySubcategoryTwo',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[appCategories]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('parent'),
              Type.Literal('platforms'),
              Type.Literal('subcategories'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/appPreOrders', tbValidator('json', AppPreOrderCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/appPreOrders/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[appPreOrders]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('appReleaseDate'),
              Type.Literal('preOrderAvailableDate'),
            ]),
          ),
        ),
        include: Type.Optional(Type.Array(Type.Literal('app'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/appPreOrders/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appPreOrders/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', AppPreOrderUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/appPreviewSets', tbValidator('json', AppPreviewSetCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/appPreviewSets/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[appPreviewSets]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appPreviews'),
              Type.Literal('appStoreVersionLocalization'),
              Type.Literal('previewType'),
            ]),
          ),
        ),
        include: Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('appPreviews'), Type.Literal('appStoreVersionLocalization')]),
          ),
        ),
        'fields[appPreviews]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appPreviewSet'),
              Type.Literal('assetDeliveryState'),
              Type.Literal('fileName'),
              Type.Literal('fileSize'),
              Type.Literal('mimeType'),
              Type.Literal('previewFrameTimeCode'),
              Type.Literal('previewImage'),
              Type.Literal('sourceFileChecksum'),
              Type.Literal('uploadOperations'),
              Type.Literal('uploaded'),
              Type.Literal('videoUrl'),
            ]),
          ),
        ),
        'limit[appPreviews]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/appPreviewSets/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPreviewSets/:id/appPreviews',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[appPreviews]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appPreviewSet'),
              Type.Literal('assetDeliveryState'),
              Type.Literal('fileName'),
              Type.Literal('fileSize'),
              Type.Literal('mimeType'),
              Type.Literal('previewFrameTimeCode'),
              Type.Literal('previewImage'),
              Type.Literal('sourceFileChecksum'),
              Type.Literal('uploadOperations'),
              Type.Literal('uploaded'),
              Type.Literal('videoUrl'),
            ]),
          ),
        ),
        'fields[appPreviewSets]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appPreviews'),
              Type.Literal('appStoreVersionLocalization'),
              Type.Literal('previewType'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include: Type.Optional(Type.Array(Type.Literal('appPreviewSet'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPreviewSets/:id/relationships/appPreviews',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appPreviewSets/:id/relationships/appPreviews',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', AppPreviewSetAppPreviewsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/appPreviews', tbValidator('json', AppPreviewCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/appPreviews/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[appPreviews]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appPreviewSet'),
              Type.Literal('assetDeliveryState'),
              Type.Literal('fileName'),
              Type.Literal('fileSize'),
              Type.Literal('mimeType'),
              Type.Literal('previewFrameTimeCode'),
              Type.Literal('previewImage'),
              Type.Literal('sourceFileChecksum'),
              Type.Literal('uploadOperations'),
              Type.Literal('uploaded'),
              Type.Literal('videoUrl'),
            ]),
          ),
        ),
        include: Type.Optional(Type.Array(Type.Literal('appPreviewSet'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/appPreviews/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appPreviews/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', AppPreviewUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPricePoints',
    tbValidator(
      'query',
      Type.Object({
        'filter[priceTier]': Type.Optional(Type.Array(Type.String())),
        'filter[territory]': Type.Optional(Type.Array(Type.String())),
        'fields[appPricePoints]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('customerPrice'),
              Type.Literal('priceTier'),
              Type.Literal('proceeds'),
              Type.Literal('territory'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include: Type.Optional(
          Type.Array(Type.Union([Type.Literal('priceTier'), Type.Literal('territory')])),
        ),
        'fields[territories]': Type.Optional(Type.Array(Type.Literal('currency'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPricePoints/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[appPricePoints]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('customerPrice'),
              Type.Literal('priceTier'),
              Type.Literal('proceeds'),
              Type.Literal('territory'),
            ]),
          ),
        ),
        include: Type.Optional(
          Type.Array(Type.Union([Type.Literal('priceTier'), Type.Literal('territory')])),
        ),
        'fields[territories]': Type.Optional(Type.Array(Type.Literal('currency'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPricePoints/:id/territory',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ 'fields[territories]': Type.Optional(Type.Array(Type.Literal('currency'))) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPriceTiers',
    tbValidator(
      'query',
      Type.Object({
        'filter[id]': Type.Optional(Type.Array(Type.String())),
        'fields[appPriceTiers]': Type.Optional(Type.Array(Type.Literal('pricePoints'))),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include: Type.Optional(Type.Array(Type.Literal('pricePoints'))),
        'fields[appPricePoints]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('customerPrice'),
              Type.Literal('priceTier'),
              Type.Literal('proceeds'),
              Type.Literal('territory'),
            ]),
          ),
        ),
        'limit[pricePoints]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPriceTiers/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[appPriceTiers]': Type.Optional(Type.Array(Type.Literal('pricePoints'))),
        include: Type.Optional(Type.Array(Type.Literal('pricePoints'))),
        'fields[appPricePoints]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('customerPrice'),
              Type.Literal('priceTier'),
              Type.Literal('proceeds'),
              Type.Literal('territory'),
            ]),
          ),
        ),
        'limit[pricePoints]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPriceTiers/:id/pricePoints',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[appPricePoints]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('customerPrice'),
              Type.Literal('priceTier'),
              Type.Literal('proceeds'),
              Type.Literal('territory'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPrices/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[appPrices]': Type.Optional(
          Type.Array(Type.Union([Type.Literal('app'), Type.Literal('priceTier')])),
        ),
        include: Type.Optional(
          Type.Array(Type.Union([Type.Literal('app'), Type.Literal('priceTier')])),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/appScreenshotSets',
    tbValidator('json', AppScreenshotSetCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appScreenshotSets/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[appScreenshotSets]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appScreenshots'),
              Type.Literal('appStoreVersionLocalization'),
              Type.Literal('screenshotDisplayType'),
            ]),
          ),
        ),
        include: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appScreenshots'),
              Type.Literal('appStoreVersionLocalization'),
            ]),
          ),
        ),
        'fields[appScreenshots]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appScreenshotSet'),
              Type.Literal('assetDeliveryState'),
              Type.Literal('assetToken'),
              Type.Literal('assetType'),
              Type.Literal('fileName'),
              Type.Literal('fileSize'),
              Type.Literal('imageAsset'),
              Type.Literal('sourceFileChecksum'),
              Type.Literal('uploadOperations'),
              Type.Literal('uploaded'),
            ]),
          ),
        ),
        'limit[appScreenshots]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/appScreenshotSets/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appScreenshotSets/:id/appScreenshots',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[appScreenshotSets]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appScreenshots'),
              Type.Literal('appStoreVersionLocalization'),
              Type.Literal('screenshotDisplayType'),
            ]),
          ),
        ),
        'fields[appScreenshots]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appScreenshotSet'),
              Type.Literal('assetDeliveryState'),
              Type.Literal('assetToken'),
              Type.Literal('assetType'),
              Type.Literal('fileName'),
              Type.Literal('fileSize'),
              Type.Literal('imageAsset'),
              Type.Literal('sourceFileChecksum'),
              Type.Literal('uploadOperations'),
              Type.Literal('uploaded'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include: Type.Optional(Type.Array(Type.Literal('appScreenshotSet'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appScreenshotSets/:id/relationships/appScreenshots',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appScreenshotSets/:id/relationships/appScreenshots',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', AppScreenshotSetAppScreenshotsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/appScreenshots', tbValidator('json', AppScreenshotCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/appScreenshots/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[appScreenshots]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appScreenshotSet'),
              Type.Literal('assetDeliveryState'),
              Type.Literal('assetToken'),
              Type.Literal('assetType'),
              Type.Literal('fileName'),
              Type.Literal('fileSize'),
              Type.Literal('imageAsset'),
              Type.Literal('sourceFileChecksum'),
              Type.Literal('uploadOperations'),
              Type.Literal('uploaded'),
            ]),
          ),
        ),
        include: Type.Optional(Type.Array(Type.Literal('appScreenshotSet'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/appScreenshots/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appScreenshots/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', AppScreenshotUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/appStoreReviewAttachments',
    tbValidator('json', AppStoreReviewAttachmentCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreReviewAttachments/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[appStoreReviewAttachments]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appStoreReviewDetail'),
              Type.Literal('assetDeliveryState'),
              Type.Literal('fileName'),
              Type.Literal('fileSize'),
              Type.Literal('sourceFileChecksum'),
              Type.Literal('uploadOperations'),
              Type.Literal('uploaded'),
            ]),
          ),
        ),
        include: Type.Optional(Type.Array(Type.Literal('appStoreReviewDetail'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/appStoreReviewAttachments/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appStoreReviewAttachments/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', AppStoreReviewAttachmentUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/appStoreReviewDetails',
    tbValidator('json', AppStoreReviewDetailCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreReviewDetails/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[appStoreReviewDetails]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appStoreReviewAttachments'),
              Type.Literal('appStoreVersion'),
              Type.Literal('contactEmail'),
              Type.Literal('contactFirstName'),
              Type.Literal('contactLastName'),
              Type.Literal('contactPhone'),
              Type.Literal('demoAccountName'),
              Type.Literal('demoAccountPassword'),
              Type.Literal('demoAccountRequired'),
              Type.Literal('notes'),
            ]),
          ),
        ),
        include: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appStoreReviewAttachments'),
              Type.Literal('appStoreVersion'),
            ]),
          ),
        ),
        'fields[appStoreReviewAttachments]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appStoreReviewDetail'),
              Type.Literal('assetDeliveryState'),
              Type.Literal('fileName'),
              Type.Literal('fileSize'),
              Type.Literal('sourceFileChecksum'),
              Type.Literal('uploadOperations'),
              Type.Literal('uploaded'),
            ]),
          ),
        ),
        'limit[appStoreReviewAttachments]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appStoreReviewDetails/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', AppStoreReviewDetailUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreReviewDetails/:id/appStoreReviewAttachments',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[appStoreReviewDetails]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appStoreReviewAttachments'),
              Type.Literal('appStoreVersion'),
              Type.Literal('contactEmail'),
              Type.Literal('contactFirstName'),
              Type.Literal('contactLastName'),
              Type.Literal('contactPhone'),
              Type.Literal('demoAccountName'),
              Type.Literal('demoAccountPassword'),
              Type.Literal('demoAccountRequired'),
              Type.Literal('notes'),
            ]),
          ),
        ),
        'fields[appStoreReviewAttachments]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appStoreReviewDetail'),
              Type.Literal('assetDeliveryState'),
              Type.Literal('fileName'),
              Type.Literal('fileSize'),
              Type.Literal('sourceFileChecksum'),
              Type.Literal('uploadOperations'),
              Type.Literal('uploaded'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include: Type.Optional(Type.Array(Type.Literal('appStoreReviewDetail'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/appStoreVersionLocalizations',
    tbValidator('json', AppStoreVersionLocalizationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersionLocalizations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[appStoreVersionLocalizations]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appPreviewSets'),
              Type.Literal('appScreenshotSets'),
              Type.Literal('appStoreVersion'),
              Type.Literal('description'),
              Type.Literal('keywords'),
              Type.Literal('locale'),
              Type.Literal('marketingUrl'),
              Type.Literal('promotionalText'),
              Type.Literal('supportUrl'),
              Type.Literal('whatsNew'),
            ]),
          ),
        ),
        include: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appPreviewSets'),
              Type.Literal('appScreenshotSets'),
              Type.Literal('appStoreVersion'),
            ]),
          ),
        ),
        'fields[appScreenshotSets]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appScreenshots'),
              Type.Literal('appStoreVersionLocalization'),
              Type.Literal('screenshotDisplayType'),
            ]),
          ),
        ),
        'fields[appPreviewSets]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appPreviews'),
              Type.Literal('appStoreVersionLocalization'),
              Type.Literal('previewType'),
            ]),
          ),
        ),
        'limit[appPreviewSets]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'limit[appScreenshotSets]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/appStoreVersionLocalizations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appStoreVersionLocalizations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', AppStoreVersionLocalizationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersionLocalizations/:id/appPreviewSets',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'filter[previewType]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('IPHONE_65'),
              Type.Literal('IPHONE_58'),
              Type.Literal('IPHONE_55'),
              Type.Literal('IPHONE_47'),
              Type.Literal('IPHONE_40'),
              Type.Literal('IPHONE_35'),
              Type.Literal('IPAD_PRO_3GEN_129'),
              Type.Literal('IPAD_PRO_3GEN_11'),
              Type.Literal('IPAD_PRO_129'),
              Type.Literal('IPAD_105'),
              Type.Literal('IPAD_97'),
              Type.Literal('DESKTOP'),
              Type.Literal('WATCH_SERIES_4'),
              Type.Literal('WATCH_SERIES_3'),
              Type.Literal('APPLE_TV'),
            ]),
          ),
        ),
        'fields[appStoreVersionLocalizations]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appPreviewSets'),
              Type.Literal('appScreenshotSets'),
              Type.Literal('appStoreVersion'),
              Type.Literal('description'),
              Type.Literal('keywords'),
              Type.Literal('locale'),
              Type.Literal('marketingUrl'),
              Type.Literal('promotionalText'),
              Type.Literal('supportUrl'),
              Type.Literal('whatsNew'),
            ]),
          ),
        ),
        'fields[appPreviews]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appPreviewSet'),
              Type.Literal('assetDeliveryState'),
              Type.Literal('fileName'),
              Type.Literal('fileSize'),
              Type.Literal('mimeType'),
              Type.Literal('previewFrameTimeCode'),
              Type.Literal('previewImage'),
              Type.Literal('sourceFileChecksum'),
              Type.Literal('uploadOperations'),
              Type.Literal('uploaded'),
              Type.Literal('videoUrl'),
            ]),
          ),
        ),
        'fields[appPreviewSets]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appPreviews'),
              Type.Literal('appStoreVersionLocalization'),
              Type.Literal('previewType'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include: Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('appPreviews'), Type.Literal('appStoreVersionLocalization')]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersionLocalizations/:id/appScreenshotSets',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'filter[screenshotDisplayType]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('APP_IPHONE_65'),
              Type.Literal('APP_IPHONE_58'),
              Type.Literal('APP_IPHONE_55'),
              Type.Literal('APP_IPHONE_47'),
              Type.Literal('APP_IPHONE_40'),
              Type.Literal('APP_IPHONE_35'),
              Type.Literal('APP_IPAD_PRO_3GEN_129'),
              Type.Literal('APP_IPAD_PRO_3GEN_11'),
              Type.Literal('APP_IPAD_PRO_129'),
              Type.Literal('APP_IPAD_105'),
              Type.Literal('APP_IPAD_97'),
              Type.Literal('APP_DESKTOP'),
              Type.Literal('APP_WATCH_SERIES_4'),
              Type.Literal('APP_WATCH_SERIES_3'),
              Type.Literal('APP_APPLE_TV'),
              Type.Literal('IMESSAGE_APP_IPHONE_65'),
              Type.Literal('IMESSAGE_APP_IPHONE_58'),
              Type.Literal('IMESSAGE_APP_IPHONE_55'),
              Type.Literal('IMESSAGE_APP_IPHONE_47'),
              Type.Literal('IMESSAGE_APP_IPHONE_40'),
              Type.Literal('IMESSAGE_APP_IPAD_PRO_3GEN_129'),
              Type.Literal('IMESSAGE_APP_IPAD_PRO_3GEN_11'),
              Type.Literal('IMESSAGE_APP_IPAD_PRO_129'),
              Type.Literal('IMESSAGE_APP_IPAD_105'),
              Type.Literal('IMESSAGE_APP_IPAD_97'),
            ]),
          ),
        ),
        'fields[appStoreVersionLocalizations]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appPreviewSets'),
              Type.Literal('appScreenshotSets'),
              Type.Literal('appStoreVersion'),
              Type.Literal('description'),
              Type.Literal('keywords'),
              Type.Literal('locale'),
              Type.Literal('marketingUrl'),
              Type.Literal('promotionalText'),
              Type.Literal('supportUrl'),
              Type.Literal('whatsNew'),
            ]),
          ),
        ),
        'fields[appScreenshotSets]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appScreenshots'),
              Type.Literal('appStoreVersionLocalization'),
              Type.Literal('screenshotDisplayType'),
            ]),
          ),
        ),
        'fields[appScreenshots]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appScreenshotSet'),
              Type.Literal('assetDeliveryState'),
              Type.Literal('assetToken'),
              Type.Literal('assetType'),
              Type.Literal('fileName'),
              Type.Literal('fileSize'),
              Type.Literal('imageAsset'),
              Type.Literal('sourceFileChecksum'),
              Type.Literal('uploadOperations'),
              Type.Literal('uploaded'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appScreenshots'),
              Type.Literal('appStoreVersionLocalization'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/appStoreVersionPhasedReleases',
    tbValidator('json', AppStoreVersionPhasedReleaseCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/appStoreVersionPhasedReleases/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appStoreVersionPhasedReleases/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', AppStoreVersionPhasedReleaseUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/appStoreVersionSubmissions',
    tbValidator('json', AppStoreVersionSubmissionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/appStoreVersionSubmissions/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/appStoreVersions', tbValidator('json', AppStoreVersionCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/appStoreVersions/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[appStoreVersions]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('ageRatingDeclaration'),
              Type.Literal('app'),
              Type.Literal('appStoreReviewDetail'),
              Type.Literal('appStoreState'),
              Type.Literal('appStoreVersionLocalizations'),
              Type.Literal('appStoreVersionPhasedRelease'),
              Type.Literal('appStoreVersionSubmission'),
              Type.Literal('build'),
              Type.Literal('copyright'),
              Type.Literal('createdDate'),
              Type.Literal('downloadable'),
              Type.Literal('earliestReleaseDate'),
              Type.Literal('idfaDeclaration'),
              Type.Literal('platform'),
              Type.Literal('releaseType'),
              Type.Literal('routingAppCoverage'),
              Type.Literal('usesIdfa'),
              Type.Literal('versionString'),
            ]),
          ),
        ),
        include: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('ageRatingDeclaration'),
              Type.Literal('app'),
              Type.Literal('appStoreReviewDetail'),
              Type.Literal('appStoreVersionLocalizations'),
              Type.Literal('appStoreVersionPhasedRelease'),
              Type.Literal('appStoreVersionSubmission'),
              Type.Literal('build'),
              Type.Literal('idfaDeclaration'),
              Type.Literal('routingAppCoverage'),
            ]),
          ),
        ),
        'fields[appStoreVersionLocalizations]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appPreviewSets'),
              Type.Literal('appScreenshotSets'),
              Type.Literal('appStoreVersion'),
              Type.Literal('description'),
              Type.Literal('keywords'),
              Type.Literal('locale'),
              Type.Literal('marketingUrl'),
              Type.Literal('promotionalText'),
              Type.Literal('supportUrl'),
              Type.Literal('whatsNew'),
            ]),
          ),
        ),
        'fields[idfaDeclarations]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appStoreVersion'),
              Type.Literal('attributesActionWithPreviousAd'),
              Type.Literal('attributesAppInstallationToPreviousAd'),
              Type.Literal('honorsLimitedAdTracking'),
              Type.Literal('servesAds'),
            ]),
          ),
        ),
        'fields[routingAppCoverages]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appStoreVersion'),
              Type.Literal('assetDeliveryState'),
              Type.Literal('fileName'),
              Type.Literal('fileSize'),
              Type.Literal('sourceFileChecksum'),
              Type.Literal('uploadOperations'),
              Type.Literal('uploaded'),
            ]),
          ),
        ),
        'fields[appStoreVersionPhasedReleases]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appStoreVersion'),
              Type.Literal('currentDayNumber'),
              Type.Literal('phasedReleaseState'),
              Type.Literal('startDate'),
              Type.Literal('totalPauseDuration'),
            ]),
          ),
        ),
        'fields[ageRatingDeclarations]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('alcoholTobaccoOrDrugUseOrReferences'),
              Type.Literal('gamblingAndContests'),
              Type.Literal('gamblingSimulated'),
              Type.Literal('horrorOrFearThemes'),
              Type.Literal('kidsAgeBand'),
              Type.Literal('matureOrSuggestiveThemes'),
              Type.Literal('medicalOrTreatmentInformation'),
              Type.Literal('profanityOrCrudeHumor'),
              Type.Literal('sexualContentGraphicAndNudity'),
              Type.Literal('sexualContentOrNudity'),
              Type.Literal('unrestrictedWebAccess'),
              Type.Literal('violenceCartoonOrFantasy'),
              Type.Literal('violenceRealistic'),
              Type.Literal('violenceRealisticProlongedGraphicOrSadistic'),
            ]),
          ),
        ),
        'fields[appStoreReviewDetails]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appStoreReviewAttachments'),
              Type.Literal('appStoreVersion'),
              Type.Literal('contactEmail'),
              Type.Literal('contactFirstName'),
              Type.Literal('contactLastName'),
              Type.Literal('contactPhone'),
              Type.Literal('demoAccountName'),
              Type.Literal('demoAccountPassword'),
              Type.Literal('demoAccountRequired'),
              Type.Literal('notes'),
            ]),
          ),
        ),
        'fields[builds]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('appEncryptionDeclaration'),
              Type.Literal('appStoreVersion'),
              Type.Literal('betaAppReviewSubmission'),
              Type.Literal('betaBuildLocalizations'),
              Type.Literal('betaGroups'),
              Type.Literal('buildBetaDetail'),
              Type.Literal('diagnosticSignatures'),
              Type.Literal('expirationDate'),
              Type.Literal('expired'),
              Type.Literal('iconAssetToken'),
              Type.Literal('icons'),
              Type.Literal('individualTesters'),
              Type.Literal('minOsVersion'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preReleaseVersion'),
              Type.Literal('processingState'),
              Type.Literal('uploadedDate'),
              Type.Literal('usesNonExemptEncryption'),
              Type.Literal('version'),
            ]),
          ),
        ),
        'fields[appStoreVersionSubmissions]': Type.Optional(
          Type.Array(Type.Literal('appStoreVersion')),
        ),
        'limit[appStoreVersionLocalizations]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/appStoreVersions/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appStoreVersions/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', AppStoreVersionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersions/:id/ageRatingDeclaration',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[ageRatingDeclarations]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('alcoholTobaccoOrDrugUseOrReferences'),
              Type.Literal('gamblingAndContests'),
              Type.Literal('gamblingSimulated'),
              Type.Literal('horrorOrFearThemes'),
              Type.Literal('kidsAgeBand'),
              Type.Literal('matureOrSuggestiveThemes'),
              Type.Literal('medicalOrTreatmentInformation'),
              Type.Literal('profanityOrCrudeHumor'),
              Type.Literal('sexualContentGraphicAndNudity'),
              Type.Literal('sexualContentOrNudity'),
              Type.Literal('unrestrictedWebAccess'),
              Type.Literal('violenceCartoonOrFantasy'),
              Type.Literal('violenceRealistic'),
              Type.Literal('violenceRealisticProlongedGraphicOrSadistic'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersions/:id/appStoreReviewDetail',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[appStoreReviewDetails]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appStoreReviewAttachments'),
              Type.Literal('appStoreVersion'),
              Type.Literal('contactEmail'),
              Type.Literal('contactFirstName'),
              Type.Literal('contactLastName'),
              Type.Literal('contactPhone'),
              Type.Literal('demoAccountName'),
              Type.Literal('demoAccountPassword'),
              Type.Literal('demoAccountRequired'),
              Type.Literal('notes'),
            ]),
          ),
        ),
        'fields[appStoreVersions]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('ageRatingDeclaration'),
              Type.Literal('app'),
              Type.Literal('appStoreReviewDetail'),
              Type.Literal('appStoreState'),
              Type.Literal('appStoreVersionLocalizations'),
              Type.Literal('appStoreVersionPhasedRelease'),
              Type.Literal('appStoreVersionSubmission'),
              Type.Literal('build'),
              Type.Literal('copyright'),
              Type.Literal('createdDate'),
              Type.Literal('downloadable'),
              Type.Literal('earliestReleaseDate'),
              Type.Literal('idfaDeclaration'),
              Type.Literal('platform'),
              Type.Literal('releaseType'),
              Type.Literal('routingAppCoverage'),
              Type.Literal('usesIdfa'),
              Type.Literal('versionString'),
            ]),
          ),
        ),
        'fields[appStoreReviewAttachments]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appStoreReviewDetail'),
              Type.Literal('assetDeliveryState'),
              Type.Literal('fileName'),
              Type.Literal('fileSize'),
              Type.Literal('sourceFileChecksum'),
              Type.Literal('uploadOperations'),
              Type.Literal('uploaded'),
            ]),
          ),
        ),
        include: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appStoreReviewAttachments'),
              Type.Literal('appStoreVersion'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersions/:id/appStoreVersionLocalizations',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[appStoreVersionLocalizations]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appPreviewSets'),
              Type.Literal('appScreenshotSets'),
              Type.Literal('appStoreVersion'),
              Type.Literal('description'),
              Type.Literal('keywords'),
              Type.Literal('locale'),
              Type.Literal('marketingUrl'),
              Type.Literal('promotionalText'),
              Type.Literal('supportUrl'),
              Type.Literal('whatsNew'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersions/:id/appStoreVersionPhasedRelease',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[appStoreVersionPhasedReleases]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appStoreVersion'),
              Type.Literal('currentDayNumber'),
              Type.Literal('phasedReleaseState'),
              Type.Literal('startDate'),
              Type.Literal('totalPauseDuration'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersions/:id/appStoreVersionSubmission',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[appStoreVersions]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('ageRatingDeclaration'),
              Type.Literal('app'),
              Type.Literal('appStoreReviewDetail'),
              Type.Literal('appStoreState'),
              Type.Literal('appStoreVersionLocalizations'),
              Type.Literal('appStoreVersionPhasedRelease'),
              Type.Literal('appStoreVersionSubmission'),
              Type.Literal('build'),
              Type.Literal('copyright'),
              Type.Literal('createdDate'),
              Type.Literal('downloadable'),
              Type.Literal('earliestReleaseDate'),
              Type.Literal('idfaDeclaration'),
              Type.Literal('platform'),
              Type.Literal('releaseType'),
              Type.Literal('routingAppCoverage'),
              Type.Literal('usesIdfa'),
              Type.Literal('versionString'),
            ]),
          ),
        ),
        'fields[appStoreVersionSubmissions]': Type.Optional(
          Type.Array(Type.Literal('appStoreVersion')),
        ),
        include: Type.Optional(Type.Array(Type.Literal('appStoreVersion'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersions/:id/build',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[builds]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('appEncryptionDeclaration'),
              Type.Literal('appStoreVersion'),
              Type.Literal('betaAppReviewSubmission'),
              Type.Literal('betaBuildLocalizations'),
              Type.Literal('betaGroups'),
              Type.Literal('buildBetaDetail'),
              Type.Literal('diagnosticSignatures'),
              Type.Literal('expirationDate'),
              Type.Literal('expired'),
              Type.Literal('iconAssetToken'),
              Type.Literal('icons'),
              Type.Literal('individualTesters'),
              Type.Literal('minOsVersion'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preReleaseVersion'),
              Type.Literal('processingState'),
              Type.Literal('uploadedDate'),
              Type.Literal('usesNonExemptEncryption'),
              Type.Literal('version'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersions/:id/idfaDeclaration',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[idfaDeclarations]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appStoreVersion'),
              Type.Literal('attributesActionWithPreviousAd'),
              Type.Literal('attributesAppInstallationToPreviousAd'),
              Type.Literal('honorsLimitedAdTracking'),
              Type.Literal('servesAds'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersions/:id/relationships/build',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appStoreVersions/:id/relationships/build',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', AppStoreVersionBuildLinkageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersions/:id/routingAppCoverage',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[routingAppCoverages]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appStoreVersion'),
              Type.Literal('assetDeliveryState'),
              Type.Literal('fileName'),
              Type.Literal('fileSize'),
              Type.Literal('sourceFileChecksum'),
              Type.Literal('uploadOperations'),
              Type.Literal('uploaded'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps',
    tbValidator(
      'query',
      Type.Object({
        'filter[appStoreVersions.appStoreState]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('DEVELOPER_REMOVED_FROM_SALE'),
              Type.Literal('DEVELOPER_REJECTED'),
              Type.Literal('IN_REVIEW'),
              Type.Literal('INVALID_BINARY'),
              Type.Literal('METADATA_REJECTED'),
              Type.Literal('PENDING_APPLE_RELEASE'),
              Type.Literal('PENDING_CONTRACT'),
              Type.Literal('PENDING_DEVELOPER_RELEASE'),
              Type.Literal('PREPARE_FOR_SUBMISSION'),
              Type.Literal('PREORDER_READY_FOR_SALE'),
              Type.Literal('PROCESSING_FOR_APP_STORE'),
              Type.Literal('READY_FOR_SALE'),
              Type.Literal('REJECTED'),
              Type.Literal('REMOVED_FROM_SALE'),
              Type.Literal('WAITING_FOR_EXPORT_COMPLIANCE'),
              Type.Literal('WAITING_FOR_REVIEW'),
              Type.Literal('REPLACED_WITH_NEW_VERSION'),
            ]),
          ),
        ),
        'filter[appStoreVersions.platform]': Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('IOS'), Type.Literal('MAC_OS'), Type.Literal('TV_OS')]),
          ),
        ),
        'filter[bundleId]': Type.Optional(Type.Array(Type.String())),
        'filter[name]': Type.Optional(Type.Array(Type.String())),
        'filter[sku]': Type.Optional(Type.Array(Type.String())),
        'filter[appStoreVersions]': Type.Optional(Type.Array(Type.String())),
        'filter[id]': Type.Optional(Type.Array(Type.String())),
        'exists[gameCenterEnabledVersions]': Type.Optional(Type.Array(Type.String())),
        sort: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('bundleId'),
              Type.Literal('-bundleId'),
              Type.Literal('name'),
              Type.Literal('-name'),
              Type.Literal('sku'),
              Type.Literal('-sku'),
            ]),
          ),
        ),
        'fields[apps]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfos'),
              Type.Literal('appStoreVersions'),
              Type.Literal('availableInNewTerritories'),
              Type.Literal('availableTerritories'),
              Type.Literal('betaAppLocalizations'),
              Type.Literal('betaAppReviewDetail'),
              Type.Literal('betaGroups'),
              Type.Literal('betaLicenseAgreement'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('bundleId'),
              Type.Literal('contentRightsDeclaration'),
              Type.Literal('endUserLicenseAgreement'),
              Type.Literal('gameCenterEnabledVersions'),
              Type.Literal('inAppPurchases'),
              Type.Literal('isOrEverWasMadeForKids'),
              Type.Literal('name'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preOrder'),
              Type.Literal('preReleaseVersions'),
              Type.Literal('prices'),
              Type.Literal('primaryLocale'),
              Type.Literal('sku'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfos'),
              Type.Literal('appStoreVersions'),
              Type.Literal('availableTerritories'),
              Type.Literal('betaAppLocalizations'),
              Type.Literal('betaAppReviewDetail'),
              Type.Literal('betaGroups'),
              Type.Literal('betaLicenseAgreement'),
              Type.Literal('builds'),
              Type.Literal('endUserLicenseAgreement'),
              Type.Literal('gameCenterEnabledVersions'),
              Type.Literal('inAppPurchases'),
              Type.Literal('preOrder'),
              Type.Literal('preReleaseVersions'),
              Type.Literal('prices'),
            ]),
          ),
        ),
        'fields[betaGroups]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('createdDate'),
              Type.Literal('feedbackEnabled'),
              Type.Literal('isInternalGroup'),
              Type.Literal('name'),
              Type.Literal('publicLink'),
              Type.Literal('publicLinkEnabled'),
              Type.Literal('publicLinkId'),
              Type.Literal('publicLinkLimit'),
              Type.Literal('publicLinkLimitEnabled'),
            ]),
          ),
        ),
        'fields[perfPowerMetrics]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('deviceType'),
              Type.Literal('metricType'),
              Type.Literal('platform'),
            ]),
          ),
        ),
        'fields[appInfos]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('ageRatingDeclaration'),
              Type.Literal('app'),
              Type.Literal('appInfoLocalizations'),
              Type.Literal('appStoreAgeRating'),
              Type.Literal('appStoreState'),
              Type.Literal('brazilAgeRating'),
              Type.Literal('kidsAgeBand'),
              Type.Literal('primaryCategory'),
              Type.Literal('primarySubcategoryOne'),
              Type.Literal('primarySubcategoryTwo'),
              Type.Literal('secondaryCategory'),
              Type.Literal('secondarySubcategoryOne'),
              Type.Literal('secondarySubcategoryTwo'),
            ]),
          ),
        ),
        'fields[appPreOrders]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('appReleaseDate'),
              Type.Literal('preOrderAvailableDate'),
            ]),
          ),
        ),
        'fields[preReleaseVersions]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('builds'),
              Type.Literal('platform'),
              Type.Literal('version'),
            ]),
          ),
        ),
        'fields[appPrices]': Type.Optional(
          Type.Array(Type.Union([Type.Literal('app'), Type.Literal('priceTier')])),
        ),
        'fields[inAppPurchases]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('apps'),
              Type.Literal('inAppPurchaseType'),
              Type.Literal('productId'),
              Type.Literal('referenceName'),
              Type.Literal('state'),
            ]),
          ),
        ),
        'fields[betaAppReviewDetails]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('contactEmail'),
              Type.Literal('contactFirstName'),
              Type.Literal('contactLastName'),
              Type.Literal('contactPhone'),
              Type.Literal('demoAccountName'),
              Type.Literal('demoAccountPassword'),
              Type.Literal('demoAccountRequired'),
              Type.Literal('notes'),
            ]),
          ),
        ),
        'fields[territories]': Type.Optional(Type.Array(Type.Literal('currency'))),
        'fields[gameCenterEnabledVersions]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('compatibleVersions'),
              Type.Literal('iconAsset'),
              Type.Literal('platform'),
              Type.Literal('versionString'),
            ]),
          ),
        ),
        'fields[appStoreVersions]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('ageRatingDeclaration'),
              Type.Literal('app'),
              Type.Literal('appStoreReviewDetail'),
              Type.Literal('appStoreState'),
              Type.Literal('appStoreVersionLocalizations'),
              Type.Literal('appStoreVersionPhasedRelease'),
              Type.Literal('appStoreVersionSubmission'),
              Type.Literal('build'),
              Type.Literal('copyright'),
              Type.Literal('createdDate'),
              Type.Literal('downloadable'),
              Type.Literal('earliestReleaseDate'),
              Type.Literal('idfaDeclaration'),
              Type.Literal('platform'),
              Type.Literal('releaseType'),
              Type.Literal('routingAppCoverage'),
              Type.Literal('usesIdfa'),
              Type.Literal('versionString'),
            ]),
          ),
        ),
        'fields[builds]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('appEncryptionDeclaration'),
              Type.Literal('appStoreVersion'),
              Type.Literal('betaAppReviewSubmission'),
              Type.Literal('betaBuildLocalizations'),
              Type.Literal('betaGroups'),
              Type.Literal('buildBetaDetail'),
              Type.Literal('diagnosticSignatures'),
              Type.Literal('expirationDate'),
              Type.Literal('expired'),
              Type.Literal('iconAssetToken'),
              Type.Literal('icons'),
              Type.Literal('individualTesters'),
              Type.Literal('minOsVersion'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preReleaseVersion'),
              Type.Literal('processingState'),
              Type.Literal('uploadedDate'),
              Type.Literal('usesNonExemptEncryption'),
              Type.Literal('version'),
            ]),
          ),
        ),
        'fields[betaAppLocalizations]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('description'),
              Type.Literal('feedbackEmail'),
              Type.Literal('locale'),
              Type.Literal('marketingUrl'),
              Type.Literal('privacyPolicyUrl'),
              Type.Literal('tvOsPrivacyPolicy'),
            ]),
          ),
        ),
        'fields[betaLicenseAgreements]': Type.Optional(
          Type.Array(Type.Union([Type.Literal('agreementText'), Type.Literal('app')])),
        ),
        'fields[endUserLicenseAgreements]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('agreementText'),
              Type.Literal('app'),
              Type.Literal('territories'),
            ]),
          ),
        ),
        'limit[appInfos]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'limit[appStoreVersions]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'limit[availableTerritories]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'limit[betaAppLocalizations]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'limit[betaGroups]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'limit[builds]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'limit[gameCenterEnabledVersions]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'limit[inAppPurchases]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'limit[preReleaseVersions]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'limit[prices]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[apps]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfos'),
              Type.Literal('appStoreVersions'),
              Type.Literal('availableInNewTerritories'),
              Type.Literal('availableTerritories'),
              Type.Literal('betaAppLocalizations'),
              Type.Literal('betaAppReviewDetail'),
              Type.Literal('betaGroups'),
              Type.Literal('betaLicenseAgreement'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('bundleId'),
              Type.Literal('contentRightsDeclaration'),
              Type.Literal('endUserLicenseAgreement'),
              Type.Literal('gameCenterEnabledVersions'),
              Type.Literal('inAppPurchases'),
              Type.Literal('isOrEverWasMadeForKids'),
              Type.Literal('name'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preOrder'),
              Type.Literal('preReleaseVersions'),
              Type.Literal('prices'),
              Type.Literal('primaryLocale'),
              Type.Literal('sku'),
            ]),
          ),
        ),
        include: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfos'),
              Type.Literal('appStoreVersions'),
              Type.Literal('availableTerritories'),
              Type.Literal('betaAppLocalizations'),
              Type.Literal('betaAppReviewDetail'),
              Type.Literal('betaGroups'),
              Type.Literal('betaLicenseAgreement'),
              Type.Literal('builds'),
              Type.Literal('endUserLicenseAgreement'),
              Type.Literal('gameCenterEnabledVersions'),
              Type.Literal('inAppPurchases'),
              Type.Literal('preOrder'),
              Type.Literal('preReleaseVersions'),
              Type.Literal('prices'),
            ]),
          ),
        ),
        'fields[betaGroups]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('createdDate'),
              Type.Literal('feedbackEnabled'),
              Type.Literal('isInternalGroup'),
              Type.Literal('name'),
              Type.Literal('publicLink'),
              Type.Literal('publicLinkEnabled'),
              Type.Literal('publicLinkId'),
              Type.Literal('publicLinkLimit'),
              Type.Literal('publicLinkLimitEnabled'),
            ]),
          ),
        ),
        'fields[perfPowerMetrics]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('deviceType'),
              Type.Literal('metricType'),
              Type.Literal('platform'),
            ]),
          ),
        ),
        'fields[appInfos]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('ageRatingDeclaration'),
              Type.Literal('app'),
              Type.Literal('appInfoLocalizations'),
              Type.Literal('appStoreAgeRating'),
              Type.Literal('appStoreState'),
              Type.Literal('brazilAgeRating'),
              Type.Literal('kidsAgeBand'),
              Type.Literal('primaryCategory'),
              Type.Literal('primarySubcategoryOne'),
              Type.Literal('primarySubcategoryTwo'),
              Type.Literal('secondaryCategory'),
              Type.Literal('secondarySubcategoryOne'),
              Type.Literal('secondarySubcategoryTwo'),
            ]),
          ),
        ),
        'fields[appPreOrders]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('appReleaseDate'),
              Type.Literal('preOrderAvailableDate'),
            ]),
          ),
        ),
        'fields[preReleaseVersions]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('builds'),
              Type.Literal('platform'),
              Type.Literal('version'),
            ]),
          ),
        ),
        'fields[appPrices]': Type.Optional(
          Type.Array(Type.Union([Type.Literal('app'), Type.Literal('priceTier')])),
        ),
        'fields[inAppPurchases]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('apps'),
              Type.Literal('inAppPurchaseType'),
              Type.Literal('productId'),
              Type.Literal('referenceName'),
              Type.Literal('state'),
            ]),
          ),
        ),
        'fields[betaAppReviewDetails]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('contactEmail'),
              Type.Literal('contactFirstName'),
              Type.Literal('contactLastName'),
              Type.Literal('contactPhone'),
              Type.Literal('demoAccountName'),
              Type.Literal('demoAccountPassword'),
              Type.Literal('demoAccountRequired'),
              Type.Literal('notes'),
            ]),
          ),
        ),
        'fields[territories]': Type.Optional(Type.Array(Type.Literal('currency'))),
        'fields[gameCenterEnabledVersions]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('compatibleVersions'),
              Type.Literal('iconAsset'),
              Type.Literal('platform'),
              Type.Literal('versionString'),
            ]),
          ),
        ),
        'fields[appStoreVersions]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('ageRatingDeclaration'),
              Type.Literal('app'),
              Type.Literal('appStoreReviewDetail'),
              Type.Literal('appStoreState'),
              Type.Literal('appStoreVersionLocalizations'),
              Type.Literal('appStoreVersionPhasedRelease'),
              Type.Literal('appStoreVersionSubmission'),
              Type.Literal('build'),
              Type.Literal('copyright'),
              Type.Literal('createdDate'),
              Type.Literal('downloadable'),
              Type.Literal('earliestReleaseDate'),
              Type.Literal('idfaDeclaration'),
              Type.Literal('platform'),
              Type.Literal('releaseType'),
              Type.Literal('routingAppCoverage'),
              Type.Literal('usesIdfa'),
              Type.Literal('versionString'),
            ]),
          ),
        ),
        'fields[builds]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('appEncryptionDeclaration'),
              Type.Literal('appStoreVersion'),
              Type.Literal('betaAppReviewSubmission'),
              Type.Literal('betaBuildLocalizations'),
              Type.Literal('betaGroups'),
              Type.Literal('buildBetaDetail'),
              Type.Literal('diagnosticSignatures'),
              Type.Literal('expirationDate'),
              Type.Literal('expired'),
              Type.Literal('iconAssetToken'),
              Type.Literal('icons'),
              Type.Literal('individualTesters'),
              Type.Literal('minOsVersion'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preReleaseVersion'),
              Type.Literal('processingState'),
              Type.Literal('uploadedDate'),
              Type.Literal('usesNonExemptEncryption'),
              Type.Literal('version'),
            ]),
          ),
        ),
        'fields[betaAppLocalizations]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('description'),
              Type.Literal('feedbackEmail'),
              Type.Literal('locale'),
              Type.Literal('marketingUrl'),
              Type.Literal('privacyPolicyUrl'),
              Type.Literal('tvOsPrivacyPolicy'),
            ]),
          ),
        ),
        'fields[betaLicenseAgreements]': Type.Optional(
          Type.Array(Type.Union([Type.Literal('agreementText'), Type.Literal('app')])),
        ),
        'fields[endUserLicenseAgreements]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('agreementText'),
              Type.Literal('app'),
              Type.Literal('territories'),
            ]),
          ),
        ),
        'limit[appInfos]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'limit[appStoreVersions]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'limit[availableTerritories]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'limit[betaAppLocalizations]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'limit[betaGroups]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'limit[builds]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'limit[gameCenterEnabledVersions]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'limit[inAppPurchases]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'limit[preReleaseVersions]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'limit[prices]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/apps/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', AppUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/appInfos',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[ageRatingDeclarations]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('alcoholTobaccoOrDrugUseOrReferences'),
              Type.Literal('contests'),
              Type.Literal('gambling'),
              Type.Literal('gamblingAndContests'),
              Type.Literal('gamblingSimulated'),
              Type.Literal('horrorOrFearThemes'),
              Type.Literal('kidsAgeBand'),
              Type.Literal('matureOrSuggestiveThemes'),
              Type.Literal('medicalOrTreatmentInformation'),
              Type.Literal('profanityOrCrudeHumor'),
              Type.Literal('seventeenPlus'),
              Type.Literal('sexualContentGraphicAndNudity'),
              Type.Literal('sexualContentOrNudity'),
              Type.Literal('unrestrictedWebAccess'),
              Type.Literal('violenceCartoonOrFantasy'),
              Type.Literal('violenceRealistic'),
              Type.Literal('violenceRealisticProlongedGraphicOrSadistic'),
            ]),
          ),
        ),
        'fields[appInfos]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('ageRatingDeclaration'),
              Type.Literal('app'),
              Type.Literal('appInfoLocalizations'),
              Type.Literal('appStoreAgeRating'),
              Type.Literal('appStoreState'),
              Type.Literal('brazilAgeRating'),
              Type.Literal('kidsAgeBand'),
              Type.Literal('primaryCategory'),
              Type.Literal('primarySubcategoryOne'),
              Type.Literal('primarySubcategoryTwo'),
              Type.Literal('secondaryCategory'),
              Type.Literal('secondarySubcategoryOne'),
              Type.Literal('secondarySubcategoryTwo'),
            ]),
          ),
        ),
        'fields[appCategories]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('parent'),
              Type.Literal('platforms'),
              Type.Literal('subcategories'),
            ]),
          ),
        ),
        'fields[appInfoLocalizations]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfo'),
              Type.Literal('locale'),
              Type.Literal('name'),
              Type.Literal('privacyPolicyText'),
              Type.Literal('privacyPolicyUrl'),
              Type.Literal('subtitle'),
            ]),
          ),
        ),
        'fields[apps]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfos'),
              Type.Literal('appStoreVersions'),
              Type.Literal('availableInNewTerritories'),
              Type.Literal('availableTerritories'),
              Type.Literal('betaAppLocalizations'),
              Type.Literal('betaAppReviewDetail'),
              Type.Literal('betaGroups'),
              Type.Literal('betaLicenseAgreement'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('bundleId'),
              Type.Literal('contentRightsDeclaration'),
              Type.Literal('endUserLicenseAgreement'),
              Type.Literal('gameCenterEnabledVersions'),
              Type.Literal('inAppPurchases'),
              Type.Literal('isOrEverWasMadeForKids'),
              Type.Literal('name'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preOrder'),
              Type.Literal('preReleaseVersions'),
              Type.Literal('prices'),
              Type.Literal('primaryLocale'),
              Type.Literal('sku'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('appInfoLocalizations'),
              Type.Literal('primaryCategory'),
              Type.Literal('primarySubcategoryOne'),
              Type.Literal('primarySubcategoryTwo'),
              Type.Literal('secondaryCategory'),
              Type.Literal('secondarySubcategoryOne'),
              Type.Literal('secondarySubcategoryTwo'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/appStoreVersions',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'filter[appStoreState]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('DEVELOPER_REMOVED_FROM_SALE'),
              Type.Literal('DEVELOPER_REJECTED'),
              Type.Literal('IN_REVIEW'),
              Type.Literal('INVALID_BINARY'),
              Type.Literal('METADATA_REJECTED'),
              Type.Literal('PENDING_APPLE_RELEASE'),
              Type.Literal('PENDING_CONTRACT'),
              Type.Literal('PENDING_DEVELOPER_RELEASE'),
              Type.Literal('PREPARE_FOR_SUBMISSION'),
              Type.Literal('PREORDER_READY_FOR_SALE'),
              Type.Literal('PROCESSING_FOR_APP_STORE'),
              Type.Literal('READY_FOR_SALE'),
              Type.Literal('REJECTED'),
              Type.Literal('REMOVED_FROM_SALE'),
              Type.Literal('WAITING_FOR_EXPORT_COMPLIANCE'),
              Type.Literal('WAITING_FOR_REVIEW'),
              Type.Literal('REPLACED_WITH_NEW_VERSION'),
            ]),
          ),
        ),
        'filter[platform]': Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('IOS'), Type.Literal('MAC_OS'), Type.Literal('TV_OS')]),
          ),
        ),
        'filter[versionString]': Type.Optional(Type.Array(Type.String())),
        'filter[id]': Type.Optional(Type.Array(Type.String())),
        'fields[idfaDeclarations]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appStoreVersion'),
              Type.Literal('attributesActionWithPreviousAd'),
              Type.Literal('attributesAppInstallationToPreviousAd'),
              Type.Literal('honorsLimitedAdTracking'),
              Type.Literal('servesAds'),
            ]),
          ),
        ),
        'fields[appStoreVersionLocalizations]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appPreviewSets'),
              Type.Literal('appScreenshotSets'),
              Type.Literal('appStoreVersion'),
              Type.Literal('description'),
              Type.Literal('keywords'),
              Type.Literal('locale'),
              Type.Literal('marketingUrl'),
              Type.Literal('promotionalText'),
              Type.Literal('supportUrl'),
              Type.Literal('whatsNew'),
            ]),
          ),
        ),
        'fields[routingAppCoverages]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appStoreVersion'),
              Type.Literal('assetDeliveryState'),
              Type.Literal('fileName'),
              Type.Literal('fileSize'),
              Type.Literal('sourceFileChecksum'),
              Type.Literal('uploadOperations'),
              Type.Literal('uploaded'),
            ]),
          ),
        ),
        'fields[appStoreVersionPhasedReleases]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appStoreVersion'),
              Type.Literal('currentDayNumber'),
              Type.Literal('phasedReleaseState'),
              Type.Literal('startDate'),
              Type.Literal('totalPauseDuration'),
            ]),
          ),
        ),
        'fields[ageRatingDeclarations]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('alcoholTobaccoOrDrugUseOrReferences'),
              Type.Literal('gamblingAndContests'),
              Type.Literal('gamblingSimulated'),
              Type.Literal('horrorOrFearThemes'),
              Type.Literal('kidsAgeBand'),
              Type.Literal('matureOrSuggestiveThemes'),
              Type.Literal('medicalOrTreatmentInformation'),
              Type.Literal('profanityOrCrudeHumor'),
              Type.Literal('sexualContentGraphicAndNudity'),
              Type.Literal('sexualContentOrNudity'),
              Type.Literal('unrestrictedWebAccess'),
              Type.Literal('violenceCartoonOrFantasy'),
              Type.Literal('violenceRealistic'),
              Type.Literal('violenceRealisticProlongedGraphicOrSadistic'),
            ]),
          ),
        ),
        'fields[appStoreReviewDetails]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appStoreReviewAttachments'),
              Type.Literal('appStoreVersion'),
              Type.Literal('contactEmail'),
              Type.Literal('contactFirstName'),
              Type.Literal('contactLastName'),
              Type.Literal('contactPhone'),
              Type.Literal('demoAccountName'),
              Type.Literal('demoAccountPassword'),
              Type.Literal('demoAccountRequired'),
              Type.Literal('notes'),
            ]),
          ),
        ),
        'fields[appStoreVersions]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('ageRatingDeclaration'),
              Type.Literal('app'),
              Type.Literal('appStoreReviewDetail'),
              Type.Literal('appStoreState'),
              Type.Literal('appStoreVersionLocalizations'),
              Type.Literal('appStoreVersionPhasedRelease'),
              Type.Literal('appStoreVersionSubmission'),
              Type.Literal('build'),
              Type.Literal('copyright'),
              Type.Literal('createdDate'),
              Type.Literal('downloadable'),
              Type.Literal('earliestReleaseDate'),
              Type.Literal('idfaDeclaration'),
              Type.Literal('platform'),
              Type.Literal('releaseType'),
              Type.Literal('routingAppCoverage'),
              Type.Literal('usesIdfa'),
              Type.Literal('versionString'),
            ]),
          ),
        ),
        'fields[builds]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('appEncryptionDeclaration'),
              Type.Literal('appStoreVersion'),
              Type.Literal('betaAppReviewSubmission'),
              Type.Literal('betaBuildLocalizations'),
              Type.Literal('betaGroups'),
              Type.Literal('buildBetaDetail'),
              Type.Literal('diagnosticSignatures'),
              Type.Literal('expirationDate'),
              Type.Literal('expired'),
              Type.Literal('iconAssetToken'),
              Type.Literal('icons'),
              Type.Literal('individualTesters'),
              Type.Literal('minOsVersion'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preReleaseVersion'),
              Type.Literal('processingState'),
              Type.Literal('uploadedDate'),
              Type.Literal('usesNonExemptEncryption'),
              Type.Literal('version'),
            ]),
          ),
        ),
        'fields[appStoreVersionSubmissions]': Type.Optional(
          Type.Array(Type.Literal('appStoreVersion')),
        ),
        'fields[apps]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfos'),
              Type.Literal('appStoreVersions'),
              Type.Literal('availableInNewTerritories'),
              Type.Literal('availableTerritories'),
              Type.Literal('betaAppLocalizations'),
              Type.Literal('betaAppReviewDetail'),
              Type.Literal('betaGroups'),
              Type.Literal('betaLicenseAgreement'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('bundleId'),
              Type.Literal('contentRightsDeclaration'),
              Type.Literal('endUserLicenseAgreement'),
              Type.Literal('gameCenterEnabledVersions'),
              Type.Literal('inAppPurchases'),
              Type.Literal('isOrEverWasMadeForKids'),
              Type.Literal('name'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preOrder'),
              Type.Literal('preReleaseVersions'),
              Type.Literal('prices'),
              Type.Literal('primaryLocale'),
              Type.Literal('sku'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('ageRatingDeclaration'),
              Type.Literal('app'),
              Type.Literal('appStoreReviewDetail'),
              Type.Literal('appStoreVersionLocalizations'),
              Type.Literal('appStoreVersionPhasedRelease'),
              Type.Literal('appStoreVersionSubmission'),
              Type.Literal('build'),
              Type.Literal('idfaDeclaration'),
              Type.Literal('routingAppCoverage'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/availableTerritories',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[territories]': Type.Optional(Type.Array(Type.Literal('currency'))),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/betaAppLocalizations',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[betaAppLocalizations]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('description'),
              Type.Literal('feedbackEmail'),
              Type.Literal('locale'),
              Type.Literal('marketingUrl'),
              Type.Literal('privacyPolicyUrl'),
              Type.Literal('tvOsPrivacyPolicy'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/betaAppReviewDetail',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[betaAppReviewDetails]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('contactEmail'),
              Type.Literal('contactFirstName'),
              Type.Literal('contactLastName'),
              Type.Literal('contactPhone'),
              Type.Literal('demoAccountName'),
              Type.Literal('demoAccountPassword'),
              Type.Literal('demoAccountRequired'),
              Type.Literal('notes'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/betaGroups',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[betaGroups]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('createdDate'),
              Type.Literal('feedbackEnabled'),
              Type.Literal('isInternalGroup'),
              Type.Literal('name'),
              Type.Literal('publicLink'),
              Type.Literal('publicLinkEnabled'),
              Type.Literal('publicLinkId'),
              Type.Literal('publicLinkLimit'),
              Type.Literal('publicLinkLimitEnabled'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/betaLicenseAgreement',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[betaLicenseAgreements]': Type.Optional(
          Type.Array(Type.Union([Type.Literal('agreementText'), Type.Literal('app')])),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/builds',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[builds]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('appEncryptionDeclaration'),
              Type.Literal('appStoreVersion'),
              Type.Literal('betaAppReviewSubmission'),
              Type.Literal('betaBuildLocalizations'),
              Type.Literal('betaGroups'),
              Type.Literal('buildBetaDetail'),
              Type.Literal('diagnosticSignatures'),
              Type.Literal('expirationDate'),
              Type.Literal('expired'),
              Type.Literal('iconAssetToken'),
              Type.Literal('icons'),
              Type.Literal('individualTesters'),
              Type.Literal('minOsVersion'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preReleaseVersion'),
              Type.Literal('processingState'),
              Type.Literal('uploadedDate'),
              Type.Literal('usesNonExemptEncryption'),
              Type.Literal('version'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/endUserLicenseAgreement',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[endUserLicenseAgreements]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('agreementText'),
              Type.Literal('app'),
              Type.Literal('territories'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/gameCenterEnabledVersions',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'filter[platform]': Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('IOS'), Type.Literal('MAC_OS'), Type.Literal('TV_OS')]),
          ),
        ),
        'filter[versionString]': Type.Optional(Type.Array(Type.String())),
        'filter[id]': Type.Optional(Type.Array(Type.String())),
        sort: Type.Optional(
          Type.Array(Type.Union([Type.Literal('versionString'), Type.Literal('-versionString')])),
        ),
        'fields[gameCenterEnabledVersions]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('compatibleVersions'),
              Type.Literal('iconAsset'),
              Type.Literal('platform'),
              Type.Literal('versionString'),
            ]),
          ),
        ),
        'fields[apps]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfos'),
              Type.Literal('appStoreVersions'),
              Type.Literal('availableInNewTerritories'),
              Type.Literal('availableTerritories'),
              Type.Literal('betaAppLocalizations'),
              Type.Literal('betaAppReviewDetail'),
              Type.Literal('betaGroups'),
              Type.Literal('betaLicenseAgreement'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('bundleId'),
              Type.Literal('contentRightsDeclaration'),
              Type.Literal('endUserLicenseAgreement'),
              Type.Literal('gameCenterEnabledVersions'),
              Type.Literal('inAppPurchases'),
              Type.Literal('isOrEverWasMadeForKids'),
              Type.Literal('name'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preOrder'),
              Type.Literal('preReleaseVersions'),
              Type.Literal('prices'),
              Type.Literal('primaryLocale'),
              Type.Literal('sku'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include: Type.Optional(
          Type.Array(Type.Union([Type.Literal('app'), Type.Literal('compatibleVersions')])),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/inAppPurchases',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'filter[inAppPurchaseType]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('AUTOMATICALLY_RENEWABLE_SUBSCRIPTION'),
              Type.Literal('NON_CONSUMABLE'),
              Type.Literal('CONSUMABLE'),
              Type.Literal('NON_RENEWING_SUBSCRIPTION'),
              Type.Literal('FREE_SUBSCRIPTION'),
            ]),
          ),
        ),
        'filter[canBeSubmitted]': Type.Optional(Type.Array(Type.String())),
        sort: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('inAppPurchaseType'),
              Type.Literal('-inAppPurchaseType'),
              Type.Literal('productId'),
              Type.Literal('-productId'),
              Type.Literal('referenceName'),
              Type.Literal('-referenceName'),
            ]),
          ),
        ),
        'fields[inAppPurchases]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('apps'),
              Type.Literal('inAppPurchaseType'),
              Type.Literal('productId'),
              Type.Literal('referenceName'),
              Type.Literal('state'),
            ]),
          ),
        ),
        'fields[apps]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfos'),
              Type.Literal('appStoreVersions'),
              Type.Literal('availableInNewTerritories'),
              Type.Literal('availableTerritories'),
              Type.Literal('betaAppLocalizations'),
              Type.Literal('betaAppReviewDetail'),
              Type.Literal('betaGroups'),
              Type.Literal('betaLicenseAgreement'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('bundleId'),
              Type.Literal('contentRightsDeclaration'),
              Type.Literal('endUserLicenseAgreement'),
              Type.Literal('gameCenterEnabledVersions'),
              Type.Literal('inAppPurchases'),
              Type.Literal('isOrEverWasMadeForKids'),
              Type.Literal('name'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preOrder'),
              Type.Literal('preReleaseVersions'),
              Type.Literal('prices'),
              Type.Literal('primaryLocale'),
              Type.Literal('sku'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include: Type.Optional(Type.Array(Type.Literal('apps'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/perfPowerMetrics',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'filter[deviceType]': Type.Optional(Type.Array(Type.String())),
        'filter[metricType]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('DISK'),
              Type.Literal('HANG'),
              Type.Literal('BATTERY'),
              Type.Literal('LAUNCH'),
              Type.Literal('MEMORY'),
              Type.Literal('ANIMATION'),
              Type.Literal('TERMINATION'),
            ]),
          ),
        ),
        'filter[platform]': Type.Optional(Type.Array(Type.Literal('IOS'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/preOrder',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[appPreOrders]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('appReleaseDate'),
              Type.Literal('preOrderAvailableDate'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/preReleaseVersions',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[preReleaseVersions]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('builds'),
              Type.Literal('platform'),
              Type.Literal('version'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/prices',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[appPrices]': Type.Optional(
          Type.Array(Type.Union([Type.Literal('app'), Type.Literal('priceTier')])),
        ),
        'fields[appPriceTiers]': Type.Optional(Type.Array(Type.Literal('pricePoints'))),
        'fields[apps]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfos'),
              Type.Literal('appStoreVersions'),
              Type.Literal('availableInNewTerritories'),
              Type.Literal('availableTerritories'),
              Type.Literal('betaAppLocalizations'),
              Type.Literal('betaAppReviewDetail'),
              Type.Literal('betaGroups'),
              Type.Literal('betaLicenseAgreement'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('bundleId'),
              Type.Literal('contentRightsDeclaration'),
              Type.Literal('endUserLicenseAgreement'),
              Type.Literal('gameCenterEnabledVersions'),
              Type.Literal('inAppPurchases'),
              Type.Literal('isOrEverWasMadeForKids'),
              Type.Literal('name'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preOrder'),
              Type.Literal('preReleaseVersions'),
              Type.Literal('prices'),
              Type.Literal('primaryLocale'),
              Type.Literal('sku'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include: Type.Optional(
          Type.Array(Type.Union([Type.Literal('app'), Type.Literal('priceTier')])),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/apps/:id/relationships/betaTesters',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', AppBetaTestersLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaAppLocalizations',
    tbValidator(
      'query',
      Type.Object({
        'filter[locale]': Type.Optional(Type.Array(Type.String())),
        'filter[app]': Type.Optional(Type.Array(Type.String())),
        'fields[betaAppLocalizations]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('description'),
              Type.Literal('feedbackEmail'),
              Type.Literal('locale'),
              Type.Literal('marketingUrl'),
              Type.Literal('privacyPolicyUrl'),
              Type.Literal('tvOsPrivacyPolicy'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include: Type.Optional(Type.Array(Type.Literal('app'))),
        'fields[apps]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfos'),
              Type.Literal('appStoreVersions'),
              Type.Literal('availableInNewTerritories'),
              Type.Literal('availableTerritories'),
              Type.Literal('betaAppLocalizations'),
              Type.Literal('betaAppReviewDetail'),
              Type.Literal('betaGroups'),
              Type.Literal('betaLicenseAgreement'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('bundleId'),
              Type.Literal('contentRightsDeclaration'),
              Type.Literal('endUserLicenseAgreement'),
              Type.Literal('gameCenterEnabledVersions'),
              Type.Literal('inAppPurchases'),
              Type.Literal('isOrEverWasMadeForKids'),
              Type.Literal('name'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preOrder'),
              Type.Literal('preReleaseVersions'),
              Type.Literal('prices'),
              Type.Literal('primaryLocale'),
              Type.Literal('sku'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/betaAppLocalizations',
    tbValidator('json', BetaAppLocalizationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaAppLocalizations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[betaAppLocalizations]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('description'),
              Type.Literal('feedbackEmail'),
              Type.Literal('locale'),
              Type.Literal('marketingUrl'),
              Type.Literal('privacyPolicyUrl'),
              Type.Literal('tvOsPrivacyPolicy'),
            ]),
          ),
        ),
        include: Type.Optional(Type.Array(Type.Literal('app'))),
        'fields[apps]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfos'),
              Type.Literal('appStoreVersions'),
              Type.Literal('availableInNewTerritories'),
              Type.Literal('availableTerritories'),
              Type.Literal('betaAppLocalizations'),
              Type.Literal('betaAppReviewDetail'),
              Type.Literal('betaGroups'),
              Type.Literal('betaLicenseAgreement'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('bundleId'),
              Type.Literal('contentRightsDeclaration'),
              Type.Literal('endUserLicenseAgreement'),
              Type.Literal('gameCenterEnabledVersions'),
              Type.Literal('inAppPurchases'),
              Type.Literal('isOrEverWasMadeForKids'),
              Type.Literal('name'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preOrder'),
              Type.Literal('preReleaseVersions'),
              Type.Literal('prices'),
              Type.Literal('primaryLocale'),
              Type.Literal('sku'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/betaAppLocalizations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/betaAppLocalizations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', BetaAppLocalizationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaAppLocalizations/:id/app',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[apps]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfos'),
              Type.Literal('appStoreVersions'),
              Type.Literal('availableInNewTerritories'),
              Type.Literal('availableTerritories'),
              Type.Literal('betaAppLocalizations'),
              Type.Literal('betaAppReviewDetail'),
              Type.Literal('betaGroups'),
              Type.Literal('betaLicenseAgreement'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('bundleId'),
              Type.Literal('contentRightsDeclaration'),
              Type.Literal('endUserLicenseAgreement'),
              Type.Literal('gameCenterEnabledVersions'),
              Type.Literal('inAppPurchases'),
              Type.Literal('isOrEverWasMadeForKids'),
              Type.Literal('name'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preOrder'),
              Type.Literal('preReleaseVersions'),
              Type.Literal('prices'),
              Type.Literal('primaryLocale'),
              Type.Literal('sku'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaAppReviewDetails',
    tbValidator(
      'query',
      Type.Object({
        'filter[app]': Type.Array(Type.String()),
        'fields[betaAppReviewDetails]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('contactEmail'),
              Type.Literal('contactFirstName'),
              Type.Literal('contactLastName'),
              Type.Literal('contactPhone'),
              Type.Literal('demoAccountName'),
              Type.Literal('demoAccountPassword'),
              Type.Literal('demoAccountRequired'),
              Type.Literal('notes'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include: Type.Optional(Type.Array(Type.Literal('app'))),
        'fields[apps]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfos'),
              Type.Literal('appStoreVersions'),
              Type.Literal('availableInNewTerritories'),
              Type.Literal('availableTerritories'),
              Type.Literal('betaAppLocalizations'),
              Type.Literal('betaAppReviewDetail'),
              Type.Literal('betaGroups'),
              Type.Literal('betaLicenseAgreement'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('bundleId'),
              Type.Literal('contentRightsDeclaration'),
              Type.Literal('endUserLicenseAgreement'),
              Type.Literal('gameCenterEnabledVersions'),
              Type.Literal('inAppPurchases'),
              Type.Literal('isOrEverWasMadeForKids'),
              Type.Literal('name'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preOrder'),
              Type.Literal('preReleaseVersions'),
              Type.Literal('prices'),
              Type.Literal('primaryLocale'),
              Type.Literal('sku'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaAppReviewDetails/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[betaAppReviewDetails]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('contactEmail'),
              Type.Literal('contactFirstName'),
              Type.Literal('contactLastName'),
              Type.Literal('contactPhone'),
              Type.Literal('demoAccountName'),
              Type.Literal('demoAccountPassword'),
              Type.Literal('demoAccountRequired'),
              Type.Literal('notes'),
            ]),
          ),
        ),
        include: Type.Optional(Type.Array(Type.Literal('app'))),
        'fields[apps]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfos'),
              Type.Literal('appStoreVersions'),
              Type.Literal('availableInNewTerritories'),
              Type.Literal('availableTerritories'),
              Type.Literal('betaAppLocalizations'),
              Type.Literal('betaAppReviewDetail'),
              Type.Literal('betaGroups'),
              Type.Literal('betaLicenseAgreement'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('bundleId'),
              Type.Literal('contentRightsDeclaration'),
              Type.Literal('endUserLicenseAgreement'),
              Type.Literal('gameCenterEnabledVersions'),
              Type.Literal('inAppPurchases'),
              Type.Literal('isOrEverWasMadeForKids'),
              Type.Literal('name'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preOrder'),
              Type.Literal('preReleaseVersions'),
              Type.Literal('prices'),
              Type.Literal('primaryLocale'),
              Type.Literal('sku'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/betaAppReviewDetails/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', BetaAppReviewDetailUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaAppReviewDetails/:id/app',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[apps]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfos'),
              Type.Literal('appStoreVersions'),
              Type.Literal('availableInNewTerritories'),
              Type.Literal('availableTerritories'),
              Type.Literal('betaAppLocalizations'),
              Type.Literal('betaAppReviewDetail'),
              Type.Literal('betaGroups'),
              Type.Literal('betaLicenseAgreement'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('bundleId'),
              Type.Literal('contentRightsDeclaration'),
              Type.Literal('endUserLicenseAgreement'),
              Type.Literal('gameCenterEnabledVersions'),
              Type.Literal('inAppPurchases'),
              Type.Literal('isOrEverWasMadeForKids'),
              Type.Literal('name'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preOrder'),
              Type.Literal('preReleaseVersions'),
              Type.Literal('prices'),
              Type.Literal('primaryLocale'),
              Type.Literal('sku'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaAppReviewSubmissions',
    tbValidator(
      'query',
      Type.Object({
        'filter[betaReviewState]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('WAITING_FOR_REVIEW'),
              Type.Literal('IN_REVIEW'),
              Type.Literal('REJECTED'),
              Type.Literal('APPROVED'),
            ]),
          ),
        ),
        'filter[build]': Type.Array(Type.String()),
        'fields[betaAppReviewSubmissions]': Type.Optional(
          Type.Array(Type.Union([Type.Literal('betaReviewState'), Type.Literal('build')])),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include: Type.Optional(Type.Array(Type.Literal('build'))),
        'fields[builds]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('appEncryptionDeclaration'),
              Type.Literal('appStoreVersion'),
              Type.Literal('betaAppReviewSubmission'),
              Type.Literal('betaBuildLocalizations'),
              Type.Literal('betaGroups'),
              Type.Literal('buildBetaDetail'),
              Type.Literal('diagnosticSignatures'),
              Type.Literal('expirationDate'),
              Type.Literal('expired'),
              Type.Literal('iconAssetToken'),
              Type.Literal('icons'),
              Type.Literal('individualTesters'),
              Type.Literal('minOsVersion'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preReleaseVersion'),
              Type.Literal('processingState'),
              Type.Literal('uploadedDate'),
              Type.Literal('usesNonExemptEncryption'),
              Type.Literal('version'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/betaAppReviewSubmissions',
    tbValidator('json', BetaAppReviewSubmissionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaAppReviewSubmissions/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[betaAppReviewSubmissions]': Type.Optional(
          Type.Array(Type.Union([Type.Literal('betaReviewState'), Type.Literal('build')])),
        ),
        include: Type.Optional(Type.Array(Type.Literal('build'))),
        'fields[builds]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('appEncryptionDeclaration'),
              Type.Literal('appStoreVersion'),
              Type.Literal('betaAppReviewSubmission'),
              Type.Literal('betaBuildLocalizations'),
              Type.Literal('betaGroups'),
              Type.Literal('buildBetaDetail'),
              Type.Literal('diagnosticSignatures'),
              Type.Literal('expirationDate'),
              Type.Literal('expired'),
              Type.Literal('iconAssetToken'),
              Type.Literal('icons'),
              Type.Literal('individualTesters'),
              Type.Literal('minOsVersion'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preReleaseVersion'),
              Type.Literal('processingState'),
              Type.Literal('uploadedDate'),
              Type.Literal('usesNonExemptEncryption'),
              Type.Literal('version'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaAppReviewSubmissions/:id/build',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[builds]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('appEncryptionDeclaration'),
              Type.Literal('appStoreVersion'),
              Type.Literal('betaAppReviewSubmission'),
              Type.Literal('betaBuildLocalizations'),
              Type.Literal('betaGroups'),
              Type.Literal('buildBetaDetail'),
              Type.Literal('diagnosticSignatures'),
              Type.Literal('expirationDate'),
              Type.Literal('expired'),
              Type.Literal('iconAssetToken'),
              Type.Literal('icons'),
              Type.Literal('individualTesters'),
              Type.Literal('minOsVersion'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preReleaseVersion'),
              Type.Literal('processingState'),
              Type.Literal('uploadedDate'),
              Type.Literal('usesNonExemptEncryption'),
              Type.Literal('version'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaBuildLocalizations',
    tbValidator(
      'query',
      Type.Object({
        'filter[locale]': Type.Optional(Type.Array(Type.String())),
        'filter[build]': Type.Optional(Type.Array(Type.String())),
        'fields[betaBuildLocalizations]': Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('build'), Type.Literal('locale'), Type.Literal('whatsNew')]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include: Type.Optional(Type.Array(Type.Literal('build'))),
        'fields[builds]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('appEncryptionDeclaration'),
              Type.Literal('appStoreVersion'),
              Type.Literal('betaAppReviewSubmission'),
              Type.Literal('betaBuildLocalizations'),
              Type.Literal('betaGroups'),
              Type.Literal('buildBetaDetail'),
              Type.Literal('diagnosticSignatures'),
              Type.Literal('expirationDate'),
              Type.Literal('expired'),
              Type.Literal('iconAssetToken'),
              Type.Literal('icons'),
              Type.Literal('individualTesters'),
              Type.Literal('minOsVersion'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preReleaseVersion'),
              Type.Literal('processingState'),
              Type.Literal('uploadedDate'),
              Type.Literal('usesNonExemptEncryption'),
              Type.Literal('version'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/betaBuildLocalizations',
    tbValidator('json', BetaBuildLocalizationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaBuildLocalizations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[betaBuildLocalizations]': Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('build'), Type.Literal('locale'), Type.Literal('whatsNew')]),
          ),
        ),
        include: Type.Optional(Type.Array(Type.Literal('build'))),
        'fields[builds]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('appEncryptionDeclaration'),
              Type.Literal('appStoreVersion'),
              Type.Literal('betaAppReviewSubmission'),
              Type.Literal('betaBuildLocalizations'),
              Type.Literal('betaGroups'),
              Type.Literal('buildBetaDetail'),
              Type.Literal('diagnosticSignatures'),
              Type.Literal('expirationDate'),
              Type.Literal('expired'),
              Type.Literal('iconAssetToken'),
              Type.Literal('icons'),
              Type.Literal('individualTesters'),
              Type.Literal('minOsVersion'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preReleaseVersion'),
              Type.Literal('processingState'),
              Type.Literal('uploadedDate'),
              Type.Literal('usesNonExemptEncryption'),
              Type.Literal('version'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/betaBuildLocalizations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/betaBuildLocalizations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', BetaBuildLocalizationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaBuildLocalizations/:id/build',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[builds]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('appEncryptionDeclaration'),
              Type.Literal('appStoreVersion'),
              Type.Literal('betaAppReviewSubmission'),
              Type.Literal('betaBuildLocalizations'),
              Type.Literal('betaGroups'),
              Type.Literal('buildBetaDetail'),
              Type.Literal('diagnosticSignatures'),
              Type.Literal('expirationDate'),
              Type.Literal('expired'),
              Type.Literal('iconAssetToken'),
              Type.Literal('icons'),
              Type.Literal('individualTesters'),
              Type.Literal('minOsVersion'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preReleaseVersion'),
              Type.Literal('processingState'),
              Type.Literal('uploadedDate'),
              Type.Literal('usesNonExemptEncryption'),
              Type.Literal('version'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaGroups',
    tbValidator(
      'query',
      Type.Object({
        'filter[isInternalGroup]': Type.Optional(Type.Array(Type.String())),
        'filter[name]': Type.Optional(Type.Array(Type.String())),
        'filter[publicLink]': Type.Optional(Type.Array(Type.String())),
        'filter[publicLinkEnabled]': Type.Optional(Type.Array(Type.String())),
        'filter[publicLinkLimitEnabled]': Type.Optional(Type.Array(Type.String())),
        'filter[app]': Type.Optional(Type.Array(Type.String())),
        'filter[builds]': Type.Optional(Type.Array(Type.String())),
        'filter[id]': Type.Optional(Type.Array(Type.String())),
        sort: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('createdDate'),
              Type.Literal('-createdDate'),
              Type.Literal('name'),
              Type.Literal('-name'),
              Type.Literal('publicLinkEnabled'),
              Type.Literal('-publicLinkEnabled'),
              Type.Literal('publicLinkLimit'),
              Type.Literal('-publicLinkLimit'),
            ]),
          ),
        ),
        'fields[betaGroups]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('createdDate'),
              Type.Literal('feedbackEnabled'),
              Type.Literal('isInternalGroup'),
              Type.Literal('name'),
              Type.Literal('publicLink'),
              Type.Literal('publicLinkEnabled'),
              Type.Literal('publicLinkId'),
              Type.Literal('publicLinkLimit'),
              Type.Literal('publicLinkLimitEnabled'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include: Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('app'), Type.Literal('betaTesters'), Type.Literal('builds')]),
          ),
        ),
        'fields[builds]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('appEncryptionDeclaration'),
              Type.Literal('appStoreVersion'),
              Type.Literal('betaAppReviewSubmission'),
              Type.Literal('betaBuildLocalizations'),
              Type.Literal('betaGroups'),
              Type.Literal('buildBetaDetail'),
              Type.Literal('diagnosticSignatures'),
              Type.Literal('expirationDate'),
              Type.Literal('expired'),
              Type.Literal('iconAssetToken'),
              Type.Literal('icons'),
              Type.Literal('individualTesters'),
              Type.Literal('minOsVersion'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preReleaseVersion'),
              Type.Literal('processingState'),
              Type.Literal('uploadedDate'),
              Type.Literal('usesNonExemptEncryption'),
              Type.Literal('version'),
            ]),
          ),
        ),
        'fields[betaTesters]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('apps'),
              Type.Literal('betaGroups'),
              Type.Literal('builds'),
              Type.Literal('email'),
              Type.Literal('firstName'),
              Type.Literal('inviteType'),
              Type.Literal('lastName'),
            ]),
          ),
        ),
        'fields[apps]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfos'),
              Type.Literal('appStoreVersions'),
              Type.Literal('availableInNewTerritories'),
              Type.Literal('availableTerritories'),
              Type.Literal('betaAppLocalizations'),
              Type.Literal('betaAppReviewDetail'),
              Type.Literal('betaGroups'),
              Type.Literal('betaLicenseAgreement'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('bundleId'),
              Type.Literal('contentRightsDeclaration'),
              Type.Literal('endUserLicenseAgreement'),
              Type.Literal('gameCenterEnabledVersions'),
              Type.Literal('inAppPurchases'),
              Type.Literal('isOrEverWasMadeForKids'),
              Type.Literal('name'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preOrder'),
              Type.Literal('preReleaseVersions'),
              Type.Literal('prices'),
              Type.Literal('primaryLocale'),
              Type.Literal('sku'),
            ]),
          ),
        ),
        'limit[betaTesters]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'limit[builds]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/betaGroups', tbValidator('json', BetaGroupCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/betaGroups/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[betaGroups]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('createdDate'),
              Type.Literal('feedbackEnabled'),
              Type.Literal('isInternalGroup'),
              Type.Literal('name'),
              Type.Literal('publicLink'),
              Type.Literal('publicLinkEnabled'),
              Type.Literal('publicLinkId'),
              Type.Literal('publicLinkLimit'),
              Type.Literal('publicLinkLimitEnabled'),
            ]),
          ),
        ),
        include: Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('app'), Type.Literal('betaTesters'), Type.Literal('builds')]),
          ),
        ),
        'fields[builds]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('appEncryptionDeclaration'),
              Type.Literal('appStoreVersion'),
              Type.Literal('betaAppReviewSubmission'),
              Type.Literal('betaBuildLocalizations'),
              Type.Literal('betaGroups'),
              Type.Literal('buildBetaDetail'),
              Type.Literal('diagnosticSignatures'),
              Type.Literal('expirationDate'),
              Type.Literal('expired'),
              Type.Literal('iconAssetToken'),
              Type.Literal('icons'),
              Type.Literal('individualTesters'),
              Type.Literal('minOsVersion'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preReleaseVersion'),
              Type.Literal('processingState'),
              Type.Literal('uploadedDate'),
              Type.Literal('usesNonExemptEncryption'),
              Type.Literal('version'),
            ]),
          ),
        ),
        'fields[betaTesters]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('apps'),
              Type.Literal('betaGroups'),
              Type.Literal('builds'),
              Type.Literal('email'),
              Type.Literal('firstName'),
              Type.Literal('inviteType'),
              Type.Literal('lastName'),
            ]),
          ),
        ),
        'fields[apps]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfos'),
              Type.Literal('appStoreVersions'),
              Type.Literal('availableInNewTerritories'),
              Type.Literal('availableTerritories'),
              Type.Literal('betaAppLocalizations'),
              Type.Literal('betaAppReviewDetail'),
              Type.Literal('betaGroups'),
              Type.Literal('betaLicenseAgreement'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('bundleId'),
              Type.Literal('contentRightsDeclaration'),
              Type.Literal('endUserLicenseAgreement'),
              Type.Literal('gameCenterEnabledVersions'),
              Type.Literal('inAppPurchases'),
              Type.Literal('isOrEverWasMadeForKids'),
              Type.Literal('name'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preOrder'),
              Type.Literal('preReleaseVersions'),
              Type.Literal('prices'),
              Type.Literal('primaryLocale'),
              Type.Literal('sku'),
            ]),
          ),
        ),
        'limit[betaTesters]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'limit[builds]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/betaGroups/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/betaGroups/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', BetaGroupUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaGroups/:id/app',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[apps]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfos'),
              Type.Literal('appStoreVersions'),
              Type.Literal('availableInNewTerritories'),
              Type.Literal('availableTerritories'),
              Type.Literal('betaAppLocalizations'),
              Type.Literal('betaAppReviewDetail'),
              Type.Literal('betaGroups'),
              Type.Literal('betaLicenseAgreement'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('bundleId'),
              Type.Literal('contentRightsDeclaration'),
              Type.Literal('endUserLicenseAgreement'),
              Type.Literal('gameCenterEnabledVersions'),
              Type.Literal('inAppPurchases'),
              Type.Literal('isOrEverWasMadeForKids'),
              Type.Literal('name'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preOrder'),
              Type.Literal('preReleaseVersions'),
              Type.Literal('prices'),
              Type.Literal('primaryLocale'),
              Type.Literal('sku'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaGroups/:id/betaTesters',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[betaTesters]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('apps'),
              Type.Literal('betaGroups'),
              Type.Literal('builds'),
              Type.Literal('email'),
              Type.Literal('firstName'),
              Type.Literal('inviteType'),
              Type.Literal('lastName'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaGroups/:id/builds',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[builds]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('appEncryptionDeclaration'),
              Type.Literal('appStoreVersion'),
              Type.Literal('betaAppReviewSubmission'),
              Type.Literal('betaBuildLocalizations'),
              Type.Literal('betaGroups'),
              Type.Literal('buildBetaDetail'),
              Type.Literal('diagnosticSignatures'),
              Type.Literal('expirationDate'),
              Type.Literal('expired'),
              Type.Literal('iconAssetToken'),
              Type.Literal('icons'),
              Type.Literal('individualTesters'),
              Type.Literal('minOsVersion'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preReleaseVersion'),
              Type.Literal('processingState'),
              Type.Literal('uploadedDate'),
              Type.Literal('usesNonExemptEncryption'),
              Type.Literal('version'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaGroups/:id/relationships/betaTesters',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/betaGroups/:id/relationships/betaTesters',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', BetaGroupBetaTestersLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/betaGroups/:id/relationships/betaTesters',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', BetaGroupBetaTestersLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaGroups/:id/relationships/builds',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/betaGroups/:id/relationships/builds',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', BetaGroupBuildsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/betaGroups/:id/relationships/builds',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', BetaGroupBuildsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaLicenseAgreements',
    tbValidator(
      'query',
      Type.Object({
        'filter[app]': Type.Optional(Type.Array(Type.String())),
        'fields[betaLicenseAgreements]': Type.Optional(
          Type.Array(Type.Union([Type.Literal('agreementText'), Type.Literal('app')])),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include: Type.Optional(Type.Array(Type.Literal('app'))),
        'fields[apps]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfos'),
              Type.Literal('appStoreVersions'),
              Type.Literal('availableInNewTerritories'),
              Type.Literal('availableTerritories'),
              Type.Literal('betaAppLocalizations'),
              Type.Literal('betaAppReviewDetail'),
              Type.Literal('betaGroups'),
              Type.Literal('betaLicenseAgreement'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('bundleId'),
              Type.Literal('contentRightsDeclaration'),
              Type.Literal('endUserLicenseAgreement'),
              Type.Literal('gameCenterEnabledVersions'),
              Type.Literal('inAppPurchases'),
              Type.Literal('isOrEverWasMadeForKids'),
              Type.Literal('name'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preOrder'),
              Type.Literal('preReleaseVersions'),
              Type.Literal('prices'),
              Type.Literal('primaryLocale'),
              Type.Literal('sku'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaLicenseAgreements/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[betaLicenseAgreements]': Type.Optional(
          Type.Array(Type.Union([Type.Literal('agreementText'), Type.Literal('app')])),
        ),
        include: Type.Optional(Type.Array(Type.Literal('app'))),
        'fields[apps]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfos'),
              Type.Literal('appStoreVersions'),
              Type.Literal('availableInNewTerritories'),
              Type.Literal('availableTerritories'),
              Type.Literal('betaAppLocalizations'),
              Type.Literal('betaAppReviewDetail'),
              Type.Literal('betaGroups'),
              Type.Literal('betaLicenseAgreement'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('bundleId'),
              Type.Literal('contentRightsDeclaration'),
              Type.Literal('endUserLicenseAgreement'),
              Type.Literal('gameCenterEnabledVersions'),
              Type.Literal('inAppPurchases'),
              Type.Literal('isOrEverWasMadeForKids'),
              Type.Literal('name'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preOrder'),
              Type.Literal('preReleaseVersions'),
              Type.Literal('prices'),
              Type.Literal('primaryLocale'),
              Type.Literal('sku'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/betaLicenseAgreements/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', BetaLicenseAgreementUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaLicenseAgreements/:id/app',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[apps]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfos'),
              Type.Literal('appStoreVersions'),
              Type.Literal('availableInNewTerritories'),
              Type.Literal('availableTerritories'),
              Type.Literal('betaAppLocalizations'),
              Type.Literal('betaAppReviewDetail'),
              Type.Literal('betaGroups'),
              Type.Literal('betaLicenseAgreement'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('bundleId'),
              Type.Literal('contentRightsDeclaration'),
              Type.Literal('endUserLicenseAgreement'),
              Type.Literal('gameCenterEnabledVersions'),
              Type.Literal('inAppPurchases'),
              Type.Literal('isOrEverWasMadeForKids'),
              Type.Literal('name'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preOrder'),
              Type.Literal('preReleaseVersions'),
              Type.Literal('prices'),
              Type.Literal('primaryLocale'),
              Type.Literal('sku'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/betaTesterInvitations',
    tbValidator('json', BetaTesterInvitationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaTesters',
    tbValidator(
      'query',
      Type.Object({
        'filter[email]': Type.Optional(Type.Array(Type.String())),
        'filter[firstName]': Type.Optional(Type.Array(Type.String())),
        'filter[inviteType]': Type.Optional(
          Type.Array(Type.Union([Type.Literal('EMAIL'), Type.Literal('PUBLIC_LINK')])),
        ),
        'filter[lastName]': Type.Optional(Type.Array(Type.String())),
        'filter[apps]': Type.Optional(Type.Array(Type.String())),
        'filter[betaGroups]': Type.Optional(Type.Array(Type.String())),
        'filter[builds]': Type.Optional(Type.Array(Type.String())),
        sort: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('email'),
              Type.Literal('-email'),
              Type.Literal('firstName'),
              Type.Literal('-firstName'),
              Type.Literal('inviteType'),
              Type.Literal('-inviteType'),
              Type.Literal('lastName'),
              Type.Literal('-lastName'),
            ]),
          ),
        ),
        'fields[betaTesters]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('apps'),
              Type.Literal('betaGroups'),
              Type.Literal('builds'),
              Type.Literal('email'),
              Type.Literal('firstName'),
              Type.Literal('inviteType'),
              Type.Literal('lastName'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include: Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('apps'), Type.Literal('betaGroups'), Type.Literal('builds')]),
          ),
        ),
        'fields[betaGroups]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('createdDate'),
              Type.Literal('feedbackEnabled'),
              Type.Literal('isInternalGroup'),
              Type.Literal('name'),
              Type.Literal('publicLink'),
              Type.Literal('publicLinkEnabled'),
              Type.Literal('publicLinkId'),
              Type.Literal('publicLinkLimit'),
              Type.Literal('publicLinkLimitEnabled'),
            ]),
          ),
        ),
        'fields[builds]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('appEncryptionDeclaration'),
              Type.Literal('appStoreVersion'),
              Type.Literal('betaAppReviewSubmission'),
              Type.Literal('betaBuildLocalizations'),
              Type.Literal('betaGroups'),
              Type.Literal('buildBetaDetail'),
              Type.Literal('diagnosticSignatures'),
              Type.Literal('expirationDate'),
              Type.Literal('expired'),
              Type.Literal('iconAssetToken'),
              Type.Literal('icons'),
              Type.Literal('individualTesters'),
              Type.Literal('minOsVersion'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preReleaseVersion'),
              Type.Literal('processingState'),
              Type.Literal('uploadedDate'),
              Type.Literal('usesNonExemptEncryption'),
              Type.Literal('version'),
            ]),
          ),
        ),
        'fields[apps]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfos'),
              Type.Literal('appStoreVersions'),
              Type.Literal('availableInNewTerritories'),
              Type.Literal('availableTerritories'),
              Type.Literal('betaAppLocalizations'),
              Type.Literal('betaAppReviewDetail'),
              Type.Literal('betaGroups'),
              Type.Literal('betaLicenseAgreement'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('bundleId'),
              Type.Literal('contentRightsDeclaration'),
              Type.Literal('endUserLicenseAgreement'),
              Type.Literal('gameCenterEnabledVersions'),
              Type.Literal('inAppPurchases'),
              Type.Literal('isOrEverWasMadeForKids'),
              Type.Literal('name'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preOrder'),
              Type.Literal('preReleaseVersions'),
              Type.Literal('prices'),
              Type.Literal('primaryLocale'),
              Type.Literal('sku'),
            ]),
          ),
        ),
        'limit[apps]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'limit[betaGroups]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'limit[builds]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/betaTesters', tbValidator('json', BetaTesterCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/betaTesters/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[betaTesters]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('apps'),
              Type.Literal('betaGroups'),
              Type.Literal('builds'),
              Type.Literal('email'),
              Type.Literal('firstName'),
              Type.Literal('inviteType'),
              Type.Literal('lastName'),
            ]),
          ),
        ),
        include: Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('apps'), Type.Literal('betaGroups'), Type.Literal('builds')]),
          ),
        ),
        'fields[betaGroups]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('createdDate'),
              Type.Literal('feedbackEnabled'),
              Type.Literal('isInternalGroup'),
              Type.Literal('name'),
              Type.Literal('publicLink'),
              Type.Literal('publicLinkEnabled'),
              Type.Literal('publicLinkId'),
              Type.Literal('publicLinkLimit'),
              Type.Literal('publicLinkLimitEnabled'),
            ]),
          ),
        ),
        'fields[builds]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('appEncryptionDeclaration'),
              Type.Literal('appStoreVersion'),
              Type.Literal('betaAppReviewSubmission'),
              Type.Literal('betaBuildLocalizations'),
              Type.Literal('betaGroups'),
              Type.Literal('buildBetaDetail'),
              Type.Literal('diagnosticSignatures'),
              Type.Literal('expirationDate'),
              Type.Literal('expired'),
              Type.Literal('iconAssetToken'),
              Type.Literal('icons'),
              Type.Literal('individualTesters'),
              Type.Literal('minOsVersion'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preReleaseVersion'),
              Type.Literal('processingState'),
              Type.Literal('uploadedDate'),
              Type.Literal('usesNonExemptEncryption'),
              Type.Literal('version'),
            ]),
          ),
        ),
        'fields[apps]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfos'),
              Type.Literal('appStoreVersions'),
              Type.Literal('availableInNewTerritories'),
              Type.Literal('availableTerritories'),
              Type.Literal('betaAppLocalizations'),
              Type.Literal('betaAppReviewDetail'),
              Type.Literal('betaGroups'),
              Type.Literal('betaLicenseAgreement'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('bundleId'),
              Type.Literal('contentRightsDeclaration'),
              Type.Literal('endUserLicenseAgreement'),
              Type.Literal('gameCenterEnabledVersions'),
              Type.Literal('inAppPurchases'),
              Type.Literal('isOrEverWasMadeForKids'),
              Type.Literal('name'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preOrder'),
              Type.Literal('preReleaseVersions'),
              Type.Literal('prices'),
              Type.Literal('primaryLocale'),
              Type.Literal('sku'),
            ]),
          ),
        ),
        'limit[apps]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'limit[betaGroups]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'limit[builds]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/betaTesters/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaTesters/:id/apps',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[apps]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfos'),
              Type.Literal('appStoreVersions'),
              Type.Literal('availableInNewTerritories'),
              Type.Literal('availableTerritories'),
              Type.Literal('betaAppLocalizations'),
              Type.Literal('betaAppReviewDetail'),
              Type.Literal('betaGroups'),
              Type.Literal('betaLicenseAgreement'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('bundleId'),
              Type.Literal('contentRightsDeclaration'),
              Type.Literal('endUserLicenseAgreement'),
              Type.Literal('gameCenterEnabledVersions'),
              Type.Literal('inAppPurchases'),
              Type.Literal('isOrEverWasMadeForKids'),
              Type.Literal('name'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preOrder'),
              Type.Literal('preReleaseVersions'),
              Type.Literal('prices'),
              Type.Literal('primaryLocale'),
              Type.Literal('sku'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaTesters/:id/betaGroups',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[betaGroups]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('createdDate'),
              Type.Literal('feedbackEnabled'),
              Type.Literal('isInternalGroup'),
              Type.Literal('name'),
              Type.Literal('publicLink'),
              Type.Literal('publicLinkEnabled'),
              Type.Literal('publicLinkId'),
              Type.Literal('publicLinkLimit'),
              Type.Literal('publicLinkLimitEnabled'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaTesters/:id/builds',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[builds]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('appEncryptionDeclaration'),
              Type.Literal('appStoreVersion'),
              Type.Literal('betaAppReviewSubmission'),
              Type.Literal('betaBuildLocalizations'),
              Type.Literal('betaGroups'),
              Type.Literal('buildBetaDetail'),
              Type.Literal('diagnosticSignatures'),
              Type.Literal('expirationDate'),
              Type.Literal('expired'),
              Type.Literal('iconAssetToken'),
              Type.Literal('icons'),
              Type.Literal('individualTesters'),
              Type.Literal('minOsVersion'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preReleaseVersion'),
              Type.Literal('processingState'),
              Type.Literal('uploadedDate'),
              Type.Literal('usesNonExemptEncryption'),
              Type.Literal('version'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaTesters/:id/relationships/apps',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/betaTesters/:id/relationships/apps',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', BetaTesterAppsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaTesters/:id/relationships/betaGroups',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/betaTesters/:id/relationships/betaGroups',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', BetaTesterBetaGroupsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/betaTesters/:id/relationships/betaGroups',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', BetaTesterBetaGroupsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaTesters/:id/relationships/builds',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/betaTesters/:id/relationships/builds',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', BetaTesterBuildsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/betaTesters/:id/relationships/builds',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', BetaTesterBuildsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/buildBetaDetails',
    tbValidator(
      'query',
      Type.Object({
        'filter[build]': Type.Optional(Type.Array(Type.String())),
        'filter[id]': Type.Optional(Type.Array(Type.String())),
        'fields[buildBetaDetails]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('autoNotifyEnabled'),
              Type.Literal('build'),
              Type.Literal('externalBuildState'),
              Type.Literal('internalBuildState'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include: Type.Optional(Type.Array(Type.Literal('build'))),
        'fields[builds]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('appEncryptionDeclaration'),
              Type.Literal('appStoreVersion'),
              Type.Literal('betaAppReviewSubmission'),
              Type.Literal('betaBuildLocalizations'),
              Type.Literal('betaGroups'),
              Type.Literal('buildBetaDetail'),
              Type.Literal('diagnosticSignatures'),
              Type.Literal('expirationDate'),
              Type.Literal('expired'),
              Type.Literal('iconAssetToken'),
              Type.Literal('icons'),
              Type.Literal('individualTesters'),
              Type.Literal('minOsVersion'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preReleaseVersion'),
              Type.Literal('processingState'),
              Type.Literal('uploadedDate'),
              Type.Literal('usesNonExemptEncryption'),
              Type.Literal('version'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/buildBetaDetails/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[buildBetaDetails]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('autoNotifyEnabled'),
              Type.Literal('build'),
              Type.Literal('externalBuildState'),
              Type.Literal('internalBuildState'),
            ]),
          ),
        ),
        include: Type.Optional(Type.Array(Type.Literal('build'))),
        'fields[builds]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('appEncryptionDeclaration'),
              Type.Literal('appStoreVersion'),
              Type.Literal('betaAppReviewSubmission'),
              Type.Literal('betaBuildLocalizations'),
              Type.Literal('betaGroups'),
              Type.Literal('buildBetaDetail'),
              Type.Literal('diagnosticSignatures'),
              Type.Literal('expirationDate'),
              Type.Literal('expired'),
              Type.Literal('iconAssetToken'),
              Type.Literal('icons'),
              Type.Literal('individualTesters'),
              Type.Literal('minOsVersion'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preReleaseVersion'),
              Type.Literal('processingState'),
              Type.Literal('uploadedDate'),
              Type.Literal('usesNonExemptEncryption'),
              Type.Literal('version'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/buildBetaDetails/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', BuildBetaDetailUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/buildBetaDetails/:id/build',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[builds]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('appEncryptionDeclaration'),
              Type.Literal('appStoreVersion'),
              Type.Literal('betaAppReviewSubmission'),
              Type.Literal('betaBuildLocalizations'),
              Type.Literal('betaGroups'),
              Type.Literal('buildBetaDetail'),
              Type.Literal('diagnosticSignatures'),
              Type.Literal('expirationDate'),
              Type.Literal('expired'),
              Type.Literal('iconAssetToken'),
              Type.Literal('icons'),
              Type.Literal('individualTesters'),
              Type.Literal('minOsVersion'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preReleaseVersion'),
              Type.Literal('processingState'),
              Type.Literal('uploadedDate'),
              Type.Literal('usesNonExemptEncryption'),
              Type.Literal('version'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/buildBetaNotifications',
    tbValidator('json', BuildBetaNotificationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds',
    tbValidator(
      'query',
      Type.Object({
        'filter[betaAppReviewSubmission.betaReviewState]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('WAITING_FOR_REVIEW'),
              Type.Literal('IN_REVIEW'),
              Type.Literal('REJECTED'),
              Type.Literal('APPROVED'),
            ]),
          ),
        ),
        'filter[expired]': Type.Optional(Type.Array(Type.String())),
        'filter[preReleaseVersion.platform]': Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('IOS'), Type.Literal('MAC_OS'), Type.Literal('TV_OS')]),
          ),
        ),
        'filter[preReleaseVersion.version]': Type.Optional(Type.Array(Type.String())),
        'filter[processingState]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('PROCESSING'),
              Type.Literal('FAILED'),
              Type.Literal('INVALID'),
              Type.Literal('VALID'),
            ]),
          ),
        ),
        'filter[usesNonExemptEncryption]': Type.Optional(Type.Array(Type.String())),
        'filter[version]': Type.Optional(Type.Array(Type.String())),
        'filter[app]': Type.Optional(Type.Array(Type.String())),
        'filter[appStoreVersion]': Type.Optional(Type.Array(Type.String())),
        'filter[betaGroups]': Type.Optional(Type.Array(Type.String())),
        'filter[preReleaseVersion]': Type.Optional(Type.Array(Type.String())),
        'filter[id]': Type.Optional(Type.Array(Type.String())),
        sort: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('preReleaseVersion'),
              Type.Literal('-preReleaseVersion'),
              Type.Literal('uploadedDate'),
              Type.Literal('-uploadedDate'),
              Type.Literal('version'),
              Type.Literal('-version'),
            ]),
          ),
        ),
        'fields[builds]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('appEncryptionDeclaration'),
              Type.Literal('appStoreVersion'),
              Type.Literal('betaAppReviewSubmission'),
              Type.Literal('betaBuildLocalizations'),
              Type.Literal('betaGroups'),
              Type.Literal('buildBetaDetail'),
              Type.Literal('diagnosticSignatures'),
              Type.Literal('expirationDate'),
              Type.Literal('expired'),
              Type.Literal('iconAssetToken'),
              Type.Literal('icons'),
              Type.Literal('individualTesters'),
              Type.Literal('minOsVersion'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preReleaseVersion'),
              Type.Literal('processingState'),
              Type.Literal('uploadedDate'),
              Type.Literal('usesNonExemptEncryption'),
              Type.Literal('version'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('appEncryptionDeclaration'),
              Type.Literal('appStoreVersion'),
              Type.Literal('betaAppReviewSubmission'),
              Type.Literal('betaBuildLocalizations'),
              Type.Literal('buildBetaDetail'),
              Type.Literal('icons'),
              Type.Literal('individualTesters'),
              Type.Literal('preReleaseVersion'),
            ]),
          ),
        ),
        'fields[appEncryptionDeclarations]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('appEncryptionDeclarationState'),
              Type.Literal('availableOnFrenchStore'),
              Type.Literal('builds'),
              Type.Literal('codeValue'),
              Type.Literal('containsProprietaryCryptography'),
              Type.Literal('containsThirdPartyCryptography'),
              Type.Literal('documentName'),
              Type.Literal('documentType'),
              Type.Literal('documentUrl'),
              Type.Literal('exempt'),
              Type.Literal('platform'),
              Type.Literal('uploadedDate'),
              Type.Literal('usesEncryption'),
            ]),
          ),
        ),
        'fields[betaAppReviewSubmissions]': Type.Optional(
          Type.Array(Type.Union([Type.Literal('betaReviewState'), Type.Literal('build')])),
        ),
        'fields[buildBetaDetails]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('autoNotifyEnabled'),
              Type.Literal('build'),
              Type.Literal('externalBuildState'),
              Type.Literal('internalBuildState'),
            ]),
          ),
        ),
        'fields[buildIcons]': Type.Optional(
          Type.Array(Type.Union([Type.Literal('iconAsset'), Type.Literal('iconType')])),
        ),
        'fields[perfPowerMetrics]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('deviceType'),
              Type.Literal('metricType'),
              Type.Literal('platform'),
            ]),
          ),
        ),
        'fields[preReleaseVersions]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('builds'),
              Type.Literal('platform'),
              Type.Literal('version'),
            ]),
          ),
        ),
        'fields[appStoreVersions]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('ageRatingDeclaration'),
              Type.Literal('app'),
              Type.Literal('appStoreReviewDetail'),
              Type.Literal('appStoreState'),
              Type.Literal('appStoreVersionLocalizations'),
              Type.Literal('appStoreVersionPhasedRelease'),
              Type.Literal('appStoreVersionSubmission'),
              Type.Literal('build'),
              Type.Literal('copyright'),
              Type.Literal('createdDate'),
              Type.Literal('downloadable'),
              Type.Literal('earliestReleaseDate'),
              Type.Literal('idfaDeclaration'),
              Type.Literal('platform'),
              Type.Literal('releaseType'),
              Type.Literal('routingAppCoverage'),
              Type.Literal('usesIdfa'),
              Type.Literal('versionString'),
            ]),
          ),
        ),
        'fields[diagnosticSignatures]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('diagnosticType'),
              Type.Literal('logs'),
              Type.Literal('signature'),
              Type.Literal('weight'),
            ]),
          ),
        ),
        'fields[betaTesters]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('apps'),
              Type.Literal('betaGroups'),
              Type.Literal('builds'),
              Type.Literal('email'),
              Type.Literal('firstName'),
              Type.Literal('inviteType'),
              Type.Literal('lastName'),
            ]),
          ),
        ),
        'fields[betaBuildLocalizations]': Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('build'), Type.Literal('locale'), Type.Literal('whatsNew')]),
          ),
        ),
        'fields[apps]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfos'),
              Type.Literal('appStoreVersions'),
              Type.Literal('availableInNewTerritories'),
              Type.Literal('availableTerritories'),
              Type.Literal('betaAppLocalizations'),
              Type.Literal('betaAppReviewDetail'),
              Type.Literal('betaGroups'),
              Type.Literal('betaLicenseAgreement'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('bundleId'),
              Type.Literal('contentRightsDeclaration'),
              Type.Literal('endUserLicenseAgreement'),
              Type.Literal('gameCenterEnabledVersions'),
              Type.Literal('inAppPurchases'),
              Type.Literal('isOrEverWasMadeForKids'),
              Type.Literal('name'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preOrder'),
              Type.Literal('preReleaseVersions'),
              Type.Literal('prices'),
              Type.Literal('primaryLocale'),
              Type.Literal('sku'),
            ]),
          ),
        ),
        'limit[betaBuildLocalizations]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'limit[icons]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'limit[individualTesters]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[builds]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('appEncryptionDeclaration'),
              Type.Literal('appStoreVersion'),
              Type.Literal('betaAppReviewSubmission'),
              Type.Literal('betaBuildLocalizations'),
              Type.Literal('betaGroups'),
              Type.Literal('buildBetaDetail'),
              Type.Literal('diagnosticSignatures'),
              Type.Literal('expirationDate'),
              Type.Literal('expired'),
              Type.Literal('iconAssetToken'),
              Type.Literal('icons'),
              Type.Literal('individualTesters'),
              Type.Literal('minOsVersion'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preReleaseVersion'),
              Type.Literal('processingState'),
              Type.Literal('uploadedDate'),
              Type.Literal('usesNonExemptEncryption'),
              Type.Literal('version'),
            ]),
          ),
        ),
        include: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('appEncryptionDeclaration'),
              Type.Literal('appStoreVersion'),
              Type.Literal('betaAppReviewSubmission'),
              Type.Literal('betaBuildLocalizations'),
              Type.Literal('buildBetaDetail'),
              Type.Literal('icons'),
              Type.Literal('individualTesters'),
              Type.Literal('preReleaseVersion'),
            ]),
          ),
        ),
        'fields[appEncryptionDeclarations]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('appEncryptionDeclarationState'),
              Type.Literal('availableOnFrenchStore'),
              Type.Literal('builds'),
              Type.Literal('codeValue'),
              Type.Literal('containsProprietaryCryptography'),
              Type.Literal('containsThirdPartyCryptography'),
              Type.Literal('documentName'),
              Type.Literal('documentType'),
              Type.Literal('documentUrl'),
              Type.Literal('exempt'),
              Type.Literal('platform'),
              Type.Literal('uploadedDate'),
              Type.Literal('usesEncryption'),
            ]),
          ),
        ),
        'fields[betaAppReviewSubmissions]': Type.Optional(
          Type.Array(Type.Union([Type.Literal('betaReviewState'), Type.Literal('build')])),
        ),
        'fields[buildBetaDetails]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('autoNotifyEnabled'),
              Type.Literal('build'),
              Type.Literal('externalBuildState'),
              Type.Literal('internalBuildState'),
            ]),
          ),
        ),
        'fields[buildIcons]': Type.Optional(
          Type.Array(Type.Union([Type.Literal('iconAsset'), Type.Literal('iconType')])),
        ),
        'fields[perfPowerMetrics]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('deviceType'),
              Type.Literal('metricType'),
              Type.Literal('platform'),
            ]),
          ),
        ),
        'fields[preReleaseVersions]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('builds'),
              Type.Literal('platform'),
              Type.Literal('version'),
            ]),
          ),
        ),
        'fields[appStoreVersions]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('ageRatingDeclaration'),
              Type.Literal('app'),
              Type.Literal('appStoreReviewDetail'),
              Type.Literal('appStoreState'),
              Type.Literal('appStoreVersionLocalizations'),
              Type.Literal('appStoreVersionPhasedRelease'),
              Type.Literal('appStoreVersionSubmission'),
              Type.Literal('build'),
              Type.Literal('copyright'),
              Type.Literal('createdDate'),
              Type.Literal('downloadable'),
              Type.Literal('earliestReleaseDate'),
              Type.Literal('idfaDeclaration'),
              Type.Literal('platform'),
              Type.Literal('releaseType'),
              Type.Literal('routingAppCoverage'),
              Type.Literal('usesIdfa'),
              Type.Literal('versionString'),
            ]),
          ),
        ),
        'fields[diagnosticSignatures]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('diagnosticType'),
              Type.Literal('logs'),
              Type.Literal('signature'),
              Type.Literal('weight'),
            ]),
          ),
        ),
        'fields[betaTesters]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('apps'),
              Type.Literal('betaGroups'),
              Type.Literal('builds'),
              Type.Literal('email'),
              Type.Literal('firstName'),
              Type.Literal('inviteType'),
              Type.Literal('lastName'),
            ]),
          ),
        ),
        'fields[betaBuildLocalizations]': Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('build'), Type.Literal('locale'), Type.Literal('whatsNew')]),
          ),
        ),
        'fields[apps]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfos'),
              Type.Literal('appStoreVersions'),
              Type.Literal('availableInNewTerritories'),
              Type.Literal('availableTerritories'),
              Type.Literal('betaAppLocalizations'),
              Type.Literal('betaAppReviewDetail'),
              Type.Literal('betaGroups'),
              Type.Literal('betaLicenseAgreement'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('bundleId'),
              Type.Literal('contentRightsDeclaration'),
              Type.Literal('endUserLicenseAgreement'),
              Type.Literal('gameCenterEnabledVersions'),
              Type.Literal('inAppPurchases'),
              Type.Literal('isOrEverWasMadeForKids'),
              Type.Literal('name'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preOrder'),
              Type.Literal('preReleaseVersions'),
              Type.Literal('prices'),
              Type.Literal('primaryLocale'),
              Type.Literal('sku'),
            ]),
          ),
        ),
        'limit[betaBuildLocalizations]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'limit[icons]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'limit[individualTesters]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/builds/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', BuildUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/app',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[apps]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfos'),
              Type.Literal('appStoreVersions'),
              Type.Literal('availableInNewTerritories'),
              Type.Literal('availableTerritories'),
              Type.Literal('betaAppLocalizations'),
              Type.Literal('betaAppReviewDetail'),
              Type.Literal('betaGroups'),
              Type.Literal('betaLicenseAgreement'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('bundleId'),
              Type.Literal('contentRightsDeclaration'),
              Type.Literal('endUserLicenseAgreement'),
              Type.Literal('gameCenterEnabledVersions'),
              Type.Literal('inAppPurchases'),
              Type.Literal('isOrEverWasMadeForKids'),
              Type.Literal('name'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preOrder'),
              Type.Literal('preReleaseVersions'),
              Type.Literal('prices'),
              Type.Literal('primaryLocale'),
              Type.Literal('sku'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/appEncryptionDeclaration',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[appEncryptionDeclarations]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('appEncryptionDeclarationState'),
              Type.Literal('availableOnFrenchStore'),
              Type.Literal('builds'),
              Type.Literal('codeValue'),
              Type.Literal('containsProprietaryCryptography'),
              Type.Literal('containsThirdPartyCryptography'),
              Type.Literal('documentName'),
              Type.Literal('documentType'),
              Type.Literal('documentUrl'),
              Type.Literal('exempt'),
              Type.Literal('platform'),
              Type.Literal('uploadedDate'),
              Type.Literal('usesEncryption'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/appStoreVersion',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[appStoreVersions]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('ageRatingDeclaration'),
              Type.Literal('app'),
              Type.Literal('appStoreReviewDetail'),
              Type.Literal('appStoreState'),
              Type.Literal('appStoreVersionLocalizations'),
              Type.Literal('appStoreVersionPhasedRelease'),
              Type.Literal('appStoreVersionSubmission'),
              Type.Literal('build'),
              Type.Literal('copyright'),
              Type.Literal('createdDate'),
              Type.Literal('downloadable'),
              Type.Literal('earliestReleaseDate'),
              Type.Literal('idfaDeclaration'),
              Type.Literal('platform'),
              Type.Literal('releaseType'),
              Type.Literal('routingAppCoverage'),
              Type.Literal('usesIdfa'),
              Type.Literal('versionString'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/betaAppReviewSubmission',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[betaAppReviewSubmissions]': Type.Optional(
          Type.Array(Type.Union([Type.Literal('betaReviewState'), Type.Literal('build')])),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/betaBuildLocalizations',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[betaBuildLocalizations]': Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('build'), Type.Literal('locale'), Type.Literal('whatsNew')]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/buildBetaDetail',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[buildBetaDetails]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('autoNotifyEnabled'),
              Type.Literal('build'),
              Type.Literal('externalBuildState'),
              Type.Literal('internalBuildState'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/diagnosticSignatures',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'filter[diagnosticType]': Type.Optional(Type.Array(Type.Literal('DISK_WRITES'))),
        'fields[diagnosticSignatures]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('diagnosticType'),
              Type.Literal('logs'),
              Type.Literal('signature'),
              Type.Literal('weight'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/icons',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[buildIcons]': Type.Optional(
          Type.Array(Type.Union([Type.Literal('iconAsset'), Type.Literal('iconType')])),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/individualTesters',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[betaTesters]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('apps'),
              Type.Literal('betaGroups'),
              Type.Literal('builds'),
              Type.Literal('email'),
              Type.Literal('firstName'),
              Type.Literal('inviteType'),
              Type.Literal('lastName'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/perfPowerMetrics',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'filter[deviceType]': Type.Optional(Type.Array(Type.String())),
        'filter[metricType]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('DISK'),
              Type.Literal('HANG'),
              Type.Literal('BATTERY'),
              Type.Literal('LAUNCH'),
              Type.Literal('MEMORY'),
              Type.Literal('ANIMATION'),
              Type.Literal('TERMINATION'),
            ]),
          ),
        ),
        'filter[platform]': Type.Optional(Type.Array(Type.Literal('IOS'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/preReleaseVersion',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[preReleaseVersions]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('builds'),
              Type.Literal('platform'),
              Type.Literal('version'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/relationships/appEncryptionDeclaration',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/builds/:id/relationships/appEncryptionDeclaration',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', BuildAppEncryptionDeclarationLinkageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/builds/:id/relationships/betaGroups',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', BuildBetaGroupsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/builds/:id/relationships/betaGroups',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', BuildBetaGroupsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/relationships/individualTesters',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/builds/:id/relationships/individualTesters',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', BuildIndividualTestersLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/builds/:id/relationships/individualTesters',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', BuildIndividualTestersLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/bundleIdCapabilities',
    tbValidator('json', BundleIdCapabilityCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/bundleIdCapabilities/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/bundleIdCapabilities/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', BundleIdCapabilityUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/bundleIds',
    tbValidator(
      'query',
      Type.Object({
        'filter[identifier]': Type.Optional(Type.Array(Type.String())),
        'filter[name]': Type.Optional(Type.Array(Type.String())),
        'filter[platform]': Type.Optional(
          Type.Array(Type.Union([Type.Literal('IOS'), Type.Literal('MAC_OS')])),
        ),
        'filter[seedId]': Type.Optional(Type.Array(Type.String())),
        'filter[id]': Type.Optional(Type.Array(Type.String())),
        sort: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('id'),
              Type.Literal('-id'),
              Type.Literal('identifier'),
              Type.Literal('-identifier'),
              Type.Literal('name'),
              Type.Literal('-name'),
              Type.Literal('platform'),
              Type.Literal('-platform'),
              Type.Literal('seedId'),
              Type.Literal('-seedId'),
            ]),
          ),
        ),
        'fields[bundleIds]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('bundleIdCapabilities'),
              Type.Literal('identifier'),
              Type.Literal('name'),
              Type.Literal('platform'),
              Type.Literal('profiles'),
              Type.Literal('seedId'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('bundleIdCapabilities'),
              Type.Literal('profiles'),
            ]),
          ),
        ),
        'fields[bundleIdCapabilities]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('bundleId'),
              Type.Literal('capabilityType'),
              Type.Literal('settings'),
            ]),
          ),
        ),
        'fields[profiles]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('bundleId'),
              Type.Literal('certificates'),
              Type.Literal('createdDate'),
              Type.Literal('devices'),
              Type.Literal('expirationDate'),
              Type.Literal('name'),
              Type.Literal('platform'),
              Type.Literal('profileContent'),
              Type.Literal('profileState'),
              Type.Literal('profileType'),
              Type.Literal('uuid'),
            ]),
          ),
        ),
        'fields[apps]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfos'),
              Type.Literal('appStoreVersions'),
              Type.Literal('availableInNewTerritories'),
              Type.Literal('availableTerritories'),
              Type.Literal('betaAppLocalizations'),
              Type.Literal('betaAppReviewDetail'),
              Type.Literal('betaGroups'),
              Type.Literal('betaLicenseAgreement'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('bundleId'),
              Type.Literal('contentRightsDeclaration'),
              Type.Literal('endUserLicenseAgreement'),
              Type.Literal('gameCenterEnabledVersions'),
              Type.Literal('inAppPurchases'),
              Type.Literal('isOrEverWasMadeForKids'),
              Type.Literal('name'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preOrder'),
              Type.Literal('preReleaseVersions'),
              Type.Literal('prices'),
              Type.Literal('primaryLocale'),
              Type.Literal('sku'),
            ]),
          ),
        ),
        'limit[bundleIdCapabilities]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'limit[profiles]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/bundleIds', tbValidator('json', BundleIdCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/bundleIds/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[bundleIds]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('bundleIdCapabilities'),
              Type.Literal('identifier'),
              Type.Literal('name'),
              Type.Literal('platform'),
              Type.Literal('profiles'),
              Type.Literal('seedId'),
            ]),
          ),
        ),
        include: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('bundleIdCapabilities'),
              Type.Literal('profiles'),
            ]),
          ),
        ),
        'fields[bundleIdCapabilities]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('bundleId'),
              Type.Literal('capabilityType'),
              Type.Literal('settings'),
            ]),
          ),
        ),
        'fields[profiles]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('bundleId'),
              Type.Literal('certificates'),
              Type.Literal('createdDate'),
              Type.Literal('devices'),
              Type.Literal('expirationDate'),
              Type.Literal('name'),
              Type.Literal('platform'),
              Type.Literal('profileContent'),
              Type.Literal('profileState'),
              Type.Literal('profileType'),
              Type.Literal('uuid'),
            ]),
          ),
        ),
        'fields[apps]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfos'),
              Type.Literal('appStoreVersions'),
              Type.Literal('availableInNewTerritories'),
              Type.Literal('availableTerritories'),
              Type.Literal('betaAppLocalizations'),
              Type.Literal('betaAppReviewDetail'),
              Type.Literal('betaGroups'),
              Type.Literal('betaLicenseAgreement'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('bundleId'),
              Type.Literal('contentRightsDeclaration'),
              Type.Literal('endUserLicenseAgreement'),
              Type.Literal('gameCenterEnabledVersions'),
              Type.Literal('inAppPurchases'),
              Type.Literal('isOrEverWasMadeForKids'),
              Type.Literal('name'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preOrder'),
              Type.Literal('preReleaseVersions'),
              Type.Literal('prices'),
              Type.Literal('primaryLocale'),
              Type.Literal('sku'),
            ]),
          ),
        ),
        'limit[bundleIdCapabilities]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'limit[profiles]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/bundleIds/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/bundleIds/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', BundleIdUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/bundleIds/:id/app',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[apps]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfos'),
              Type.Literal('appStoreVersions'),
              Type.Literal('availableInNewTerritories'),
              Type.Literal('availableTerritories'),
              Type.Literal('betaAppLocalizations'),
              Type.Literal('betaAppReviewDetail'),
              Type.Literal('betaGroups'),
              Type.Literal('betaLicenseAgreement'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('bundleId'),
              Type.Literal('contentRightsDeclaration'),
              Type.Literal('endUserLicenseAgreement'),
              Type.Literal('gameCenterEnabledVersions'),
              Type.Literal('inAppPurchases'),
              Type.Literal('isOrEverWasMadeForKids'),
              Type.Literal('name'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preOrder'),
              Type.Literal('preReleaseVersions'),
              Type.Literal('prices'),
              Type.Literal('primaryLocale'),
              Type.Literal('sku'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/bundleIds/:id/bundleIdCapabilities',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[bundleIdCapabilities]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('bundleId'),
              Type.Literal('capabilityType'),
              Type.Literal('settings'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/bundleIds/:id/profiles',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[profiles]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('bundleId'),
              Type.Literal('certificates'),
              Type.Literal('createdDate'),
              Type.Literal('devices'),
              Type.Literal('expirationDate'),
              Type.Literal('name'),
              Type.Literal('platform'),
              Type.Literal('profileContent'),
              Type.Literal('profileState'),
              Type.Literal('profileType'),
              Type.Literal('uuid'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/certificates',
    tbValidator(
      'query',
      Type.Object({
        'filter[certificateType]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('IOS_DEVELOPMENT'),
              Type.Literal('IOS_DISTRIBUTION'),
              Type.Literal('MAC_APP_DISTRIBUTION'),
              Type.Literal('MAC_INSTALLER_DISTRIBUTION'),
              Type.Literal('MAC_APP_DEVELOPMENT'),
              Type.Literal('DEVELOPER_ID_KEXT'),
              Type.Literal('DEVELOPER_ID_APPLICATION'),
              Type.Literal('DEVELOPMENT'),
              Type.Literal('DISTRIBUTION'),
            ]),
          ),
        ),
        'filter[displayName]': Type.Optional(Type.Array(Type.String())),
        'filter[serialNumber]': Type.Optional(Type.Array(Type.String())),
        'filter[id]': Type.Optional(Type.Array(Type.String())),
        sort: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('certificateType'),
              Type.Literal('-certificateType'),
              Type.Literal('displayName'),
              Type.Literal('-displayName'),
              Type.Literal('id'),
              Type.Literal('-id'),
              Type.Literal('serialNumber'),
              Type.Literal('-serialNumber'),
            ]),
          ),
        ),
        'fields[certificates]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('certificateContent'),
              Type.Literal('certificateType'),
              Type.Literal('csrContent'),
              Type.Literal('displayName'),
              Type.Literal('expirationDate'),
              Type.Literal('name'),
              Type.Literal('platform'),
              Type.Literal('serialNumber'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/certificates', tbValidator('json', CertificateCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/certificates/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[certificates]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('certificateContent'),
              Type.Literal('certificateType'),
              Type.Literal('csrContent'),
              Type.Literal('displayName'),
              Type.Literal('expirationDate'),
              Type.Literal('name'),
              Type.Literal('platform'),
              Type.Literal('serialNumber'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/certificates/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/devices',
    tbValidator(
      'query',
      Type.Object({
        'filter[name]': Type.Optional(Type.Array(Type.String())),
        'filter[platform]': Type.Optional(
          Type.Array(Type.Union([Type.Literal('IOS'), Type.Literal('MAC_OS')])),
        ),
        'filter[status]': Type.Optional(
          Type.Array(Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')])),
        ),
        'filter[udid]': Type.Optional(Type.Array(Type.String())),
        'filter[id]': Type.Optional(Type.Array(Type.String())),
        sort: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('id'),
              Type.Literal('-id'),
              Type.Literal('name'),
              Type.Literal('-name'),
              Type.Literal('platform'),
              Type.Literal('-platform'),
              Type.Literal('status'),
              Type.Literal('-status'),
              Type.Literal('udid'),
              Type.Literal('-udid'),
            ]),
          ),
        ),
        'fields[devices]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('addedDate'),
              Type.Literal('deviceClass'),
              Type.Literal('model'),
              Type.Literal('name'),
              Type.Literal('platform'),
              Type.Literal('status'),
              Type.Literal('udid'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/devices', tbValidator('json', DeviceCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/devices/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[devices]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('addedDate'),
              Type.Literal('deviceClass'),
              Type.Literal('model'),
              Type.Literal('name'),
              Type.Literal('platform'),
              Type.Literal('status'),
              Type.Literal('udid'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/devices/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', DeviceUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/diagnosticSignatures/:id/logs',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/endUserLicenseAgreements',
    tbValidator('json', EndUserLicenseAgreementCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/endUserLicenseAgreements/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[endUserLicenseAgreements]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('agreementText'),
              Type.Literal('app'),
              Type.Literal('territories'),
            ]),
          ),
        ),
        include: Type.Optional(
          Type.Array(Type.Union([Type.Literal('app'), Type.Literal('territories')])),
        ),
        'fields[territories]': Type.Optional(Type.Array(Type.Literal('currency'))),
        'limit[territories]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/endUserLicenseAgreements/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/endUserLicenseAgreements/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', EndUserLicenseAgreementUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/endUserLicenseAgreements/:id/territories',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[territories]': Type.Optional(Type.Array(Type.Literal('currency'))),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/financeReports',
    tbValidator(
      'query',
      Type.Object({
        'filter[regionCode]': Type.Array(Type.String()),
        'filter[reportDate]': Type.Array(Type.String()),
        'filter[reportType]': Type.Array(
          Type.Union([Type.Literal('FINANCIAL'), Type.Literal('FINANCE_DETAIL')]),
        ),
        'filter[vendorNumber]': Type.Array(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/gameCenterEnabledVersions/:id/compatibleVersions',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'filter[platform]': Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('IOS'), Type.Literal('MAC_OS'), Type.Literal('TV_OS')]),
          ),
        ),
        'filter[versionString]': Type.Optional(Type.Array(Type.String())),
        'filter[app]': Type.Optional(Type.Array(Type.String())),
        'filter[id]': Type.Optional(Type.Array(Type.String())),
        sort: Type.Optional(
          Type.Array(Type.Union([Type.Literal('versionString'), Type.Literal('-versionString')])),
        ),
        'fields[gameCenterEnabledVersions]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('compatibleVersions'),
              Type.Literal('iconAsset'),
              Type.Literal('platform'),
              Type.Literal('versionString'),
            ]),
          ),
        ),
        'fields[apps]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfos'),
              Type.Literal('appStoreVersions'),
              Type.Literal('availableInNewTerritories'),
              Type.Literal('availableTerritories'),
              Type.Literal('betaAppLocalizations'),
              Type.Literal('betaAppReviewDetail'),
              Type.Literal('betaGroups'),
              Type.Literal('betaLicenseAgreement'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('bundleId'),
              Type.Literal('contentRightsDeclaration'),
              Type.Literal('endUserLicenseAgreement'),
              Type.Literal('gameCenterEnabledVersions'),
              Type.Literal('inAppPurchases'),
              Type.Literal('isOrEverWasMadeForKids'),
              Type.Literal('name'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preOrder'),
              Type.Literal('preReleaseVersions'),
              Type.Literal('prices'),
              Type.Literal('primaryLocale'),
              Type.Literal('sku'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include: Type.Optional(
          Type.Array(Type.Union([Type.Literal('app'), Type.Literal('compatibleVersions')])),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/gameCenterEnabledVersions/:id/relationships/compatibleVersions',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/gameCenterEnabledVersions/:id/relationships/compatibleVersions',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/gameCenterEnabledVersions/:id/relationships/compatibleVersions',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/gameCenterEnabledVersions/:id/relationships/compatibleVersions',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/idfaDeclarations', tbValidator('json', IdfaDeclarationCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/v1/idfaDeclarations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/idfaDeclarations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', IdfaDeclarationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/inAppPurchases/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[inAppPurchases]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('apps'),
              Type.Literal('inAppPurchaseType'),
              Type.Literal('productId'),
              Type.Literal('referenceName'),
              Type.Literal('state'),
            ]),
          ),
        ),
        include: Type.Optional(Type.Array(Type.Literal('apps'))),
        'limit[apps]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/preReleaseVersions',
    tbValidator(
      'query',
      Type.Object({
        'filter[builds.expired]': Type.Optional(Type.Array(Type.String())),
        'filter[builds.processingState]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('PROCESSING'),
              Type.Literal('FAILED'),
              Type.Literal('INVALID'),
              Type.Literal('VALID'),
            ]),
          ),
        ),
        'filter[platform]': Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('IOS'), Type.Literal('MAC_OS'), Type.Literal('TV_OS')]),
          ),
        ),
        'filter[version]': Type.Optional(Type.Array(Type.String())),
        'filter[app]': Type.Optional(Type.Array(Type.String())),
        'filter[builds]': Type.Optional(Type.Array(Type.String())),
        sort: Type.Optional(
          Type.Array(Type.Union([Type.Literal('version'), Type.Literal('-version')])),
        ),
        'fields[preReleaseVersions]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('builds'),
              Type.Literal('platform'),
              Type.Literal('version'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include: Type.Optional(
          Type.Array(Type.Union([Type.Literal('app'), Type.Literal('builds')])),
        ),
        'fields[builds]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('appEncryptionDeclaration'),
              Type.Literal('appStoreVersion'),
              Type.Literal('betaAppReviewSubmission'),
              Type.Literal('betaBuildLocalizations'),
              Type.Literal('betaGroups'),
              Type.Literal('buildBetaDetail'),
              Type.Literal('diagnosticSignatures'),
              Type.Literal('expirationDate'),
              Type.Literal('expired'),
              Type.Literal('iconAssetToken'),
              Type.Literal('icons'),
              Type.Literal('individualTesters'),
              Type.Literal('minOsVersion'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preReleaseVersion'),
              Type.Literal('processingState'),
              Type.Literal('uploadedDate'),
              Type.Literal('usesNonExemptEncryption'),
              Type.Literal('version'),
            ]),
          ),
        ),
        'fields[apps]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfos'),
              Type.Literal('appStoreVersions'),
              Type.Literal('availableInNewTerritories'),
              Type.Literal('availableTerritories'),
              Type.Literal('betaAppLocalizations'),
              Type.Literal('betaAppReviewDetail'),
              Type.Literal('betaGroups'),
              Type.Literal('betaLicenseAgreement'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('bundleId'),
              Type.Literal('contentRightsDeclaration'),
              Type.Literal('endUserLicenseAgreement'),
              Type.Literal('gameCenterEnabledVersions'),
              Type.Literal('inAppPurchases'),
              Type.Literal('isOrEverWasMadeForKids'),
              Type.Literal('name'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preOrder'),
              Type.Literal('preReleaseVersions'),
              Type.Literal('prices'),
              Type.Literal('primaryLocale'),
              Type.Literal('sku'),
            ]),
          ),
        ),
        'limit[builds]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/preReleaseVersions/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[preReleaseVersions]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('builds'),
              Type.Literal('platform'),
              Type.Literal('version'),
            ]),
          ),
        ),
        include: Type.Optional(
          Type.Array(Type.Union([Type.Literal('app'), Type.Literal('builds')])),
        ),
        'fields[builds]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('appEncryptionDeclaration'),
              Type.Literal('appStoreVersion'),
              Type.Literal('betaAppReviewSubmission'),
              Type.Literal('betaBuildLocalizations'),
              Type.Literal('betaGroups'),
              Type.Literal('buildBetaDetail'),
              Type.Literal('diagnosticSignatures'),
              Type.Literal('expirationDate'),
              Type.Literal('expired'),
              Type.Literal('iconAssetToken'),
              Type.Literal('icons'),
              Type.Literal('individualTesters'),
              Type.Literal('minOsVersion'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preReleaseVersion'),
              Type.Literal('processingState'),
              Type.Literal('uploadedDate'),
              Type.Literal('usesNonExemptEncryption'),
              Type.Literal('version'),
            ]),
          ),
        ),
        'fields[apps]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfos'),
              Type.Literal('appStoreVersions'),
              Type.Literal('availableInNewTerritories'),
              Type.Literal('availableTerritories'),
              Type.Literal('betaAppLocalizations'),
              Type.Literal('betaAppReviewDetail'),
              Type.Literal('betaGroups'),
              Type.Literal('betaLicenseAgreement'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('bundleId'),
              Type.Literal('contentRightsDeclaration'),
              Type.Literal('endUserLicenseAgreement'),
              Type.Literal('gameCenterEnabledVersions'),
              Type.Literal('inAppPurchases'),
              Type.Literal('isOrEverWasMadeForKids'),
              Type.Literal('name'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preOrder'),
              Type.Literal('preReleaseVersions'),
              Type.Literal('prices'),
              Type.Literal('primaryLocale'),
              Type.Literal('sku'),
            ]),
          ),
        ),
        'limit[builds]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/preReleaseVersions/:id/app',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[apps]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfos'),
              Type.Literal('appStoreVersions'),
              Type.Literal('availableInNewTerritories'),
              Type.Literal('availableTerritories'),
              Type.Literal('betaAppLocalizations'),
              Type.Literal('betaAppReviewDetail'),
              Type.Literal('betaGroups'),
              Type.Literal('betaLicenseAgreement'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('bundleId'),
              Type.Literal('contentRightsDeclaration'),
              Type.Literal('endUserLicenseAgreement'),
              Type.Literal('gameCenterEnabledVersions'),
              Type.Literal('inAppPurchases'),
              Type.Literal('isOrEverWasMadeForKids'),
              Type.Literal('name'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preOrder'),
              Type.Literal('preReleaseVersions'),
              Type.Literal('prices'),
              Type.Literal('primaryLocale'),
              Type.Literal('sku'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/preReleaseVersions/:id/builds',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[builds]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('appEncryptionDeclaration'),
              Type.Literal('appStoreVersion'),
              Type.Literal('betaAppReviewSubmission'),
              Type.Literal('betaBuildLocalizations'),
              Type.Literal('betaGroups'),
              Type.Literal('buildBetaDetail'),
              Type.Literal('diagnosticSignatures'),
              Type.Literal('expirationDate'),
              Type.Literal('expired'),
              Type.Literal('iconAssetToken'),
              Type.Literal('icons'),
              Type.Literal('individualTesters'),
              Type.Literal('minOsVersion'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preReleaseVersion'),
              Type.Literal('processingState'),
              Type.Literal('uploadedDate'),
              Type.Literal('usesNonExemptEncryption'),
              Type.Literal('version'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/profiles',
    tbValidator(
      'query',
      Type.Object({
        'filter[name]': Type.Optional(Type.Array(Type.String())),
        'filter[profileState]': Type.Optional(
          Type.Array(Type.Union([Type.Literal('ACTIVE'), Type.Literal('INVALID')])),
        ),
        'filter[profileType]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('IOS_APP_DEVELOPMENT'),
              Type.Literal('IOS_APP_STORE'),
              Type.Literal('IOS_APP_ADHOC'),
              Type.Literal('IOS_APP_INHOUSE'),
              Type.Literal('MAC_APP_DEVELOPMENT'),
              Type.Literal('MAC_APP_STORE'),
              Type.Literal('MAC_APP_DIRECT'),
              Type.Literal('TVOS_APP_DEVELOPMENT'),
              Type.Literal('TVOS_APP_STORE'),
              Type.Literal('TVOS_APP_ADHOC'),
              Type.Literal('TVOS_APP_INHOUSE'),
              Type.Literal('MAC_CATALYST_APP_DEVELOPMENT'),
              Type.Literal('MAC_CATALYST_APP_STORE'),
              Type.Literal('MAC_CATALYST_APP_DIRECT'),
            ]),
          ),
        ),
        'filter[id]': Type.Optional(Type.Array(Type.String())),
        sort: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('id'),
              Type.Literal('-id'),
              Type.Literal('name'),
              Type.Literal('-name'),
              Type.Literal('profileState'),
              Type.Literal('-profileState'),
              Type.Literal('profileType'),
              Type.Literal('-profileType'),
            ]),
          ),
        ),
        'fields[profiles]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('bundleId'),
              Type.Literal('certificates'),
              Type.Literal('createdDate'),
              Type.Literal('devices'),
              Type.Literal('expirationDate'),
              Type.Literal('name'),
              Type.Literal('platform'),
              Type.Literal('profileContent'),
              Type.Literal('profileState'),
              Type.Literal('profileType'),
              Type.Literal('uuid'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('bundleId'),
              Type.Literal('certificates'),
              Type.Literal('devices'),
            ]),
          ),
        ),
        'fields[certificates]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('certificateContent'),
              Type.Literal('certificateType'),
              Type.Literal('csrContent'),
              Type.Literal('displayName'),
              Type.Literal('expirationDate'),
              Type.Literal('name'),
              Type.Literal('platform'),
              Type.Literal('serialNumber'),
            ]),
          ),
        ),
        'fields[devices]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('addedDate'),
              Type.Literal('deviceClass'),
              Type.Literal('model'),
              Type.Literal('name'),
              Type.Literal('platform'),
              Type.Literal('status'),
              Type.Literal('udid'),
            ]),
          ),
        ),
        'fields[bundleIds]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('bundleIdCapabilities'),
              Type.Literal('identifier'),
              Type.Literal('name'),
              Type.Literal('platform'),
              Type.Literal('profiles'),
              Type.Literal('seedId'),
            ]),
          ),
        ),
        'limit[certificates]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'limit[devices]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/profiles', tbValidator('json', ProfileCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/profiles/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[profiles]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('bundleId'),
              Type.Literal('certificates'),
              Type.Literal('createdDate'),
              Type.Literal('devices'),
              Type.Literal('expirationDate'),
              Type.Literal('name'),
              Type.Literal('platform'),
              Type.Literal('profileContent'),
              Type.Literal('profileState'),
              Type.Literal('profileType'),
              Type.Literal('uuid'),
            ]),
          ),
        ),
        include: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('bundleId'),
              Type.Literal('certificates'),
              Type.Literal('devices'),
            ]),
          ),
        ),
        'fields[certificates]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('certificateContent'),
              Type.Literal('certificateType'),
              Type.Literal('csrContent'),
              Type.Literal('displayName'),
              Type.Literal('expirationDate'),
              Type.Literal('name'),
              Type.Literal('platform'),
              Type.Literal('serialNumber'),
            ]),
          ),
        ),
        'fields[devices]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('addedDate'),
              Type.Literal('deviceClass'),
              Type.Literal('model'),
              Type.Literal('name'),
              Type.Literal('platform'),
              Type.Literal('status'),
              Type.Literal('udid'),
            ]),
          ),
        ),
        'fields[bundleIds]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('bundleIdCapabilities'),
              Type.Literal('identifier'),
              Type.Literal('name'),
              Type.Literal('platform'),
              Type.Literal('profiles'),
              Type.Literal('seedId'),
            ]),
          ),
        ),
        'limit[certificates]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'limit[devices]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/profiles/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/profiles/:id/bundleId',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[bundleIds]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app'),
              Type.Literal('bundleIdCapabilities'),
              Type.Literal('identifier'),
              Type.Literal('name'),
              Type.Literal('platform'),
              Type.Literal('profiles'),
              Type.Literal('seedId'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/profiles/:id/certificates',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[certificates]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('certificateContent'),
              Type.Literal('certificateType'),
              Type.Literal('csrContent'),
              Type.Literal('displayName'),
              Type.Literal('expirationDate'),
              Type.Literal('name'),
              Type.Literal('platform'),
              Type.Literal('serialNumber'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/profiles/:id/devices',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[devices]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('addedDate'),
              Type.Literal('deviceClass'),
              Type.Literal('model'),
              Type.Literal('name'),
              Type.Literal('platform'),
              Type.Literal('status'),
              Type.Literal('udid'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/routingAppCoverages',
    tbValidator('json', RoutingAppCoverageCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/routingAppCoverages/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[routingAppCoverages]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appStoreVersion'),
              Type.Literal('assetDeliveryState'),
              Type.Literal('fileName'),
              Type.Literal('fileSize'),
              Type.Literal('sourceFileChecksum'),
              Type.Literal('uploadOperations'),
              Type.Literal('uploaded'),
            ]),
          ),
        ),
        include: Type.Optional(Type.Array(Type.Literal('appStoreVersion'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/routingAppCoverages/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/routingAppCoverages/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', RoutingAppCoverageUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/salesReports',
    tbValidator(
      'query',
      Type.Object({
        'filter[frequency]': Type.Array(
          Type.Union([
            Type.Literal('DAILY'),
            Type.Literal('WEEKLY'),
            Type.Literal('MONTHLY'),
            Type.Literal('YEARLY'),
          ]),
        ),
        'filter[reportDate]': Type.Optional(Type.Array(Type.String())),
        'filter[reportSubType]': Type.Array(
          Type.Union([Type.Literal('SUMMARY'), Type.Literal('DETAILED'), Type.Literal('OPT_IN')]),
        ),
        'filter[reportType]': Type.Array(
          Type.Union([
            Type.Literal('SALES'),
            Type.Literal('PRE_ORDER'),
            Type.Literal('NEWSSTAND'),
            Type.Literal('SUBSCRIPTION'),
            Type.Literal('SUBSCRIPTION_EVENT'),
            Type.Literal('SUBSCRIBER'),
          ]),
        ),
        'filter[vendorNumber]': Type.Array(Type.String()),
        'filter[version]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/territories',
    tbValidator(
      'query',
      Type.Object({
        'fields[territories]': Type.Optional(Type.Array(Type.Literal('currency'))),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/userInvitations',
    tbValidator(
      'query',
      Type.Object({
        'filter[email]': Type.Optional(Type.Array(Type.String())),
        'filter[roles]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('ADMIN'),
              Type.Literal('FINANCE'),
              Type.Literal('TECHNICAL'),
              Type.Literal('ACCOUNT_HOLDER'),
              Type.Literal('READ_ONLY'),
              Type.Literal('SALES'),
              Type.Literal('MARKETING'),
              Type.Literal('APP_MANAGER'),
              Type.Literal('DEVELOPER'),
              Type.Literal('ACCESS_TO_REPORTS'),
              Type.Literal('CUSTOMER_SUPPORT'),
              Type.Literal('CREATE_APPS'),
              Type.Literal('CLOUD_MANAGED_DEVELOPER_ID'),
              Type.Literal('CLOUD_MANAGED_APP_DISTRIBUTION'),
            ]),
          ),
        ),
        'filter[visibleApps]': Type.Optional(Type.Array(Type.String())),
        sort: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('email'),
              Type.Literal('-email'),
              Type.Literal('lastName'),
              Type.Literal('-lastName'),
            ]),
          ),
        ),
        'fields[userInvitations]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('allAppsVisible'),
              Type.Literal('email'),
              Type.Literal('expirationDate'),
              Type.Literal('firstName'),
              Type.Literal('lastName'),
              Type.Literal('provisioningAllowed'),
              Type.Literal('roles'),
              Type.Literal('visibleApps'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include: Type.Optional(Type.Array(Type.Literal('visibleApps'))),
        'fields[apps]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfos'),
              Type.Literal('appStoreVersions'),
              Type.Literal('availableInNewTerritories'),
              Type.Literal('availableTerritories'),
              Type.Literal('betaAppLocalizations'),
              Type.Literal('betaAppReviewDetail'),
              Type.Literal('betaGroups'),
              Type.Literal('betaLicenseAgreement'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('bundleId'),
              Type.Literal('contentRightsDeclaration'),
              Type.Literal('endUserLicenseAgreement'),
              Type.Literal('gameCenterEnabledVersions'),
              Type.Literal('inAppPurchases'),
              Type.Literal('isOrEverWasMadeForKids'),
              Type.Literal('name'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preOrder'),
              Type.Literal('preReleaseVersions'),
              Type.Literal('prices'),
              Type.Literal('primaryLocale'),
              Type.Literal('sku'),
            ]),
          ),
        ),
        'limit[visibleApps]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/userInvitations', tbValidator('json', UserInvitationCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/userInvitations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[userInvitations]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('allAppsVisible'),
              Type.Literal('email'),
              Type.Literal('expirationDate'),
              Type.Literal('firstName'),
              Type.Literal('lastName'),
              Type.Literal('provisioningAllowed'),
              Type.Literal('roles'),
              Type.Literal('visibleApps'),
            ]),
          ),
        ),
        include: Type.Optional(Type.Array(Type.Literal('visibleApps'))),
        'fields[apps]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfos'),
              Type.Literal('appStoreVersions'),
              Type.Literal('availableInNewTerritories'),
              Type.Literal('availableTerritories'),
              Type.Literal('betaAppLocalizations'),
              Type.Literal('betaAppReviewDetail'),
              Type.Literal('betaGroups'),
              Type.Literal('betaLicenseAgreement'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('bundleId'),
              Type.Literal('contentRightsDeclaration'),
              Type.Literal('endUserLicenseAgreement'),
              Type.Literal('gameCenterEnabledVersions'),
              Type.Literal('inAppPurchases'),
              Type.Literal('isOrEverWasMadeForKids'),
              Type.Literal('name'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preOrder'),
              Type.Literal('preReleaseVersions'),
              Type.Literal('prices'),
              Type.Literal('primaryLocale'),
              Type.Literal('sku'),
            ]),
          ),
        ),
        'limit[visibleApps]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/userInvitations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/userInvitations/:id/visibleApps',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[apps]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfos'),
              Type.Literal('appStoreVersions'),
              Type.Literal('availableInNewTerritories'),
              Type.Literal('availableTerritories'),
              Type.Literal('betaAppLocalizations'),
              Type.Literal('betaAppReviewDetail'),
              Type.Literal('betaGroups'),
              Type.Literal('betaLicenseAgreement'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('bundleId'),
              Type.Literal('contentRightsDeclaration'),
              Type.Literal('endUserLicenseAgreement'),
              Type.Literal('gameCenterEnabledVersions'),
              Type.Literal('inAppPurchases'),
              Type.Literal('isOrEverWasMadeForKids'),
              Type.Literal('name'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preOrder'),
              Type.Literal('preReleaseVersions'),
              Type.Literal('prices'),
              Type.Literal('primaryLocale'),
              Type.Literal('sku'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users',
    tbValidator(
      'query',
      Type.Object({
        'filter[roles]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('ADMIN'),
              Type.Literal('FINANCE'),
              Type.Literal('TECHNICAL'),
              Type.Literal('ACCOUNT_HOLDER'),
              Type.Literal('READ_ONLY'),
              Type.Literal('SALES'),
              Type.Literal('MARKETING'),
              Type.Literal('APP_MANAGER'),
              Type.Literal('DEVELOPER'),
              Type.Literal('ACCESS_TO_REPORTS'),
              Type.Literal('CUSTOMER_SUPPORT'),
              Type.Literal('CREATE_APPS'),
              Type.Literal('CLOUD_MANAGED_DEVELOPER_ID'),
              Type.Literal('CLOUD_MANAGED_APP_DISTRIBUTION'),
            ]),
          ),
        ),
        'filter[username]': Type.Optional(Type.Array(Type.String())),
        'filter[visibleApps]': Type.Optional(Type.Array(Type.String())),
        sort: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('lastName'),
              Type.Literal('-lastName'),
              Type.Literal('username'),
              Type.Literal('-username'),
            ]),
          ),
        ),
        'fields[users]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('allAppsVisible'),
              Type.Literal('firstName'),
              Type.Literal('lastName'),
              Type.Literal('provisioningAllowed'),
              Type.Literal('roles'),
              Type.Literal('username'),
              Type.Literal('visibleApps'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include: Type.Optional(Type.Array(Type.Literal('visibleApps'))),
        'fields[apps]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfos'),
              Type.Literal('appStoreVersions'),
              Type.Literal('availableInNewTerritories'),
              Type.Literal('availableTerritories'),
              Type.Literal('betaAppLocalizations'),
              Type.Literal('betaAppReviewDetail'),
              Type.Literal('betaGroups'),
              Type.Literal('betaLicenseAgreement'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('bundleId'),
              Type.Literal('contentRightsDeclaration'),
              Type.Literal('endUserLicenseAgreement'),
              Type.Literal('gameCenterEnabledVersions'),
              Type.Literal('inAppPurchases'),
              Type.Literal('isOrEverWasMadeForKids'),
              Type.Literal('name'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preOrder'),
              Type.Literal('preReleaseVersions'),
              Type.Literal('prices'),
              Type.Literal('primaryLocale'),
              Type.Literal('sku'),
            ]),
          ),
        ),
        'limit[visibleApps]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[users]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('allAppsVisible'),
              Type.Literal('firstName'),
              Type.Literal('lastName'),
              Type.Literal('provisioningAllowed'),
              Type.Literal('roles'),
              Type.Literal('username'),
              Type.Literal('visibleApps'),
            ]),
          ),
        ),
        include: Type.Optional(Type.Array(Type.Literal('visibleApps'))),
        'fields[apps]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfos'),
              Type.Literal('appStoreVersions'),
              Type.Literal('availableInNewTerritories'),
              Type.Literal('availableTerritories'),
              Type.Literal('betaAppLocalizations'),
              Type.Literal('betaAppReviewDetail'),
              Type.Literal('betaGroups'),
              Type.Literal('betaLicenseAgreement'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('bundleId'),
              Type.Literal('contentRightsDeclaration'),
              Type.Literal('endUserLicenseAgreement'),
              Type.Literal('gameCenterEnabledVersions'),
              Type.Literal('inAppPurchases'),
              Type.Literal('isOrEverWasMadeForKids'),
              Type.Literal('name'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preOrder'),
              Type.Literal('preReleaseVersions'),
              Type.Literal('prices'),
              Type.Literal('primaryLocale'),
              Type.Literal('sku'),
            ]),
          ),
        ),
        'limit[visibleApps]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/users/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/users/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', UserUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:id/relationships/visibleApps',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users/:id/relationships/visibleApps',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', UserVisibleAppsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/users/:id/relationships/visibleApps',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', UserVisibleAppsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/users/:id/relationships/visibleApps',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', UserVisibleAppsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:id/visibleApps',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'fields[apps]': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appInfos'),
              Type.Literal('appStoreVersions'),
              Type.Literal('availableInNewTerritories'),
              Type.Literal('availableTerritories'),
              Type.Literal('betaAppLocalizations'),
              Type.Literal('betaAppReviewDetail'),
              Type.Literal('betaGroups'),
              Type.Literal('betaLicenseAgreement'),
              Type.Literal('betaTesters'),
              Type.Literal('builds'),
              Type.Literal('bundleId'),
              Type.Literal('contentRightsDeclaration'),
              Type.Literal('endUserLicenseAgreement'),
              Type.Literal('gameCenterEnabledVersions'),
              Type.Literal('inAppPurchases'),
              Type.Literal('isOrEverWasMadeForKids'),
              Type.Literal('name'),
              Type.Literal('perfPowerMetrics'),
              Type.Literal('preOrder'),
              Type.Literal('preReleaseVersions'),
              Type.Literal('prices'),
              Type.Literal('primaryLocale'),
              Type.Literal('sku'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
