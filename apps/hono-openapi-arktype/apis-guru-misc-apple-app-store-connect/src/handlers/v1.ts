import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AgeRatingDeclarationResponseSchema,
  AgeRatingDeclarationUpdateRequestSchema,
  AppBetaTestersLinkagesRequestSchema,
  AppCategoriesResponseSchema,
  AppCategoryResponseSchema,
  AppEncryptionDeclarationBuildsLinkagesRequestSchema,
  AppEncryptionDeclarationResponseSchema,
  AppEncryptionDeclarationsResponseSchema,
  AppInfoLocalizationCreateRequestSchema,
  AppInfoLocalizationResponseSchema,
  AppInfoLocalizationUpdateRequestSchema,
  AppInfoLocalizationsResponseSchema,
  AppInfoResponseSchema,
  AppInfoUpdateRequestSchema,
  AppInfosResponseSchema,
  AppPreOrderCreateRequestSchema,
  AppPreOrderResponseSchema,
  AppPreOrderUpdateRequestSchema,
  AppPreviewCreateRequestSchema,
  AppPreviewResponseSchema,
  AppPreviewSetAppPreviewsLinkagesRequestSchema,
  AppPreviewSetAppPreviewsLinkagesResponseSchema,
  AppPreviewSetCreateRequestSchema,
  AppPreviewSetResponseSchema,
  AppPreviewSetsResponseSchema,
  AppPreviewUpdateRequestSchema,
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
  AppScreenshotSetAppScreenshotsLinkagesRequestSchema,
  AppScreenshotSetAppScreenshotsLinkagesResponseSchema,
  AppScreenshotSetCreateRequestSchema,
  AppScreenshotSetResponseSchema,
  AppScreenshotSetsResponseSchema,
  AppScreenshotUpdateRequestSchema,
  AppScreenshotsResponseSchema,
  AppStoreReviewAttachmentCreateRequestSchema,
  AppStoreReviewAttachmentResponseSchema,
  AppStoreReviewAttachmentUpdateRequestSchema,
  AppStoreReviewAttachmentsResponseSchema,
  AppStoreReviewDetailCreateRequestSchema,
  AppStoreReviewDetailResponseSchema,
  AppStoreReviewDetailUpdateRequestSchema,
  AppStoreVersionBuildLinkageRequestSchema,
  AppStoreVersionBuildLinkageResponseSchema,
  AppStoreVersionCreateRequestSchema,
  AppStoreVersionLocalizationCreateRequestSchema,
  AppStoreVersionLocalizationResponseSchema,
  AppStoreVersionLocalizationUpdateRequestSchema,
  AppStoreVersionLocalizationsResponseSchema,
  AppStoreVersionPhasedReleaseCreateRequestSchema,
  AppStoreVersionPhasedReleaseResponseSchema,
  AppStoreVersionPhasedReleaseUpdateRequestSchema,
  AppStoreVersionResponseSchema,
  AppStoreVersionSubmissionCreateRequestSchema,
  AppStoreVersionSubmissionResponseSchema,
  AppStoreVersionUpdateRequestSchema,
  AppStoreVersionsResponseSchema,
  AppUpdateRequestSchema,
  AppsResponseSchema,
  BetaAppLocalizationCreateRequestSchema,
  BetaAppLocalizationResponseSchema,
  BetaAppLocalizationUpdateRequestSchema,
  BetaAppLocalizationsResponseSchema,
  BetaAppReviewDetailResponseSchema,
  BetaAppReviewDetailUpdateRequestSchema,
  BetaAppReviewDetailsResponseSchema,
  BetaAppReviewSubmissionCreateRequestSchema,
  BetaAppReviewSubmissionResponseSchema,
  BetaAppReviewSubmissionsResponseSchema,
  BetaBuildLocalizationCreateRequestSchema,
  BetaBuildLocalizationResponseSchema,
  BetaBuildLocalizationUpdateRequestSchema,
  BetaBuildLocalizationsResponseSchema,
  BetaGroupBetaTestersLinkagesRequestSchema,
  BetaGroupBetaTestersLinkagesResponseSchema,
  BetaGroupBuildsLinkagesRequestSchema,
  BetaGroupBuildsLinkagesResponseSchema,
  BetaGroupCreateRequestSchema,
  BetaGroupResponseSchema,
  BetaGroupUpdateRequestSchema,
  BetaGroupsResponseSchema,
  BetaLicenseAgreementResponseSchema,
  BetaLicenseAgreementUpdateRequestSchema,
  BetaLicenseAgreementsResponseSchema,
  BetaTesterAppsLinkagesRequestSchema,
  BetaTesterAppsLinkagesResponseSchema,
  BetaTesterBetaGroupsLinkagesRequestSchema,
  BetaTesterBetaGroupsLinkagesResponseSchema,
  BetaTesterBuildsLinkagesRequestSchema,
  BetaTesterBuildsLinkagesResponseSchema,
  BetaTesterCreateRequestSchema,
  BetaTesterInvitationCreateRequestSchema,
  BetaTesterInvitationResponseSchema,
  BetaTesterResponseSchema,
  BetaTestersResponseSchema,
  BuildAppEncryptionDeclarationLinkageRequestSchema,
  BuildAppEncryptionDeclarationLinkageResponseSchema,
  BuildBetaDetailResponseSchema,
  BuildBetaDetailUpdateRequestSchema,
  BuildBetaDetailsResponseSchema,
  BuildBetaGroupsLinkagesRequestSchema,
  BuildBetaNotificationCreateRequestSchema,
  BuildBetaNotificationResponseSchema,
  BuildIconsResponseSchema,
  BuildIndividualTestersLinkagesRequestSchema,
  BuildIndividualTestersLinkagesResponseSchema,
  BuildResponseSchema,
  BuildUpdateRequestSchema,
  BuildsResponseSchema,
  BundleIdCapabilitiesResponseSchema,
  BundleIdCapabilityCreateRequestSchema,
  BundleIdCapabilityResponseSchema,
  BundleIdCapabilityUpdateRequestSchema,
  BundleIdCreateRequestSchema,
  BundleIdResponseSchema,
  BundleIdUpdateRequestSchema,
  BundleIdsResponseSchema,
  CertificateCreateRequestSchema,
  CertificateResponseSchema,
  CertificatesResponseSchema,
  DeviceCreateRequestSchema,
  DeviceResponseSchema,
  DeviceUpdateRequestSchema,
  DevicesResponseSchema,
  DiagnosticLogsResponseSchema,
  DiagnosticSignaturesResponseSchema,
  EndUserLicenseAgreementCreateRequestSchema,
  EndUserLicenseAgreementResponseSchema,
  EndUserLicenseAgreementUpdateRequestSchema,
  ErrorResponseSchema,
  GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema,
  GameCenterEnabledVersionCompatibleVersionsLinkagesResponseSchema,
  GameCenterEnabledVersionsResponseSchema,
  IdfaDeclarationCreateRequestSchema,
  IdfaDeclarationResponseSchema,
  IdfaDeclarationUpdateRequestSchema,
  InAppPurchaseResponseSchema,
  InAppPurchasesResponseSchema,
  PerfPowerMetricsResponseSchema,
  PreReleaseVersionsResponseSchema,
  PrereleaseVersionResponseSchema,
  ProfileCreateRequestSchema,
  ProfileResponseSchema,
  ProfilesResponseSchema,
  RoutingAppCoverageCreateRequestSchema,
  RoutingAppCoverageResponseSchema,
  RoutingAppCoverageUpdateRequestSchema,
  TerritoriesResponseSchema,
  TerritoryResponseSchema,
  UserInvitationCreateRequestSchema,
  UserInvitationResponseSchema,
  UserInvitationsResponseSchema,
  UserResponseSchema,
  UserUpdateRequestSchema,
  UserVisibleAppsLinkagesRequestSchema,
  UserVisibleAppsLinkagesResponseSchema,
  UsersResponseSchema,
} from '../components'

export const v1Handler = new Hono()
  .patch(
    '/v1/ageRatingDeclarations/:id',
    describeRoute({
      operationId: 'ageRatingDeclarations-update_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AgeRatingDeclarationResponseSchema) } },
          description: 'Single AgeRatingDeclaration',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AgeRatingDeclarations'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', AgeRatingDeclarationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appCategories',
    describeRoute({
      operationId: 'appCategories-get_collection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppCategoriesResponseSchema) } },
          description: 'List of AppCategories',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
      },
      tags: ['AppCategories'],
    }),
    validator(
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
    describeRoute({
      operationId: 'appCategories-get_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppCategoryResponseSchema) } },
          description: 'Single AppCategory',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['AppCategories'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'appCategories-parent-get_to_one_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppCategoryResponseSchema) } },
          description: 'Related resource',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['AppCategories'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'appCategories-subcategories-get_to_many_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppCategoriesResponseSchema) } },
          description: 'List of related resources',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['AppCategories'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'appEncryptionDeclarations-get_collection',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AppEncryptionDeclarationsResponseSchema) },
          },
          description: 'List of AppEncryptionDeclarations',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
      },
      tags: ['AppEncryptionDeclarations'],
    }),
    validator(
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
    describeRoute({
      operationId: 'appEncryptionDeclarations-get_instance',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AppEncryptionDeclarationResponseSchema) },
          },
          description: 'Single AppEncryptionDeclaration',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['AppEncryptionDeclarations'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'appEncryptionDeclarations-app-get_to_one_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppResponseSchema) } },
          description: 'Related resource',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['AppEncryptionDeclarations'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'appEncryptionDeclarations-builds-create_to_many_relationship',
      responses: {
        '204': { description: 'Success (no content)' },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppEncryptionDeclarations'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', AppEncryptionDeclarationBuildsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/appInfoLocalizations',
    describeRoute({
      operationId: 'appInfoLocalizations-create_instance',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(AppInfoLocalizationResponseSchema) } },
          description: 'Single AppInfoLocalization',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppInfoLocalizations'],
    }),
    validator('json', AppInfoLocalizationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfoLocalizations/:id',
    describeRoute({
      operationId: 'appInfoLocalizations-get_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppInfoLocalizationResponseSchema) } },
          description: 'Single AppInfoLocalization',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['AppInfoLocalizations'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
  .delete(
    '/v1/appInfoLocalizations/:id',
    describeRoute({
      operationId: 'appInfoLocalizations-delete_instance',
      responses: {
        '204': { description: 'Success (no content)' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppInfoLocalizations'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appInfoLocalizations/:id',
    describeRoute({
      operationId: 'appInfoLocalizations-update_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppInfoLocalizationResponseSchema) } },
          description: 'Single AppInfoLocalization',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppInfoLocalizations'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', AppInfoLocalizationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id',
    describeRoute({
      operationId: 'appInfos-get_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppInfoResponseSchema) } },
          description: 'Single AppInfo',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['AppInfos'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'appInfos-update_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppInfoResponseSchema) } },
          description: 'Single AppInfo',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppInfos'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', AppInfoUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id/ageRatingDeclaration',
    describeRoute({
      operationId: 'appInfos-ageRatingDeclaration-get_to_one_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AgeRatingDeclarationResponseSchema) } },
          description: 'Related resource',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['AppInfos'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'appInfos-appInfoLocalizations-get_to_many_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppInfoLocalizationsResponseSchema) } },
          description: 'List of related resources',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['AppInfos'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'appInfos-primaryCategory-get_to_one_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppCategoryResponseSchema) } },
          description: 'Related resource',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['AppInfos'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'appInfos-primarySubcategoryOne-get_to_one_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppCategoryResponseSchema) } },
          description: 'Related resource',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['AppInfos'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'appInfos-primarySubcategoryTwo-get_to_one_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppCategoryResponseSchema) } },
          description: 'Related resource',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['AppInfos'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'appInfos-secondaryCategory-get_to_one_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppCategoryResponseSchema) } },
          description: 'Related resource',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['AppInfos'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'appInfos-secondarySubcategoryOne-get_to_one_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppCategoryResponseSchema) } },
          description: 'Related resource',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['AppInfos'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'appInfos-secondarySubcategoryTwo-get_to_one_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppCategoryResponseSchema) } },
          description: 'Related resource',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['AppInfos'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
  .post(
    '/v1/appPreOrders',
    describeRoute({
      operationId: 'appPreOrders-create_instance',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(AppPreOrderResponseSchema) } },
          description: 'Single AppPreOrder',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppPreOrders'],
    }),
    validator('json', AppPreOrderCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPreOrders/:id',
    describeRoute({
      operationId: 'appPreOrders-get_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppPreOrderResponseSchema) } },
          description: 'Single AppPreOrder',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['AppPreOrders'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
  .delete(
    '/v1/appPreOrders/:id',
    describeRoute({
      operationId: 'appPreOrders-delete_instance',
      responses: {
        '204': { description: 'Success (no content)' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppPreOrders'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appPreOrders/:id',
    describeRoute({
      operationId: 'appPreOrders-update_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppPreOrderResponseSchema) } },
          description: 'Single AppPreOrder',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppPreOrders'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', AppPreOrderUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/appPreviewSets',
    describeRoute({
      operationId: 'appPreviewSets-create_instance',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(AppPreviewSetResponseSchema) } },
          description: 'Single AppPreviewSet',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppPreviewSets'],
    }),
    validator('json', AppPreviewSetCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPreviewSets/:id',
    describeRoute({
      operationId: 'appPreviewSets-get_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppPreviewSetResponseSchema) } },
          description: 'Single AppPreviewSet',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['AppPreviewSets'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
  .delete(
    '/v1/appPreviewSets/:id',
    describeRoute({
      operationId: 'appPreviewSets-delete_instance',
      responses: {
        '204': { description: 'Success (no content)' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppPreviewSets'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPreviewSets/:id/appPreviews',
    describeRoute({
      operationId: 'appPreviewSets-appPreviews-get_to_many_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppPreviewsResponseSchema) } },
          description: 'List of related resources',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['AppPreviewSets'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'appPreviewSets-appPreviews-get_to_many_relationship',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(AppPreviewSetAppPreviewsLinkagesResponseSchema),
            },
          },
          description: 'List of related linkages',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['AppPreviewSets'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'appPreviewSets-appPreviews-replace_to_many_relationship',
      responses: {
        '204': { description: 'Success (no content)' },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppPreviewSets'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', AppPreviewSetAppPreviewsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/appPreviews',
    describeRoute({
      operationId: 'appPreviews-create_instance',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(AppPreviewResponseSchema) } },
          description: 'Single AppPreview',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppPreviews'],
    }),
    validator('json', AppPreviewCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPreviews/:id',
    describeRoute({
      operationId: 'appPreviews-get_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppPreviewResponseSchema) } },
          description: 'Single AppPreview',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['AppPreviews'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
  .delete(
    '/v1/appPreviews/:id',
    describeRoute({
      operationId: 'appPreviews-delete_instance',
      responses: {
        '204': { description: 'Success (no content)' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppPreviews'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appPreviews/:id',
    describeRoute({
      operationId: 'appPreviews-update_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppPreviewResponseSchema) } },
          description: 'Single AppPreview',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppPreviews'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', AppPreviewUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPricePoints',
    describeRoute({
      operationId: 'appPricePoints-get_collection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppPricePointsResponseSchema) } },
          description: 'List of AppPricePoints',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
      },
      tags: ['AppPricePoints'],
    }),
    validator(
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
    describeRoute({
      operationId: 'appPricePoints-get_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppPricePointResponseSchema) } },
          description: 'Single AppPricePoint',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['AppPricePoints'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'appPricePoints-territory-get_to_one_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TerritoryResponseSchema) } },
          description: 'Related resource',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['AppPricePoints'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'appPriceTiers-get_collection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppPriceTiersResponseSchema) } },
          description: 'List of AppPriceTiers',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
      },
      tags: ['AppPriceTiers'],
    }),
    validator(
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
    describeRoute({
      operationId: 'appPriceTiers-get_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppPriceTierResponseSchema) } },
          description: 'Single AppPriceTier',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['AppPriceTiers'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'appPriceTiers-pricePoints-get_to_many_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppPricePointsResponseSchema) } },
          description: 'List of related resources',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['AppPriceTiers'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'appPrices-get_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppPriceResponseSchema) } },
          description: 'Single AppPrice',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['AppPrices'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
  .post(
    '/v1/appScreenshotSets',
    describeRoute({
      operationId: 'appScreenshotSets-create_instance',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(AppScreenshotSetResponseSchema) } },
          description: 'Single AppScreenshotSet',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppScreenshotSets'],
    }),
    validator('json', AppScreenshotSetCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appScreenshotSets/:id',
    describeRoute({
      operationId: 'appScreenshotSets-get_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppScreenshotSetResponseSchema) } },
          description: 'Single AppScreenshotSet',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['AppScreenshotSets'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
  .delete(
    '/v1/appScreenshotSets/:id',
    describeRoute({
      operationId: 'appScreenshotSets-delete_instance',
      responses: {
        '204': { description: 'Success (no content)' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppScreenshotSets'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appScreenshotSets/:id/appScreenshots',
    describeRoute({
      operationId: 'appScreenshotSets-appScreenshots-get_to_many_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppScreenshotsResponseSchema) } },
          description: 'List of related resources',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['AppScreenshotSets'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'appScreenshotSets-appScreenshots-get_to_many_relationship',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(AppScreenshotSetAppScreenshotsLinkagesResponseSchema),
            },
          },
          description: 'List of related linkages',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['AppScreenshotSets'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'appScreenshotSets-appScreenshots-replace_to_many_relationship',
      responses: {
        '204': { description: 'Success (no content)' },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppScreenshotSets'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', AppScreenshotSetAppScreenshotsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/appScreenshots',
    describeRoute({
      operationId: 'appScreenshots-create_instance',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(AppScreenshotResponseSchema) } },
          description: 'Single AppScreenshot',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppScreenshots'],
    }),
    validator('json', AppScreenshotCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appScreenshots/:id',
    describeRoute({
      operationId: 'appScreenshots-get_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppScreenshotResponseSchema) } },
          description: 'Single AppScreenshot',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['AppScreenshots'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
  .delete(
    '/v1/appScreenshots/:id',
    describeRoute({
      operationId: 'appScreenshots-delete_instance',
      responses: {
        '204': { description: 'Success (no content)' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppScreenshots'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appScreenshots/:id',
    describeRoute({
      operationId: 'appScreenshots-update_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppScreenshotResponseSchema) } },
          description: 'Single AppScreenshot',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppScreenshots'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', AppScreenshotUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/appStoreReviewAttachments',
    describeRoute({
      operationId: 'appStoreReviewAttachments-create_instance',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(AppStoreReviewAttachmentResponseSchema) },
          },
          description: 'Single AppStoreReviewAttachment',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppStoreReviewAttachments'],
    }),
    validator('json', AppStoreReviewAttachmentCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreReviewAttachments/:id',
    describeRoute({
      operationId: 'appStoreReviewAttachments-get_instance',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AppStoreReviewAttachmentResponseSchema) },
          },
          description: 'Single AppStoreReviewAttachment',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['AppStoreReviewAttachments'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'appStoreReviewAttachments-delete_instance',
      responses: {
        '204': { description: 'Success (no content)' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppStoreReviewAttachments'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appStoreReviewAttachments/:id',
    describeRoute({
      operationId: 'appStoreReviewAttachments-update_instance',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AppStoreReviewAttachmentResponseSchema) },
          },
          description: 'Single AppStoreReviewAttachment',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppStoreReviewAttachments'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', AppStoreReviewAttachmentUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/appStoreReviewDetails',
    describeRoute({
      operationId: 'appStoreReviewDetails-create_instance',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(AppStoreReviewDetailResponseSchema) } },
          description: 'Single AppStoreReviewDetail',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppStoreReviewDetails'],
    }),
    validator('json', AppStoreReviewDetailCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreReviewDetails/:id',
    describeRoute({
      operationId: 'appStoreReviewDetails-get_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppStoreReviewDetailResponseSchema) } },
          description: 'Single AppStoreReviewDetail',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['AppStoreReviewDetails'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'appStoreReviewDetails-update_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppStoreReviewDetailResponseSchema) } },
          description: 'Single AppStoreReviewDetail',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppStoreReviewDetails'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', AppStoreReviewDetailUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreReviewDetails/:id/appStoreReviewAttachments',
    describeRoute({
      operationId: 'appStoreReviewDetails-appStoreReviewAttachments-get_to_many_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AppStoreReviewAttachmentsResponseSchema) },
          },
          description: 'List of related resources',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['AppStoreReviewDetails'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'appStoreVersionLocalizations-create_instance',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(AppStoreVersionLocalizationResponseSchema) },
          },
          description: 'Single AppStoreVersionLocalization',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppStoreVersionLocalizations'],
    }),
    validator('json', AppStoreVersionLocalizationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersionLocalizations/:id',
    describeRoute({
      operationId: 'appStoreVersionLocalizations-get_instance',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AppStoreVersionLocalizationResponseSchema) },
          },
          description: 'Single AppStoreVersionLocalization',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['AppStoreVersionLocalizations'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'appStoreVersionLocalizations-delete_instance',
      responses: {
        '204': { description: 'Success (no content)' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppStoreVersionLocalizations'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appStoreVersionLocalizations/:id',
    describeRoute({
      operationId: 'appStoreVersionLocalizations-update_instance',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AppStoreVersionLocalizationResponseSchema) },
          },
          description: 'Single AppStoreVersionLocalization',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppStoreVersionLocalizations'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', AppStoreVersionLocalizationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersionLocalizations/:id/appPreviewSets',
    describeRoute({
      operationId: 'appStoreVersionLocalizations-appPreviewSets-get_to_many_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppPreviewSetsResponseSchema) } },
          description: 'List of related resources',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['AppStoreVersionLocalizations'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'appStoreVersionLocalizations-appScreenshotSets-get_to_many_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppScreenshotSetsResponseSchema) } },
          description: 'List of related resources',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['AppStoreVersionLocalizations'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'appStoreVersionPhasedReleases-create_instance',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(AppStoreVersionPhasedReleaseResponseSchema) },
          },
          description: 'Single AppStoreVersionPhasedRelease',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppStoreVersionPhasedReleases'],
    }),
    validator('json', AppStoreVersionPhasedReleaseCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/appStoreVersionPhasedReleases/:id',
    describeRoute({
      operationId: 'appStoreVersionPhasedReleases-delete_instance',
      responses: {
        '204': { description: 'Success (no content)' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppStoreVersionPhasedReleases'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appStoreVersionPhasedReleases/:id',
    describeRoute({
      operationId: 'appStoreVersionPhasedReleases-update_instance',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AppStoreVersionPhasedReleaseResponseSchema) },
          },
          description: 'Single AppStoreVersionPhasedRelease',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppStoreVersionPhasedReleases'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', AppStoreVersionPhasedReleaseUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/appStoreVersionSubmissions',
    describeRoute({
      operationId: 'appStoreVersionSubmissions-create_instance',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(AppStoreVersionSubmissionResponseSchema) },
          },
          description: 'Single AppStoreVersionSubmission',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppStoreVersionSubmissions'],
    }),
    validator('json', AppStoreVersionSubmissionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/appStoreVersionSubmissions/:id',
    describeRoute({
      operationId: 'appStoreVersionSubmissions-delete_instance',
      responses: {
        '204': { description: 'Success (no content)' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppStoreVersionSubmissions'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/appStoreVersions',
    describeRoute({
      operationId: 'appStoreVersions-create_instance',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(AppStoreVersionResponseSchema) } },
          description: 'Single AppStoreVersion',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppStoreVersions'],
    }),
    validator('json', AppStoreVersionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersions/:id',
    describeRoute({
      operationId: 'appStoreVersions-get_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppStoreVersionResponseSchema) } },
          description: 'Single AppStoreVersion',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['AppStoreVersions'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
  .delete(
    '/v1/appStoreVersions/:id',
    describeRoute({
      operationId: 'appStoreVersions-delete_instance',
      responses: {
        '204': { description: 'Success (no content)' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppStoreVersions'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appStoreVersions/:id',
    describeRoute({
      operationId: 'appStoreVersions-update_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppStoreVersionResponseSchema) } },
          description: 'Single AppStoreVersion',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppStoreVersions'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', AppStoreVersionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersions/:id/ageRatingDeclaration',
    describeRoute({
      deprecated: true,
      operationId: 'appStoreVersions-ageRatingDeclaration-get_to_one_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AgeRatingDeclarationResponseSchema) } },
          description: 'Related resource',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['AppStoreVersions'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'appStoreVersions-appStoreReviewDetail-get_to_one_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppStoreReviewDetailResponseSchema) } },
          description: 'Related resource',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['AppStoreVersions'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'appStoreVersions-appStoreVersionLocalizations-get_to_many_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AppStoreVersionLocalizationsResponseSchema) },
          },
          description: 'List of related resources',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['AppStoreVersions'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'appStoreVersions-appStoreVersionPhasedRelease-get_to_one_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AppStoreVersionPhasedReleaseResponseSchema) },
          },
          description: 'Related resource',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['AppStoreVersions'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'appStoreVersions-appStoreVersionSubmission-get_to_one_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AppStoreVersionSubmissionResponseSchema) },
          },
          description: 'Related resource',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['AppStoreVersions'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'appStoreVersions-build-get_to_one_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BuildResponseSchema) } },
          description: 'Related resource',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['AppStoreVersions'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'appStoreVersions-idfaDeclaration-get_to_one_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IdfaDeclarationResponseSchema) } },
          description: 'Related resource',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['AppStoreVersions'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'appStoreVersions-build-get_to_one_relationship',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AppStoreVersionBuildLinkageResponseSchema) },
          },
          description: 'Related linkage',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['AppStoreVersions'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appStoreVersions/:id/relationships/build',
    describeRoute({
      operationId: 'appStoreVersions-build-update_to_one_relationship',
      responses: {
        '204': { description: 'Success (no content)' },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppStoreVersions'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', AppStoreVersionBuildLinkageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersions/:id/routingAppCoverage',
    describeRoute({
      operationId: 'appStoreVersions-routingAppCoverage-get_to_one_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RoutingAppCoverageResponseSchema) } },
          description: 'Related resource',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['AppStoreVersions'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'apps-get_collection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppsResponseSchema) } },
          description: 'List of Apps',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
      },
      tags: ['Apps'],
    }),
    validator(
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
    describeRoute({
      operationId: 'apps-get_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppResponseSchema) } },
          description: 'Single App',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['Apps'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'apps-update_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppResponseSchema) } },
          description: 'Single App',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['Apps'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', AppUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/appInfos',
    describeRoute({
      operationId: 'apps-appInfos-get_to_many_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppInfosResponseSchema) } },
          description: 'List of related resources',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['Apps'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'apps-appStoreVersions-get_to_many_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppStoreVersionsResponseSchema) } },
          description: 'List of related resources',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['Apps'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'apps-availableTerritories-get_to_many_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TerritoriesResponseSchema) } },
          description: 'List of related resources',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['Apps'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'apps-betaAppLocalizations-get_to_many_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BetaAppLocalizationsResponseSchema) } },
          description: 'List of related resources',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['Apps'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'apps-betaAppReviewDetail-get_to_one_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BetaAppReviewDetailResponseSchema) } },
          description: 'Related resource',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['Apps'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'apps-betaGroups-get_to_many_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BetaGroupsResponseSchema) } },
          description: 'List of related resources',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['Apps'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'apps-betaLicenseAgreement-get_to_one_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BetaLicenseAgreementResponseSchema) } },
          description: 'Related resource',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['Apps'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'apps-builds-get_to_many_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BuildsResponseSchema) } },
          description: 'List of related resources',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['Apps'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'apps-endUserLicenseAgreement-get_to_one_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(EndUserLicenseAgreementResponseSchema) },
          },
          description: 'Related resource',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['Apps'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'apps-gameCenterEnabledVersions-get_to_many_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GameCenterEnabledVersionsResponseSchema) },
          },
          description: 'List of related resources',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['Apps'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'apps-inAppPurchases-get_to_many_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InAppPurchasesResponseSchema) } },
          description: 'List of related resources',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['Apps'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'apps-perfPowerMetrics-get_to_many_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PerfPowerMetricsResponseSchema) } },
          description: 'List of related resources',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['Apps'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'apps-preOrder-get_to_one_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppPreOrderResponseSchema) } },
          description: 'Related resource',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['Apps'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'apps-preReleaseVersions-get_to_many_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PreReleaseVersionsResponseSchema) } },
          description: 'List of related resources',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['Apps'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'apps-prices-get_to_many_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppPricesResponseSchema) } },
          description: 'List of related resources',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['Apps'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'apps-betaTesters-delete_to_many_relationship',
      responses: {
        '204': { description: 'Success (no content)' },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['Apps'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', AppBetaTestersLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaAppLocalizations',
    describeRoute({
      operationId: 'betaAppLocalizations-get_collection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BetaAppLocalizationsResponseSchema) } },
          description: 'List of BetaAppLocalizations',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
      },
      tags: ['BetaAppLocalizations'],
    }),
    validator(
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
    describeRoute({
      operationId: 'betaAppLocalizations-create_instance',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(BetaAppLocalizationResponseSchema) } },
          description: 'Single BetaAppLocalization',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaAppLocalizations'],
    }),
    validator('json', BetaAppLocalizationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaAppLocalizations/:id',
    describeRoute({
      operationId: 'betaAppLocalizations-get_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BetaAppLocalizationResponseSchema) } },
          description: 'Single BetaAppLocalization',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['BetaAppLocalizations'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
  .delete(
    '/v1/betaAppLocalizations/:id',
    describeRoute({
      operationId: 'betaAppLocalizations-delete_instance',
      responses: {
        '204': { description: 'Success (no content)' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaAppLocalizations'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/betaAppLocalizations/:id',
    describeRoute({
      operationId: 'betaAppLocalizations-update_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BetaAppLocalizationResponseSchema) } },
          description: 'Single BetaAppLocalization',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaAppLocalizations'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', BetaAppLocalizationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaAppLocalizations/:id/app',
    describeRoute({
      operationId: 'betaAppLocalizations-app-get_to_one_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppResponseSchema) } },
          description: 'Related resource',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['BetaAppLocalizations'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'betaAppReviewDetails-get_collection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BetaAppReviewDetailsResponseSchema) } },
          description: 'List of BetaAppReviewDetails',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
      },
      tags: ['BetaAppReviewDetails'],
    }),
    validator(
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
    describeRoute({
      operationId: 'betaAppReviewDetails-get_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BetaAppReviewDetailResponseSchema) } },
          description: 'Single BetaAppReviewDetail',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['BetaAppReviewDetails'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'betaAppReviewDetails-update_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BetaAppReviewDetailResponseSchema) } },
          description: 'Single BetaAppReviewDetail',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaAppReviewDetails'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', BetaAppReviewDetailUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaAppReviewDetails/:id/app',
    describeRoute({
      operationId: 'betaAppReviewDetails-app-get_to_one_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppResponseSchema) } },
          description: 'Related resource',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['BetaAppReviewDetails'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'betaAppReviewSubmissions-get_collection',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BetaAppReviewSubmissionsResponseSchema) },
          },
          description: 'List of BetaAppReviewSubmissions',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
      },
      tags: ['BetaAppReviewSubmissions'],
    }),
    validator(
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
    describeRoute({
      operationId: 'betaAppReviewSubmissions-create_instance',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(BetaAppReviewSubmissionResponseSchema) },
          },
          description: 'Single BetaAppReviewSubmission',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaAppReviewSubmissions'],
    }),
    validator('json', BetaAppReviewSubmissionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaAppReviewSubmissions/:id',
    describeRoute({
      operationId: 'betaAppReviewSubmissions-get_instance',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BetaAppReviewSubmissionResponseSchema) },
          },
          description: 'Single BetaAppReviewSubmission',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['BetaAppReviewSubmissions'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'betaAppReviewSubmissions-build-get_to_one_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BuildResponseSchema) } },
          description: 'Related resource',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['BetaAppReviewSubmissions'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'betaBuildLocalizations-get_collection',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BetaBuildLocalizationsResponseSchema) },
          },
          description: 'List of BetaBuildLocalizations',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
      },
      tags: ['BetaBuildLocalizations'],
    }),
    validator(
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
    describeRoute({
      operationId: 'betaBuildLocalizations-create_instance',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(BetaBuildLocalizationResponseSchema) },
          },
          description: 'Single BetaBuildLocalization',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaBuildLocalizations'],
    }),
    validator('json', BetaBuildLocalizationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaBuildLocalizations/:id',
    describeRoute({
      operationId: 'betaBuildLocalizations-get_instance',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BetaBuildLocalizationResponseSchema) },
          },
          description: 'Single BetaBuildLocalization',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['BetaBuildLocalizations'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
  .delete(
    '/v1/betaBuildLocalizations/:id',
    describeRoute({
      operationId: 'betaBuildLocalizations-delete_instance',
      responses: {
        '204': { description: 'Success (no content)' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaBuildLocalizations'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/betaBuildLocalizations/:id',
    describeRoute({
      operationId: 'betaBuildLocalizations-update_instance',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BetaBuildLocalizationResponseSchema) },
          },
          description: 'Single BetaBuildLocalization',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaBuildLocalizations'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', BetaBuildLocalizationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaBuildLocalizations/:id/build',
    describeRoute({
      operationId: 'betaBuildLocalizations-build-get_to_one_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BuildResponseSchema) } },
          description: 'Related resource',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['BetaBuildLocalizations'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'betaGroups-get_collection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BetaGroupsResponseSchema) } },
          description: 'List of BetaGroups',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
      },
      tags: ['BetaGroups'],
    }),
    validator(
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
  .post(
    '/v1/betaGroups',
    describeRoute({
      operationId: 'betaGroups-create_instance',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(BetaGroupResponseSchema) } },
          description: 'Single BetaGroup',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaGroups'],
    }),
    validator('json', BetaGroupCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaGroups/:id',
    describeRoute({
      operationId: 'betaGroups-get_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BetaGroupResponseSchema) } },
          description: 'Single BetaGroup',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['BetaGroups'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
  .delete(
    '/v1/betaGroups/:id',
    describeRoute({
      operationId: 'betaGroups-delete_instance',
      responses: {
        '204': { description: 'Success (no content)' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaGroups'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/betaGroups/:id',
    describeRoute({
      operationId: 'betaGroups-update_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BetaGroupResponseSchema) } },
          description: 'Single BetaGroup',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaGroups'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', BetaGroupUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaGroups/:id/app',
    describeRoute({
      operationId: 'betaGroups-app-get_to_one_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppResponseSchema) } },
          description: 'Related resource',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['BetaGroups'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'betaGroups-betaTesters-get_to_many_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BetaTestersResponseSchema) } },
          description: 'List of related resources',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['BetaGroups'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'betaGroups-builds-get_to_many_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BuildsResponseSchema) } },
          description: 'List of related resources',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['BetaGroups'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'betaGroups-betaTesters-get_to_many_relationship',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BetaGroupBetaTestersLinkagesResponseSchema) },
          },
          description: 'List of related linkages',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['BetaGroups'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'betaGroups-betaTesters-create_to_many_relationship',
      responses: {
        '204': { description: 'Success (no content)' },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaGroups'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', BetaGroupBetaTestersLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/betaGroups/:id/relationships/betaTesters',
    describeRoute({
      operationId: 'betaGroups-betaTesters-delete_to_many_relationship',
      responses: {
        '204': { description: 'Success (no content)' },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaGroups'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', BetaGroupBetaTestersLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaGroups/:id/relationships/builds',
    describeRoute({
      operationId: 'betaGroups-builds-get_to_many_relationship',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BetaGroupBuildsLinkagesResponseSchema) },
          },
          description: 'List of related linkages',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['BetaGroups'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'betaGroups-builds-create_to_many_relationship',
      responses: {
        '204': { description: 'Success (no content)' },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaGroups'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', BetaGroupBuildsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/betaGroups/:id/relationships/builds',
    describeRoute({
      operationId: 'betaGroups-builds-delete_to_many_relationship',
      responses: {
        '204': { description: 'Success (no content)' },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaGroups'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', BetaGroupBuildsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaLicenseAgreements',
    describeRoute({
      operationId: 'betaLicenseAgreements-get_collection',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BetaLicenseAgreementsResponseSchema) },
          },
          description: 'List of BetaLicenseAgreements',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
      },
      tags: ['BetaLicenseAgreements'],
    }),
    validator(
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
    describeRoute({
      operationId: 'betaLicenseAgreements-get_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BetaLicenseAgreementResponseSchema) } },
          description: 'Single BetaLicenseAgreement',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['BetaLicenseAgreements'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'betaLicenseAgreements-update_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BetaLicenseAgreementResponseSchema) } },
          description: 'Single BetaLicenseAgreement',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaLicenseAgreements'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', BetaLicenseAgreementUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaLicenseAgreements/:id/app',
    describeRoute({
      operationId: 'betaLicenseAgreements-app-get_to_one_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppResponseSchema) } },
          description: 'Related resource',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['BetaLicenseAgreements'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'betaTesterInvitations-create_instance',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(BetaTesterInvitationResponseSchema) } },
          description: 'Single BetaTesterInvitation',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaTesterInvitations'],
    }),
    validator('json', BetaTesterInvitationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaTesters',
    describeRoute({
      operationId: 'betaTesters-get_collection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BetaTestersResponseSchema) } },
          description: 'List of BetaTesters',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
      },
      tags: ['BetaTesters'],
    }),
    validator(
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
  .post(
    '/v1/betaTesters',
    describeRoute({
      operationId: 'betaTesters-create_instance',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(BetaTesterResponseSchema) } },
          description: 'Single BetaTester',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaTesters'],
    }),
    validator('json', BetaTesterCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaTesters/:id',
    describeRoute({
      operationId: 'betaTesters-get_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BetaTesterResponseSchema) } },
          description: 'Single BetaTester',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['BetaTesters'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
  .delete(
    '/v1/betaTesters/:id',
    describeRoute({
      operationId: 'betaTesters-delete_instance',
      responses: {
        '204': { description: 'Success (no content)' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaTesters'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaTesters/:id/apps',
    describeRoute({
      operationId: 'betaTesters-apps-get_to_many_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppsResponseSchema) } },
          description: 'List of related resources',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['BetaTesters'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'betaTesters-betaGroups-get_to_many_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BetaGroupsResponseSchema) } },
          description: 'List of related resources',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['BetaTesters'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'betaTesters-builds-get_to_many_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BuildsResponseSchema) } },
          description: 'List of related resources',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['BetaTesters'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'betaTesters-apps-get_to_many_relationship',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BetaTesterAppsLinkagesResponseSchema) },
          },
          description: 'List of related linkages',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['BetaTesters'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'betaTesters-apps-delete_to_many_relationship',
      responses: {
        '204': { description: 'Success (no content)' },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaTesters'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', BetaTesterAppsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaTesters/:id/relationships/betaGroups',
    describeRoute({
      operationId: 'betaTesters-betaGroups-get_to_many_relationship',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BetaTesterBetaGroupsLinkagesResponseSchema) },
          },
          description: 'List of related linkages',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['BetaTesters'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'betaTesters-betaGroups-create_to_many_relationship',
      responses: {
        '204': { description: 'Success (no content)' },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaTesters'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', BetaTesterBetaGroupsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/betaTesters/:id/relationships/betaGroups',
    describeRoute({
      operationId: 'betaTesters-betaGroups-delete_to_many_relationship',
      responses: {
        '204': { description: 'Success (no content)' },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaTesters'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', BetaTesterBetaGroupsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaTesters/:id/relationships/builds',
    describeRoute({
      operationId: 'betaTesters-builds-get_to_many_relationship',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BetaTesterBuildsLinkagesResponseSchema) },
          },
          description: 'List of related linkages',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['BetaTesters'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'betaTesters-builds-create_to_many_relationship',
      responses: {
        '204': { description: 'Success (no content)' },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaTesters'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', BetaTesterBuildsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/betaTesters/:id/relationships/builds',
    describeRoute({
      operationId: 'betaTesters-builds-delete_to_many_relationship',
      responses: {
        '204': { description: 'Success (no content)' },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaTesters'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', BetaTesterBuildsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/buildBetaDetails',
    describeRoute({
      operationId: 'buildBetaDetails-get_collection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BuildBetaDetailsResponseSchema) } },
          description: 'List of BuildBetaDetails',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
      },
      tags: ['BuildBetaDetails'],
    }),
    validator(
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
    describeRoute({
      operationId: 'buildBetaDetails-get_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BuildBetaDetailResponseSchema) } },
          description: 'Single BuildBetaDetail',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['BuildBetaDetails'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'buildBetaDetails-update_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BuildBetaDetailResponseSchema) } },
          description: 'Single BuildBetaDetail',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BuildBetaDetails'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', BuildBetaDetailUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/buildBetaDetails/:id/build',
    describeRoute({
      operationId: 'buildBetaDetails-build-get_to_one_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BuildResponseSchema) } },
          description: 'Related resource',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['BuildBetaDetails'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'buildBetaNotifications-create_instance',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(BuildBetaNotificationResponseSchema) },
          },
          description: 'Single BuildBetaNotification',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BuildBetaNotifications'],
    }),
    validator('json', BuildBetaNotificationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds',
    describeRoute({
      operationId: 'builds-get_collection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BuildsResponseSchema) } },
          description: 'List of Builds',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
      },
      tags: ['Builds'],
    }),
    validator(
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
    describeRoute({
      operationId: 'builds-get_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BuildResponseSchema) } },
          description: 'Single Build',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['Builds'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'builds-update_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BuildResponseSchema) } },
          description: 'Single Build',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['Builds'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', BuildUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/app',
    describeRoute({
      operationId: 'builds-app-get_to_one_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppResponseSchema) } },
          description: 'Related resource',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['Builds'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'builds-appEncryptionDeclaration-get_to_one_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AppEncryptionDeclarationResponseSchema) },
          },
          description: 'Related resource',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['Builds'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'builds-appStoreVersion-get_to_one_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppStoreVersionResponseSchema) } },
          description: 'Related resource',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['Builds'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'builds-betaAppReviewSubmission-get_to_one_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BetaAppReviewSubmissionResponseSchema) },
          },
          description: 'Related resource',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['Builds'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'builds-betaBuildLocalizations-get_to_many_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BetaBuildLocalizationsResponseSchema) },
          },
          description: 'List of related resources',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['Builds'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'builds-buildBetaDetail-get_to_one_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BuildBetaDetailResponseSchema) } },
          description: 'Related resource',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['Builds'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'builds-diagnosticSignatures-get_to_many_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DiagnosticSignaturesResponseSchema) } },
          description: 'List of related resources',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['Builds'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'builds-icons-get_to_many_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BuildIconsResponseSchema) } },
          description: 'List of related resources',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['Builds'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'builds-individualTesters-get_to_many_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BetaTestersResponseSchema) } },
          description: 'List of related resources',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['Builds'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'builds-perfPowerMetrics-get_to_many_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PerfPowerMetricsResponseSchema) } },
          description: 'List of related resources',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['Builds'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'builds-preReleaseVersion-get_to_one_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PrereleaseVersionResponseSchema) } },
          description: 'Related resource',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['Builds'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'builds-appEncryptionDeclaration-get_to_one_relationship',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(BuildAppEncryptionDeclarationLinkageResponseSchema),
            },
          },
          description: 'Related linkage',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['Builds'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/builds/:id/relationships/appEncryptionDeclaration',
    describeRoute({
      operationId: 'builds-appEncryptionDeclaration-update_to_one_relationship',
      responses: {
        '204': { description: 'Success (no content)' },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['Builds'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', BuildAppEncryptionDeclarationLinkageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/builds/:id/relationships/betaGroups',
    describeRoute({
      operationId: 'builds-betaGroups-create_to_many_relationship',
      responses: {
        '204': { description: 'Success (no content)' },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['Builds'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', BuildBetaGroupsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/builds/:id/relationships/betaGroups',
    describeRoute({
      operationId: 'builds-betaGroups-delete_to_many_relationship',
      responses: {
        '204': { description: 'Success (no content)' },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['Builds'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', BuildBetaGroupsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/relationships/individualTesters',
    describeRoute({
      operationId: 'builds-individualTesters-get_to_many_relationship',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BuildIndividualTestersLinkagesResponseSchema) },
          },
          description: 'List of related linkages',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['Builds'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'builds-individualTesters-create_to_many_relationship',
      responses: {
        '204': { description: 'Success (no content)' },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['Builds'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', BuildIndividualTestersLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/builds/:id/relationships/individualTesters',
    describeRoute({
      operationId: 'builds-individualTesters-delete_to_many_relationship',
      responses: {
        '204': { description: 'Success (no content)' },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['Builds'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', BuildIndividualTestersLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/bundleIdCapabilities',
    describeRoute({
      operationId: 'bundleIdCapabilities-create_instance',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(BundleIdCapabilityResponseSchema) } },
          description: 'Single BundleIdCapability',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BundleIdCapabilities'],
    }),
    validator('json', BundleIdCapabilityCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/bundleIdCapabilities/:id',
    describeRoute({
      operationId: 'bundleIdCapabilities-delete_instance',
      responses: {
        '204': { description: 'Success (no content)' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BundleIdCapabilities'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/bundleIdCapabilities/:id',
    describeRoute({
      operationId: 'bundleIdCapabilities-update_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BundleIdCapabilityResponseSchema) } },
          description: 'Single BundleIdCapability',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BundleIdCapabilities'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', BundleIdCapabilityUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/bundleIds',
    describeRoute({
      operationId: 'bundleIds-get_collection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BundleIdsResponseSchema) } },
          description: 'List of BundleIds',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
      },
      tags: ['BundleIds'],
    }),
    validator(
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
  .post(
    '/v1/bundleIds',
    describeRoute({
      operationId: 'bundleIds-create_instance',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(BundleIdResponseSchema) } },
          description: 'Single BundleId',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BundleIds'],
    }),
    validator('json', BundleIdCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/bundleIds/:id',
    describeRoute({
      operationId: 'bundleIds-get_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BundleIdResponseSchema) } },
          description: 'Single BundleId',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['BundleIds'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
  .delete(
    '/v1/bundleIds/:id',
    describeRoute({
      operationId: 'bundleIds-delete_instance',
      responses: {
        '204': { description: 'Success (no content)' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BundleIds'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/bundleIds/:id',
    describeRoute({
      operationId: 'bundleIds-update_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BundleIdResponseSchema) } },
          description: 'Single BundleId',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BundleIds'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', BundleIdUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/bundleIds/:id/app',
    describeRoute({
      operationId: 'bundleIds-app-get_to_one_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppResponseSchema) } },
          description: 'Related resource',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['BundleIds'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'bundleIds-bundleIdCapabilities-get_to_many_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BundleIdCapabilitiesResponseSchema) } },
          description: 'List of related resources',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['BundleIds'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'bundleIds-profiles-get_to_many_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProfilesResponseSchema) } },
          description: 'List of related resources',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['BundleIds'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'certificates-get_collection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CertificatesResponseSchema) } },
          description: 'List of Certificates',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
      },
      tags: ['Certificates'],
    }),
    validator(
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
  .post(
    '/v1/certificates',
    describeRoute({
      operationId: 'certificates-create_instance',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(CertificateResponseSchema) } },
          description: 'Single Certificate',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['Certificates'],
    }),
    validator('json', CertificateCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/certificates/:id',
    describeRoute({
      operationId: 'certificates-get_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CertificateResponseSchema) } },
          description: 'Single Certificate',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['Certificates'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
  .delete(
    '/v1/certificates/:id',
    describeRoute({
      operationId: 'certificates-delete_instance',
      responses: {
        '204': { description: 'Success (no content)' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['Certificates'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/devices',
    describeRoute({
      operationId: 'devices-get_collection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DevicesResponseSchema) } },
          description: 'List of Devices',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
      },
      tags: ['Devices'],
    }),
    validator(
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
  .post(
    '/v1/devices',
    describeRoute({
      operationId: 'devices-create_instance',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(DeviceResponseSchema) } },
          description: 'Single Device',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['Devices'],
    }),
    validator('json', DeviceCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/devices/:id',
    describeRoute({
      operationId: 'devices-get_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceResponseSchema) } },
          description: 'Single Device',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['Devices'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'devices-update_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceResponseSchema) } },
          description: 'Single Device',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['Devices'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', DeviceUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/diagnosticSignatures/:id/logs',
    describeRoute({
      operationId: 'diagnosticSignatures-logs-get_to_many_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DiagnosticLogsResponseSchema) } },
          description: 'List of related resources',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['DiagnosticSignatures'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'endUserLicenseAgreements-create_instance',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(EndUserLicenseAgreementResponseSchema) },
          },
          description: 'Single EndUserLicenseAgreement',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['EndUserLicenseAgreements'],
    }),
    validator('json', EndUserLicenseAgreementCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/endUserLicenseAgreements/:id',
    describeRoute({
      operationId: 'endUserLicenseAgreements-get_instance',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(EndUserLicenseAgreementResponseSchema) },
          },
          description: 'Single EndUserLicenseAgreement',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['EndUserLicenseAgreements'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'endUserLicenseAgreements-delete_instance',
      responses: {
        '204': { description: 'Success (no content)' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['EndUserLicenseAgreements'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/endUserLicenseAgreements/:id',
    describeRoute({
      operationId: 'endUserLicenseAgreements-update_instance',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(EndUserLicenseAgreementResponseSchema) },
          },
          description: 'Single EndUserLicenseAgreement',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['EndUserLicenseAgreements'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', EndUserLicenseAgreementUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/endUserLicenseAgreements/:id/territories',
    describeRoute({
      operationId: 'endUserLicenseAgreements-territories-get_to_many_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TerritoriesResponseSchema) } },
          description: 'List of related resources',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['EndUserLicenseAgreements'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'financeReports-get_collection',
      responses: {
        '200': {
          content: { gzip: { schema: resolver(type('File')) } },
          description: 'List of FinanceReports',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
      },
      tags: ['FinanceReports'],
    }),
    validator(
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
    describeRoute({
      operationId: 'gameCenterEnabledVersions-compatibleVersions-get_to_many_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GameCenterEnabledVersionsResponseSchema) },
          },
          description: 'List of related resources',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['GameCenterEnabledVersions'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'gameCenterEnabledVersions-compatibleVersions-get_to_many_relationship',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GameCenterEnabledVersionCompatibleVersionsLinkagesResponseSchema),
            },
          },
          description: 'List of related linkages',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['GameCenterEnabledVersions'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'gameCenterEnabledVersions-compatibleVersions-create_to_many_relationship',
      responses: {
        '204': { description: 'Success (no content)' },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['GameCenterEnabledVersions'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/gameCenterEnabledVersions/:id/relationships/compatibleVersions',
    describeRoute({
      operationId: 'gameCenterEnabledVersions-compatibleVersions-delete_to_many_relationship',
      responses: {
        '204': { description: 'Success (no content)' },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['GameCenterEnabledVersions'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/gameCenterEnabledVersions/:id/relationships/compatibleVersions',
    describeRoute({
      operationId: 'gameCenterEnabledVersions-compatibleVersions-replace_to_many_relationship',
      responses: {
        '204': { description: 'Success (no content)' },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['GameCenterEnabledVersions'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/idfaDeclarations',
    describeRoute({
      operationId: 'idfaDeclarations-create_instance',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(IdfaDeclarationResponseSchema) } },
          description: 'Single IdfaDeclaration',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['IdfaDeclarations'],
    }),
    validator('json', IdfaDeclarationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/idfaDeclarations/:id',
    describeRoute({
      operationId: 'idfaDeclarations-delete_instance',
      responses: {
        '204': { description: 'Success (no content)' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['IdfaDeclarations'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/idfaDeclarations/:id',
    describeRoute({
      operationId: 'idfaDeclarations-update_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IdfaDeclarationResponseSchema) } },
          description: 'Single IdfaDeclaration',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['IdfaDeclarations'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', IdfaDeclarationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/inAppPurchases/:id',
    describeRoute({
      operationId: 'inAppPurchases-get_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InAppPurchaseResponseSchema) } },
          description: 'Single InAppPurchase',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['InAppPurchases'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'preReleaseVersions-get_collection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PreReleaseVersionsResponseSchema) } },
          description: 'List of PreReleaseVersions',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
      },
      tags: ['PreReleaseVersions'],
    }),
    validator(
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
    describeRoute({
      operationId: 'preReleaseVersions-get_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PrereleaseVersionResponseSchema) } },
          description: 'Single PrereleaseVersion',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['PreReleaseVersions'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'preReleaseVersions-app-get_to_one_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppResponseSchema) } },
          description: 'Related resource',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['PreReleaseVersions'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'preReleaseVersions-builds-get_to_many_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BuildsResponseSchema) } },
          description: 'List of related resources',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['PreReleaseVersions'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'profiles-get_collection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProfilesResponseSchema) } },
          description: 'List of Profiles',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
      },
      tags: ['Profiles'],
    }),
    validator(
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
  .post(
    '/v1/profiles',
    describeRoute({
      operationId: 'profiles-create_instance',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ProfileResponseSchema) } },
          description: 'Single Profile',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['Profiles'],
    }),
    validator('json', ProfileCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/profiles/:id',
    describeRoute({
      operationId: 'profiles-get_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProfileResponseSchema) } },
          description: 'Single Profile',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['Profiles'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
  .delete(
    '/v1/profiles/:id',
    describeRoute({
      operationId: 'profiles-delete_instance',
      responses: {
        '204': { description: 'Success (no content)' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['Profiles'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/profiles/:id/bundleId',
    describeRoute({
      operationId: 'profiles-bundleId-get_to_one_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BundleIdResponseSchema) } },
          description: 'Related resource',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['Profiles'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'profiles-certificates-get_to_many_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CertificatesResponseSchema) } },
          description: 'List of related resources',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['Profiles'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'profiles-devices-get_to_many_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DevicesResponseSchema) } },
          description: 'List of related resources',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['Profiles'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'routingAppCoverages-create_instance',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(RoutingAppCoverageResponseSchema) } },
          description: 'Single RoutingAppCoverage',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['RoutingAppCoverages'],
    }),
    validator('json', RoutingAppCoverageCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/routingAppCoverages/:id',
    describeRoute({
      operationId: 'routingAppCoverages-get_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RoutingAppCoverageResponseSchema) } },
          description: 'Single RoutingAppCoverage',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['RoutingAppCoverages'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
  .delete(
    '/v1/routingAppCoverages/:id',
    describeRoute({
      operationId: 'routingAppCoverages-delete_instance',
      responses: {
        '204': { description: 'Success (no content)' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['RoutingAppCoverages'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/routingAppCoverages/:id',
    describeRoute({
      operationId: 'routingAppCoverages-update_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RoutingAppCoverageResponseSchema) } },
          description: 'Single RoutingAppCoverage',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['RoutingAppCoverages'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', RoutingAppCoverageUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/salesReports',
    describeRoute({
      operationId: 'salesReports-get_collection',
      responses: {
        '200': {
          content: { gzip: { schema: resolver(type('File')) } },
          description: 'List of SalesReports',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
      },
      tags: ['SalesReports'],
    }),
    validator(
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
    describeRoute({
      operationId: 'territories-get_collection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TerritoriesResponseSchema) } },
          description: 'List of Territories',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
      },
      tags: ['Territories'],
    }),
    validator(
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
    describeRoute({
      operationId: 'userInvitations-get_collection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserInvitationsResponseSchema) } },
          description: 'List of UserInvitations',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
      },
      tags: ['UserInvitations'],
    }),
    validator(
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
  .post(
    '/v1/userInvitations',
    describeRoute({
      operationId: 'userInvitations-create_instance',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(UserInvitationResponseSchema) } },
          description: 'Single UserInvitation',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['UserInvitations'],
    }),
    validator('json', UserInvitationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/userInvitations/:id',
    describeRoute({
      operationId: 'userInvitations-get_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserInvitationResponseSchema) } },
          description: 'Single UserInvitation',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['UserInvitations'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
  .delete(
    '/v1/userInvitations/:id',
    describeRoute({
      operationId: 'userInvitations-delete_instance',
      responses: {
        '204': { description: 'Success (no content)' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['UserInvitations'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/userInvitations/:id/visibleApps',
    describeRoute({
      operationId: 'userInvitations-visibleApps-get_to_many_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppsResponseSchema) } },
          description: 'List of related resources',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['UserInvitations'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'users-get_collection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UsersResponseSchema) } },
          description: 'List of Users',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
      },
      tags: ['Users'],
    }),
    validator(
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
    describeRoute({
      operationId: 'users-get_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserResponseSchema) } },
          description: 'Single User',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['Users'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
  .delete(
    '/v1/users/:id',
    describeRoute({
      operationId: 'users-delete_instance',
      responses: {
        '204': { description: 'Success (no content)' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['Users'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/users/:id',
    describeRoute({
      operationId: 'users-update_instance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserResponseSchema) } },
          description: 'Single User',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['Users'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', UserUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:id/relationships/visibleApps',
    describeRoute({
      operationId: 'users-visibleApps-get_to_many_relationship',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(UserVisibleAppsLinkagesResponseSchema) },
          },
          description: 'List of related linkages',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['Users'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      operationId: 'users-visibleApps-create_to_many_relationship',
      responses: {
        '204': { description: 'Success (no content)' },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['Users'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', UserVisibleAppsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/users/:id/relationships/visibleApps',
    describeRoute({
      operationId: 'users-visibleApps-delete_to_many_relationship',
      responses: {
        '204': { description: 'Success (no content)' },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['Users'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', UserVisibleAppsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/users/:id/relationships/visibleApps',
    describeRoute({
      operationId: 'users-visibleApps-replace_to_many_relationship',
      responses: {
        '204': { description: 'Success (no content)' },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Request entity error(s)',
        },
      },
      tags: ['Users'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', UserVisibleAppsLinkagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:id/visibleApps',
    describeRoute({
      operationId: 'users-visibleApps-get_to_many_related',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AppsResponseSchema) } },
          description: 'List of related resources',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Parameter error(s)',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Forbidden error',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not found error',
        },
      },
      tags: ['Users'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
