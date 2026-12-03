import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const v1Handler = new Hono()
  .patch(
    '/v1/ageRatingDeclarations/:id',
    describeRoute({
      operationId: 'ageRatingDeclarations-update_instance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AgeRatingDeclarationResponseSchema)),
            },
          },
          description: 'Single AgeRatingDeclaration',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AgeRatingDeclarations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(AgeRatingDeclarationUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appCategories',
    describeRoute({
      operationId: 'appCategories-get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppCategoriesResponseSchema)),
            },
          },
          description: 'List of AppCategories',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
      },
      tags: ['AppCategories'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appCategories/:id',
    describeRoute({
      operationId: 'appCategories-get_instance',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppCategoryResponseSchema)) },
          },
          description: 'Single AppCategory',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['AppCategories'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appCategories/:id/parent',
    describeRoute({
      operationId: 'appCategories-parent-get_to_one_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppCategoryResponseSchema)) },
          },
          description: 'Related resource',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['AppCategories'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appCategories/:id/subcategories',
    describeRoute({
      operationId: 'appCategories-subcategories-get_to_many_related',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppCategoriesResponseSchema)),
            },
          },
          description: 'List of related resources',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['AppCategories'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppEncryptionDeclarationsResponseSchema)),
            },
          },
          description: 'List of AppEncryptionDeclarations',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
      },
      tags: ['AppEncryptionDeclarations'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppEncryptionDeclarationResponseSchema)),
            },
          },
          description: 'Single AppEncryptionDeclaration',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['AppEncryptionDeclarations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appEncryptionDeclarations/:id/app',
    describeRoute({
      operationId: 'appEncryptionDeclarations-app-get_to_one_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppResponseSchema)) },
          },
          description: 'Related resource',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['AppEncryptionDeclarations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppEncryptionDeclarations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(AppEncryptionDeclarationBuildsLinkagesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/appInfoLocalizations',
    describeRoute({
      operationId: 'appInfoLocalizations-create_instance',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppInfoLocalizationResponseSchema)),
            },
          },
          description: 'Single AppInfoLocalization',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppInfoLocalizations'],
    }),
    validator('json', toStandardSchemaV1(AppInfoLocalizationCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfoLocalizations/:id',
    describeRoute({
      operationId: 'appInfoLocalizations-get_instance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppInfoLocalizationResponseSchema)),
            },
          },
          description: 'Single AppInfoLocalization',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['AppInfoLocalizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppInfoLocalizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appInfoLocalizations/:id',
    describeRoute({
      operationId: 'appInfoLocalizations-update_instance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppInfoLocalizationResponseSchema)),
            },
          },
          description: 'Single AppInfoLocalization',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppInfoLocalizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(AppInfoLocalizationUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id',
    describeRoute({
      operationId: 'appInfos-get_instance',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppInfoResponseSchema)) },
          },
          description: 'Single AppInfo',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['AppInfos'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appInfos/:id',
    describeRoute({
      operationId: 'appInfos-update_instance',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppInfoResponseSchema)) },
          },
          description: 'Single AppInfo',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppInfos'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(AppInfoUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id/ageRatingDeclaration',
    describeRoute({
      operationId: 'appInfos-ageRatingDeclaration-get_to_one_related',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AgeRatingDeclarationResponseSchema)),
            },
          },
          description: 'Related resource',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['AppInfos'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id/appInfoLocalizations',
    describeRoute({
      operationId: 'appInfos-appInfoLocalizations-get_to_many_related',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppInfoLocalizationsResponseSchema)),
            },
          },
          description: 'List of related resources',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['AppInfos'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id/primaryCategory',
    describeRoute({
      operationId: 'appInfos-primaryCategory-get_to_one_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppCategoryResponseSchema)) },
          },
          description: 'Related resource',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['AppInfos'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id/primarySubcategoryOne',
    describeRoute({
      operationId: 'appInfos-primarySubcategoryOne-get_to_one_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppCategoryResponseSchema)) },
          },
          description: 'Related resource',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['AppInfos'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id/primarySubcategoryTwo',
    describeRoute({
      operationId: 'appInfos-primarySubcategoryTwo-get_to_one_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppCategoryResponseSchema)) },
          },
          description: 'Related resource',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['AppInfos'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id/secondaryCategory',
    describeRoute({
      operationId: 'appInfos-secondaryCategory-get_to_one_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppCategoryResponseSchema)) },
          },
          description: 'Related resource',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['AppInfos'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id/secondarySubcategoryOne',
    describeRoute({
      operationId: 'appInfos-secondarySubcategoryOne-get_to_one_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppCategoryResponseSchema)) },
          },
          description: 'Related resource',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['AppInfos'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appInfos/:id/secondarySubcategoryTwo',
    describeRoute({
      operationId: 'appInfos-secondarySubcategoryTwo-get_to_one_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppCategoryResponseSchema)) },
          },
          description: 'Related resource',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['AppInfos'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/appPreOrders',
    describeRoute({
      operationId: 'appPreOrders-create_instance',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppPreOrderResponseSchema)) },
          },
          description: 'Single AppPreOrder',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppPreOrders'],
    }),
    validator('json', toStandardSchemaV1(AppPreOrderCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPreOrders/:id',
    describeRoute({
      operationId: 'appPreOrders-get_instance',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppPreOrderResponseSchema)) },
          },
          description: 'Single AppPreOrder',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['AppPreOrders'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppPreOrders'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appPreOrders/:id',
    describeRoute({
      operationId: 'appPreOrders-update_instance',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppPreOrderResponseSchema)) },
          },
          description: 'Single AppPreOrder',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppPreOrders'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(AppPreOrderUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/appPreviewSets',
    describeRoute({
      operationId: 'appPreviewSets-create_instance',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppPreviewSetResponseSchema)),
            },
          },
          description: 'Single AppPreviewSet',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppPreviewSets'],
    }),
    validator('json', toStandardSchemaV1(AppPreviewSetCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPreviewSets/:id',
    describeRoute({
      operationId: 'appPreviewSets-get_instance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppPreviewSetResponseSchema)),
            },
          },
          description: 'Single AppPreviewSet',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['AppPreviewSets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
              Type.Union([
                Type.Literal('appPreviews'),
                Type.Literal('appStoreVersionLocalization'),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppPreviewSets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPreviewSets/:id/appPreviews',
    describeRoute({
      operationId: 'appPreviewSets-appPreviews-get_to_many_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppPreviewsResponseSchema)) },
          },
          description: 'List of related resources',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['AppPreviewSets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
              schema: resolver(toStandardSchemaV1(AppPreviewSetAppPreviewsLinkagesResponseSchema)),
            },
          },
          description: 'List of related linkages',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['AppPreviewSets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppPreviewSets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(AppPreviewSetAppPreviewsLinkagesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/appPreviews',
    describeRoute({
      operationId: 'appPreviews-create_instance',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppPreviewResponseSchema)) },
          },
          description: 'Single AppPreview',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppPreviews'],
    }),
    validator('json', toStandardSchemaV1(AppPreviewCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPreviews/:id',
    describeRoute({
      operationId: 'appPreviews-get_instance',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppPreviewResponseSchema)) },
          },
          description: 'Single AppPreview',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['AppPreviews'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppPreviews'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appPreviews/:id',
    describeRoute({
      operationId: 'appPreviews-update_instance',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppPreviewResponseSchema)) },
          },
          description: 'Single AppPreview',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppPreviews'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(AppPreviewUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPricePoints',
    describeRoute({
      operationId: 'appPricePoints-get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppPricePointsResponseSchema)),
            },
          },
          description: 'List of AppPricePoints',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
      },
      tags: ['AppPricePoints'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPricePoints/:id',
    describeRoute({
      operationId: 'appPricePoints-get_instance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppPricePointResponseSchema)),
            },
          },
          description: 'Single AppPricePoint',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['AppPricePoints'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPricePoints/:id/territory',
    describeRoute({
      operationId: 'appPricePoints-territory-get_to_one_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TerritoryResponseSchema)) },
          },
          description: 'Related resource',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['AppPricePoints'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'fields[territories]': Type.Optional(Type.Array(Type.Literal('currency'))) }),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppPriceTiersResponseSchema)),
            },
          },
          description: 'List of AppPriceTiers',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
      },
      tags: ['AppPriceTiers'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPriceTiers/:id',
    describeRoute({
      operationId: 'appPriceTiers-get_instance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppPriceTierResponseSchema)),
            },
          },
          description: 'Single AppPriceTier',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['AppPriceTiers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPriceTiers/:id/pricePoints',
    describeRoute({
      operationId: 'appPriceTiers-pricePoints-get_to_many_related',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppPricePointsResponseSchema)),
            },
          },
          description: 'List of related resources',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['AppPriceTiers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appPrices/:id',
    describeRoute({
      operationId: 'appPrices-get_instance',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppPriceResponseSchema)) },
          },
          description: 'Single AppPrice',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['AppPrices'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'fields[appPrices]': Type.Optional(
            Type.Array(Type.Union([Type.Literal('app'), Type.Literal('priceTier')])),
          ),
          include: Type.Optional(
            Type.Array(Type.Union([Type.Literal('app'), Type.Literal('priceTier')])),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppScreenshotSetResponseSchema)),
            },
          },
          description: 'Single AppScreenshotSet',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppScreenshotSets'],
    }),
    validator('json', toStandardSchemaV1(AppScreenshotSetCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appScreenshotSets/:id',
    describeRoute({
      operationId: 'appScreenshotSets-get_instance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppScreenshotSetResponseSchema)),
            },
          },
          description: 'Single AppScreenshotSet',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['AppScreenshotSets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppScreenshotSets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appScreenshotSets/:id/appScreenshots',
    describeRoute({
      operationId: 'appScreenshotSets-appScreenshots-get_to_many_related',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppScreenshotsResponseSchema)),
            },
          },
          description: 'List of related resources',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['AppScreenshotSets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
              schema: resolver(
                toStandardSchemaV1(AppScreenshotSetAppScreenshotsLinkagesResponseSchema),
              ),
            },
          },
          description: 'List of related linkages',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['AppScreenshotSets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppScreenshotSets'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(AppScreenshotSetAppScreenshotsLinkagesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/appScreenshots',
    describeRoute({
      operationId: 'appScreenshots-create_instance',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppScreenshotResponseSchema)),
            },
          },
          description: 'Single AppScreenshot',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppScreenshots'],
    }),
    validator('json', toStandardSchemaV1(AppScreenshotCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appScreenshots/:id',
    describeRoute({
      operationId: 'appScreenshots-get_instance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppScreenshotResponseSchema)),
            },
          },
          description: 'Single AppScreenshot',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['AppScreenshots'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppScreenshots'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appScreenshots/:id',
    describeRoute({
      operationId: 'appScreenshots-update_instance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppScreenshotResponseSchema)),
            },
          },
          description: 'Single AppScreenshot',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppScreenshots'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(AppScreenshotUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/appStoreReviewAttachments',
    describeRoute({
      operationId: 'appStoreReviewAttachments-create_instance',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppStoreReviewAttachmentResponseSchema)),
            },
          },
          description: 'Single AppStoreReviewAttachment',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppStoreReviewAttachments'],
    }),
    validator('json', toStandardSchemaV1(AppStoreReviewAttachmentCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreReviewAttachments/:id',
    describeRoute({
      operationId: 'appStoreReviewAttachments-get_instance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppStoreReviewAttachmentResponseSchema)),
            },
          },
          description: 'Single AppStoreReviewAttachment',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['AppStoreReviewAttachments'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppStoreReviewAttachments'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appStoreReviewAttachments/:id',
    describeRoute({
      operationId: 'appStoreReviewAttachments-update_instance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppStoreReviewAttachmentResponseSchema)),
            },
          },
          description: 'Single AppStoreReviewAttachment',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppStoreReviewAttachments'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(AppStoreReviewAttachmentUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/appStoreReviewDetails',
    describeRoute({
      operationId: 'appStoreReviewDetails-create_instance',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppStoreReviewDetailResponseSchema)),
            },
          },
          description: 'Single AppStoreReviewDetail',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppStoreReviewDetails'],
    }),
    validator('json', toStandardSchemaV1(AppStoreReviewDetailCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreReviewDetails/:id',
    describeRoute({
      operationId: 'appStoreReviewDetails-get_instance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppStoreReviewDetailResponseSchema)),
            },
          },
          description: 'Single AppStoreReviewDetail',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['AppStoreReviewDetails'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appStoreReviewDetails/:id',
    describeRoute({
      operationId: 'appStoreReviewDetails-update_instance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppStoreReviewDetailResponseSchema)),
            },
          },
          description: 'Single AppStoreReviewDetail',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppStoreReviewDetails'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(AppStoreReviewDetailUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreReviewDetails/:id/appStoreReviewAttachments',
    describeRoute({
      operationId: 'appStoreReviewDetails-appStoreReviewAttachments-get_to_many_related',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppStoreReviewAttachmentsResponseSchema)),
            },
          },
          description: 'List of related resources',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['AppStoreReviewDetails'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppStoreVersionLocalizationResponseSchema)),
            },
          },
          description: 'Single AppStoreVersionLocalization',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppStoreVersionLocalizations'],
    }),
    validator('json', toStandardSchemaV1(AppStoreVersionLocalizationCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersionLocalizations/:id',
    describeRoute({
      operationId: 'appStoreVersionLocalizations-get_instance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppStoreVersionLocalizationResponseSchema)),
            },
          },
          description: 'Single AppStoreVersionLocalization',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['AppStoreVersionLocalizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppStoreVersionLocalizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appStoreVersionLocalizations/:id',
    describeRoute({
      operationId: 'appStoreVersionLocalizations-update_instance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppStoreVersionLocalizationResponseSchema)),
            },
          },
          description: 'Single AppStoreVersionLocalization',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppStoreVersionLocalizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(AppStoreVersionLocalizationUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersionLocalizations/:id/appPreviewSets',
    describeRoute({
      operationId: 'appStoreVersionLocalizations-appPreviewSets-get_to_many_related',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppPreviewSetsResponseSchema)),
            },
          },
          description: 'List of related resources',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['AppStoreVersionLocalizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
              Type.Union([
                Type.Literal('appPreviews'),
                Type.Literal('appStoreVersionLocalization'),
              ]),
            ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppScreenshotSetsResponseSchema)),
            },
          },
          description: 'List of related resources',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['AppStoreVersionLocalizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppStoreVersionPhasedReleaseResponseSchema)),
            },
          },
          description: 'Single AppStoreVersionPhasedRelease',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppStoreVersionPhasedReleases'],
    }),
    validator('json', toStandardSchemaV1(AppStoreVersionPhasedReleaseCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/appStoreVersionPhasedReleases/:id',
    describeRoute({
      operationId: 'appStoreVersionPhasedReleases-delete_instance',
      responses: {
        '204': { description: 'Success (no content)' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppStoreVersionPhasedReleases'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appStoreVersionPhasedReleases/:id',
    describeRoute({
      operationId: 'appStoreVersionPhasedReleases-update_instance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppStoreVersionPhasedReleaseResponseSchema)),
            },
          },
          description: 'Single AppStoreVersionPhasedRelease',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppStoreVersionPhasedReleases'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(AppStoreVersionPhasedReleaseUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/appStoreVersionSubmissions',
    describeRoute({
      operationId: 'appStoreVersionSubmissions-create_instance',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppStoreVersionSubmissionResponseSchema)),
            },
          },
          description: 'Single AppStoreVersionSubmission',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppStoreVersionSubmissions'],
    }),
    validator('json', toStandardSchemaV1(AppStoreVersionSubmissionCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/appStoreVersionSubmissions/:id',
    describeRoute({
      operationId: 'appStoreVersionSubmissions-delete_instance',
      responses: {
        '204': { description: 'Success (no content)' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppStoreVersionSubmissions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/appStoreVersions',
    describeRoute({
      operationId: 'appStoreVersions-create_instance',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppStoreVersionResponseSchema)),
            },
          },
          description: 'Single AppStoreVersion',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppStoreVersions'],
    }),
    validator('json', toStandardSchemaV1(AppStoreVersionCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersions/:id',
    describeRoute({
      operationId: 'appStoreVersions-get_instance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppStoreVersionResponseSchema)),
            },
          },
          description: 'Single AppStoreVersion',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['AppStoreVersions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppStoreVersions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appStoreVersions/:id',
    describeRoute({
      operationId: 'appStoreVersions-update_instance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppStoreVersionResponseSchema)),
            },
          },
          description: 'Single AppStoreVersion',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppStoreVersions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(AppStoreVersionUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersions/:id/ageRatingDeclaration',
    describeRoute({
      deprecated: true,
      operationId: 'appStoreVersions-ageRatingDeclaration-get_to_one_related',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AgeRatingDeclarationResponseSchema)),
            },
          },
          description: 'Related resource',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['AppStoreVersions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersions/:id/appStoreReviewDetail',
    describeRoute({
      operationId: 'appStoreVersions-appStoreReviewDetail-get_to_one_related',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppStoreReviewDetailResponseSchema)),
            },
          },
          description: 'Related resource',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['AppStoreVersions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppStoreVersionLocalizationsResponseSchema)),
            },
          },
          description: 'List of related resources',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['AppStoreVersions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppStoreVersionPhasedReleaseResponseSchema)),
            },
          },
          description: 'Related resource',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['AppStoreVersions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppStoreVersionSubmissionResponseSchema)),
            },
          },
          description: 'Related resource',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['AppStoreVersions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersions/:id/build',
    describeRoute({
      operationId: 'appStoreVersions-build-get_to_one_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BuildResponseSchema)) },
          },
          description: 'Related resource',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['AppStoreVersions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersions/:id/idfaDeclaration',
    describeRoute({
      operationId: 'appStoreVersions-idfaDeclaration-get_to_one_related',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IdfaDeclarationResponseSchema)),
            },
          },
          description: 'Related resource',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['AppStoreVersions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppStoreVersionBuildLinkageResponseSchema)),
            },
          },
          description: 'Related linkage',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['AppStoreVersions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/appStoreVersions/:id/relationships/build',
    describeRoute({
      operationId: 'appStoreVersions-build-update_to_one_relationship',
      responses: {
        '204': { description: 'Success (no content)' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['AppStoreVersions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(AppStoreVersionBuildLinkageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/appStoreVersions/:id/routingAppCoverage',
    describeRoute({
      operationId: 'appStoreVersions-routingAppCoverage-get_to_one_related',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RoutingAppCoverageResponseSchema)),
            },
          },
          description: 'Related resource',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['AppStoreVersions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps',
    describeRoute({
      operationId: 'apps-get_collection',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppsResponseSchema)) },
          },
          description: 'List of Apps',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
      },
      tags: ['Apps'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id',
    describeRoute({
      operationId: 'apps-get_instance',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppResponseSchema)) },
          },
          description: 'Single App',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['Apps'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/apps/:id',
    describeRoute({
      operationId: 'apps-update_instance',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppResponseSchema)) },
          },
          description: 'Single App',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['Apps'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(AppUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/appInfos',
    describeRoute({
      operationId: 'apps-appInfos-get_to_many_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppInfosResponseSchema)) },
          },
          description: 'List of related resources',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['Apps'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/appStoreVersions',
    describeRoute({
      operationId: 'apps-appStoreVersions-get_to_many_related',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppStoreVersionsResponseSchema)),
            },
          },
          description: 'List of related resources',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['Apps'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/availableTerritories',
    describeRoute({
      operationId: 'apps-availableTerritories-get_to_many_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TerritoriesResponseSchema)) },
          },
          description: 'List of related resources',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['Apps'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/betaAppLocalizations',
    describeRoute({
      operationId: 'apps-betaAppLocalizations-get_to_many_related',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BetaAppLocalizationsResponseSchema)),
            },
          },
          description: 'List of related resources',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['Apps'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/betaAppReviewDetail',
    describeRoute({
      operationId: 'apps-betaAppReviewDetail-get_to_one_related',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BetaAppReviewDetailResponseSchema)),
            },
          },
          description: 'Related resource',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['Apps'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/betaGroups',
    describeRoute({
      operationId: 'apps-betaGroups-get_to_many_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BetaGroupsResponseSchema)) },
          },
          description: 'List of related resources',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['Apps'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/betaLicenseAgreement',
    describeRoute({
      operationId: 'apps-betaLicenseAgreement-get_to_one_related',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BetaLicenseAgreementResponseSchema)),
            },
          },
          description: 'Related resource',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['Apps'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'fields[betaLicenseAgreements]': Type.Optional(
            Type.Array(Type.Union([Type.Literal('agreementText'), Type.Literal('app')])),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BuildsResponseSchema)) },
          },
          description: 'List of related resources',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['Apps'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(EndUserLicenseAgreementResponseSchema)),
            },
          },
          description: 'Related resource',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['Apps'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(GameCenterEnabledVersionsResponseSchema)),
            },
          },
          description: 'List of related resources',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['Apps'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/inAppPurchases',
    describeRoute({
      operationId: 'apps-inAppPurchases-get_to_many_related',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InAppPurchasesResponseSchema)),
            },
          },
          description: 'List of related resources',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['Apps'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/perfPowerMetrics',
    describeRoute({
      operationId: 'apps-perfPowerMetrics-get_to_many_related',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PerfPowerMetricsResponseSchema)),
            },
          },
          description: 'List of related resources',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['Apps'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/preOrder',
    describeRoute({
      operationId: 'apps-preOrder-get_to_one_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppPreOrderResponseSchema)) },
          },
          description: 'Related resource',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['Apps'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/preReleaseVersions',
    describeRoute({
      operationId: 'apps-preReleaseVersions-get_to_many_related',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PreReleaseVersionsResponseSchema)),
            },
          },
          description: 'List of related resources',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['Apps'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:id/prices',
    describeRoute({
      operationId: 'apps-prices-get_to_many_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppPricesResponseSchema)) },
          },
          description: 'List of related resources',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['Apps'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['Apps'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(AppBetaTestersLinkagesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaAppLocalizations',
    describeRoute({
      operationId: 'betaAppLocalizations-get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BetaAppLocalizationsResponseSchema)),
            },
          },
          description: 'List of BetaAppLocalizations',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
      },
      tags: ['BetaAppLocalizations'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/betaAppLocalizations',
    describeRoute({
      operationId: 'betaAppLocalizations-create_instance',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BetaAppLocalizationResponseSchema)),
            },
          },
          description: 'Single BetaAppLocalization',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaAppLocalizations'],
    }),
    validator('json', toStandardSchemaV1(BetaAppLocalizationCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaAppLocalizations/:id',
    describeRoute({
      operationId: 'betaAppLocalizations-get_instance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BetaAppLocalizationResponseSchema)),
            },
          },
          description: 'Single BetaAppLocalization',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['BetaAppLocalizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaAppLocalizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/betaAppLocalizations/:id',
    describeRoute({
      operationId: 'betaAppLocalizations-update_instance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BetaAppLocalizationResponseSchema)),
            },
          },
          description: 'Single BetaAppLocalization',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaAppLocalizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(BetaAppLocalizationUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaAppLocalizations/:id/app',
    describeRoute({
      operationId: 'betaAppLocalizations-app-get_to_one_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppResponseSchema)) },
          },
          description: 'Related resource',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['BetaAppLocalizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaAppReviewDetails',
    describeRoute({
      operationId: 'betaAppReviewDetails-get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BetaAppReviewDetailsResponseSchema)),
            },
          },
          description: 'List of BetaAppReviewDetails',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
      },
      tags: ['BetaAppReviewDetails'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaAppReviewDetails/:id',
    describeRoute({
      operationId: 'betaAppReviewDetails-get_instance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BetaAppReviewDetailResponseSchema)),
            },
          },
          description: 'Single BetaAppReviewDetail',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['BetaAppReviewDetails'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/betaAppReviewDetails/:id',
    describeRoute({
      operationId: 'betaAppReviewDetails-update_instance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BetaAppReviewDetailResponseSchema)),
            },
          },
          description: 'Single BetaAppReviewDetail',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaAppReviewDetails'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(BetaAppReviewDetailUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaAppReviewDetails/:id/app',
    describeRoute({
      operationId: 'betaAppReviewDetails-app-get_to_one_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppResponseSchema)) },
          },
          description: 'Related resource',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['BetaAppReviewDetails'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(BetaAppReviewSubmissionsResponseSchema)),
            },
          },
          description: 'List of BetaAppReviewSubmissions',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
      },
      tags: ['BetaAppReviewSubmissions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(BetaAppReviewSubmissionResponseSchema)),
            },
          },
          description: 'Single BetaAppReviewSubmission',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaAppReviewSubmissions'],
    }),
    validator('json', toStandardSchemaV1(BetaAppReviewSubmissionCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaAppReviewSubmissions/:id',
    describeRoute({
      operationId: 'betaAppReviewSubmissions-get_instance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BetaAppReviewSubmissionResponseSchema)),
            },
          },
          description: 'Single BetaAppReviewSubmission',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['BetaAppReviewSubmissions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaAppReviewSubmissions/:id/build',
    describeRoute({
      operationId: 'betaAppReviewSubmissions-build-get_to_one_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BuildResponseSchema)) },
          },
          description: 'Related resource',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['BetaAppReviewSubmissions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(BetaBuildLocalizationsResponseSchema)),
            },
          },
          description: 'List of BetaBuildLocalizations',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
      },
      tags: ['BetaBuildLocalizations'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(BetaBuildLocalizationResponseSchema)),
            },
          },
          description: 'Single BetaBuildLocalization',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaBuildLocalizations'],
    }),
    validator('json', toStandardSchemaV1(BetaBuildLocalizationCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaBuildLocalizations/:id',
    describeRoute({
      operationId: 'betaBuildLocalizations-get_instance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BetaBuildLocalizationResponseSchema)),
            },
          },
          description: 'Single BetaBuildLocalization',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['BetaBuildLocalizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaBuildLocalizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/betaBuildLocalizations/:id',
    describeRoute({
      operationId: 'betaBuildLocalizations-update_instance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BetaBuildLocalizationResponseSchema)),
            },
          },
          description: 'Single BetaBuildLocalization',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaBuildLocalizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(BetaBuildLocalizationUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaBuildLocalizations/:id/build',
    describeRoute({
      operationId: 'betaBuildLocalizations-build-get_to_one_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BuildResponseSchema)) },
          },
          description: 'Related resource',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['BetaBuildLocalizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaGroups',
    describeRoute({
      operationId: 'betaGroups-get_collection',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BetaGroupsResponseSchema)) },
          },
          description: 'List of BetaGroups',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
      },
      tags: ['BetaGroups'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
              Type.Union([
                Type.Literal('app'),
                Type.Literal('betaTesters'),
                Type.Literal('builds'),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/betaGroups',
    describeRoute({
      operationId: 'betaGroups-create_instance',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BetaGroupResponseSchema)) },
          },
          description: 'Single BetaGroup',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaGroups'],
    }),
    validator('json', toStandardSchemaV1(BetaGroupCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaGroups/:id',
    describeRoute({
      operationId: 'betaGroups-get_instance',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BetaGroupResponseSchema)) },
          },
          description: 'Single BetaGroup',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['BetaGroups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
              Type.Union([
                Type.Literal('app'),
                Type.Literal('betaTesters'),
                Type.Literal('builds'),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaGroups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/betaGroups/:id',
    describeRoute({
      operationId: 'betaGroups-update_instance',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BetaGroupResponseSchema)) },
          },
          description: 'Single BetaGroup',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaGroups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(BetaGroupUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaGroups/:id/app',
    describeRoute({
      operationId: 'betaGroups-app-get_to_one_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppResponseSchema)) },
          },
          description: 'Related resource',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['BetaGroups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaGroups/:id/betaTesters',
    describeRoute({
      operationId: 'betaGroups-betaTesters-get_to_many_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BetaTestersResponseSchema)) },
          },
          description: 'List of related resources',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['BetaGroups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaGroups/:id/builds',
    describeRoute({
      operationId: 'betaGroups-builds-get_to_many_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BuildsResponseSchema)) },
          },
          description: 'List of related resources',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['BetaGroups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(BetaGroupBetaTestersLinkagesResponseSchema)),
            },
          },
          description: 'List of related linkages',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['BetaGroups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaGroups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(BetaGroupBetaTestersLinkagesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/betaGroups/:id/relationships/betaTesters',
    describeRoute({
      operationId: 'betaGroups-betaTesters-delete_to_many_relationship',
      responses: {
        '204': { description: 'Success (no content)' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaGroups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(BetaGroupBetaTestersLinkagesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaGroups/:id/relationships/builds',
    describeRoute({
      operationId: 'betaGroups-builds-get_to_many_relationship',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BetaGroupBuildsLinkagesResponseSchema)),
            },
          },
          description: 'List of related linkages',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['BetaGroups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaGroups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(BetaGroupBuildsLinkagesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/betaGroups/:id/relationships/builds',
    describeRoute({
      operationId: 'betaGroups-builds-delete_to_many_relationship',
      responses: {
        '204': { description: 'Success (no content)' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaGroups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(BetaGroupBuildsLinkagesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaLicenseAgreements',
    describeRoute({
      operationId: 'betaLicenseAgreements-get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BetaLicenseAgreementsResponseSchema)),
            },
          },
          description: 'List of BetaLicenseAgreements',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
      },
      tags: ['BetaLicenseAgreements'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaLicenseAgreements/:id',
    describeRoute({
      operationId: 'betaLicenseAgreements-get_instance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BetaLicenseAgreementResponseSchema)),
            },
          },
          description: 'Single BetaLicenseAgreement',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['BetaLicenseAgreements'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/betaLicenseAgreements/:id',
    describeRoute({
      operationId: 'betaLicenseAgreements-update_instance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BetaLicenseAgreementResponseSchema)),
            },
          },
          description: 'Single BetaLicenseAgreement',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaLicenseAgreements'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(BetaLicenseAgreementUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaLicenseAgreements/:id/app',
    describeRoute({
      operationId: 'betaLicenseAgreements-app-get_to_one_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppResponseSchema)) },
          },
          description: 'Related resource',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['BetaLicenseAgreements'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/betaTesterInvitations',
    describeRoute({
      operationId: 'betaTesterInvitations-create_instance',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BetaTesterInvitationResponseSchema)),
            },
          },
          description: 'Single BetaTesterInvitation',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaTesterInvitations'],
    }),
    validator('json', toStandardSchemaV1(BetaTesterInvitationCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaTesters',
    describeRoute({
      operationId: 'betaTesters-get_collection',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BetaTestersResponseSchema)) },
          },
          description: 'List of BetaTesters',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
      },
      tags: ['BetaTesters'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
              Type.Union([
                Type.Literal('apps'),
                Type.Literal('betaGroups'),
                Type.Literal('builds'),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/betaTesters',
    describeRoute({
      operationId: 'betaTesters-create_instance',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BetaTesterResponseSchema)) },
          },
          description: 'Single BetaTester',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaTesters'],
    }),
    validator('json', toStandardSchemaV1(BetaTesterCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaTesters/:id',
    describeRoute({
      operationId: 'betaTesters-get_instance',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BetaTesterResponseSchema)) },
          },
          description: 'Single BetaTester',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['BetaTesters'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
              Type.Union([
                Type.Literal('apps'),
                Type.Literal('betaGroups'),
                Type.Literal('builds'),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaTesters'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaTesters/:id/apps',
    describeRoute({
      operationId: 'betaTesters-apps-get_to_many_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppsResponseSchema)) },
          },
          description: 'List of related resources',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['BetaTesters'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaTesters/:id/betaGroups',
    describeRoute({
      operationId: 'betaTesters-betaGroups-get_to_many_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BetaGroupsResponseSchema)) },
          },
          description: 'List of related resources',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['BetaTesters'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaTesters/:id/builds',
    describeRoute({
      operationId: 'betaTesters-builds-get_to_many_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BuildsResponseSchema)) },
          },
          description: 'List of related resources',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['BetaTesters'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(BetaTesterAppsLinkagesResponseSchema)),
            },
          },
          description: 'List of related linkages',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['BetaTesters'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaTesters'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(BetaTesterAppsLinkagesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaTesters/:id/relationships/betaGroups',
    describeRoute({
      operationId: 'betaTesters-betaGroups-get_to_many_relationship',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BetaTesterBetaGroupsLinkagesResponseSchema)),
            },
          },
          description: 'List of related linkages',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['BetaTesters'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaTesters'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(BetaTesterBetaGroupsLinkagesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/betaTesters/:id/relationships/betaGroups',
    describeRoute({
      operationId: 'betaTesters-betaGroups-delete_to_many_relationship',
      responses: {
        '204': { description: 'Success (no content)' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaTesters'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(BetaTesterBetaGroupsLinkagesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/betaTesters/:id/relationships/builds',
    describeRoute({
      operationId: 'betaTesters-builds-get_to_many_relationship',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BetaTesterBuildsLinkagesResponseSchema)),
            },
          },
          description: 'List of related linkages',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['BetaTesters'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaTesters'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(BetaTesterBuildsLinkagesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/betaTesters/:id/relationships/builds',
    describeRoute({
      operationId: 'betaTesters-builds-delete_to_many_relationship',
      responses: {
        '204': { description: 'Success (no content)' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BetaTesters'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(BetaTesterBuildsLinkagesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/buildBetaDetails',
    describeRoute({
      operationId: 'buildBetaDetails-get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BuildBetaDetailsResponseSchema)),
            },
          },
          description: 'List of BuildBetaDetails',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
      },
      tags: ['BuildBetaDetails'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/buildBetaDetails/:id',
    describeRoute({
      operationId: 'buildBetaDetails-get_instance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BuildBetaDetailResponseSchema)),
            },
          },
          description: 'Single BuildBetaDetail',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['BuildBetaDetails'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/buildBetaDetails/:id',
    describeRoute({
      operationId: 'buildBetaDetails-update_instance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BuildBetaDetailResponseSchema)),
            },
          },
          description: 'Single BuildBetaDetail',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BuildBetaDetails'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(BuildBetaDetailUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/buildBetaDetails/:id/build',
    describeRoute({
      operationId: 'buildBetaDetails-build-get_to_one_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BuildResponseSchema)) },
          },
          description: 'Related resource',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['BuildBetaDetails'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(BuildBetaNotificationResponseSchema)),
            },
          },
          description: 'Single BuildBetaNotification',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BuildBetaNotifications'],
    }),
    validator('json', toStandardSchemaV1(BuildBetaNotificationCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds',
    describeRoute({
      operationId: 'builds-get_collection',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BuildsResponseSchema)) },
          },
          description: 'List of Builds',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
      },
      tags: ['Builds'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id',
    describeRoute({
      operationId: 'builds-get_instance',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BuildResponseSchema)) },
          },
          description: 'Single Build',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['Builds'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/builds/:id',
    describeRoute({
      operationId: 'builds-update_instance',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BuildResponseSchema)) },
          },
          description: 'Single Build',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['Builds'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(BuildUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/app',
    describeRoute({
      operationId: 'builds-app-get_to_one_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppResponseSchema)) },
          },
          description: 'Related resource',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['Builds'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppEncryptionDeclarationResponseSchema)),
            },
          },
          description: 'Related resource',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['Builds'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/appStoreVersion',
    describeRoute({
      operationId: 'builds-appStoreVersion-get_to_one_related',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppStoreVersionResponseSchema)),
            },
          },
          description: 'Related resource',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['Builds'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(BetaAppReviewSubmissionResponseSchema)),
            },
          },
          description: 'Related resource',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['Builds'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'fields[betaAppReviewSubmissions]': Type.Optional(
            Type.Array(Type.Union([Type.Literal('betaReviewState'), Type.Literal('build')])),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(BetaBuildLocalizationsResponseSchema)),
            },
          },
          description: 'List of related resources',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['Builds'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/buildBetaDetail',
    describeRoute({
      operationId: 'builds-buildBetaDetail-get_to_one_related',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BuildBetaDetailResponseSchema)),
            },
          },
          description: 'Related resource',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['Builds'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/diagnosticSignatures',
    describeRoute({
      operationId: 'builds-diagnosticSignatures-get_to_many_related',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DiagnosticSignaturesResponseSchema)),
            },
          },
          description: 'List of related resources',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['Builds'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/icons',
    describeRoute({
      operationId: 'builds-icons-get_to_many_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BuildIconsResponseSchema)) },
          },
          description: 'List of related resources',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['Builds'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/individualTesters',
    describeRoute({
      operationId: 'builds-individualTesters-get_to_many_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BetaTestersResponseSchema)) },
          },
          description: 'List of related resources',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['Builds'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/perfPowerMetrics',
    describeRoute({
      operationId: 'builds-perfPowerMetrics-get_to_many_related',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PerfPowerMetricsResponseSchema)),
            },
          },
          description: 'List of related resources',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['Builds'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/preReleaseVersion',
    describeRoute({
      operationId: 'builds-preReleaseVersion-get_to_one_related',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PrereleaseVersionResponseSchema)),
            },
          },
          description: 'Related resource',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['Builds'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
              schema: resolver(
                toStandardSchemaV1(BuildAppEncryptionDeclarationLinkageResponseSchema),
              ),
            },
          },
          description: 'Related linkage',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['Builds'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/builds/:id/relationships/appEncryptionDeclaration',
    describeRoute({
      operationId: 'builds-appEncryptionDeclaration-update_to_one_relationship',
      responses: {
        '204': { description: 'Success (no content)' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['Builds'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(BuildAppEncryptionDeclarationLinkageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/builds/:id/relationships/betaGroups',
    describeRoute({
      operationId: 'builds-betaGroups-create_to_many_relationship',
      responses: {
        '204': { description: 'Success (no content)' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['Builds'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(BuildBetaGroupsLinkagesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/builds/:id/relationships/betaGroups',
    describeRoute({
      operationId: 'builds-betaGroups-delete_to_many_relationship',
      responses: {
        '204': { description: 'Success (no content)' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['Builds'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(BuildBetaGroupsLinkagesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/builds/:id/relationships/individualTesters',
    describeRoute({
      operationId: 'builds-individualTesters-get_to_many_relationship',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BuildIndividualTestersLinkagesResponseSchema)),
            },
          },
          description: 'List of related linkages',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['Builds'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['Builds'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(BuildIndividualTestersLinkagesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/builds/:id/relationships/individualTesters',
    describeRoute({
      operationId: 'builds-individualTesters-delete_to_many_relationship',
      responses: {
        '204': { description: 'Success (no content)' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['Builds'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(BuildIndividualTestersLinkagesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/bundleIdCapabilities',
    describeRoute({
      operationId: 'bundleIdCapabilities-create_instance',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BundleIdCapabilityResponseSchema)),
            },
          },
          description: 'Single BundleIdCapability',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BundleIdCapabilities'],
    }),
    validator('json', toStandardSchemaV1(BundleIdCapabilityCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/bundleIdCapabilities/:id',
    describeRoute({
      operationId: 'bundleIdCapabilities-delete_instance',
      responses: {
        '204': { description: 'Success (no content)' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BundleIdCapabilities'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/bundleIdCapabilities/:id',
    describeRoute({
      operationId: 'bundleIdCapabilities-update_instance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BundleIdCapabilityResponseSchema)),
            },
          },
          description: 'Single BundleIdCapability',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BundleIdCapabilities'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(BundleIdCapabilityUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/bundleIds',
    describeRoute({
      operationId: 'bundleIds-get_collection',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BundleIdsResponseSchema)) },
          },
          description: 'List of BundleIds',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
      },
      tags: ['BundleIds'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/bundleIds',
    describeRoute({
      operationId: 'bundleIds-create_instance',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BundleIdResponseSchema)) },
          },
          description: 'Single BundleId',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BundleIds'],
    }),
    validator('json', toStandardSchemaV1(BundleIdCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/bundleIds/:id',
    describeRoute({
      operationId: 'bundleIds-get_instance',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BundleIdResponseSchema)) },
          },
          description: 'Single BundleId',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['BundleIds'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BundleIds'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/bundleIds/:id',
    describeRoute({
      operationId: 'bundleIds-update_instance',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BundleIdResponseSchema)) },
          },
          description: 'Single BundleId',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['BundleIds'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(BundleIdUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/bundleIds/:id/app',
    describeRoute({
      operationId: 'bundleIds-app-get_to_one_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppResponseSchema)) },
          },
          description: 'Related resource',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['BundleIds'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/bundleIds/:id/bundleIdCapabilities',
    describeRoute({
      operationId: 'bundleIds-bundleIdCapabilities-get_to_many_related',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BundleIdCapabilitiesResponseSchema)),
            },
          },
          description: 'List of related resources',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['BundleIds'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/bundleIds/:id/profiles',
    describeRoute({
      operationId: 'bundleIds-profiles-get_to_many_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProfilesResponseSchema)) },
          },
          description: 'List of related resources',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['BundleIds'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/certificates',
    describeRoute({
      operationId: 'certificates-get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CertificatesResponseSchema)),
            },
          },
          description: 'List of Certificates',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
      },
      tags: ['Certificates'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/certificates',
    describeRoute({
      operationId: 'certificates-create_instance',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CertificateResponseSchema)) },
          },
          description: 'Single Certificate',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['Certificates'],
    }),
    validator('json', toStandardSchemaV1(CertificateCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/certificates/:id',
    describeRoute({
      operationId: 'certificates-get_instance',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CertificateResponseSchema)) },
          },
          description: 'Single Certificate',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['Certificates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['Certificates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/devices',
    describeRoute({
      operationId: 'devices-get_collection',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DevicesResponseSchema)) },
          },
          description: 'List of Devices',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
      },
      tags: ['Devices'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/devices',
    describeRoute({
      operationId: 'devices-create_instance',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceResponseSchema)) },
          },
          description: 'Single Device',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['Devices'],
    }),
    validator('json', toStandardSchemaV1(DeviceCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/devices/:id',
    describeRoute({
      operationId: 'devices-get_instance',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceResponseSchema)) },
          },
          description: 'Single Device',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['Devices'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/devices/:id',
    describeRoute({
      operationId: 'devices-update_instance',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceResponseSchema)) },
          },
          description: 'Single Device',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['Devices'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(DeviceUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/diagnosticSignatures/:id/logs',
    describeRoute({
      operationId: 'diagnosticSignatures-logs-get_to_many_related',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DiagnosticLogsResponseSchema)),
            },
          },
          description: 'List of related resources',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['DiagnosticSignatures'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(EndUserLicenseAgreementResponseSchema)),
            },
          },
          description: 'Single EndUserLicenseAgreement',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['EndUserLicenseAgreements'],
    }),
    validator('json', toStandardSchemaV1(EndUserLicenseAgreementCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/endUserLicenseAgreements/:id',
    describeRoute({
      operationId: 'endUserLicenseAgreements-get_instance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EndUserLicenseAgreementResponseSchema)),
            },
          },
          description: 'Single EndUserLicenseAgreement',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['EndUserLicenseAgreements'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['EndUserLicenseAgreements'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/endUserLicenseAgreements/:id',
    describeRoute({
      operationId: 'endUserLicenseAgreements-update_instance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EndUserLicenseAgreementResponseSchema)),
            },
          },
          description: 'Single EndUserLicenseAgreement',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['EndUserLicenseAgreements'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(EndUserLicenseAgreementUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/endUserLicenseAgreements/:id/territories',
    describeRoute({
      operationId: 'endUserLicenseAgreements-territories-get_to_many_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TerritoriesResponseSchema)) },
          },
          description: 'List of related resources',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['EndUserLicenseAgreements'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/financeReports',
    describeRoute({
      operationId: 'financeReports-get_collection',
      responses: {
        '200': {
          content: { gzip: { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'List of FinanceReports',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
      },
      tags: ['FinanceReports'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'filter[regionCode]': Type.Array(Type.String()),
          'filter[reportDate]': Type.Array(Type.String()),
          'filter[reportType]': Type.Array(
            Type.Union([Type.Literal('FINANCIAL'), Type.Literal('FINANCE_DETAIL')]),
          ),
          'filter[vendorNumber]': Type.Array(Type.String()),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(GameCenterEnabledVersionsResponseSchema)),
            },
          },
          description: 'List of related resources',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['GameCenterEnabledVersions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
              schema: resolver(
                toStandardSchemaV1(
                  GameCenterEnabledVersionCompatibleVersionsLinkagesResponseSchema,
                ),
              ),
            },
          },
          description: 'List of related linkages',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['GameCenterEnabledVersions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['GameCenterEnabledVersions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/gameCenterEnabledVersions/:id/relationships/compatibleVersions',
    describeRoute({
      operationId: 'gameCenterEnabledVersions-compatibleVersions-delete_to_many_relationship',
      responses: {
        '204': { description: 'Success (no content)' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['GameCenterEnabledVersions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/gameCenterEnabledVersions/:id/relationships/compatibleVersions',
    describeRoute({
      operationId: 'gameCenterEnabledVersions-compatibleVersions-replace_to_many_relationship',
      responses: {
        '204': { description: 'Success (no content)' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['GameCenterEnabledVersions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/idfaDeclarations',
    describeRoute({
      operationId: 'idfaDeclarations-create_instance',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IdfaDeclarationResponseSchema)),
            },
          },
          description: 'Single IdfaDeclaration',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['IdfaDeclarations'],
    }),
    validator('json', toStandardSchemaV1(IdfaDeclarationCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/idfaDeclarations/:id',
    describeRoute({
      operationId: 'idfaDeclarations-delete_instance',
      responses: {
        '204': { description: 'Success (no content)' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['IdfaDeclarations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/idfaDeclarations/:id',
    describeRoute({
      operationId: 'idfaDeclarations-update_instance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IdfaDeclarationResponseSchema)),
            },
          },
          description: 'Single IdfaDeclaration',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['IdfaDeclarations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(IdfaDeclarationUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/inAppPurchases/:id',
    describeRoute({
      operationId: 'inAppPurchases-get_instance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InAppPurchaseResponseSchema)),
            },
          },
          description: 'Single InAppPurchase',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['InAppPurchases'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/preReleaseVersions',
    describeRoute({
      operationId: 'preReleaseVersions-get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PreReleaseVersionsResponseSchema)),
            },
          },
          description: 'List of PreReleaseVersions',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
      },
      tags: ['PreReleaseVersions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/preReleaseVersions/:id',
    describeRoute({
      operationId: 'preReleaseVersions-get_instance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PrereleaseVersionResponseSchema)),
            },
          },
          description: 'Single PrereleaseVersion',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['PreReleaseVersions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/preReleaseVersions/:id/app',
    describeRoute({
      operationId: 'preReleaseVersions-app-get_to_one_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppResponseSchema)) },
          },
          description: 'Related resource',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['PreReleaseVersions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/preReleaseVersions/:id/builds',
    describeRoute({
      operationId: 'preReleaseVersions-builds-get_to_many_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BuildsResponseSchema)) },
          },
          description: 'List of related resources',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['PreReleaseVersions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/profiles',
    describeRoute({
      operationId: 'profiles-get_collection',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProfilesResponseSchema)) },
          },
          description: 'List of Profiles',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
      },
      tags: ['Profiles'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/profiles',
    describeRoute({
      operationId: 'profiles-create_instance',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProfileResponseSchema)) },
          },
          description: 'Single Profile',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['Profiles'],
    }),
    validator('json', toStandardSchemaV1(ProfileCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/profiles/:id',
    describeRoute({
      operationId: 'profiles-get_instance',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProfileResponseSchema)) },
          },
          description: 'Single Profile',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['Profiles'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['Profiles'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/profiles/:id/bundleId',
    describeRoute({
      operationId: 'profiles-bundleId-get_to_one_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BundleIdResponseSchema)) },
          },
          description: 'Related resource',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['Profiles'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/profiles/:id/certificates',
    describeRoute({
      operationId: 'profiles-certificates-get_to_many_related',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CertificatesResponseSchema)),
            },
          },
          description: 'List of related resources',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['Profiles'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/profiles/:id/devices',
    describeRoute({
      operationId: 'profiles-devices-get_to_many_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DevicesResponseSchema)) },
          },
          description: 'List of related resources',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['Profiles'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/routingAppCoverages',
    describeRoute({
      operationId: 'routingAppCoverages-create_instance',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RoutingAppCoverageResponseSchema)),
            },
          },
          description: 'Single RoutingAppCoverage',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['RoutingAppCoverages'],
    }),
    validator('json', toStandardSchemaV1(RoutingAppCoverageCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/routingAppCoverages/:id',
    describeRoute({
      operationId: 'routingAppCoverages-get_instance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RoutingAppCoverageResponseSchema)),
            },
          },
          description: 'Single RoutingAppCoverage',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['RoutingAppCoverages'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['RoutingAppCoverages'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/routingAppCoverages/:id',
    describeRoute({
      operationId: 'routingAppCoverages-update_instance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RoutingAppCoverageResponseSchema)),
            },
          },
          description: 'Single RoutingAppCoverage',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['RoutingAppCoverages'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(RoutingAppCoverageUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/salesReports',
    describeRoute({
      operationId: 'salesReports-get_collection',
      responses: {
        '200': {
          content: { gzip: { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'List of SalesReports',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
      },
      tags: ['SalesReports'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/territories',
    describeRoute({
      operationId: 'territories-get_collection',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TerritoriesResponseSchema)) },
          },
          description: 'List of Territories',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
      },
      tags: ['Territories'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/userInvitations',
    describeRoute({
      operationId: 'userInvitations-get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserInvitationsResponseSchema)),
            },
          },
          description: 'List of UserInvitations',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
      },
      tags: ['UserInvitations'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/userInvitations',
    describeRoute({
      operationId: 'userInvitations-create_instance',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserInvitationResponseSchema)),
            },
          },
          description: 'Single UserInvitation',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['UserInvitations'],
    }),
    validator('json', toStandardSchemaV1(UserInvitationCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/userInvitations/:id',
    describeRoute({
      operationId: 'userInvitations-get_instance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserInvitationResponseSchema)),
            },
          },
          description: 'Single UserInvitation',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['UserInvitations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['UserInvitations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/userInvitations/:id/visibleApps',
    describeRoute({
      operationId: 'userInvitations-visibleApps-get_to_many_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppsResponseSchema)) },
          },
          description: 'List of related resources',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['UserInvitations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users',
    describeRoute({
      operationId: 'users-get_collection',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UsersResponseSchema)) },
          },
          description: 'List of Users',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
      },
      tags: ['Users'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:id',
    describeRoute({
      operationId: 'users-get_instance',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserResponseSchema)) },
          },
          description: 'Single User',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['Users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['Users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/users/:id',
    describeRoute({
      operationId: 'users-update_instance',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserResponseSchema)) },
          },
          description: 'Single User',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['Users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(UserUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:id/relationships/visibleApps',
    describeRoute({
      operationId: 'users-visibleApps-get_to_many_relationship',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserVisibleAppsLinkagesResponseSchema)),
            },
          },
          description: 'List of related linkages',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['Users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['Users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(UserVisibleAppsLinkagesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/users/:id/relationships/visibleApps',
    describeRoute({
      operationId: 'users-visibleApps-delete_to_many_relationship',
      responses: {
        '204': { description: 'Success (no content)' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['Users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(UserVisibleAppsLinkagesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/users/:id/relationships/visibleApps',
    describeRoute({
      operationId: 'users-visibleApps-replace_to_many_relationship',
      responses: {
        '204': { description: 'Success (no content)' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Request entity error(s)',
        },
      },
      tags: ['Users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(UserVisibleAppsLinkagesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:id/visibleApps',
    describeRoute({
      operationId: 'users-visibleApps-get_to_many_related',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppsResponseSchema)) },
          },
          description: 'List of related resources',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Parameter error(s)',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden error',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not found error',
        },
      },
      tags: ['Users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
