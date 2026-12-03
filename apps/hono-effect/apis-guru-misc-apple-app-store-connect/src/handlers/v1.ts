import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AgeRatingDeclarationUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appCategories',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[platforms]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['IOS', 'MAC_OS', 'TV_OS']))),
            ),
          ),
          'exists[parent]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'fields[appCategories]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['parent', 'platforms', 'subcategories'])),
              ),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['parent', 'subcategories']))),
            ),
          ),
          'limit[subcategories]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appCategories/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[appCategories]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['parent', 'platforms', 'subcategories'])),
              ),
            ),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['parent', 'subcategories']))),
            ),
          ),
          'limit[subcategories]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appCategories/:id/parent',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[appCategories]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['parent', 'platforms', 'subcategories'])),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appCategories/:id/subcategories',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[appCategories]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['parent', 'platforms', 'subcategories'])),
              ),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[platform]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['IOS', 'MAC_OS', 'TV_OS']))),
            ),
          ),
          'filter[app]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[builds]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'fields[appEncryptionDeclarations]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('app'))),
            ),
          ),
          'fields[apps]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appEncryptionDeclarations/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[appEncryptionDeclarations]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('app'))),
            ),
          ),
          'fields[apps]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appEncryptionDeclarations/:id/app',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[apps]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/appEncryptionDeclarations/:id/relationships/builds',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(AppEncryptionDeclarationBuildsLinkagesRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/appInfoLocalizations',
    sValidator('json', Schema.toStandardSchemaV1(AppInfoLocalizationCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfoLocalizations/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[appInfoLocalizations]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('appInfo'))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/appInfoLocalizations/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appInfoLocalizations/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AppInfoLocalizationUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[appInfos]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[ageRatingDeclarations]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[appCategories]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['parent', 'platforms', 'subcategories'])),
              ),
            ),
          ),
          'fields[appInfoLocalizations]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'limit[appInfoLocalizations]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appInfos/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AppInfoUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id/ageRatingDeclaration',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[ageRatingDeclarations]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id/appInfoLocalizations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[locale]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'fields[appInfos]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[appInfoLocalizations]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('appInfo'))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id/primaryCategory',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[appCategories]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['parent', 'platforms', 'subcategories'])),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id/primarySubcategoryOne',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[appCategories]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['parent', 'platforms', 'subcategories'])),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id/primarySubcategoryTwo',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[appCategories]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['parent', 'platforms', 'subcategories'])),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id/secondaryCategory',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[appCategories]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['parent', 'platforms', 'subcategories'])),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id/secondarySubcategoryOne',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[appCategories]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['parent', 'platforms', 'subcategories'])),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id/secondarySubcategoryTwo',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[appCategories]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['parent', 'platforms', 'subcategories'])),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/appPreOrders',
    sValidator('json', Schema.toStandardSchemaV1(AppPreOrderCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPreOrders/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[appPreOrders]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['app', 'appReleaseDate', 'preOrderAvailableDate'])),
              ),
            ),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('app'))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/appPreOrders/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appPreOrders/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AppPreOrderUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/appPreviewSets',
    sValidator('json', Schema.toStandardSchemaV1(AppPreviewSetCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPreviewSets/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[appPreviewSets]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['appPreviews', 'appStoreVersionLocalization', 'previewType']),
                ),
              ),
            ),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['appPreviews', 'appStoreVersionLocalization'])),
              ),
            ),
          ),
          'fields[appPreviews]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'limit[appPreviews]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/appPreviewSets/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPreviewSets/:id/appPreviews',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[appPreviews]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[appPreviewSets]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['appPreviews', 'appStoreVersionLocalization', 'previewType']),
                ),
              ),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('appPreviewSet'))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPreviewSets/:id/relationships/appPreviews',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appPreviewSets/:id/relationships/appPreviews',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AppPreviewSetAppPreviewsLinkagesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/appPreviews',
    sValidator('json', Schema.toStandardSchemaV1(AppPreviewCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPreviews/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[appPreviews]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('appPreviewSet'))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/appPreviews/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appPreviews/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AppPreviewUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPricePoints',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[priceTier]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[territory]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'fields[appPricePoints]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['customerPrice', 'priceTier', 'proceeds', 'territory']),
                ),
              ),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['priceTier', 'territory']))),
            ),
          ),
          'fields[territories]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('currency'))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPricePoints/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[appPricePoints]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['customerPrice', 'priceTier', 'proceeds', 'territory']),
                ),
              ),
            ),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['priceTier', 'territory']))),
            ),
          ),
          'fields[territories]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('currency'))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPricePoints/:id/territory',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[territories]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('currency'))),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[id]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'fields[appPriceTiers]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('pricePoints'))),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('pricePoints'))),
            ),
          ),
          'fields[appPricePoints]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['customerPrice', 'priceTier', 'proceeds', 'territory']),
                ),
              ),
            ),
          ),
          'limit[pricePoints]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPriceTiers/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[appPriceTiers]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('pricePoints'))),
            ),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('pricePoints'))),
            ),
          ),
          'fields[appPricePoints]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['customerPrice', 'priceTier', 'proceeds', 'territory']),
                ),
              ),
            ),
          ),
          'limit[pricePoints]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPriceTiers/:id/pricePoints',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[appPricePoints]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['customerPrice', 'priceTier', 'proceeds', 'territory']),
                ),
              ),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPrices/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[appPrices]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['app', 'priceTier']))),
            ),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['app', 'priceTier']))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/appScreenshotSets',
    sValidator('json', Schema.toStandardSchemaV1(AppScreenshotSetCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appScreenshotSets/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[appScreenshotSets]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'appScreenshots',
                    'appStoreVersionLocalization',
                    'screenshotDisplayType',
                  ]),
                ),
              ),
            ),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['appScreenshots', 'appStoreVersionLocalization'])),
              ),
            ),
          ),
          'fields[appScreenshots]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'limit[appScreenshots]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/appScreenshotSets/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appScreenshotSets/:id/appScreenshots',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[appScreenshotSets]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'appScreenshots',
                    'appStoreVersionLocalization',
                    'screenshotDisplayType',
                  ]),
                ),
              ),
            ),
          ),
          'fields[appScreenshots]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('appScreenshotSet'))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appScreenshotSets/:id/relationships/appScreenshots',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appScreenshotSets/:id/relationships/appScreenshots',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(AppScreenshotSetAppScreenshotsLinkagesRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/appScreenshots',
    sValidator('json', Schema.toStandardSchemaV1(AppScreenshotCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appScreenshots/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[appScreenshots]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('appScreenshotSet'))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/appScreenshots/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appScreenshots/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AppScreenshotUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/appStoreReviewAttachments',
    sValidator('json', Schema.toStandardSchemaV1(AppStoreReviewAttachmentCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreReviewAttachments/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[appStoreReviewAttachments]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('appStoreReviewDetail'))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/appStoreReviewAttachments/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appStoreReviewAttachments/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AppStoreReviewAttachmentUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/appStoreReviewDetails',
    sValidator('json', Schema.toStandardSchemaV1(AppStoreReviewDetailCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreReviewDetails/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[appStoreReviewDetails]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['appStoreReviewAttachments', 'appStoreVersion'])),
              ),
            ),
          ),
          'fields[appStoreReviewAttachments]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'limit[appStoreReviewAttachments]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appStoreReviewDetails/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AppStoreReviewDetailUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreReviewDetails/:id/appStoreReviewAttachments',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[appStoreReviewDetails]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[appStoreReviewAttachments]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('appStoreReviewDetail'))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/appStoreVersionLocalizations',
    sValidator('json', Schema.toStandardSchemaV1(AppStoreVersionLocalizationCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersionLocalizations/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[appStoreVersionLocalizations]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['appPreviewSets', 'appScreenshotSets', 'appStoreVersion']),
                ),
              ),
            ),
          ),
          'fields[appScreenshotSets]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'appScreenshots',
                    'appStoreVersionLocalization',
                    'screenshotDisplayType',
                  ]),
                ),
              ),
            ),
          ),
          'fields[appPreviewSets]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['appPreviews', 'appStoreVersionLocalization', 'previewType']),
                ),
              ),
            ),
          ),
          'limit[appPreviewSets]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[appScreenshotSets]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/appStoreVersionLocalizations/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appStoreVersionLocalizations/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AppStoreVersionLocalizationUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersionLocalizations/:id/appPreviewSets',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[previewType]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[appStoreVersionLocalizations]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[appPreviews]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[appPreviewSets]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['appPreviews', 'appStoreVersionLocalization', 'previewType']),
                ),
              ),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['appPreviews', 'appStoreVersionLocalization'])),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersionLocalizations/:id/appScreenshotSets',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[screenshotDisplayType]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[appStoreVersionLocalizations]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[appScreenshotSets]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'appScreenshots',
                    'appStoreVersionLocalization',
                    'screenshotDisplayType',
                  ]),
                ),
              ),
            ),
          ),
          'fields[appScreenshots]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['appScreenshots', 'appStoreVersionLocalization'])),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/appStoreVersionPhasedReleases',
    sValidator('json', Schema.toStandardSchemaV1(AppStoreVersionPhasedReleaseCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/appStoreVersionPhasedReleases/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appStoreVersionPhasedReleases/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AppStoreVersionPhasedReleaseUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/appStoreVersionSubmissions',
    sValidator('json', Schema.toStandardSchemaV1(AppStoreVersionSubmissionCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/appStoreVersionSubmissions/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/appStoreVersions',
    sValidator('json', Schema.toStandardSchemaV1(AppStoreVersionCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersions/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[appStoreVersions]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[appStoreVersionLocalizations]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[idfaDeclarations]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[routingAppCoverages]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[appStoreVersionPhasedReleases]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[ageRatingDeclarations]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[appStoreReviewDetails]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[builds]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[appStoreVersionSubmissions]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('appStoreVersion'))),
            ),
          ),
          'limit[appStoreVersionLocalizations]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/appStoreVersions/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appStoreVersions/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AppStoreVersionUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersions/:id/ageRatingDeclaration',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[ageRatingDeclarations]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersions/:id/appStoreReviewDetail',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[appStoreReviewDetails]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[appStoreVersions]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[appStoreReviewAttachments]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['appStoreReviewAttachments', 'appStoreVersion'])),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersions/:id/appStoreVersionLocalizations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[appStoreVersionLocalizations]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersions/:id/appStoreVersionPhasedRelease',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[appStoreVersionPhasedReleases]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersions/:id/appStoreVersionSubmission',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[appStoreVersions]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[appStoreVersionSubmissions]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('appStoreVersion'))),
            ),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('appStoreVersion'))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersions/:id/build',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[builds]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersions/:id/idfaDeclaration',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[idfaDeclarations]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersions/:id/relationships/build',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appStoreVersions/:id/relationships/build',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AppStoreVersionBuildLinkageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersions/:id/routingAppCoverage',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[routingAppCoverages]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[appStoreVersions.appStoreState]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'filter[appStoreVersions.platform]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['IOS', 'MAC_OS', 'TV_OS']))),
            ),
          ),
          'filter[bundleId]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[name]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[sku]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[appStoreVersions]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[id]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'exists[gameCenterEnabledVersions]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['bundleId', '-bundleId', 'name', '-name', 'sku', '-sku']),
                ),
              ),
            ),
          ),
          'fields[apps]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[betaGroups]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[perfPowerMetrics]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['deviceType', 'metricType', 'platform'])),
              ),
            ),
          ),
          'fields[appInfos]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[appPreOrders]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['app', 'appReleaseDate', 'preOrderAvailableDate'])),
              ),
            ),
          ),
          'fields[preReleaseVersions]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['app', 'builds', 'platform', 'version'])),
              ),
            ),
          ),
          'fields[appPrices]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['app', 'priceTier']))),
            ),
          ),
          'fields[inAppPurchases]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'apps',
                    'inAppPurchaseType',
                    'productId',
                    'referenceName',
                    'state',
                  ]),
                ),
              ),
            ),
          ),
          'fields[betaAppReviewDetails]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[territories]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('currency'))),
            ),
          ),
          'fields[gameCenterEnabledVersions]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[appStoreVersions]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[builds]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[betaAppLocalizations]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[betaLicenseAgreements]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['agreementText', 'app']))),
            ),
          ),
          'fields[endUserLicenseAgreements]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['agreementText', 'app', 'territories'])),
              ),
            ),
          ),
          'limit[appInfos]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[appStoreVersions]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[availableTerritories]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[betaAppLocalizations]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[betaGroups]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[builds]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[gameCenterEnabledVersions]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[inAppPurchases]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[preReleaseVersions]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[prices]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[apps]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[betaGroups]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[perfPowerMetrics]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['deviceType', 'metricType', 'platform'])),
              ),
            ),
          ),
          'fields[appInfos]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[appPreOrders]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['app', 'appReleaseDate', 'preOrderAvailableDate'])),
              ),
            ),
          ),
          'fields[preReleaseVersions]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['app', 'builds', 'platform', 'version'])),
              ),
            ),
          ),
          'fields[appPrices]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['app', 'priceTier']))),
            ),
          ),
          'fields[inAppPurchases]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'apps',
                    'inAppPurchaseType',
                    'productId',
                    'referenceName',
                    'state',
                  ]),
                ),
              ),
            ),
          ),
          'fields[betaAppReviewDetails]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[territories]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('currency'))),
            ),
          ),
          'fields[gameCenterEnabledVersions]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[appStoreVersions]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[builds]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[betaAppLocalizations]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[betaLicenseAgreements]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['agreementText', 'app']))),
            ),
          ),
          'fields[endUserLicenseAgreements]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['agreementText', 'app', 'territories'])),
              ),
            ),
          ),
          'limit[appInfos]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[appStoreVersions]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[availableTerritories]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[betaAppLocalizations]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[betaGroups]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[builds]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[gameCenterEnabledVersions]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[inAppPurchases]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[preReleaseVersions]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[prices]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/apps/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AppUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/appInfos',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[ageRatingDeclarations]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[appInfos]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[appCategories]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['parent', 'platforms', 'subcategories'])),
              ),
            ),
          ),
          'fields[appInfoLocalizations]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[apps]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/appStoreVersions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[appStoreState]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'filter[platform]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['IOS', 'MAC_OS', 'TV_OS']))),
            ),
          ),
          'filter[versionString]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[id]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'fields[idfaDeclarations]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[appStoreVersionLocalizations]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[routingAppCoverages]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[appStoreVersionPhasedReleases]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[ageRatingDeclarations]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[appStoreReviewDetails]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[appStoreVersions]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[builds]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[appStoreVersionSubmissions]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('appStoreVersion'))),
            ),
          ),
          'fields[apps]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/availableTerritories',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[territories]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('currency'))),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/betaAppLocalizations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[betaAppLocalizations]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/betaAppReviewDetail',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[betaAppReviewDetails]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/betaGroups',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[betaGroups]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/betaLicenseAgreement',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[betaLicenseAgreements]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['agreementText', 'app']))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/builds',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[builds]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/endUserLicenseAgreement',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[endUserLicenseAgreements]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['agreementText', 'app', 'territories'])),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/gameCenterEnabledVersions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[platform]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['IOS', 'MAC_OS', 'TV_OS']))),
            ),
          ),
          'filter[versionString]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[id]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['versionString', '-versionString']))),
            ),
          ),
          'fields[gameCenterEnabledVersions]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[apps]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['app', 'compatibleVersions']))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/inAppPurchases',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[inAppPurchaseType]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'filter[canBeSubmitted]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[inAppPurchases]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'apps',
                    'inAppPurchaseType',
                    'productId',
                    'referenceName',
                    'state',
                  ]),
                ),
              ),
            ),
          ),
          'fields[apps]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('apps'))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/perfPowerMetrics',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[deviceType]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[metricType]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'filter[platform]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('IOS'))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/preOrder',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[appPreOrders]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['app', 'appReleaseDate', 'preOrderAvailableDate'])),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/preReleaseVersions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[preReleaseVersions]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['app', 'builds', 'platform', 'version'])),
              ),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/prices',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[appPrices]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['app', 'priceTier']))),
            ),
          ),
          'fields[appPriceTiers]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('pricePoints'))),
            ),
          ),
          'fields[apps]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['app', 'priceTier']))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/apps/:id/relationships/betaTesters',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AppBetaTestersLinkagesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaAppLocalizations',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[locale]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[app]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'fields[betaAppLocalizations]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('app'))),
            ),
          ),
          'fields[apps]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/betaAppLocalizations',
    sValidator('json', Schema.toStandardSchemaV1(BetaAppLocalizationCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaAppLocalizations/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[betaAppLocalizations]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('app'))),
            ),
          ),
          'fields[apps]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/betaAppLocalizations/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/betaAppLocalizations/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BetaAppLocalizationUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaAppLocalizations/:id/app',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[apps]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[app]': Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          'fields[betaAppReviewDetails]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('app'))),
            ),
          ),
          'fields[apps]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaAppReviewDetails/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[betaAppReviewDetails]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('app'))),
            ),
          ),
          'fields[apps]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/betaAppReviewDetails/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BetaAppReviewDetailUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaAppReviewDetails/:id/app',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[apps]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[betaReviewState]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['WAITING_FOR_REVIEW', 'IN_REVIEW', 'REJECTED', 'APPROVED']),
                ),
              ),
            ),
          ),
          'filter[build]': Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          'fields[betaAppReviewSubmissions]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['betaReviewState', 'build']))),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('build'))),
            ),
          ),
          'fields[builds]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/betaAppReviewSubmissions',
    sValidator('json', Schema.toStandardSchemaV1(BetaAppReviewSubmissionCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaAppReviewSubmissions/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[betaAppReviewSubmissions]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['betaReviewState', 'build']))),
            ),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('build'))),
            ),
          ),
          'fields[builds]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaAppReviewSubmissions/:id/build',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[builds]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[locale]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[build]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'fields[betaBuildLocalizations]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['build', 'locale', 'whatsNew']))),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('build'))),
            ),
          ),
          'fields[builds]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/betaBuildLocalizations',
    sValidator('json', Schema.toStandardSchemaV1(BetaBuildLocalizationCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaBuildLocalizations/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[betaBuildLocalizations]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['build', 'locale', 'whatsNew']))),
            ),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('build'))),
            ),
          ),
          'fields[builds]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/betaBuildLocalizations/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/betaBuildLocalizations/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BetaBuildLocalizationUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaBuildLocalizations/:id/build',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[builds]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[isInternalGroup]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[name]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[publicLink]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[publicLinkEnabled]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[publicLinkLimitEnabled]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[app]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[builds]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[id]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[betaGroups]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['app', 'betaTesters', 'builds']))),
            ),
          ),
          'fields[builds]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[betaTesters]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[apps]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'limit[betaTesters]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[builds]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(1000)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/betaGroups',
    sValidator('json', Schema.toStandardSchemaV1(BetaGroupCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaGroups/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[betaGroups]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['app', 'betaTesters', 'builds']))),
            ),
          ),
          'fields[builds]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[betaTesters]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[apps]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'limit[betaTesters]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[builds]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(1000)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/betaGroups/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/betaGroups/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BetaGroupUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaGroups/:id/app',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[apps]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaGroups/:id/betaTesters',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[betaTesters]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaGroups/:id/builds',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[builds]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaGroups/:id/relationships/betaTesters',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/betaGroups/:id/relationships/betaTesters',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BetaGroupBetaTestersLinkagesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/betaGroups/:id/relationships/betaTesters',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BetaGroupBetaTestersLinkagesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaGroups/:id/relationships/builds',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/betaGroups/:id/relationships/builds',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BetaGroupBuildsLinkagesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/betaGroups/:id/relationships/builds',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BetaGroupBuildsLinkagesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaLicenseAgreements',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[app]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'fields[betaLicenseAgreements]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['agreementText', 'app']))),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('app'))),
            ),
          ),
          'fields[apps]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaLicenseAgreements/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[betaLicenseAgreements]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['agreementText', 'app']))),
            ),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('app'))),
            ),
          ),
          'fields[apps]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/betaLicenseAgreements/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BetaLicenseAgreementUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaLicenseAgreements/:id/app',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[apps]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/betaTesterInvitations',
    sValidator('json', Schema.toStandardSchemaV1(BetaTesterInvitationCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaTesters',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[email]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[firstName]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[inviteType]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['EMAIL', 'PUBLIC_LINK']))),
            ),
          ),
          'filter[lastName]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[apps]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[betaGroups]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[builds]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[betaTesters]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['apps', 'betaGroups', 'builds']))),
            ),
          ),
          'fields[betaGroups]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[builds]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[apps]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'limit[apps]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[betaGroups]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[builds]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/betaTesters',
    sValidator('json', Schema.toStandardSchemaV1(BetaTesterCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaTesters/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[betaTesters]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['apps', 'betaGroups', 'builds']))),
            ),
          ),
          'fields[betaGroups]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[builds]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[apps]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'limit[apps]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[betaGroups]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[builds]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/betaTesters/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaTesters/:id/apps',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[apps]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaTesters/:id/betaGroups',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[betaGroups]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaTesters/:id/builds',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[builds]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaTesters/:id/relationships/apps',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/betaTesters/:id/relationships/apps',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BetaTesterAppsLinkagesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaTesters/:id/relationships/betaGroups',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/betaTesters/:id/relationships/betaGroups',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BetaTesterBetaGroupsLinkagesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/betaTesters/:id/relationships/betaGroups',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BetaTesterBetaGroupsLinkagesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaTesters/:id/relationships/builds',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/betaTesters/:id/relationships/builds',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BetaTesterBuildsLinkagesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/betaTesters/:id/relationships/builds',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BetaTesterBuildsLinkagesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/buildBetaDetails',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[build]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[id]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'fields[buildBetaDetails]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'autoNotifyEnabled',
                    'build',
                    'externalBuildState',
                    'internalBuildState',
                  ]),
                ),
              ),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('build'))),
            ),
          ),
          'fields[builds]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/buildBetaDetails/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[buildBetaDetails]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'autoNotifyEnabled',
                    'build',
                    'externalBuildState',
                    'internalBuildState',
                  ]),
                ),
              ),
            ),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('build'))),
            ),
          ),
          'fields[builds]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/buildBetaDetails/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BuildBetaDetailUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/buildBetaDetails/:id/build',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[builds]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/buildBetaNotifications',
    sValidator('json', Schema.toStandardSchemaV1(BuildBetaNotificationCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[betaAppReviewSubmission.betaReviewState]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['WAITING_FOR_REVIEW', 'IN_REVIEW', 'REJECTED', 'APPROVED']),
                ),
              ),
            ),
          ),
          'filter[expired]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[preReleaseVersion.platform]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['IOS', 'MAC_OS', 'TV_OS']))),
            ),
          ),
          'filter[preReleaseVersion.version]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[processingState]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['PROCESSING', 'FAILED', 'INVALID', 'VALID'])),
              ),
            ),
          ),
          'filter[usesNonExemptEncryption]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[version]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[app]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[appStoreVersion]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[betaGroups]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[preReleaseVersion]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[id]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[builds]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[appEncryptionDeclarations]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[betaAppReviewSubmissions]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['betaReviewState', 'build']))),
            ),
          ),
          'fields[buildBetaDetails]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'autoNotifyEnabled',
                    'build',
                    'externalBuildState',
                    'internalBuildState',
                  ]),
                ),
              ),
            ),
          ),
          'fields[buildIcons]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['iconAsset', 'iconType']))),
            ),
          ),
          'fields[perfPowerMetrics]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['deviceType', 'metricType', 'platform'])),
              ),
            ),
          ),
          'fields[preReleaseVersions]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['app', 'builds', 'platform', 'version'])),
              ),
            ),
          ),
          'fields[appStoreVersions]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[diagnosticSignatures]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['diagnosticType', 'logs', 'signature', 'weight'])),
              ),
            ),
          ),
          'fields[betaTesters]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[betaBuildLocalizations]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['build', 'locale', 'whatsNew']))),
            ),
          ),
          'fields[apps]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'limit[betaBuildLocalizations]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[icons]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[individualTesters]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[builds]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[appEncryptionDeclarations]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[betaAppReviewSubmissions]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['betaReviewState', 'build']))),
            ),
          ),
          'fields[buildBetaDetails]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'autoNotifyEnabled',
                    'build',
                    'externalBuildState',
                    'internalBuildState',
                  ]),
                ),
              ),
            ),
          ),
          'fields[buildIcons]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['iconAsset', 'iconType']))),
            ),
          ),
          'fields[perfPowerMetrics]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['deviceType', 'metricType', 'platform'])),
              ),
            ),
          ),
          'fields[preReleaseVersions]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['app', 'builds', 'platform', 'version'])),
              ),
            ),
          ),
          'fields[appStoreVersions]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[diagnosticSignatures]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['diagnosticType', 'logs', 'signature', 'weight'])),
              ),
            ),
          ),
          'fields[betaTesters]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[betaBuildLocalizations]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['build', 'locale', 'whatsNew']))),
            ),
          ),
          'fields[apps]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'limit[betaBuildLocalizations]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[icons]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[individualTesters]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/builds/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BuildUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/app',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[apps]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/appEncryptionDeclaration',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[appEncryptionDeclarations]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/appStoreVersion',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[appStoreVersions]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/betaAppReviewSubmission',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[betaAppReviewSubmissions]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['betaReviewState', 'build']))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/betaBuildLocalizations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[betaBuildLocalizations]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['build', 'locale', 'whatsNew']))),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/buildBetaDetail',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[buildBetaDetails]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'autoNotifyEnabled',
                    'build',
                    'externalBuildState',
                    'internalBuildState',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/diagnosticSignatures',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[diagnosticType]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('DISK_WRITES'))),
            ),
          ),
          'fields[diagnosticSignatures]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['diagnosticType', 'logs', 'signature', 'weight'])),
              ),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/icons',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[buildIcons]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['iconAsset', 'iconType']))),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/individualTesters',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[betaTesters]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/perfPowerMetrics',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[deviceType]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[metricType]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'filter[platform]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('IOS'))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/preReleaseVersion',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[preReleaseVersions]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['app', 'builds', 'platform', 'version'])),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/relationships/appEncryptionDeclaration',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/builds/:id/relationships/appEncryptionDeclaration',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(BuildAppEncryptionDeclarationLinkageRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/builds/:id/relationships/betaGroups',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BuildBetaGroupsLinkagesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/builds/:id/relationships/betaGroups',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BuildBetaGroupsLinkagesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/relationships/individualTesters',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/builds/:id/relationships/individualTesters',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BuildIndividualTestersLinkagesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/builds/:id/relationships/individualTesters',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BuildIndividualTestersLinkagesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/bundleIdCapabilities',
    sValidator('json', Schema.toStandardSchemaV1(BundleIdCapabilityCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/bundleIdCapabilities/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/bundleIdCapabilities/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BundleIdCapabilityUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/bundleIds',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[identifier]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[name]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[platform]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['IOS', 'MAC_OS']))),
            ),
          ),
          'filter[seedId]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[id]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[bundleIds]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['app', 'bundleIdCapabilities', 'profiles'])),
              ),
            ),
          ),
          'fields[bundleIdCapabilities]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['bundleId', 'capabilityType', 'settings'])),
              ),
            ),
          ),
          'fields[profiles]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[apps]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'limit[bundleIdCapabilities]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[profiles]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/bundleIds',
    sValidator('json', Schema.toStandardSchemaV1(BundleIdCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/bundleIds/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[bundleIds]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['app', 'bundleIdCapabilities', 'profiles'])),
              ),
            ),
          ),
          'fields[bundleIdCapabilities]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['bundleId', 'capabilityType', 'settings'])),
              ),
            ),
          ),
          'fields[profiles]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[apps]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'limit[bundleIdCapabilities]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[profiles]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/bundleIds/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/bundleIds/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BundleIdUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/bundleIds/:id/app',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[apps]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/bundleIds/:id/bundleIdCapabilities',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[bundleIdCapabilities]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['bundleId', 'capabilityType', 'settings'])),
              ),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/bundleIds/:id/profiles',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[profiles]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[certificateType]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'filter[displayName]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[serialNumber]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[id]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[certificates]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates',
    sValidator('json', Schema.toStandardSchemaV1(CertificateCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/certificates/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[certificates]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/certificates/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/devices',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[name]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[platform]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['IOS', 'MAC_OS']))),
            ),
          ),
          'filter[status]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['ENABLED', 'DISABLED']))),
            ),
          ),
          'filter[udid]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[id]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[devices]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/devices',
    sValidator('json', Schema.toStandardSchemaV1(DeviceCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/devices/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[devices]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/devices/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(DeviceUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/diagnosticSignatures/:id/logs',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/endUserLicenseAgreements',
    sValidator('json', Schema.toStandardSchemaV1(EndUserLicenseAgreementCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/endUserLicenseAgreements/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[endUserLicenseAgreements]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['agreementText', 'app', 'territories'])),
              ),
            ),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['app', 'territories']))),
            ),
          ),
          'fields[territories]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('currency'))),
            ),
          ),
          'limit[territories]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/endUserLicenseAgreements/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/endUserLicenseAgreements/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(EndUserLicenseAgreementUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/endUserLicenseAgreements/:id/territories',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[territories]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('currency'))),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[regionCode]': Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          'filter[reportDate]': Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          'filter[reportType]': Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.Literals(['FINANCIAL', 'FINANCE_DETAIL']))),
          ),
          'filter[vendorNumber]': Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/gameCenterEnabledVersions/:id/compatibleVersions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[platform]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['IOS', 'MAC_OS', 'TV_OS']))),
            ),
          ),
          'filter[versionString]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[app]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[id]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['versionString', '-versionString']))),
            ),
          ),
          'fields[gameCenterEnabledVersions]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[apps]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['app', 'compatibleVersions']))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/gameCenterEnabledVersions/:id/relationships/compatibleVersions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/gameCenterEnabledVersions/:id/relationships/compatibleVersions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/gameCenterEnabledVersions/:id/relationships/compatibleVersions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/gameCenterEnabledVersions/:id/relationships/compatibleVersions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/idfaDeclarations',
    sValidator('json', Schema.toStandardSchemaV1(IdfaDeclarationCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/idfaDeclarations/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/idfaDeclarations/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(IdfaDeclarationUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/inAppPurchases/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[inAppPurchases]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'apps',
                    'inAppPurchaseType',
                    'productId',
                    'referenceName',
                    'state',
                  ]),
                ),
              ),
            ),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('apps'))),
            ),
          ),
          'limit[apps]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[builds.expired]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[builds.processingState]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['PROCESSING', 'FAILED', 'INVALID', 'VALID'])),
              ),
            ),
          ),
          'filter[platform]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['IOS', 'MAC_OS', 'TV_OS']))),
            ),
          ),
          'filter[version]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[app]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[builds]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['version', '-version']))),
            ),
          ),
          'fields[preReleaseVersions]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['app', 'builds', 'platform', 'version'])),
              ),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['app', 'builds']))),
            ),
          ),
          'fields[builds]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[apps]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'limit[builds]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/preReleaseVersions/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[preReleaseVersions]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['app', 'builds', 'platform', 'version'])),
              ),
            ),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['app', 'builds']))),
            ),
          ),
          'fields[builds]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[apps]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'limit[builds]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/preReleaseVersions/:id/app',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[apps]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/preReleaseVersions/:id/builds',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[builds]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[name]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[profileState]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['ACTIVE', 'INVALID']))),
            ),
          ),
          'filter[profileType]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'filter[id]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[profiles]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['bundleId', 'certificates', 'devices'])),
              ),
            ),
          ),
          'fields[certificates]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[devices]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[bundleIds]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'limit[certificates]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[devices]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/profiles',
    sValidator('json', Schema.toStandardSchemaV1(ProfileCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/profiles/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[profiles]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['bundleId', 'certificates', 'devices'])),
              ),
            ),
          ),
          'fields[certificates]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[devices]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'fields[bundleIds]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'limit[certificates]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
          'limit[devices]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/profiles/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/profiles/:id/bundleId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[bundleIds]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/profiles/:id/certificates',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[certificates]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/profiles/:id/devices',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[devices]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/routingAppCoverages',
    sValidator('json', Schema.toStandardSchemaV1(RoutingAppCoverageCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/routingAppCoverages/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[routingAppCoverages]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('appStoreVersion'))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/routingAppCoverages/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/routingAppCoverages/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(RoutingAppCoverageUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/salesReports',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[frequency]': Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(Schema.Literals(['DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY'])),
            ),
          ),
          'filter[reportDate]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[reportSubType]': Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.Literals(['SUMMARY', 'DETAILED', 'OPT_IN']))),
          ),
          'filter[reportType]': Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
                  'SALES',
                  'PRE_ORDER',
                  'NEWSSTAND',
                  'SUBSCRIPTION',
                  'SUBSCRIPTION_EVENT',
                  'SUBSCRIBER',
                ]),
              ),
            ),
          ),
          'filter[vendorNumber]': Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          'filter[version]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/territories',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[territories]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('currency'))),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[email]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[roles]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'filter[visibleApps]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['email', '-email', 'lastName', '-lastName'])),
              ),
            ),
          ),
          'fields[userInvitations]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('visibleApps'))),
            ),
          ),
          'fields[apps]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'limit[visibleApps]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/userInvitations',
    sValidator('json', Schema.toStandardSchemaV1(UserInvitationCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/userInvitations/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[userInvitations]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('visibleApps'))),
            ),
          ),
          'fields[apps]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'limit[visibleApps]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/userInvitations/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/userInvitations/:id/visibleApps',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[apps]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[roles]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'filter[username]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[visibleApps]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['lastName', '-lastName', 'username', '-username'])),
              ),
            ),
          ),
          'fields[users]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('visibleApps'))),
            ),
          ),
          'fields[apps]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'limit[visibleApps]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[users]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('visibleApps'))),
            ),
          ),
          'fields[apps]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          'limit[visibleApps]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/users/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/users/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UserUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:id/relationships/visibleApps',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users/:id/relationships/visibleApps',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UserVisibleAppsLinkagesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/users/:id/relationships/visibleApps',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UserVisibleAppsLinkagesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/users/:id/relationships/visibleApps',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UserVisibleAppsLinkagesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:id/visibleApps',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'fields[apps]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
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
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
