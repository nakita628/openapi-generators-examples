import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Struct({
            attributes: Schema.optionalKey(
              Schema.Struct({
                alcoholTobaccoOrDrugUseOrReferences: Schema.optionalKey(
                  Schema.Literals(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
                ),
                contests: Schema.optionalKey(
                  Schema.Literals(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
                ),
                gambling: Schema.optionalKey(Schema.Boolean),
                gamblingAndContests: Schema.optionalKey(
                  Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
                ),
                gamblingSimulated: Schema.optionalKey(
                  Schema.Literals(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
                ),
                horrorOrFearThemes: Schema.optionalKey(
                  Schema.Literals(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
                ),
                kidsAgeBand: Schema.optionalKey(KidsAgeBandSchema),
                matureOrSuggestiveThemes: Schema.optionalKey(
                  Schema.Literals(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
                ),
                medicalOrTreatmentInformation: Schema.optionalKey(
                  Schema.Literals(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
                ),
                profanityOrCrudeHumor: Schema.optionalKey(
                  Schema.Literals(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
                ),
                seventeenPlus: Schema.optionalKey(Schema.Boolean),
                sexualContentGraphicAndNudity: Schema.optionalKey(
                  Schema.Literals(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
                ),
                sexualContentOrNudity: Schema.optionalKey(
                  Schema.Literals(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
                ),
                unrestrictedWebAccess: Schema.optionalKey(Schema.Boolean),
                violenceCartoonOrFantasy: Schema.optionalKey(
                  Schema.Literals(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
                ),
                violenceRealistic: Schema.optionalKey(
                  Schema.Literals(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
                ),
                violenceRealisticProlongedGraphicOrSadistic: Schema.optionalKey(
                  Schema.Literals(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
                ),
              }),
            ),
            id: Schema.String,
            type: Schema.Literal('ageRatingDeclarations'),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgeRatingDeclarationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[platforms]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['IOS', 'MAC_OS', 'TV_OS'])),
          ),
          'exists[parent]': Schema.optionalKey(Schema.Array(Schema.String)),
          'fields[appCategories]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['parent', 'platforms', 'subcategories'])),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(Schema.Array(Schema.Literals(['parent', 'subcategories']))),
          'limit[subcategories]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppCategoriesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppCategoriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[appCategories]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['parent', 'platforms', 'subcategories'])),
          ),
          include: Schema.optionalKey(Schema.Array(Schema.Literals(['parent', 'subcategories']))),
          'limit[subcategories]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppCategoryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppCategoriesIdParent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[appCategories]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['parent', 'platforms', 'subcategories'])),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppCategoryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppCategoriesIdSubcategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[appCategories]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['parent', 'platforms', 'subcategories'])),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppCategoriesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppEncryptionDeclarations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[platform]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['IOS', 'MAC_OS', 'TV_OS'])),
          ),
          'filter[app]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[builds]': Schema.optionalKey(Schema.Array(Schema.String)),
          'fields[appEncryptionDeclarations]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(Schema.Array(Schema.Literal('app'))),
          'fields[apps]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
    )
    .output(Schema.toStandardSchemaV1(AppEncryptionDeclarationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppEncryptionDeclarationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[appEncryptionDeclarations]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          include: Schema.optionalKey(Schema.Array(Schema.Literal('app'))),
          'fields[apps]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
    )
    .output(Schema.toStandardSchemaV1(AppEncryptionDeclarationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppEncryptionDeclarationsIdApp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[apps]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
    )
    .output(Schema.toStandardSchemaV1(AppResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppEncryptionDeclarationsIdRelationshipsBuilds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('builds') })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppInfoLocalizations: t.procedure
    .input(Schema.toStandardSchemaV1(AppInfoLocalizationCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(AppInfoLocalizationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppInfoLocalizationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[appInfoLocalizations]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'appInfo',
                'locale',
                'name',
                'privacyPolicyText',
                'privacyPolicyUrl',
                'subtitle',
              ]),
            ),
          ),
          include: Schema.optionalKey(Schema.Array(Schema.Literal('appInfo'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppInfoLocalizationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppInfoLocalizationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AppInfoLocalizationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Struct({
            attributes: Schema.optionalKey(
              Schema.Struct({
                name: Schema.optionalKey(Schema.String),
                privacyPolicyText: Schema.optionalKey(Schema.String),
                privacyPolicyUrl: Schema.optionalKey(Schema.String),
                subtitle: Schema.optionalKey(Schema.String),
              }),
            ),
            id: Schema.String,
            type: Schema.Literal('appInfoLocalizations'),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppInfoLocalizationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppInfosId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[appInfos]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          include: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[ageRatingDeclarations]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[appCategories]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['parent', 'platforms', 'subcategories'])),
          ),
          'fields[appInfoLocalizations]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'appInfo',
                'locale',
                'name',
                'privacyPolicyText',
                'privacyPolicyUrl',
                'subtitle',
              ]),
            ),
          ),
          'limit[appInfoLocalizations]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppInfoResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AppInfosId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Struct({
            id: Schema.String,
            relationships: Schema.optionalKey(
              Schema.Struct({
                primaryCategory: Schema.optionalKey(
                  Schema.Struct({
                    data: Schema.optionalKey(
                      Schema.Struct({ id: Schema.String, type: Schema.Literal('appCategories') }),
                    ),
                  }),
                ),
                primarySubcategoryOne: Schema.optionalKey(
                  Schema.Struct({
                    data: Schema.optionalKey(
                      Schema.Struct({ id: Schema.String, type: Schema.Literal('appCategories') }),
                    ),
                  }),
                ),
                primarySubcategoryTwo: Schema.optionalKey(
                  Schema.Struct({
                    data: Schema.optionalKey(
                      Schema.Struct({ id: Schema.String, type: Schema.Literal('appCategories') }),
                    ),
                  }),
                ),
                secondaryCategory: Schema.optionalKey(
                  Schema.Struct({
                    data: Schema.optionalKey(
                      Schema.Struct({ id: Schema.String, type: Schema.Literal('appCategories') }),
                    ),
                  }),
                ),
                secondarySubcategoryOne: Schema.optionalKey(
                  Schema.Struct({
                    data: Schema.optionalKey(
                      Schema.Struct({ id: Schema.String, type: Schema.Literal('appCategories') }),
                    ),
                  }),
                ),
                secondarySubcategoryTwo: Schema.optionalKey(
                  Schema.Struct({
                    data: Schema.optionalKey(
                      Schema.Struct({ id: Schema.String, type: Schema.Literal('appCategories') }),
                    ),
                  }),
                ),
              }),
            ),
            type: Schema.Literal('appInfos'),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppInfoResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppInfosIdAgeRatingDeclaration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[ageRatingDeclarations]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
    )
    .output(Schema.toStandardSchemaV1(AgeRatingDeclarationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppInfosIdAppInfoLocalizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'filter[locale]': Schema.optionalKey(Schema.Array(Schema.String)),
          'fields[appInfos]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[appInfoLocalizations]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'appInfo',
                'locale',
                'name',
                'privacyPolicyText',
                'privacyPolicyUrl',
                'subtitle',
              ]),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(Schema.Array(Schema.Literal('appInfo'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppInfoLocalizationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppInfosIdPrimaryCategory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[appCategories]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['parent', 'platforms', 'subcategories'])),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppCategoryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppInfosIdPrimarySubcategoryOne: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[appCategories]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['parent', 'platforms', 'subcategories'])),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppCategoryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppInfosIdPrimarySubcategoryTwo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[appCategories]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['parent', 'platforms', 'subcategories'])),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppCategoryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppInfosIdSecondaryCategory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[appCategories]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['parent', 'platforms', 'subcategories'])),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppCategoryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppInfosIdSecondarySubcategoryOne: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[appCategories]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['parent', 'platforms', 'subcategories'])),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppCategoryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppInfosIdSecondarySubcategoryTwo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[appCategories]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['parent', 'platforms', 'subcategories'])),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppCategoryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppPreOrders: t.procedure
    .input(Schema.toStandardSchemaV1(AppPreOrderCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(AppPreOrderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppPreOrdersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[appPreOrders]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['app', 'appReleaseDate', 'preOrderAvailableDate'])),
          ),
          include: Schema.optionalKey(Schema.Array(Schema.Literal('app'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppPreOrderResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppPreOrdersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AppPreOrdersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Struct({
            attributes: Schema.optionalKey(
              Schema.Struct({
                appReleaseDate: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ),
                ),
              }),
            ),
            id: Schema.String,
            type: Schema.Literal('appPreOrders'),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppPreOrderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppPreviewSets: t.procedure
    .input(Schema.toStandardSchemaV1(AppPreviewSetCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(AppPreviewSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppPreviewSetsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[appPreviewSets]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['appPreviews', 'appStoreVersionLocalization', 'previewType']),
            ),
          ),
          include: Schema.optionalKey(
            Schema.Array(Schema.Literals(['appPreviews', 'appStoreVersionLocalization'])),
          ),
          'fields[appPreviews]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'limit[appPreviews]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppPreviewSetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppPreviewSetsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppPreviewSetsIdAppPreviews: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[appPreviews]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[appPreviewSets]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['appPreviews', 'appStoreVersionLocalization', 'previewType']),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(Schema.Array(Schema.Literal('appPreviewSet'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppPreviewsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppPreviewSetsIdRelationshipsAppPreviews: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppPreviewSetAppPreviewsLinkagesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AppPreviewSetsIdRelationshipsAppPreviews: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Array(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('appPreviews') }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppPreviews: t.procedure
    .input(Schema.toStandardSchemaV1(AppPreviewCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(AppPreviewResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppPreviewsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[appPreviews]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          include: Schema.optionalKey(Schema.Array(Schema.Literal('appPreviewSet'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppPreviewResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppPreviewsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AppPreviewsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Struct({
            attributes: Schema.optionalKey(
              Schema.Struct({
                previewFrameTimeCode: Schema.optionalKey(Schema.String),
                sourceFileChecksum: Schema.optionalKey(Schema.String),
                uploaded: Schema.optionalKey(Schema.Boolean),
              }),
            ),
            id: Schema.String,
            type: Schema.Literal('appPreviews'),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppPreviewResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppPricePoints: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[priceTier]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[territory]': Schema.optionalKey(Schema.Array(Schema.String)),
          'fields[appPricePoints]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['customerPrice', 'priceTier', 'proceeds', 'territory'])),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(Schema.Array(Schema.Literals(['priceTier', 'territory']))),
          'fields[territories]': Schema.optionalKey(Schema.Array(Schema.Literal('currency'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppPricePointsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppPricePointsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[appPricePoints]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['customerPrice', 'priceTier', 'proceeds', 'territory'])),
          ),
          include: Schema.optionalKey(Schema.Array(Schema.Literals(['priceTier', 'territory']))),
          'fields[territories]': Schema.optionalKey(Schema.Array(Schema.Literal('currency'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppPricePointResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppPricePointsIdTerritory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[territories]': Schema.optionalKey(Schema.Array(Schema.Literal('currency'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TerritoryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppPriceTiers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[id]': Schema.optionalKey(Schema.Array(Schema.String)),
          'fields[appPriceTiers]': Schema.optionalKey(Schema.Array(Schema.Literal('pricePoints'))),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(Schema.Array(Schema.Literal('pricePoints'))),
          'fields[appPricePoints]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['customerPrice', 'priceTier', 'proceeds', 'territory'])),
          ),
          'limit[pricePoints]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppPriceTiersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppPriceTiersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[appPriceTiers]': Schema.optionalKey(Schema.Array(Schema.Literal('pricePoints'))),
          include: Schema.optionalKey(Schema.Array(Schema.Literal('pricePoints'))),
          'fields[appPricePoints]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['customerPrice', 'priceTier', 'proceeds', 'territory'])),
          ),
          'limit[pricePoints]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppPriceTierResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppPriceTiersIdPricePoints: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[appPricePoints]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['customerPrice', 'priceTier', 'proceeds', 'territory'])),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppPricePointsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppPricesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[appPrices]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['app', 'priceTier'])),
          ),
          include: Schema.optionalKey(Schema.Array(Schema.Literals(['app', 'priceTier']))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppPriceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppScreenshotSets: t.procedure
    .input(Schema.toStandardSchemaV1(AppScreenshotSetCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(AppScreenshotSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppScreenshotSetsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[appScreenshotSets]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'appScreenshots',
                'appStoreVersionLocalization',
                'screenshotDisplayType',
              ]),
            ),
          ),
          include: Schema.optionalKey(
            Schema.Array(Schema.Literals(['appScreenshots', 'appStoreVersionLocalization'])),
          ),
          'fields[appScreenshots]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'limit[appScreenshots]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppScreenshotSetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppScreenshotSetsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppScreenshotSetsIdAppScreenshots: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[appScreenshotSets]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'appScreenshots',
                'appStoreVersionLocalization',
                'screenshotDisplayType',
              ]),
            ),
          ),
          'fields[appScreenshots]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(Schema.Array(Schema.Literal('appScreenshotSet'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppScreenshotsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppScreenshotSetsIdRelationshipsAppScreenshots: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppScreenshotSetAppScreenshotsLinkagesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AppScreenshotSetsIdRelationshipsAppScreenshots: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Array(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('appScreenshots') }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppScreenshots: t.procedure
    .input(Schema.toStandardSchemaV1(AppScreenshotCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(AppScreenshotResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppScreenshotsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[appScreenshots]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          include: Schema.optionalKey(Schema.Array(Schema.Literal('appScreenshotSet'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppScreenshotResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppScreenshotsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AppScreenshotsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Struct({
            attributes: Schema.optionalKey(
              Schema.Struct({
                sourceFileChecksum: Schema.optionalKey(Schema.String),
                uploaded: Schema.optionalKey(Schema.Boolean),
              }),
            ),
            id: Schema.String,
            type: Schema.Literal('appScreenshots'),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppScreenshotResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppStoreReviewAttachments: t.procedure
    .input(Schema.toStandardSchemaV1(AppStoreReviewAttachmentCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(AppStoreReviewAttachmentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreReviewAttachmentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[appStoreReviewAttachments]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          include: Schema.optionalKey(Schema.Array(Schema.Literal('appStoreReviewDetail'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppStoreReviewAttachmentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppStoreReviewAttachmentsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AppStoreReviewAttachmentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Struct({
            attributes: Schema.optionalKey(
              Schema.Struct({
                sourceFileChecksum: Schema.optionalKey(Schema.String),
                uploaded: Schema.optionalKey(Schema.Boolean),
              }),
            ),
            id: Schema.String,
            type: Schema.Literal('appStoreReviewAttachments'),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppStoreReviewAttachmentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppStoreReviewDetails: t.procedure
    .input(Schema.toStandardSchemaV1(AppStoreReviewDetailCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(AppStoreReviewDetailResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreReviewDetailsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[appStoreReviewDetails]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          include: Schema.optionalKey(
            Schema.Array(Schema.Literals(['appStoreReviewAttachments', 'appStoreVersion'])),
          ),
          'fields[appStoreReviewAttachments]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'limit[appStoreReviewAttachments]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppStoreReviewDetailResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AppStoreReviewDetailsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Struct({
            attributes: Schema.optionalKey(
              Schema.Struct({
                contactEmail: Schema.optionalKey(Schema.String),
                contactFirstName: Schema.optionalKey(Schema.String),
                contactLastName: Schema.optionalKey(Schema.String),
                contactPhone: Schema.optionalKey(Schema.String),
                demoAccountName: Schema.optionalKey(Schema.String),
                demoAccountPassword: Schema.optionalKey(Schema.String),
                demoAccountRequired: Schema.optionalKey(Schema.Boolean),
                notes: Schema.optionalKey(Schema.String),
              }),
            ),
            id: Schema.String,
            type: Schema.Literal('appStoreReviewDetails'),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppStoreReviewDetailResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreReviewDetailsIdAppStoreReviewAttachments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[appStoreReviewDetails]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[appStoreReviewAttachments]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(Schema.Array(Schema.Literal('appStoreReviewDetail'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppStoreReviewAttachmentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppStoreVersionLocalizations: t.procedure
    .input(Schema.toStandardSchemaV1(AppStoreVersionLocalizationCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(AppStoreVersionLocalizationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionLocalizationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[appStoreVersionLocalizations]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          include: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['appPreviewSets', 'appScreenshotSets', 'appStoreVersion']),
            ),
          ),
          'fields[appScreenshotSets]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'appScreenshots',
                'appStoreVersionLocalization',
                'screenshotDisplayType',
              ]),
            ),
          ),
          'fields[appPreviewSets]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['appPreviews', 'appStoreVersionLocalization', 'previewType']),
            ),
          ),
          'limit[appPreviewSets]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[appScreenshotSets]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppStoreVersionLocalizationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppStoreVersionLocalizationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AppStoreVersionLocalizationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Struct({
            attributes: Schema.optionalKey(
              Schema.Struct({
                description: Schema.optionalKey(Schema.String),
                keywords: Schema.optionalKey(Schema.String),
                marketingUrl: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                promotionalText: Schema.optionalKey(Schema.String),
                supportUrl: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
                whatsNew: Schema.optionalKey(Schema.String),
              }),
            ),
            id: Schema.String,
            type: Schema.Literal('appStoreVersionLocalizations'),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppStoreVersionLocalizationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionLocalizationsIdAppPreviewSets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'filter[previewType]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[appStoreVersionLocalizations]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[appPreviews]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[appPreviewSets]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['appPreviews', 'appStoreVersionLocalization', 'previewType']),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(
            Schema.Array(Schema.Literals(['appPreviews', 'appStoreVersionLocalization'])),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppPreviewSetsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionLocalizationsIdAppScreenshotSets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'filter[screenshotDisplayType]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[appStoreVersionLocalizations]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[appScreenshotSets]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'appScreenshots',
                'appStoreVersionLocalization',
                'screenshotDisplayType',
              ]),
            ),
          ),
          'fields[appScreenshots]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(
            Schema.Array(Schema.Literals(['appScreenshots', 'appStoreVersionLocalization'])),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppScreenshotSetsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppStoreVersionPhasedReleases: t.procedure
    .input(Schema.toStandardSchemaV1(AppStoreVersionPhasedReleaseCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(AppStoreVersionPhasedReleaseResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppStoreVersionPhasedReleasesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AppStoreVersionPhasedReleasesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Struct({
            attributes: Schema.optionalKey(
              Schema.Struct({ phasedReleaseState: Schema.optionalKey(PhasedReleaseStateSchema) }),
            ),
            id: Schema.String,
            type: Schema.Literal('appStoreVersionPhasedReleases'),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppStoreVersionPhasedReleaseResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppStoreVersionSubmissions: t.procedure
    .input(Schema.toStandardSchemaV1(AppStoreVersionSubmissionCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(AppStoreVersionSubmissionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppStoreVersionSubmissionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppStoreVersions: t.procedure
    .input(Schema.toStandardSchemaV1(AppStoreVersionCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(AppStoreVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[appStoreVersions]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          include: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[appStoreVersionLocalizations]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[idfaDeclarations]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'appStoreVersion',
                'attributesActionWithPreviousAd',
                'attributesAppInstallationToPreviousAd',
                'honorsLimitedAdTracking',
                'servesAds',
              ]),
            ),
          ),
          'fields[routingAppCoverages]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[appStoreVersionPhasedReleases]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'appStoreVersion',
                'currentDayNumber',
                'phasedReleaseState',
                'startDate',
                'totalPauseDuration',
              ]),
            ),
          ),
          'fields[ageRatingDeclarations]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[appStoreReviewDetails]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[builds]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[appStoreVersionSubmissions]': Schema.optionalKey(
            Schema.Array(Schema.Literal('appStoreVersion')),
          ),
          'limit[appStoreVersionLocalizations]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppStoreVersionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppStoreVersionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AppStoreVersionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Struct({
            attributes: Schema.optionalKey(
              Schema.Struct({
                copyright: Schema.optionalKey(Schema.String),
                downloadable: Schema.optionalKey(Schema.Boolean),
                earliestReleaseDate: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                releaseType: Schema.optionalKey(
                  Schema.Literals(['MANUAL', 'AFTER_APPROVAL', 'SCHEDULED']),
                ),
                usesIdfa: Schema.optionalKey(Schema.Boolean),
                versionString: Schema.optionalKey(Schema.String),
              }),
            ),
            id: Schema.String,
            relationships: Schema.optionalKey(
              Schema.Struct({
                build: Schema.optionalKey(
                  Schema.Struct({
                    data: Schema.optionalKey(
                      Schema.Struct({ id: Schema.String, type: Schema.Literal('builds') }),
                    ),
                  }),
                ),
              }),
            ),
            type: Schema.Literal('appStoreVersions'),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppStoreVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionsIdAgeRatingDeclaration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[ageRatingDeclarations]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
    )
    .output(Schema.toStandardSchemaV1(AgeRatingDeclarationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionsIdAppStoreReviewDetail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[appStoreReviewDetails]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[appStoreVersions]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[appStoreReviewAttachments]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          include: Schema.optionalKey(
            Schema.Array(Schema.Literals(['appStoreReviewAttachments', 'appStoreVersion'])),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppStoreReviewDetailResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionsIdAppStoreVersionLocalizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[appStoreVersionLocalizations]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppStoreVersionLocalizationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionsIdAppStoreVersionPhasedRelease: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[appStoreVersionPhasedReleases]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
    )
    .output(Schema.toStandardSchemaV1(AppStoreVersionPhasedReleaseResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionsIdAppStoreVersionSubmission: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[appStoreVersions]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[appStoreVersionSubmissions]': Schema.optionalKey(
            Schema.Array(Schema.Literal('appStoreVersion')),
          ),
          include: Schema.optionalKey(Schema.Array(Schema.Literal('appStoreVersion'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppStoreVersionSubmissionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionsIdBuild: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[builds]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
    )
    .output(Schema.toStandardSchemaV1(BuildResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionsIdIdfaDeclaration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[idfaDeclarations]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
    )
    .output(Schema.toStandardSchemaV1(IdfaDeclarationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionsIdRelationshipsBuild: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AppStoreVersionBuildLinkageResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AppStoreVersionsIdRelationshipsBuild: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Struct({ id: Schema.String, type: Schema.Literal('builds') }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppStoreVersionsIdRoutingAppCoverage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[routingAppCoverages]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
    )
    .output(Schema.toStandardSchemaV1(RoutingAppCoverageResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Apps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[appStoreVersions.appStoreState]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'filter[appStoreVersions.platform]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['IOS', 'MAC_OS', 'TV_OS'])),
          ),
          'filter[bundleId]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[name]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[sku]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[appStoreVersions]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[id]': Schema.optionalKey(Schema.Array(Schema.String)),
          'exists[gameCenterEnabledVersions]': Schema.optionalKey(Schema.Array(Schema.String)),
          sort: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['bundleId', '-bundleId', 'name', '-name', 'sku', '-sku']),
            ),
          ),
          'fields[apps]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[betaGroups]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[perfPowerMetrics]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['deviceType', 'metricType', 'platform'])),
          ),
          'fields[appInfos]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[appPreOrders]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['app', 'appReleaseDate', 'preOrderAvailableDate'])),
          ),
          'fields[preReleaseVersions]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['app', 'builds', 'platform', 'version'])),
          ),
          'fields[appPrices]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['app', 'priceTier'])),
          ),
          'fields[inAppPurchases]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['apps', 'inAppPurchaseType', 'productId', 'referenceName', 'state']),
            ),
          ),
          'fields[betaAppReviewDetails]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[territories]': Schema.optionalKey(Schema.Array(Schema.Literal('currency'))),
          'fields[gameCenterEnabledVersions]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'app',
                'compatibleVersions',
                'iconAsset',
                'platform',
                'versionString',
              ]),
            ),
          ),
          'fields[appStoreVersions]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[builds]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[betaAppLocalizations]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[betaLicenseAgreements]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['agreementText', 'app'])),
          ),
          'fields[endUserLicenseAgreements]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['agreementText', 'app', 'territories'])),
          ),
          'limit[appInfos]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[appStoreVersions]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[availableTerritories]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[betaAppLocalizations]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[betaGroups]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[builds]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[gameCenterEnabledVersions]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[inAppPurchases]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[preReleaseVersions]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[prices]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[apps]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          include: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[betaGroups]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[perfPowerMetrics]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['deviceType', 'metricType', 'platform'])),
          ),
          'fields[appInfos]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[appPreOrders]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['app', 'appReleaseDate', 'preOrderAvailableDate'])),
          ),
          'fields[preReleaseVersions]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['app', 'builds', 'platform', 'version'])),
          ),
          'fields[appPrices]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['app', 'priceTier'])),
          ),
          'fields[inAppPurchases]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['apps', 'inAppPurchaseType', 'productId', 'referenceName', 'state']),
            ),
          ),
          'fields[betaAppReviewDetails]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[territories]': Schema.optionalKey(Schema.Array(Schema.Literal('currency'))),
          'fields[gameCenterEnabledVersions]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'app',
                'compatibleVersions',
                'iconAsset',
                'platform',
                'versionString',
              ]),
            ),
          ),
          'fields[appStoreVersions]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[builds]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[betaAppLocalizations]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[betaLicenseAgreements]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['agreementText', 'app'])),
          ),
          'fields[endUserLicenseAgreements]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['agreementText', 'app', 'territories'])),
          ),
          'limit[appInfos]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[appStoreVersions]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[availableTerritories]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[betaAppLocalizations]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[betaGroups]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[builds]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[gameCenterEnabledVersions]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[inAppPurchases]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[preReleaseVersions]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[prices]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AppsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Struct({
            attributes: Schema.optionalKey(
              Schema.Struct({
                availableInNewTerritories: Schema.optionalKey(Schema.Boolean),
                bundleId: Schema.optionalKey(Schema.String),
                contentRightsDeclaration: Schema.optionalKey(
                  Schema.Literals(['DOES_NOT_USE_THIRD_PARTY_CONTENT', 'USES_THIRD_PARTY_CONTENT']),
                ),
                primaryLocale: Schema.optionalKey(Schema.String),
              }),
            ),
            id: Schema.String,
            relationships: Schema.optionalKey(
              Schema.Struct({
                availableTerritories: Schema.optionalKey(
                  Schema.Struct({
                    data: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({ id: Schema.String, type: Schema.Literal('territories') }),
                      ),
                    ),
                  }),
                ),
                prices: Schema.optionalKey(
                  Schema.Struct({
                    data: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({ id: Schema.String, type: Schema.Literal('appPrices') }),
                      ),
                    ),
                  }),
                ),
              }),
            ),
            type: Schema.Literal('apps'),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdAppInfos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[ageRatingDeclarations]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[appInfos]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[appCategories]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['parent', 'platforms', 'subcategories'])),
          ),
          'fields[appInfoLocalizations]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'appInfo',
                'locale',
                'name',
                'privacyPolicyText',
                'privacyPolicyUrl',
                'subtitle',
              ]),
            ),
          ),
          'fields[apps]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
    )
    .output(Schema.toStandardSchemaV1(AppInfosResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdAppStoreVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'filter[appStoreState]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'filter[platform]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['IOS', 'MAC_OS', 'TV_OS'])),
          ),
          'filter[versionString]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[id]': Schema.optionalKey(Schema.Array(Schema.String)),
          'fields[idfaDeclarations]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'appStoreVersion',
                'attributesActionWithPreviousAd',
                'attributesAppInstallationToPreviousAd',
                'honorsLimitedAdTracking',
                'servesAds',
              ]),
            ),
          ),
          'fields[appStoreVersionLocalizations]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[routingAppCoverages]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[appStoreVersionPhasedReleases]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'appStoreVersion',
                'currentDayNumber',
                'phasedReleaseState',
                'startDate',
                'totalPauseDuration',
              ]),
            ),
          ),
          'fields[ageRatingDeclarations]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[appStoreReviewDetails]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[appStoreVersions]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[builds]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[appStoreVersionSubmissions]': Schema.optionalKey(
            Schema.Array(Schema.Literal('appStoreVersion')),
          ),
          'fields[apps]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
    )
    .output(Schema.toStandardSchemaV1(AppStoreVersionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdAvailableTerritories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[territories]': Schema.optionalKey(Schema.Array(Schema.Literal('currency'))),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TerritoriesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdBetaAppLocalizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[betaAppLocalizations]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BetaAppLocalizationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdBetaAppReviewDetail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[betaAppReviewDetails]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
    )
    .output(Schema.toStandardSchemaV1(BetaAppReviewDetailResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdBetaGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[betaGroups]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BetaGroupsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdBetaLicenseAgreement: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[betaLicenseAgreements]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['agreementText', 'app'])),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BetaLicenseAgreementResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdBuilds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[builds]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BuildsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdEndUserLicenseAgreement: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[endUserLicenseAgreements]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['agreementText', 'app', 'territories'])),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndUserLicenseAgreementResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdGameCenterEnabledVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'filter[platform]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['IOS', 'MAC_OS', 'TV_OS'])),
          ),
          'filter[versionString]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[id]': Schema.optionalKey(Schema.Array(Schema.String)),
          sort: Schema.optionalKey(
            Schema.Array(Schema.Literals(['versionString', '-versionString'])),
          ),
          'fields[gameCenterEnabledVersions]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'app',
                'compatibleVersions',
                'iconAsset',
                'platform',
                'versionString',
              ]),
            ),
          ),
          'fields[apps]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(Schema.Array(Schema.Literals(['app', 'compatibleVersions']))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GameCenterEnabledVersionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdInAppPurchases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'filter[inAppPurchaseType]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'AUTOMATICALLY_RENEWABLE_SUBSCRIPTION',
                'NON_CONSUMABLE',
                'CONSUMABLE',
                'NON_RENEWING_SUBSCRIPTION',
                'FREE_SUBSCRIPTION',
              ]),
            ),
          ),
          'filter[canBeSubmitted]': Schema.optionalKey(Schema.Array(Schema.String)),
          sort: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'inAppPurchaseType',
                '-inAppPurchaseType',
                'productId',
                '-productId',
                'referenceName',
                '-referenceName',
              ]),
            ),
          ),
          'fields[inAppPurchases]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['apps', 'inAppPurchaseType', 'productId', 'referenceName', 'state']),
            ),
          ),
          'fields[apps]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(Schema.Array(Schema.Literal('apps'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InAppPurchasesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdPerfPowerMetrics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'filter[deviceType]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[metricType]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'filter[platform]': Schema.optionalKey(Schema.Array(Schema.Literal('IOS'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PerfPowerMetricsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdPreOrder: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[appPreOrders]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['app', 'appReleaseDate', 'preOrderAvailableDate'])),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppPreOrderResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdPreReleaseVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[preReleaseVersions]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['app', 'builds', 'platform', 'version'])),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PreReleaseVersionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsIdPrices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[appPrices]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['app', 'priceTier'])),
          ),
          'fields[appPriceTiers]': Schema.optionalKey(Schema.Array(Schema.Literal('pricePoints'))),
          'fields[apps]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(Schema.Array(Schema.Literals(['app', 'priceTier']))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppPricesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppsIdRelationshipsBetaTesters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Array(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('betaTesters') }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaAppLocalizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[locale]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[app]': Schema.optionalKey(Schema.Array(Schema.String)),
          'fields[betaAppLocalizations]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(Schema.Array(Schema.Literal('app'))),
          'fields[apps]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
    )
    .output(Schema.toStandardSchemaV1(BetaAppLocalizationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BetaAppLocalizations: t.procedure
    .input(Schema.toStandardSchemaV1(BetaAppLocalizationCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(BetaAppLocalizationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaAppLocalizationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[betaAppLocalizations]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          include: Schema.optionalKey(Schema.Array(Schema.Literal('app'))),
          'fields[apps]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
    )
    .output(Schema.toStandardSchemaV1(BetaAppLocalizationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BetaAppLocalizationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1BetaAppLocalizationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Struct({
            attributes: Schema.optionalKey(
              Schema.Struct({
                description: Schema.optionalKey(Schema.String),
                feedbackEmail: Schema.optionalKey(Schema.String),
                marketingUrl: Schema.optionalKey(Schema.String),
                privacyPolicyUrl: Schema.optionalKey(Schema.String),
                tvOsPrivacyPolicy: Schema.optionalKey(Schema.String),
              }),
            ),
            id: Schema.String,
            type: Schema.Literal('betaAppLocalizations'),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BetaAppLocalizationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaAppLocalizationsIdApp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[apps]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
    )
    .output(Schema.toStandardSchemaV1(AppResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaAppReviewDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[app]': Schema.Array(Schema.String),
          'fields[betaAppReviewDetails]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(Schema.Array(Schema.Literal('app'))),
          'fields[apps]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
    )
    .output(Schema.toStandardSchemaV1(BetaAppReviewDetailsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaAppReviewDetailsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[betaAppReviewDetails]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          include: Schema.optionalKey(Schema.Array(Schema.Literal('app'))),
          'fields[apps]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
    )
    .output(Schema.toStandardSchemaV1(BetaAppReviewDetailResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1BetaAppReviewDetailsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Struct({
            attributes: Schema.optionalKey(
              Schema.Struct({
                contactEmail: Schema.optionalKey(Schema.String),
                contactFirstName: Schema.optionalKey(Schema.String),
                contactLastName: Schema.optionalKey(Schema.String),
                contactPhone: Schema.optionalKey(Schema.String),
                demoAccountName: Schema.optionalKey(Schema.String),
                demoAccountPassword: Schema.optionalKey(Schema.String),
                demoAccountRequired: Schema.optionalKey(Schema.Boolean),
                notes: Schema.optionalKey(Schema.String),
              }),
            ),
            id: Schema.String,
            type: Schema.Literal('betaAppReviewDetails'),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BetaAppReviewDetailResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaAppReviewDetailsIdApp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[apps]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
    )
    .output(Schema.toStandardSchemaV1(AppResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaAppReviewSubmissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[betaReviewState]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['WAITING_FOR_REVIEW', 'IN_REVIEW', 'REJECTED', 'APPROVED']),
            ),
          ),
          'filter[build]': Schema.Array(Schema.String),
          'fields[betaAppReviewSubmissions]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['betaReviewState', 'build'])),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(Schema.Array(Schema.Literal('build'))),
          'fields[builds]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
    )
    .output(Schema.toStandardSchemaV1(BetaAppReviewSubmissionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BetaAppReviewSubmissions: t.procedure
    .input(Schema.toStandardSchemaV1(BetaAppReviewSubmissionCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(BetaAppReviewSubmissionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaAppReviewSubmissionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[betaAppReviewSubmissions]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['betaReviewState', 'build'])),
          ),
          include: Schema.optionalKey(Schema.Array(Schema.Literal('build'))),
          'fields[builds]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
    )
    .output(Schema.toStandardSchemaV1(BetaAppReviewSubmissionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaAppReviewSubmissionsIdBuild: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[builds]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
    )
    .output(Schema.toStandardSchemaV1(BuildResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaBuildLocalizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[locale]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[build]': Schema.optionalKey(Schema.Array(Schema.String)),
          'fields[betaBuildLocalizations]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['build', 'locale', 'whatsNew'])),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(Schema.Array(Schema.Literal('build'))),
          'fields[builds]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
    )
    .output(Schema.toStandardSchemaV1(BetaBuildLocalizationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BetaBuildLocalizations: t.procedure
    .input(Schema.toStandardSchemaV1(BetaBuildLocalizationCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(BetaBuildLocalizationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaBuildLocalizationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[betaBuildLocalizations]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['build', 'locale', 'whatsNew'])),
          ),
          include: Schema.optionalKey(Schema.Array(Schema.Literal('build'))),
          'fields[builds]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
    )
    .output(Schema.toStandardSchemaV1(BetaBuildLocalizationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BetaBuildLocalizationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1BetaBuildLocalizationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Struct({
            attributes: Schema.optionalKey(
              Schema.Struct({ whatsNew: Schema.optionalKey(Schema.String) }),
            ),
            id: Schema.String,
            type: Schema.Literal('betaBuildLocalizations'),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BetaBuildLocalizationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaBuildLocalizationsIdBuild: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[builds]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
    )
    .output(Schema.toStandardSchemaV1(BuildResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[isInternalGroup]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[name]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[publicLink]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[publicLinkEnabled]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[publicLinkLimitEnabled]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[app]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[builds]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[id]': Schema.optionalKey(Schema.Array(Schema.String)),
          sort: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[betaGroups]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(
            Schema.Array(Schema.Literals(['app', 'betaTesters', 'builds'])),
          ),
          'fields[builds]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[betaTesters]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[apps]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'limit[betaTesters]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[builds]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(1000)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BetaGroupsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BetaGroups: t.procedure
    .input(Schema.toStandardSchemaV1(BetaGroupCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(BetaGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaGroupsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[betaGroups]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          include: Schema.optionalKey(
            Schema.Array(Schema.Literals(['app', 'betaTesters', 'builds'])),
          ),
          'fields[builds]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[betaTesters]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[apps]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'limit[betaTesters]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[builds]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(1000)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BetaGroupResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BetaGroupsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1BetaGroupsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Struct({
            attributes: Schema.optionalKey(
              Schema.Struct({
                feedbackEnabled: Schema.optionalKey(Schema.Boolean),
                name: Schema.optionalKey(Schema.String),
                publicLinkEnabled: Schema.optionalKey(Schema.Boolean),
                publicLinkLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                publicLinkLimitEnabled: Schema.optionalKey(Schema.Boolean),
              }),
            ),
            id: Schema.String,
            type: Schema.Literal('betaGroups'),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BetaGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaGroupsIdApp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[apps]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
    )
    .output(Schema.toStandardSchemaV1(AppResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaGroupsIdBetaTesters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[betaTesters]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BetaTestersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaGroupsIdBuilds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[builds]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BuildsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaGroupsIdRelationshipsBetaTesters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BetaGroupBetaTestersLinkagesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BetaGroupsIdRelationshipsBetaTesters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Array(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('betaTesters') }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BetaGroupsIdRelationshipsBetaTesters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Array(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('betaTesters') }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaGroupsIdRelationshipsBuilds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BetaGroupBuildsLinkagesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BetaGroupsIdRelationshipsBuilds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('builds') })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BetaGroupsIdRelationshipsBuilds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('builds') })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaLicenseAgreements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[app]': Schema.optionalKey(Schema.Array(Schema.String)),
          'fields[betaLicenseAgreements]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['agreementText', 'app'])),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(Schema.Array(Schema.Literal('app'))),
          'fields[apps]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
    )
    .output(Schema.toStandardSchemaV1(BetaLicenseAgreementsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaLicenseAgreementsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[betaLicenseAgreements]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['agreementText', 'app'])),
          ),
          include: Schema.optionalKey(Schema.Array(Schema.Literal('app'))),
          'fields[apps]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
    )
    .output(Schema.toStandardSchemaV1(BetaLicenseAgreementResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1BetaLicenseAgreementsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Struct({
            attributes: Schema.optionalKey(
              Schema.Struct({ agreementText: Schema.optionalKey(Schema.String) }),
            ),
            id: Schema.String,
            type: Schema.Literal('betaLicenseAgreements'),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BetaLicenseAgreementResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaLicenseAgreementsIdApp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[apps]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
    )
    .output(Schema.toStandardSchemaV1(AppResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BetaTesterInvitations: t.procedure
    .input(Schema.toStandardSchemaV1(BetaTesterInvitationCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(BetaTesterInvitationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaTesters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[email]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[firstName]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[inviteType]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['EMAIL', 'PUBLIC_LINK'])),
          ),
          'filter[lastName]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[apps]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[betaGroups]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[builds]': Schema.optionalKey(Schema.Array(Schema.String)),
          sort: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[betaTesters]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(
            Schema.Array(Schema.Literals(['apps', 'betaGroups', 'builds'])),
          ),
          'fields[betaGroups]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[builds]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[apps]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'limit[apps]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[betaGroups]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[builds]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BetaTestersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BetaTesters: t.procedure
    .input(Schema.toStandardSchemaV1(BetaTesterCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(BetaTesterResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaTestersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[betaTesters]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          include: Schema.optionalKey(
            Schema.Array(Schema.Literals(['apps', 'betaGroups', 'builds'])),
          ),
          'fields[betaGroups]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[builds]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[apps]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'limit[apps]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[betaGroups]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[builds]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BetaTesterResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BetaTestersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaTestersIdApps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[apps]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaTestersIdBetaGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[betaGroups]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BetaGroupsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaTestersIdBuilds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[builds]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BuildsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaTestersIdRelationshipsApps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BetaTesterAppsLinkagesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BetaTestersIdRelationshipsApps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('apps') })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaTestersIdRelationshipsBetaGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BetaTesterBetaGroupsLinkagesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BetaTestersIdRelationshipsBetaGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Array(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('betaGroups') }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BetaTestersIdRelationshipsBetaGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Array(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('betaGroups') }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BetaTestersIdRelationshipsBuilds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BetaTesterBuildsLinkagesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BetaTestersIdRelationshipsBuilds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('builds') })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BetaTestersIdRelationshipsBuilds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('builds') })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildBetaDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[build]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[id]': Schema.optionalKey(Schema.Array(Schema.String)),
          'fields[buildBetaDetails]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'autoNotifyEnabled',
                'build',
                'externalBuildState',
                'internalBuildState',
              ]),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(Schema.Array(Schema.Literal('build'))),
          'fields[builds]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
    )
    .output(Schema.toStandardSchemaV1(BuildBetaDetailsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildBetaDetailsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[buildBetaDetails]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'autoNotifyEnabled',
                'build',
                'externalBuildState',
                'internalBuildState',
              ]),
            ),
          ),
          include: Schema.optionalKey(Schema.Array(Schema.Literal('build'))),
          'fields[builds]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
    )
    .output(Schema.toStandardSchemaV1(BuildBetaDetailResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1BuildBetaDetailsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Struct({
            attributes: Schema.optionalKey(
              Schema.Struct({ autoNotifyEnabled: Schema.optionalKey(Schema.Boolean) }),
            ),
            id: Schema.String,
            type: Schema.Literal('buildBetaDetails'),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BuildBetaDetailResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildBetaDetailsIdBuild: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[builds]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
    )
    .output(Schema.toStandardSchemaV1(BuildResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BuildBetaNotifications: t.procedure
    .input(Schema.toStandardSchemaV1(BuildBetaNotificationCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(BuildBetaNotificationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Builds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[betaAppReviewSubmission.betaReviewState]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['WAITING_FOR_REVIEW', 'IN_REVIEW', 'REJECTED', 'APPROVED']),
            ),
          ),
          'filter[expired]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[preReleaseVersion.platform]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['IOS', 'MAC_OS', 'TV_OS'])),
          ),
          'filter[preReleaseVersion.version]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[processingState]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['PROCESSING', 'FAILED', 'INVALID', 'VALID'])),
          ),
          'filter[usesNonExemptEncryption]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[version]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[app]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[appStoreVersion]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[betaGroups]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[preReleaseVersion]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[id]': Schema.optionalKey(Schema.Array(Schema.String)),
          sort: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'preReleaseVersion',
                '-preReleaseVersion',
                'uploadedDate',
                '-uploadedDate',
                'version',
                '-version',
              ]),
            ),
          ),
          'fields[builds]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[appEncryptionDeclarations]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[betaAppReviewSubmissions]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['betaReviewState', 'build'])),
          ),
          'fields[buildBetaDetails]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'autoNotifyEnabled',
                'build',
                'externalBuildState',
                'internalBuildState',
              ]),
            ),
          ),
          'fields[buildIcons]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['iconAsset', 'iconType'])),
          ),
          'fields[perfPowerMetrics]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['deviceType', 'metricType', 'platform'])),
          ),
          'fields[preReleaseVersions]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['app', 'builds', 'platform', 'version'])),
          ),
          'fields[appStoreVersions]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[diagnosticSignatures]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['diagnosticType', 'logs', 'signature', 'weight'])),
          ),
          'fields[betaTesters]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[betaBuildLocalizations]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['build', 'locale', 'whatsNew'])),
          ),
          'fields[apps]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'limit[betaBuildLocalizations]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[icons]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[individualTesters]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BuildsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[builds]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          include: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[appEncryptionDeclarations]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[betaAppReviewSubmissions]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['betaReviewState', 'build'])),
          ),
          'fields[buildBetaDetails]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'autoNotifyEnabled',
                'build',
                'externalBuildState',
                'internalBuildState',
              ]),
            ),
          ),
          'fields[buildIcons]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['iconAsset', 'iconType'])),
          ),
          'fields[perfPowerMetrics]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['deviceType', 'metricType', 'platform'])),
          ),
          'fields[preReleaseVersions]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['app', 'builds', 'platform', 'version'])),
          ),
          'fields[appStoreVersions]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[diagnosticSignatures]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['diagnosticType', 'logs', 'signature', 'weight'])),
          ),
          'fields[betaTesters]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[betaBuildLocalizations]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['build', 'locale', 'whatsNew'])),
          ),
          'fields[apps]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'limit[betaBuildLocalizations]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[icons]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[individualTesters]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BuildResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1BuildsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Struct({
            attributes: Schema.optionalKey(
              Schema.Struct({
                expired: Schema.optionalKey(Schema.Boolean),
                usesNonExemptEncryption: Schema.optionalKey(Schema.Boolean),
              }),
            ),
            id: Schema.String,
            relationships: Schema.optionalKey(
              Schema.Struct({
                appEncryptionDeclaration: Schema.optionalKey(
                  Schema.Struct({
                    data: Schema.optionalKey(
                      Schema.Struct({
                        id: Schema.String,
                        type: Schema.Literal('appEncryptionDeclarations'),
                      }),
                    ),
                  }),
                ),
              }),
            ),
            type: Schema.Literal('builds'),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BuildResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdApp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[apps]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
    )
    .output(Schema.toStandardSchemaV1(AppResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdAppEncryptionDeclaration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[appEncryptionDeclarations]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
    )
    .output(Schema.toStandardSchemaV1(AppEncryptionDeclarationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdAppStoreVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[appStoreVersions]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
    )
    .output(Schema.toStandardSchemaV1(AppStoreVersionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdBetaAppReviewSubmission: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[betaAppReviewSubmissions]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['betaReviewState', 'build'])),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BetaAppReviewSubmissionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdBetaBuildLocalizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[betaBuildLocalizations]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['build', 'locale', 'whatsNew'])),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BetaBuildLocalizationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdBuildBetaDetail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[buildBetaDetails]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'autoNotifyEnabled',
                'build',
                'externalBuildState',
                'internalBuildState',
              ]),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BuildBetaDetailResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdDiagnosticSignatures: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'filter[diagnosticType]': Schema.optionalKey(Schema.Array(Schema.Literal('DISK_WRITES'))),
          'fields[diagnosticSignatures]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['diagnosticType', 'logs', 'signature', 'weight'])),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DiagnosticSignaturesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdIcons: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[buildIcons]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['iconAsset', 'iconType'])),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BuildIconsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdIndividualTesters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[betaTesters]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BetaTestersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdPerfPowerMetrics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'filter[deviceType]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[metricType]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'filter[platform]': Schema.optionalKey(Schema.Array(Schema.Literal('IOS'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PerfPowerMetricsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdPreReleaseVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[preReleaseVersions]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['app', 'builds', 'platform', 'version'])),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PrereleaseVersionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdRelationshipsAppEncryptionDeclaration: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(BuildAppEncryptionDeclarationLinkageResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1BuildsIdRelationshipsAppEncryptionDeclaration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Struct({
            id: Schema.String,
            type: Schema.Literal('appEncryptionDeclarations'),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BuildsIdRelationshipsBetaGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Array(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('betaGroups') }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BuildsIdRelationshipsBetaGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Array(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('betaGroups') }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BuildsIdRelationshipsIndividualTesters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BuildIndividualTestersLinkagesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BuildsIdRelationshipsIndividualTesters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Array(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('betaTesters') }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BuildsIdRelationshipsIndividualTesters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Array(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('betaTesters') }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BundleIdCapabilities: t.procedure
    .input(Schema.toStandardSchemaV1(BundleIdCapabilityCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(BundleIdCapabilityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BundleIdCapabilitiesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1BundleIdCapabilitiesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Struct({
            attributes: Schema.optionalKey(
              Schema.Struct({
                capabilityType: Schema.optionalKey(CapabilityTypeSchema),
                settings: Schema.optionalKey(Schema.Array(CapabilitySettingSchema)),
              }),
            ),
            id: Schema.String,
            type: Schema.Literal('bundleIdCapabilities'),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BundleIdCapabilityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BundleIds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[identifier]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[name]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[platform]': Schema.optionalKey(Schema.Array(Schema.Literals(['IOS', 'MAC_OS']))),
          'filter[seedId]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[id]': Schema.optionalKey(Schema.Array(Schema.String)),
          sort: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[bundleIds]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(
            Schema.Array(Schema.Literals(['app', 'bundleIdCapabilities', 'profiles'])),
          ),
          'fields[bundleIdCapabilities]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['bundleId', 'capabilityType', 'settings'])),
          ),
          'fields[profiles]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[apps]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'limit[bundleIdCapabilities]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[profiles]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BundleIdsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BundleIds: t.procedure
    .input(Schema.toStandardSchemaV1(BundleIdCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(BundleIdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BundleIdsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[bundleIds]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          include: Schema.optionalKey(
            Schema.Array(Schema.Literals(['app', 'bundleIdCapabilities', 'profiles'])),
          ),
          'fields[bundleIdCapabilities]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['bundleId', 'capabilityType', 'settings'])),
          ),
          'fields[profiles]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[apps]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'limit[bundleIdCapabilities]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[profiles]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BundleIdResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BundleIdsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1BundleIdsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Struct({
            attributes: Schema.optionalKey(
              Schema.Struct({ name: Schema.optionalKey(Schema.String) }),
            ),
            id: Schema.String,
            type: Schema.Literal('bundleIds'),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BundleIdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BundleIdsIdApp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[apps]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
    )
    .output(Schema.toStandardSchemaV1(AppResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BundleIdsIdBundleIdCapabilities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[bundleIdCapabilities]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['bundleId', 'capabilityType', 'settings'])),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BundleIdCapabilitiesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BundleIdsIdProfiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[profiles]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProfilesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Certificates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[certificateType]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'filter[displayName]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[serialNumber]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[id]': Schema.optionalKey(Schema.Array(Schema.String)),
          sort: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[certificates]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CertificatesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Certificates: t.procedure
    .input(Schema.toStandardSchemaV1(CertificateCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(CertificateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CertificatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[certificates]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
    )
    .output(Schema.toStandardSchemaV1(CertificateResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CertificatesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Devices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[name]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[platform]': Schema.optionalKey(Schema.Array(Schema.Literals(['IOS', 'MAC_OS']))),
          'filter[status]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['ENABLED', 'DISABLED'])),
          ),
          'filter[udid]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[id]': Schema.optionalKey(Schema.Array(Schema.String)),
          sort: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[devices]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DevicesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Devices: t.procedure
    .input(Schema.toStandardSchemaV1(DeviceCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(DeviceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DevicesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[devices]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
    )
    .output(Schema.toStandardSchemaV1(DeviceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1DevicesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Struct({
            attributes: Schema.optionalKey(
              Schema.Struct({
                name: Schema.optionalKey(Schema.String),
                status: Schema.optionalKey(Schema.Literals(['ENABLED', 'DISABLED'])),
              }),
            ),
            id: Schema.String,
            type: Schema.Literal('devices'),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeviceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DiagnosticSignaturesIdLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DiagnosticLogsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EndUserLicenseAgreements: t.procedure
    .input(Schema.toStandardSchemaV1(EndUserLicenseAgreementCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(EndUserLicenseAgreementResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EndUserLicenseAgreementsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[endUserLicenseAgreements]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['agreementText', 'app', 'territories'])),
          ),
          include: Schema.optionalKey(Schema.Array(Schema.Literals(['app', 'territories']))),
          'fields[territories]': Schema.optionalKey(Schema.Array(Schema.Literal('currency'))),
          'limit[territories]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndUserLicenseAgreementResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1EndUserLicenseAgreementsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1EndUserLicenseAgreementsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Struct({
            attributes: Schema.optionalKey(
              Schema.Struct({ agreementText: Schema.optionalKey(Schema.String) }),
            ),
            id: Schema.String,
            relationships: Schema.optionalKey(
              Schema.Struct({
                territories: Schema.optionalKey(
                  Schema.Struct({
                    data: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({ id: Schema.String, type: Schema.Literal('territories') }),
                      ),
                    ),
                  }),
                ),
              }),
            ),
            type: Schema.Literal('endUserLicenseAgreements'),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndUserLicenseAgreementResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EndUserLicenseAgreementsIdTerritories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[territories]': Schema.optionalKey(Schema.Array(Schema.Literal('currency'))),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TerritoriesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FinanceReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[regionCode]': Schema.Array(Schema.String),
          'filter[reportDate]': Schema.Array(Schema.String),
          'filter[reportType]': Schema.Array(Schema.Literals(['FINANCIAL', 'FINANCE_DETAIL'])),
          'filter[vendorNumber]': Schema.Array(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GameCenterEnabledVersionsIdCompatibleVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'filter[platform]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['IOS', 'MAC_OS', 'TV_OS'])),
          ),
          'filter[versionString]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[app]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[id]': Schema.optionalKey(Schema.Array(Schema.String)),
          sort: Schema.optionalKey(
            Schema.Array(Schema.Literals(['versionString', '-versionString'])),
          ),
          'fields[gameCenterEnabledVersions]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'app',
                'compatibleVersions',
                'iconAsset',
                'platform',
                'versionString',
              ]),
            ),
          ),
          'fields[apps]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(Schema.Array(Schema.Literals(['app', 'compatibleVersions']))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GameCenterEnabledVersionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(GameCenterEnabledVersionCompatibleVersionsLinkagesResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Array(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('gameCenterEnabledVersions') }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Array(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('gameCenterEnabledVersions') }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Array(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('gameCenterEnabledVersions') }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IdfaDeclarations: t.procedure
    .input(Schema.toStandardSchemaV1(IdfaDeclarationCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(IdfaDeclarationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1IdfaDeclarationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1IdfaDeclarationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Struct({
            attributes: Schema.optionalKey(
              Schema.Struct({
                attributesActionWithPreviousAd: Schema.optionalKey(Schema.Boolean),
                attributesAppInstallationToPreviousAd: Schema.optionalKey(Schema.Boolean),
                honorsLimitedAdTracking: Schema.optionalKey(Schema.Boolean),
                servesAds: Schema.optionalKey(Schema.Boolean),
              }),
            ),
            id: Schema.String,
            type: Schema.Literal('idfaDeclarations'),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IdfaDeclarationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InAppPurchasesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[inAppPurchases]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['apps', 'inAppPurchaseType', 'productId', 'referenceName', 'state']),
            ),
          ),
          include: Schema.optionalKey(Schema.Array(Schema.Literal('apps'))),
          'limit[apps]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InAppPurchaseResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PreReleaseVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[builds.expired]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[builds.processingState]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['PROCESSING', 'FAILED', 'INVALID', 'VALID'])),
          ),
          'filter[platform]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['IOS', 'MAC_OS', 'TV_OS'])),
          ),
          'filter[version]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[app]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[builds]': Schema.optionalKey(Schema.Array(Schema.String)),
          sort: Schema.optionalKey(Schema.Array(Schema.Literals(['version', '-version']))),
          'fields[preReleaseVersions]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['app', 'builds', 'platform', 'version'])),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(Schema.Array(Schema.Literals(['app', 'builds']))),
          'fields[builds]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[apps]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'limit[builds]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PreReleaseVersionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PreReleaseVersionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[preReleaseVersions]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['app', 'builds', 'platform', 'version'])),
          ),
          include: Schema.optionalKey(Schema.Array(Schema.Literals(['app', 'builds']))),
          'fields[builds]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[apps]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'limit[builds]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PrereleaseVersionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PreReleaseVersionsIdApp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[apps]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
    )
    .output(Schema.toStandardSchemaV1(AppResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PreReleaseVersionsIdBuilds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[builds]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BuildsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Profiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[name]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[profileState]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['ACTIVE', 'INVALID'])),
          ),
          'filter[profileType]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'filter[id]': Schema.optionalKey(Schema.Array(Schema.String)),
          sort: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[profiles]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(
            Schema.Array(Schema.Literals(['bundleId', 'certificates', 'devices'])),
          ),
          'fields[certificates]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[devices]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[bundleIds]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'limit[certificates]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[devices]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProfilesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Profiles: t.procedure
    .input(Schema.toStandardSchemaV1(ProfileCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(ProfileResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProfilesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[profiles]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          include: Schema.optionalKey(
            Schema.Array(Schema.Literals(['bundleId', 'certificates', 'devices'])),
          ),
          'fields[certificates]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[devices]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'fields[bundleIds]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'limit[certificates]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[devices]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProfileResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProfilesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProfilesIdBundleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[bundleIds]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
    )
    .output(Schema.toStandardSchemaV1(BundleIdResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProfilesIdCertificates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[certificates]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CertificatesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProfilesIdDevices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[devices]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DevicesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RoutingAppCoverages: t.procedure
    .input(Schema.toStandardSchemaV1(RoutingAppCoverageCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(RoutingAppCoverageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RoutingAppCoveragesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[routingAppCoverages]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          include: Schema.optionalKey(Schema.Array(Schema.Literal('appStoreVersion'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RoutingAppCoverageResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RoutingAppCoveragesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1RoutingAppCoveragesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Struct({
            attributes: Schema.optionalKey(
              Schema.Struct({
                sourceFileChecksum: Schema.optionalKey(Schema.String),
                uploaded: Schema.optionalKey(Schema.Boolean),
              }),
            ),
            id: Schema.String,
            type: Schema.Literal('routingAppCoverages'),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RoutingAppCoverageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SalesReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[frequency]': Schema.Array(
            Schema.Literals(['DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY']),
          ),
          'filter[reportDate]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[reportSubType]': Schema.Array(Schema.Literals(['SUMMARY', 'DETAILED', 'OPT_IN'])),
          'filter[reportType]': Schema.Array(
            Schema.Literals([
              'SALES',
              'PRE_ORDER',
              'NEWSSTAND',
              'SUBSCRIPTION',
              'SUBSCRIPTION_EVENT',
              'SUBSCRIBER',
            ]),
          ),
          'filter[vendorNumber]': Schema.Array(Schema.String),
          'filter[version]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Territories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[territories]': Schema.optionalKey(Schema.Array(Schema.Literal('currency'))),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TerritoriesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UserInvitations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[email]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[roles]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'filter[visibleApps]': Schema.optionalKey(Schema.Array(Schema.String)),
          sort: Schema.optionalKey(
            Schema.Array(Schema.Literals(['email', '-email', 'lastName', '-lastName'])),
          ),
          'fields[userInvitations]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(Schema.Array(Schema.Literal('visibleApps'))),
          'fields[apps]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'limit[visibleApps]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserInvitationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UserInvitations: t.procedure
    .input(Schema.toStandardSchemaV1(UserInvitationCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(UserInvitationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UserInvitationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[userInvitations]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          include: Schema.optionalKey(Schema.Array(Schema.Literal('visibleApps'))),
          'fields[apps]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'limit[visibleApps]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserInvitationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1UserInvitationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UserInvitationsIdVisibleApps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[apps]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Users: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[roles]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'filter[username]': Schema.optionalKey(Schema.Array(Schema.String)),
          'filter[visibleApps]': Schema.optionalKey(Schema.Array(Schema.String)),
          sort: Schema.optionalKey(
            Schema.Array(Schema.Literals(['lastName', '-lastName', 'username', '-username'])),
          ),
          'fields[users]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(Schema.Array(Schema.Literal('visibleApps'))),
          'fields[apps]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'limit[visibleApps]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[users]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          include: Schema.optionalKey(Schema.Array(Schema.Literal('visibleApps'))),
          'fields[apps]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          'limit[visibleApps]': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1UsersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1UsersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Struct({
            attributes: Schema.optionalKey(
              Schema.Struct({
                allAppsVisible: Schema.optionalKey(Schema.Boolean),
                provisioningAllowed: Schema.optionalKey(Schema.Boolean),
                roles: Schema.optionalKey(Schema.Array(UserRoleSchema)),
              }),
            ),
            id: Schema.String,
            relationships: Schema.optionalKey(
              Schema.Struct({
                visibleApps: Schema.optionalKey(
                  Schema.Struct({
                    data: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({ id: Schema.String, type: Schema.Literal('apps') }),
                      ),
                    ),
                  }),
                ),
              }),
            ),
            type: Schema.Literal('users'),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersIdRelationshipsVisibleApps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserVisibleAppsLinkagesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UsersIdRelationshipsVisibleApps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('apps') })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1UsersIdRelationshipsVisibleApps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('apps') })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1UsersIdRelationshipsVisibleApps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('apps') })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersIdVisibleApps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'fields[apps]': Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
