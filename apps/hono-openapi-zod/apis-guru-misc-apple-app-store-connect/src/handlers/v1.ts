import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ id: z.string() })),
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
      z.object({
        'filter[platforms]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['IOS', 'MAC_OS', 'TV_OS'])),
          )
          .exactOptional(),
        'exists[parent]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'fields[appCategories]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['parent', 'platforms', 'subcategories'])),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['parent', 'subcategories'])),
          )
          .exactOptional(),
        'limit[subcategories]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[appCategories]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['parent', 'platforms', 'subcategories'])),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['parent', 'subcategories'])),
          )
          .exactOptional(),
        'limit[subcategories]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[appCategories]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['parent', 'platforms', 'subcategories'])),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[appCategories]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['parent', 'platforms', 'subcategories'])),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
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
      z.object({
        'filter[platform]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['IOS', 'MAC_OS', 'TV_OS'])),
          )
          .exactOptional(),
        'filter[app]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[builds]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'fields[appEncryptionDeclarations]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('app')),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[appEncryptionDeclarations]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('app')),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[apps]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[appInfoLocalizations]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'appInfo',
                'locale',
                'name',
                'privacyPolicyText',
                'privacyPolicyUrl',
                'subtitle',
              ]),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('appInfo')),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[appInfos]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[ageRatingDeclarations]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[appCategories]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['parent', 'platforms', 'subcategories'])),
          )
          .exactOptional(),
        'fields[appInfoLocalizations]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'appInfo',
                'locale',
                'name',
                'privacyPolicyText',
                'privacyPolicyUrl',
                'subtitle',
              ]),
            ),
          )
          .exactOptional(),
        'limit[appInfoLocalizations]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[ageRatingDeclarations]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'filter[locale]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'fields[appInfos]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[appInfoLocalizations]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'appInfo',
                'locale',
                'name',
                'privacyPolicyText',
                'privacyPolicyUrl',
                'subtitle',
              ]),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('appInfo')),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[appCategories]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['parent', 'platforms', 'subcategories'])),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[appCategories]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['parent', 'platforms', 'subcategories'])),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[appCategories]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['parent', 'platforms', 'subcategories'])),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[appCategories]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['parent', 'platforms', 'subcategories'])),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[appCategories]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['parent', 'platforms', 'subcategories'])),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[appCategories]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['parent', 'platforms', 'subcategories'])),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[appPreOrders]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['app', 'appReleaseDate', 'preOrderAvailableDate'])),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('app')),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[appPreviewSets]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['appPreviews', 'appStoreVersionLocalization', 'previewType'])),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['appPreviews', 'appStoreVersionLocalization'])),
          )
          .exactOptional(),
        'fields[appPreviews]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'limit[appPreviews]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[appPreviews]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[appPreviewSets]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['appPreviews', 'appStoreVersionLocalization', 'previewType'])),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('appPreviewSet')),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[appPreviews]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('appPreviewSet')),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
      z.object({
        'filter[priceTier]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[territory]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'fields[appPricePoints]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['customerPrice', 'priceTier', 'proceeds', 'territory'])),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['priceTier', 'territory'])),
          )
          .exactOptional(),
        'fields[territories]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('currency')),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[appPricePoints]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['customerPrice', 'priceTier', 'proceeds', 'territory'])),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['priceTier', 'territory'])),
          )
          .exactOptional(),
        'fields[territories]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('currency')),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[territories]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('currency')),
          )
          .exactOptional(),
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
      z.object({
        'filter[id]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'fields[appPriceTiers]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('pricePoints')),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('pricePoints')),
          )
          .exactOptional(),
        'fields[appPricePoints]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['customerPrice', 'priceTier', 'proceeds', 'territory'])),
          )
          .exactOptional(),
        'limit[pricePoints]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[appPriceTiers]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('pricePoints')),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('pricePoints')),
          )
          .exactOptional(),
        'fields[appPricePoints]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['customerPrice', 'priceTier', 'proceeds', 'territory'])),
          )
          .exactOptional(),
        'limit[pricePoints]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[appPricePoints]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['customerPrice', 'priceTier', 'proceeds', 'territory'])),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[appPrices]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['app', 'priceTier'])),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['app', 'priceTier'])),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[appScreenshotSets]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum(['appScreenshots', 'appStoreVersionLocalization', 'screenshotDisplayType']),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['appScreenshots', 'appStoreVersionLocalization'])),
          )
          .exactOptional(),
        'fields[appScreenshots]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'limit[appScreenshots]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[appScreenshotSets]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum(['appScreenshots', 'appStoreVersionLocalization', 'screenshotDisplayType']),
            ),
          )
          .exactOptional(),
        'fields[appScreenshots]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('appScreenshotSet')),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[appScreenshots]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('appScreenshotSet')),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[appStoreReviewAttachments]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'appStoreReviewDetail',
                'assetDeliveryState',
                'fileName',
                'fileSize',
                'sourceFileChecksum',
                'uploadOperations',
                'uploaded',
              ]),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('appStoreReviewDetail')),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[appStoreReviewDetails]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['appStoreReviewAttachments', 'appStoreVersion'])),
          )
          .exactOptional(),
        'fields[appStoreReviewAttachments]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'appStoreReviewDetail',
                'assetDeliveryState',
                'fileName',
                'fileSize',
                'sourceFileChecksum',
                'uploadOperations',
                'uploaded',
              ]),
            ),
          )
          .exactOptional(),
        'limit[appStoreReviewAttachments]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[appStoreReviewDetails]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[appStoreReviewAttachments]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'appStoreReviewDetail',
                'assetDeliveryState',
                'fileName',
                'fileSize',
                'sourceFileChecksum',
                'uploadOperations',
                'uploaded',
              ]),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('appStoreReviewDetail')),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[appStoreVersionLocalizations]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['appPreviewSets', 'appScreenshotSets', 'appStoreVersion'])),
          )
          .exactOptional(),
        'fields[appScreenshotSets]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum(['appScreenshots', 'appStoreVersionLocalization', 'screenshotDisplayType']),
            ),
          )
          .exactOptional(),
        'fields[appPreviewSets]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['appPreviews', 'appStoreVersionLocalization', 'previewType'])),
          )
          .exactOptional(),
        'limit[appPreviewSets]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[appScreenshotSets]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'filter[previewType]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[appStoreVersionLocalizations]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[appPreviews]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[appPreviewSets]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['appPreviews', 'appStoreVersionLocalization', 'previewType'])),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['appPreviews', 'appStoreVersionLocalization'])),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'filter[screenshotDisplayType]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[appStoreVersionLocalizations]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[appScreenshotSets]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum(['appScreenshots', 'appStoreVersionLocalization', 'screenshotDisplayType']),
            ),
          )
          .exactOptional(),
        'fields[appScreenshots]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['appScreenshots', 'appStoreVersionLocalization'])),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[appStoreVersions]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[appStoreVersionLocalizations]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[idfaDeclarations]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'appStoreVersion',
                'attributesActionWithPreviousAd',
                'attributesAppInstallationToPreviousAd',
                'honorsLimitedAdTracking',
                'servesAds',
              ]),
            ),
          )
          .exactOptional(),
        'fields[routingAppCoverages]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'appStoreVersion',
                'assetDeliveryState',
                'fileName',
                'fileSize',
                'sourceFileChecksum',
                'uploadOperations',
                'uploaded',
              ]),
            ),
          )
          .exactOptional(),
        'fields[appStoreVersionPhasedReleases]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'appStoreVersion',
                'currentDayNumber',
                'phasedReleaseState',
                'startDate',
                'totalPauseDuration',
              ]),
            ),
          )
          .exactOptional(),
        'fields[ageRatingDeclarations]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[appStoreReviewDetails]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[builds]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[appStoreVersionSubmissions]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('appStoreVersion')),
          )
          .exactOptional(),
        'limit[appStoreVersionLocalizations]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[ageRatingDeclarations]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[appStoreReviewDetails]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[appStoreVersions]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[appStoreReviewAttachments]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'appStoreReviewDetail',
                'assetDeliveryState',
                'fileName',
                'fileSize',
                'sourceFileChecksum',
                'uploadOperations',
                'uploaded',
              ]),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['appStoreReviewAttachments', 'appStoreVersion'])),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[appStoreVersionLocalizations]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[appStoreVersionPhasedReleases]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'appStoreVersion',
                'currentDayNumber',
                'phasedReleaseState',
                'startDate',
                'totalPauseDuration',
              ]),
            ),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[appStoreVersions]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[appStoreVersionSubmissions]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('appStoreVersion')),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('appStoreVersion')),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[builds]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[idfaDeclarations]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'appStoreVersion',
                'attributesActionWithPreviousAd',
                'attributesAppInstallationToPreviousAd',
                'honorsLimitedAdTracking',
                'servesAds',
              ]),
            ),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[routingAppCoverages]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'appStoreVersion',
                'assetDeliveryState',
                'fileName',
                'fileSize',
                'sourceFileChecksum',
                'uploadOperations',
                'uploaded',
              ]),
            ),
          )
          .exactOptional(),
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
      z.object({
        'filter[appStoreVersions.appStoreState]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'filter[appStoreVersions.platform]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['IOS', 'MAC_OS', 'TV_OS'])),
          )
          .exactOptional(),
        'filter[bundleId]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[name]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[sku]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[appStoreVersions]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[id]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'exists[gameCenterEnabledVersions]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['bundleId', '-bundleId', 'name', '-name', 'sku', '-sku'])),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[betaGroups]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[perfPowerMetrics]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['deviceType', 'metricType', 'platform'])),
          )
          .exactOptional(),
        'fields[appInfos]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[appPreOrders]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['app', 'appReleaseDate', 'preOrderAvailableDate'])),
          )
          .exactOptional(),
        'fields[preReleaseVersions]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['app', 'builds', 'platform', 'version'])),
          )
          .exactOptional(),
        'fields[appPrices]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['app', 'priceTier'])),
          )
          .exactOptional(),
        'fields[inAppPurchases]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['apps', 'inAppPurchaseType', 'productId', 'referenceName', 'state'])),
          )
          .exactOptional(),
        'fields[betaAppReviewDetails]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[territories]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('currency')),
          )
          .exactOptional(),
        'fields[gameCenterEnabledVersions]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum(['app', 'compatibleVersions', 'iconAsset', 'platform', 'versionString']),
            ),
          )
          .exactOptional(),
        'fields[appStoreVersions]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[builds]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[betaAppLocalizations]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'app',
                'description',
                'feedbackEmail',
                'locale',
                'marketingUrl',
                'privacyPolicyUrl',
                'tvOsPrivacyPolicy',
              ]),
            ),
          )
          .exactOptional(),
        'fields[betaLicenseAgreements]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['agreementText', 'app'])),
          )
          .exactOptional(),
        'fields[endUserLicenseAgreements]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['agreementText', 'app', 'territories'])),
          )
          .exactOptional(),
        'limit[appInfos]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[appStoreVersions]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[availableTerritories]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[betaAppLocalizations]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[betaGroups]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[builds]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[gameCenterEnabledVersions]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[inAppPurchases]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[preReleaseVersions]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[prices]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[apps]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[betaGroups]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[perfPowerMetrics]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['deviceType', 'metricType', 'platform'])),
          )
          .exactOptional(),
        'fields[appInfos]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[appPreOrders]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['app', 'appReleaseDate', 'preOrderAvailableDate'])),
          )
          .exactOptional(),
        'fields[preReleaseVersions]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['app', 'builds', 'platform', 'version'])),
          )
          .exactOptional(),
        'fields[appPrices]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['app', 'priceTier'])),
          )
          .exactOptional(),
        'fields[inAppPurchases]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['apps', 'inAppPurchaseType', 'productId', 'referenceName', 'state'])),
          )
          .exactOptional(),
        'fields[betaAppReviewDetails]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[territories]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('currency')),
          )
          .exactOptional(),
        'fields[gameCenterEnabledVersions]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum(['app', 'compatibleVersions', 'iconAsset', 'platform', 'versionString']),
            ),
          )
          .exactOptional(),
        'fields[appStoreVersions]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[builds]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[betaAppLocalizations]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'app',
                'description',
                'feedbackEmail',
                'locale',
                'marketingUrl',
                'privacyPolicyUrl',
                'tvOsPrivacyPolicy',
              ]),
            ),
          )
          .exactOptional(),
        'fields[betaLicenseAgreements]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['agreementText', 'app'])),
          )
          .exactOptional(),
        'fields[endUserLicenseAgreements]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['agreementText', 'app', 'territories'])),
          )
          .exactOptional(),
        'limit[appInfos]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[appStoreVersions]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[availableTerritories]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[betaAppLocalizations]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[betaGroups]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[builds]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[gameCenterEnabledVersions]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[inAppPurchases]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[preReleaseVersions]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[prices]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[ageRatingDeclarations]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[appInfos]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[appCategories]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['parent', 'platforms', 'subcategories'])),
          )
          .exactOptional(),
        'fields[appInfoLocalizations]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'appInfo',
                'locale',
                'name',
                'privacyPolicyText',
                'privacyPolicyUrl',
                'subtitle',
              ]),
            ),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'filter[appStoreState]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'filter[platform]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['IOS', 'MAC_OS', 'TV_OS'])),
          )
          .exactOptional(),
        'filter[versionString]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[id]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'fields[idfaDeclarations]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'appStoreVersion',
                'attributesActionWithPreviousAd',
                'attributesAppInstallationToPreviousAd',
                'honorsLimitedAdTracking',
                'servesAds',
              ]),
            ),
          )
          .exactOptional(),
        'fields[appStoreVersionLocalizations]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[routingAppCoverages]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'appStoreVersion',
                'assetDeliveryState',
                'fileName',
                'fileSize',
                'sourceFileChecksum',
                'uploadOperations',
                'uploaded',
              ]),
            ),
          )
          .exactOptional(),
        'fields[appStoreVersionPhasedReleases]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'appStoreVersion',
                'currentDayNumber',
                'phasedReleaseState',
                'startDate',
                'totalPauseDuration',
              ]),
            ),
          )
          .exactOptional(),
        'fields[ageRatingDeclarations]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[appStoreReviewDetails]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[appStoreVersions]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[builds]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[appStoreVersionSubmissions]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('appStoreVersion')),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[territories]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('currency')),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[betaAppLocalizations]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'app',
                'description',
                'feedbackEmail',
                'locale',
                'marketingUrl',
                'privacyPolicyUrl',
                'tvOsPrivacyPolicy',
              ]),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[betaAppReviewDetails]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[betaGroups]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[betaLicenseAgreements]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['agreementText', 'app'])),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[builds]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[endUserLicenseAgreements]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['agreementText', 'app', 'territories'])),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'filter[platform]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['IOS', 'MAC_OS', 'TV_OS'])),
          )
          .exactOptional(),
        'filter[versionString]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[id]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['versionString', '-versionString'])),
          )
          .exactOptional(),
        'fields[gameCenterEnabledVersions]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum(['app', 'compatibleVersions', 'iconAsset', 'platform', 'versionString']),
            ),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['app', 'compatibleVersions'])),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'filter[inAppPurchaseType]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'AUTOMATICALLY_RENEWABLE_SUBSCRIPTION',
                'NON_CONSUMABLE',
                'CONSUMABLE',
                'NON_RENEWING_SUBSCRIPTION',
                'FREE_SUBSCRIPTION',
              ]),
            ),
          )
          .exactOptional(),
        'filter[canBeSubmitted]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'inAppPurchaseType',
                '-inAppPurchaseType',
                'productId',
                '-productId',
                'referenceName',
                '-referenceName',
              ]),
            ),
          )
          .exactOptional(),
        'fields[inAppPurchases]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['apps', 'inAppPurchaseType', 'productId', 'referenceName', 'state'])),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('apps')),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'filter[deviceType]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[metricType]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum(['DISK', 'HANG', 'BATTERY', 'LAUNCH', 'MEMORY', 'ANIMATION', 'TERMINATION']),
            ),
          )
          .exactOptional(),
        'filter[platform]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('IOS')),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[appPreOrders]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['app', 'appReleaseDate', 'preOrderAvailableDate'])),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[preReleaseVersions]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['app', 'builds', 'platform', 'version'])),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[appPrices]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['app', 'priceTier'])),
          )
          .exactOptional(),
        'fields[appPriceTiers]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('pricePoints')),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['app', 'priceTier'])),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
      z.object({
        'filter[locale]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[app]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'fields[betaAppLocalizations]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'app',
                'description',
                'feedbackEmail',
                'locale',
                'marketingUrl',
                'privacyPolicyUrl',
                'tvOsPrivacyPolicy',
              ]),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('app')),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[betaAppLocalizations]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'app',
                'description',
                'feedbackEmail',
                'locale',
                'marketingUrl',
                'privacyPolicyUrl',
                'tvOsPrivacyPolicy',
              ]),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('app')),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[apps]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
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
      z.object({
        'filter[app]': z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        'fields[betaAppReviewDetails]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('app')),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[betaAppReviewDetails]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('app')),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[apps]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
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
      z.object({
        'filter[betaReviewState]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['WAITING_FOR_REVIEW', 'IN_REVIEW', 'REJECTED', 'APPROVED'])),
          )
          .exactOptional(),
        'filter[build]': z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        'fields[betaAppReviewSubmissions]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['betaReviewState', 'build'])),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('build')),
          )
          .exactOptional(),
        'fields[builds]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[betaAppReviewSubmissions]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['betaReviewState', 'build'])),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('build')),
          )
          .exactOptional(),
        'fields[builds]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[builds]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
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
      z.object({
        'filter[locale]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[build]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'fields[betaBuildLocalizations]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['build', 'locale', 'whatsNew'])),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('build')),
          )
          .exactOptional(),
        'fields[builds]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[betaBuildLocalizations]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['build', 'locale', 'whatsNew'])),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('build')),
          )
          .exactOptional(),
        'fields[builds]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[builds]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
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
      z.object({
        'filter[isInternalGroup]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[name]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[publicLink]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[publicLinkEnabled]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[publicLinkLimitEnabled]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[app]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[builds]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[id]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[betaGroups]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['app', 'betaTesters', 'builds'])),
          )
          .exactOptional(),
        'fields[builds]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[betaTesters]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'apps',
                'betaGroups',
                'builds',
                'email',
                'firstName',
                'inviteType',
                'lastName',
              ]),
            ),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'limit[betaTesters]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[builds]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(1000),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[betaGroups]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['app', 'betaTesters', 'builds'])),
          )
          .exactOptional(),
        'fields[builds]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[betaTesters]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'apps',
                'betaGroups',
                'builds',
                'email',
                'firstName',
                'inviteType',
                'lastName',
              ]),
            ),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'limit[betaTesters]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[builds]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(1000),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[apps]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[betaTesters]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'apps',
                'betaGroups',
                'builds',
                'email',
                'firstName',
                'inviteType',
                'lastName',
              ]),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[builds]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
      z.object({
        'filter[app]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'fields[betaLicenseAgreements]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['agreementText', 'app'])),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('app')),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[betaLicenseAgreements]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['agreementText', 'app'])),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('app')),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[apps]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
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
      z.object({
        'filter[email]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[firstName]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[inviteType]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['EMAIL', 'PUBLIC_LINK'])),
          )
          .exactOptional(),
        'filter[lastName]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[apps]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[betaGroups]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[builds]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[betaTesters]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'apps',
                'betaGroups',
                'builds',
                'email',
                'firstName',
                'inviteType',
                'lastName',
              ]),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['apps', 'betaGroups', 'builds'])),
          )
          .exactOptional(),
        'fields[betaGroups]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[builds]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'limit[apps]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[betaGroups]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[builds]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[betaTesters]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'apps',
                'betaGroups',
                'builds',
                'email',
                'firstName',
                'inviteType',
                'lastName',
              ]),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['apps', 'betaGroups', 'builds'])),
          )
          .exactOptional(),
        'fields[betaGroups]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[builds]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'limit[apps]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[betaGroups]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[builds]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[apps]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[betaGroups]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[builds]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
      z.object({
        'filter[build]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[id]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'fields[buildBetaDetails]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum(['autoNotifyEnabled', 'build', 'externalBuildState', 'internalBuildState']),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('build')),
          )
          .exactOptional(),
        'fields[builds]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[buildBetaDetails]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum(['autoNotifyEnabled', 'build', 'externalBuildState', 'internalBuildState']),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('build')),
          )
          .exactOptional(),
        'fields[builds]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[builds]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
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
      z.object({
        'filter[betaAppReviewSubmission.betaReviewState]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['WAITING_FOR_REVIEW', 'IN_REVIEW', 'REJECTED', 'APPROVED'])),
          )
          .exactOptional(),
        'filter[expired]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[preReleaseVersion.platform]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['IOS', 'MAC_OS', 'TV_OS'])),
          )
          .exactOptional(),
        'filter[preReleaseVersion.version]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[processingState]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['PROCESSING', 'FAILED', 'INVALID', 'VALID'])),
          )
          .exactOptional(),
        'filter[usesNonExemptEncryption]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[version]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[app]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[appStoreVersion]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[betaGroups]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[preReleaseVersion]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[id]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'preReleaseVersion',
                '-preReleaseVersion',
                'uploadedDate',
                '-uploadedDate',
                'version',
                '-version',
              ]),
            ),
          )
          .exactOptional(),
        'fields[builds]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[appEncryptionDeclarations]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[betaAppReviewSubmissions]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['betaReviewState', 'build'])),
          )
          .exactOptional(),
        'fields[buildBetaDetails]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum(['autoNotifyEnabled', 'build', 'externalBuildState', 'internalBuildState']),
            ),
          )
          .exactOptional(),
        'fields[buildIcons]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['iconAsset', 'iconType'])),
          )
          .exactOptional(),
        'fields[perfPowerMetrics]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['deviceType', 'metricType', 'platform'])),
          )
          .exactOptional(),
        'fields[preReleaseVersions]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['app', 'builds', 'platform', 'version'])),
          )
          .exactOptional(),
        'fields[appStoreVersions]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[diagnosticSignatures]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['diagnosticType', 'logs', 'signature', 'weight'])),
          )
          .exactOptional(),
        'fields[betaTesters]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'apps',
                'betaGroups',
                'builds',
                'email',
                'firstName',
                'inviteType',
                'lastName',
              ]),
            ),
          )
          .exactOptional(),
        'fields[betaBuildLocalizations]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['build', 'locale', 'whatsNew'])),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'limit[betaBuildLocalizations]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[icons]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[individualTesters]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[builds]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[appEncryptionDeclarations]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[betaAppReviewSubmissions]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['betaReviewState', 'build'])),
          )
          .exactOptional(),
        'fields[buildBetaDetails]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum(['autoNotifyEnabled', 'build', 'externalBuildState', 'internalBuildState']),
            ),
          )
          .exactOptional(),
        'fields[buildIcons]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['iconAsset', 'iconType'])),
          )
          .exactOptional(),
        'fields[perfPowerMetrics]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['deviceType', 'metricType', 'platform'])),
          )
          .exactOptional(),
        'fields[preReleaseVersions]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['app', 'builds', 'platform', 'version'])),
          )
          .exactOptional(),
        'fields[appStoreVersions]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[diagnosticSignatures]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['diagnosticType', 'logs', 'signature', 'weight'])),
          )
          .exactOptional(),
        'fields[betaTesters]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'apps',
                'betaGroups',
                'builds',
                'email',
                'firstName',
                'inviteType',
                'lastName',
              ]),
            ),
          )
          .exactOptional(),
        'fields[betaBuildLocalizations]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['build', 'locale', 'whatsNew'])),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'limit[betaBuildLocalizations]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[icons]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[individualTesters]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[apps]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[appEncryptionDeclarations]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[appStoreVersions]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[betaAppReviewSubmissions]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['betaReviewState', 'build'])),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[betaBuildLocalizations]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['build', 'locale', 'whatsNew'])),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[buildBetaDetails]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum(['autoNotifyEnabled', 'build', 'externalBuildState', 'internalBuildState']),
            ),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'filter[diagnosticType]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('DISK_WRITES')),
          )
          .exactOptional(),
        'fields[diagnosticSignatures]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['diagnosticType', 'logs', 'signature', 'weight'])),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[buildIcons]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['iconAsset', 'iconType'])),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[betaTesters]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'apps',
                'betaGroups',
                'builds',
                'email',
                'firstName',
                'inviteType',
                'lastName',
              ]),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'filter[deviceType]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[metricType]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum(['DISK', 'HANG', 'BATTERY', 'LAUNCH', 'MEMORY', 'ANIMATION', 'TERMINATION']),
            ),
          )
          .exactOptional(),
        'filter[platform]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('IOS')),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[preReleaseVersions]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['app', 'builds', 'platform', 'version'])),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
      z.object({
        'filter[identifier]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[name]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[platform]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['IOS', 'MAC_OS'])),
          )
          .exactOptional(),
        'filter[seedId]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[id]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[bundleIds]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'app',
                'bundleIdCapabilities',
                'identifier',
                'name',
                'platform',
                'profiles',
                'seedId',
              ]),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['app', 'bundleIdCapabilities', 'profiles'])),
          )
          .exactOptional(),
        'fields[bundleIdCapabilities]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['bundleId', 'capabilityType', 'settings'])),
          )
          .exactOptional(),
        'fields[profiles]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'limit[bundleIdCapabilities]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[profiles]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[bundleIds]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'app',
                'bundleIdCapabilities',
                'identifier',
                'name',
                'platform',
                'profiles',
                'seedId',
              ]),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['app', 'bundleIdCapabilities', 'profiles'])),
          )
          .exactOptional(),
        'fields[bundleIdCapabilities]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['bundleId', 'capabilityType', 'settings'])),
          )
          .exactOptional(),
        'fields[profiles]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'limit[bundleIdCapabilities]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[profiles]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[apps]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[bundleIdCapabilities]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['bundleId', 'capabilityType', 'settings'])),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[profiles]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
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
      z.object({
        'filter[certificateType]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'filter[displayName]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[serialNumber]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[id]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[certificates]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[certificates]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
      z.object({
        'filter[name]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[platform]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['IOS', 'MAC_OS'])),
          )
          .exactOptional(),
        'filter[status]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['ENABLED', 'DISABLED'])),
          )
          .exactOptional(),
        'filter[udid]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[id]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[devices]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum(['addedDate', 'deviceClass', 'model', 'name', 'platform', 'status', 'udid']),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[devices]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum(['addedDate', 'deviceClass', 'model', 'name', 'platform', 'status', 'udid']),
            ),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[endUserLicenseAgreements]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['agreementText', 'app', 'territories'])),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['app', 'territories'])),
          )
          .exactOptional(),
        'fields[territories]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('currency')),
          )
          .exactOptional(),
        'limit[territories]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[territories]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('currency')),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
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
          content: { gzip: { schema: resolver(z.file()) } },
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
      z.object({
        'filter[regionCode]': z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        'filter[reportDate]': z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        'filter[reportType]': z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['FINANCIAL', 'FINANCE_DETAIL'])),
        ),
        'filter[vendorNumber]': z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'filter[platform]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['IOS', 'MAC_OS', 'TV_OS'])),
          )
          .exactOptional(),
        'filter[versionString]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[app]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[id]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['versionString', '-versionString'])),
          )
          .exactOptional(),
        'fields[gameCenterEnabledVersions]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum(['app', 'compatibleVersions', 'iconAsset', 'platform', 'versionString']),
            ),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['app', 'compatibleVersions'])),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[inAppPurchases]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['apps', 'inAppPurchaseType', 'productId', 'referenceName', 'state'])),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('apps')),
          )
          .exactOptional(),
        'limit[apps]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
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
      z.object({
        'filter[builds.expired]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[builds.processingState]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['PROCESSING', 'FAILED', 'INVALID', 'VALID'])),
          )
          .exactOptional(),
        'filter[platform]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['IOS', 'MAC_OS', 'TV_OS'])),
          )
          .exactOptional(),
        'filter[version]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[app]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[builds]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['version', '-version'])),
          )
          .exactOptional(),
        'fields[preReleaseVersions]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['app', 'builds', 'platform', 'version'])),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['app', 'builds'])),
          )
          .exactOptional(),
        'fields[builds]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'limit[builds]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[preReleaseVersions]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['app', 'builds', 'platform', 'version'])),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['app', 'builds'])),
          )
          .exactOptional(),
        'fields[builds]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'limit[builds]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[apps]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[builds]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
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
      z.object({
        'filter[name]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[profileState]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['ACTIVE', 'INVALID'])),
          )
          .exactOptional(),
        'filter[profileType]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'filter[id]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[profiles]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['bundleId', 'certificates', 'devices'])),
          )
          .exactOptional(),
        'fields[certificates]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[devices]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum(['addedDate', 'deviceClass', 'model', 'name', 'platform', 'status', 'udid']),
            ),
          )
          .exactOptional(),
        'fields[bundleIds]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'app',
                'bundleIdCapabilities',
                'identifier',
                'name',
                'platform',
                'profiles',
                'seedId',
              ]),
            ),
          )
          .exactOptional(),
        'limit[certificates]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[devices]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[profiles]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['bundleId', 'certificates', 'devices'])),
          )
          .exactOptional(),
        'fields[certificates]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'fields[devices]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum(['addedDate', 'deviceClass', 'model', 'name', 'platform', 'status', 'udid']),
            ),
          )
          .exactOptional(),
        'fields[bundleIds]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'app',
                'bundleIdCapabilities',
                'identifier',
                'name',
                'platform',
                'profiles',
                'seedId',
              ]),
            ),
          )
          .exactOptional(),
        'limit[certificates]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
        'limit[devices]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[bundleIds]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'app',
                'bundleIdCapabilities',
                'identifier',
                'name',
                'platform',
                'profiles',
                'seedId',
              ]),
            ),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[certificates]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[devices]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum(['addedDate', 'deviceClass', 'model', 'name', 'platform', 'status', 'udid']),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[routingAppCoverages]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'appStoreVersion',
                'assetDeliveryState',
                'fileName',
                'fileSize',
                'sourceFileChecksum',
                'uploadOperations',
                'uploaded',
              ]),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('appStoreVersion')),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator('json', RoutingAppCoverageUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/salesReports',
    describeRoute({
      operationId: 'salesReports-get_collection',
      responses: {
        '200': {
          content: { gzip: { schema: resolver(z.file()) } },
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
      z.object({
        'filter[frequency]': z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY'])),
        ),
        'filter[reportDate]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[reportSubType]': z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['SUMMARY', 'DETAILED', 'OPT_IN'])),
        ),
        'filter[reportType]': z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.enum([
              'SALES',
              'PRE_ORDER',
              'NEWSSTAND',
              'SUBSCRIPTION',
              'SUBSCRIPTION_EVENT',
              'SUBSCRIBER',
            ]),
          ),
        ),
        'filter[vendorNumber]': z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        'filter[version]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
      z.object({
        'fields[territories]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('currency')),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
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
      z.object({
        'filter[email]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[roles]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'filter[visibleApps]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['email', '-email', 'lastName', '-lastName'])),
          )
          .exactOptional(),
        'fields[userInvitations]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('visibleApps')),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'limit[visibleApps]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[userInvitations]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('visibleApps')),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'limit[visibleApps]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[apps]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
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
      z.object({
        'filter[roles]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'filter[username]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filter[visibleApps]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['lastName', '-lastName', 'username', '-username'])),
          )
          .exactOptional(),
        'fields[users]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'allAppsVisible',
                'firstName',
                'lastName',
                'provisioningAllowed',
                'roles',
                'username',
                'visibleApps',
              ]),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('visibleApps')),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'limit[visibleApps]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[users]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'allAppsVisible',
                'firstName',
                'lastName',
                'provisioningAllowed',
                'roles',
                'username',
                'visibleApps',
              ]),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('visibleApps')),
          )
          .exactOptional(),
        'fields[apps]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        'limit[visibleApps]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'fields[apps]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
