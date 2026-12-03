import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    describeRoute({
      operationId: 'financeReports-get_collection',
      responses: {
        '200': {
          content: { gzip: { schema: resolver(v.file()) } },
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator('json', RoutingAppCoverageUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/salesReports',
    describeRoute({
      operationId: 'salesReports-get_collection',
      responses: {
        '200': {
          content: { gzip: { schema: resolver(v.file()) } },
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
