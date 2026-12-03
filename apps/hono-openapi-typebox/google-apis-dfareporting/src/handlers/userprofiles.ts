import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccountSchema,
  AccountActiveAdSummarySchema,
  AccountPermissionSchema,
  AccountPermissionGroupSchema,
  AccountPermissionGroupsListResponseSchema,
  AccountPermissionsListResponseSchema,
  AccountUserProfileSchema,
  AccountUserProfilesListResponseSchema,
  AccountsListResponseSchema,
  AdSchema,
  AdsListResponseSchema,
  AdvertiserSchema,
  AdvertiserGroupSchema,
  AdvertiserGroupsListResponseSchema,
  AdvertiserLandingPagesListResponseSchema,
  AdvertisersListResponseSchema,
  BrowsersListResponseSchema,
  CampaignSchema,
  CampaignCreativeAssociationSchema,
  CampaignCreativeAssociationsListResponseSchema,
  CampaignsListResponseSchema,
  ChangeLogSchema,
  ChangeLogsListResponseSchema,
  CitiesListResponseSchema,
  CompatibleFieldsSchema,
  ConnectionTypeSchema,
  ConnectionTypesListResponseSchema,
  ContentCategoriesListResponseSchema,
  ContentCategorySchema,
  ConversionsBatchInsertRequestSchema,
  ConversionsBatchInsertResponseSchema,
  ConversionsBatchUpdateRequestSchema,
  ConversionsBatchUpdateResponseSchema,
  CountriesListResponseSchema,
  CountrySchema,
  CreativeSchema,
  CreativeAssetMetadataSchema,
  CreativeFieldSchema,
  CreativeFieldValueSchema,
  CreativeFieldValuesListResponseSchema,
  CreativeFieldsListResponseSchema,
  CreativeGroupSchema,
  CreativeGroupsListResponseSchema,
  CreativesListResponseSchema,
  CustomEventsBatchInsertRequestSchema,
  CustomEventsBatchInsertResponseSchema,
  DimensionValueListSchema,
  DimensionValueRequestSchema,
  DirectorySiteSchema,
  DirectorySitesListResponseSchema,
  DynamicTargetingKeySchema,
  DynamicTargetingKeysListResponseSchema,
  EventTagSchema,
  EventTagsListResponseSchema,
  FileSchema,
  FileListSchema,
  FloodlightActivitiesGenerateTagResponseSchema,
  FloodlightActivitiesListResponseSchema,
  FloodlightActivitySchema,
  FloodlightActivityGroupSchema,
  FloodlightActivityGroupsListResponseSchema,
  FloodlightConfigurationSchema,
  FloodlightConfigurationsListResponseSchema,
  InventoryItemSchema,
  InventoryItemsListResponseSchema,
  LandingPageSchema,
  LanguagesListResponseSchema,
  MetrosListResponseSchema,
  MobileAppSchema,
  MobileAppsListResponseSchema,
  MobileCarrierSchema,
  MobileCarriersListResponseSchema,
  OperatingSystemSchema,
  OperatingSystemVersionSchema,
  OperatingSystemVersionsListResponseSchema,
  OperatingSystemsListResponseSchema,
  OrderSchema,
  OrderDocumentSchema,
  OrderDocumentsListResponseSchema,
  OrdersListResponseSchema,
  PlacementSchema,
  PlacementGroupSchema,
  PlacementGroupsListResponseSchema,
  PlacementStrategiesListResponseSchema,
  PlacementStrategySchema,
  PlacementsGenerateTagsResponseSchema,
  PlacementsListResponseSchema,
  PlatformTypeSchema,
  PlatformTypesListResponseSchema,
  PostalCodeSchema,
  PostalCodesListResponseSchema,
  ProjectSchema,
  ProjectsListResponseSchema,
  RegionsListResponseSchema,
  RemarketingListSchema,
  RemarketingListShareSchema,
  RemarketingListsListResponseSchema,
  ReportSchema,
  ReportListSchema,
  SiteSchema,
  SitesListResponseSchema,
  SizeSchema,
  SizesListResponseSchema,
  SubaccountSchema,
  SubaccountsListResponseSchema,
  TargetableRemarketingListSchema,
  TargetableRemarketingListsListResponseSchema,
  TargetingTemplateSchema,
  TargetingTemplatesListResponseSchema,
  UserProfileSchema,
  UserProfileListSchema,
  UserRoleSchema,
  UserRolePermissionSchema,
  UserRolePermissionGroupSchema,
  UserRolePermissionGroupsListResponseSchema,
  UserRolePermissionsListResponseSchema,
  UserRolesListResponseSchema,
  VideoFormatSchema,
  VideoFormatsListResponseSchema,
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

export const userprofilesHandler = new Hono()
  .get(
    '/userprofiles',
    describeRoute({
      description: 'Retrieves list of user profiles for a user.',
      operationId: 'dfareporting.userProfiles.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserProfileListSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ddmconversions'],
          Oauth2c: ['https://www.googleapis.com/auth/ddmconversions'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dfareporting'],
          Oauth2c: ['https://www.googleapis.com/auth/dfareporting'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['userProfiles'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId',
    describeRoute({
      description: 'Gets one user profile by ID.',
      operationId: 'dfareporting.userProfiles.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserProfileSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ddmconversions'],
          Oauth2c: ['https://www.googleapis.com/auth/ddmconversions'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dfareporting'],
          Oauth2c: ['https://www.googleapis.com/auth/dfareporting'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['userProfiles'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/accountActiveAdSummaries/:summaryAccountId',
    describeRoute({
      description: "Gets the account's active ad summary by account ID.",
      operationId: 'dfareporting.accountActiveAdSummaries.get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccountActiveAdSummarySchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['accountActiveAdSummaries'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ profileId: Type.String(), summaryAccountId: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/accountPermissionGroups',
    describeRoute({
      description: 'Retrieves the list of account permission groups.',
      operationId: 'dfareporting.accountPermissionGroups.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccountPermissionGroupsListResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['accountPermissionGroups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/accountPermissionGroups/:id',
    describeRoute({
      description: 'Gets one account permission group by ID.',
      operationId: 'dfareporting.accountPermissionGroups.get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccountPermissionGroupSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['accountPermissionGroups'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/accountPermissions',
    describeRoute({
      description: 'Retrieves the list of account permissions.',
      operationId: 'dfareporting.accountPermissions.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccountPermissionsListResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['accountPermissions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/accountPermissions/:id',
    describeRoute({
      description: 'Gets one account permission by ID.',
      operationId: 'dfareporting.accountPermissions.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccountPermissionSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['accountPermissions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/accountUserProfiles',
    describeRoute({
      description:
        'Retrieves a list of account user profiles, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.accountUserProfiles.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccountUserProfilesListResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['accountUserProfiles'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          active: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          ids: Type.Optional(Type.Array(Type.String())),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageToken: Type.Optional(Type.String()),
          searchString: Type.Optional(Type.String()),
          sortField: Type.Optional(Type.Union([Type.Literal('ID'), Type.Literal('NAME')])),
          sortOrder: Type.Optional(
            Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')]),
          ),
          subaccountId: Type.Optional(Type.String()),
          userRoleId: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/userprofiles/:profileId/accountUserProfiles',
    describeRoute({
      description: 'Updates an existing account user profile.',
      operationId: 'dfareporting.accountUserProfiles.update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccountUserProfileSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['accountUserProfiles'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AccountUserProfileSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/accountUserProfiles',
    describeRoute({
      description: 'Inserts a new account user profile.',
      operationId: 'dfareporting.accountUserProfiles.insert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccountUserProfileSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['accountUserProfiles'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AccountUserProfileSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userprofiles/:profileId/accountUserProfiles',
    describeRoute({
      description:
        'Updates an existing account user profile. This method supports patch semantics.',
      operationId: 'dfareporting.accountUserProfiles.patch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccountUserProfileSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['accountUserProfiles'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          id: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AccountUserProfileSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/accountUserProfiles/:id',
    describeRoute({
      description: 'Gets one account user profile by ID.',
      operationId: 'dfareporting.accountUserProfiles.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccountUserProfileSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['accountUserProfiles'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/accounts',
    describeRoute({
      description:
        'Retrieves the list of accounts, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.accounts.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccountsListResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          active: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          ids: Type.Optional(Type.Array(Type.String())),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageToken: Type.Optional(Type.String()),
          searchString: Type.Optional(Type.String()),
          sortField: Type.Optional(Type.Union([Type.Literal('ID'), Type.Literal('NAME')])),
          sortOrder: Type.Optional(
            Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/userprofiles/:profileId/accounts',
    describeRoute({
      description: 'Updates an existing account.',
      operationId: 'dfareporting.accounts.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AccountSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AccountSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userprofiles/:profileId/accounts',
    describeRoute({
      description: 'Updates an existing account. This method supports patch semantics.',
      operationId: 'dfareporting.accounts.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AccountSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          id: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AccountSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/accounts/:id',
    describeRoute({
      description: 'Gets one account by ID.',
      operationId: 'dfareporting.accounts.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AccountSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['accounts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/ads',
    describeRoute({
      description: 'Retrieves a list of ads, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.ads.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AdsListResponseSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['ads'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          active: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          advertiserId: Type.Optional(Type.String()),
          archived: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          audienceSegmentIds: Type.Optional(Type.Array(Type.String())),
          campaignIds: Type.Optional(Type.Array(Type.String())),
          compatibility: Type.Optional(
            Type.Union([
              Type.Literal('DISPLAY'),
              Type.Literal('DISPLAY_INTERSTITIAL'),
              Type.Literal('APP'),
              Type.Literal('APP_INTERSTITIAL'),
              Type.Literal('IN_STREAM_VIDEO'),
              Type.Literal('IN_STREAM_AUDIO'),
            ]),
          ),
          creativeIds: Type.Optional(Type.Array(Type.String())),
          creativeOptimizationConfigurationIds: Type.Optional(Type.Array(Type.String())),
          dynamicClickTracker: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          ids: Type.Optional(Type.Array(Type.String())),
          landingPageIds: Type.Optional(Type.Array(Type.String())),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          overriddenEventTagId: Type.Optional(Type.String()),
          pageToken: Type.Optional(Type.String()),
          placementIds: Type.Optional(Type.Array(Type.String())),
          remarketingListIds: Type.Optional(Type.Array(Type.String())),
          searchString: Type.Optional(Type.String()),
          sizeIds: Type.Optional(Type.Array(Type.String())),
          sortField: Type.Optional(Type.Union([Type.Literal('ID'), Type.Literal('NAME')])),
          sortOrder: Type.Optional(
            Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')]),
          ),
          sslCompliant: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          sslRequired: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          type: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('AD_SERVING_STANDARD_AD'),
                Type.Literal('AD_SERVING_DEFAULT_AD'),
                Type.Literal('AD_SERVING_CLICK_TRACKER'),
                Type.Literal('AD_SERVING_TRACKING'),
                Type.Literal('AD_SERVING_BRAND_SAFE_AD'),
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/userprofiles/:profileId/ads',
    describeRoute({
      description: 'Updates an existing ad.',
      operationId: 'dfareporting.ads.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AdSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['ads'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/ads',
    describeRoute({
      description: 'Inserts a new ad.',
      operationId: 'dfareporting.ads.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AdSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['ads'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userprofiles/:profileId/ads',
    describeRoute({
      description: 'Updates an existing ad. This method supports patch semantics.',
      operationId: 'dfareporting.ads.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AdSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['ads'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          id: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/ads/:id',
    describeRoute({
      description: 'Gets one ad by ID.',
      operationId: 'dfareporting.ads.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AdSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['ads'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/advertiserGroups',
    describeRoute({
      description:
        'Retrieves a list of advertiser groups, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.advertiserGroups.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AdvertiserGroupsListResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['advertiserGroups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          ids: Type.Optional(Type.Array(Type.String())),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageToken: Type.Optional(Type.String()),
          searchString: Type.Optional(Type.String()),
          sortField: Type.Optional(Type.Union([Type.Literal('ID'), Type.Literal('NAME')])),
          sortOrder: Type.Optional(
            Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/userprofiles/:profileId/advertiserGroups',
    describeRoute({
      description: 'Updates an existing advertiser group.',
      operationId: 'dfareporting.advertiserGroups.update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AdvertiserGroupSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['advertiserGroups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AdvertiserGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/advertiserGroups',
    describeRoute({
      description: 'Inserts a new advertiser group.',
      operationId: 'dfareporting.advertiserGroups.insert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AdvertiserGroupSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['advertiserGroups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AdvertiserGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userprofiles/:profileId/advertiserGroups',
    describeRoute({
      description: 'Updates an existing advertiser group. This method supports patch semantics.',
      operationId: 'dfareporting.advertiserGroups.patch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AdvertiserGroupSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['advertiserGroups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          id: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AdvertiserGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/advertiserGroups/:id',
    describeRoute({
      description: 'Gets one advertiser group by ID.',
      operationId: 'dfareporting.advertiserGroups.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AdvertiserGroupSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['advertiserGroups'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/userprofiles/:profileId/advertiserGroups/:id',
    describeRoute({
      description: 'Deletes an existing advertiser group.',
      operationId: 'dfareporting.advertiserGroups.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['advertiserGroups'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/advertiserLandingPages',
    describeRoute({
      description: 'Retrieves a list of landing pages.',
      operationId: 'dfareporting.advertiserLandingPages.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AdvertiserLandingPagesListResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['advertiserLandingPages'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          advertiserIds: Type.Optional(Type.Array(Type.String())),
          archived: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          campaignIds: Type.Optional(Type.Array(Type.String())),
          ids: Type.Optional(Type.Array(Type.String())),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageToken: Type.Optional(Type.String()),
          searchString: Type.Optional(Type.String()),
          sortField: Type.Optional(Type.Union([Type.Literal('ID'), Type.Literal('NAME')])),
          sortOrder: Type.Optional(
            Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')]),
          ),
          subaccountId: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/userprofiles/:profileId/advertiserLandingPages',
    describeRoute({
      description: 'Updates an existing landing page.',
      operationId: 'dfareporting.advertiserLandingPages.update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LandingPageSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['advertiserLandingPages'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(LandingPageSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/advertiserLandingPages',
    describeRoute({
      description: 'Inserts a new landing page.',
      operationId: 'dfareporting.advertiserLandingPages.insert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LandingPageSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['advertiserLandingPages'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(LandingPageSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userprofiles/:profileId/advertiserLandingPages',
    describeRoute({
      description:
        'Updates an existing advertiser landing page. This method supports patch semantics.',
      operationId: 'dfareporting.advertiserLandingPages.patch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LandingPageSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['advertiserLandingPages'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          id: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(LandingPageSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/advertiserLandingPages/:id',
    describeRoute({
      description: 'Gets one landing page by ID.',
      operationId: 'dfareporting.advertiserLandingPages.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LandingPageSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['advertiserLandingPages'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/advertisers',
    describeRoute({
      description:
        'Retrieves a list of advertisers, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.advertisers.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AdvertisersListResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          advertiserGroupIds: Type.Optional(Type.Array(Type.String())),
          floodlightConfigurationIds: Type.Optional(Type.Array(Type.String())),
          ids: Type.Optional(Type.Array(Type.String())),
          includeAdvertisersWithoutGroupsOnly: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          onlyParent: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          pageToken: Type.Optional(Type.String()),
          searchString: Type.Optional(Type.String()),
          sortField: Type.Optional(Type.Union([Type.Literal('ID'), Type.Literal('NAME')])),
          sortOrder: Type.Optional(
            Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')]),
          ),
          status: Type.Optional(Type.Union([Type.Literal('APPROVED'), Type.Literal('ON_HOLD')])),
          subaccountId: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/userprofiles/:profileId/advertisers',
    describeRoute({
      description: 'Updates an existing advertiser.',
      operationId: 'dfareporting.advertisers.update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AdvertiserSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AdvertiserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/advertisers',
    describeRoute({
      description: 'Inserts a new advertiser.',
      operationId: 'dfareporting.advertisers.insert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AdvertiserSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AdvertiserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userprofiles/:profileId/advertisers',
    describeRoute({
      description: 'Updates an existing advertiser. This method supports patch semantics.',
      operationId: 'dfareporting.advertisers.patch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AdvertiserSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          id: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AdvertiserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/advertisers/:id',
    describeRoute({
      description: 'Gets one advertiser by ID.',
      operationId: 'dfareporting.advertisers.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AdvertiserSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['advertisers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/browsers',
    describeRoute({
      description: 'Retrieves a list of browsers.',
      operationId: 'dfareporting.browsers.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BrowsersListResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['browsers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/campaigns',
    describeRoute({
      description: 'Retrieves a list of campaigns, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.campaigns.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CampaignsListResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['campaigns'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          advertiserGroupIds: Type.Optional(Type.Array(Type.String())),
          advertiserIds: Type.Optional(Type.Array(Type.String())),
          archived: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          atLeastOneOptimizationActivity: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          excludedIds: Type.Optional(Type.Array(Type.String())),
          ids: Type.Optional(Type.Array(Type.String())),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          overriddenEventTagId: Type.Optional(Type.String()),
          pageToken: Type.Optional(Type.String()),
          searchString: Type.Optional(Type.String()),
          sortField: Type.Optional(Type.Union([Type.Literal('ID'), Type.Literal('NAME')])),
          sortOrder: Type.Optional(
            Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')]),
          ),
          subaccountId: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/userprofiles/:profileId/campaigns',
    describeRoute({
      description: 'Updates an existing campaign.',
      operationId: 'dfareporting.campaigns.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CampaignSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['campaigns'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CampaignSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/campaigns',
    describeRoute({
      description: 'Inserts a new campaign.',
      operationId: 'dfareporting.campaigns.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CampaignSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['campaigns'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CampaignSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userprofiles/:profileId/campaigns',
    describeRoute({
      description: 'Updates an existing campaign. This method supports patch semantics.',
      operationId: 'dfareporting.campaigns.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CampaignSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['campaigns'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          id: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CampaignSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/campaigns/:campaignId/campaignCreativeAssociations',
    describeRoute({
      description:
        'Retrieves the list of creative IDs associated with the specified campaign. This method supports paging.',
      operationId: 'dfareporting.campaignCreativeAssociations.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CampaignCreativeAssociationsListResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['campaignCreativeAssociations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), campaignId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageToken: Type.Optional(Type.String()),
          sortOrder: Type.Optional(
            Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/campaigns/:campaignId/campaignCreativeAssociations',
    describeRoute({
      description:
        'Associates a creative with the specified campaign. This method creates a default ad with dimensions matching the creative in the campaign if such a default ad does not exist already.',
      operationId: 'dfareporting.campaignCreativeAssociations.insert',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CampaignCreativeAssociationSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['campaignCreativeAssociations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), campaignId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CampaignCreativeAssociationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/campaigns/:id',
    describeRoute({
      description: 'Gets one campaign by ID.',
      operationId: 'dfareporting.campaigns.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CampaignSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['campaigns'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/changeLogs',
    describeRoute({
      description: 'Retrieves a list of change logs. This method supports paging.',
      operationId: 'dfareporting.changeLogs.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ChangeLogsListResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['changeLogs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          action: Type.Optional(
            Type.Union([
              Type.Literal('ACTION_CREATE'),
              Type.Literal('ACTION_UPDATE'),
              Type.Literal('ACTION_DELETE'),
              Type.Literal('ACTION_ENABLE'),
              Type.Literal('ACTION_DISABLE'),
              Type.Literal('ACTION_ADD'),
              Type.Literal('ACTION_REMOVE'),
              Type.Literal('ACTION_MARK_AS_DEFAULT'),
              Type.Literal('ACTION_ASSOCIATE'),
              Type.Literal('ACTION_ASSIGN'),
              Type.Literal('ACTION_UNASSIGN'),
              Type.Literal('ACTION_SEND'),
              Type.Literal('ACTION_LINK'),
              Type.Literal('ACTION_UNLINK'),
              Type.Literal('ACTION_PUSH'),
              Type.Literal('ACTION_EMAIL_TAGS'),
              Type.Literal('ACTION_SHARE'),
            ]),
          ),
          ids: Type.Optional(Type.Array(Type.String())),
          maxChangeTime: Type.Optional(Type.String()),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minChangeTime: Type.Optional(Type.String()),
          objectIds: Type.Optional(Type.Array(Type.String())),
          objectType: Type.Optional(
            Type.Union([
              Type.Literal('OBJECT_ADVERTISER'),
              Type.Literal('OBJECT_FLOODLIGHT_CONFIGURATION'),
              Type.Literal('OBJECT_AD'),
              Type.Literal('OBJECT_FLOODLIGHT_ACTVITY'),
              Type.Literal('OBJECT_CAMPAIGN'),
              Type.Literal('OBJECT_FLOODLIGHT_ACTIVITY_GROUP'),
              Type.Literal('OBJECT_CREATIVE'),
              Type.Literal('OBJECT_PLACEMENT'),
              Type.Literal('OBJECT_DFA_SITE'),
              Type.Literal('OBJECT_USER_ROLE'),
              Type.Literal('OBJECT_USER_PROFILE'),
              Type.Literal('OBJECT_ADVERTISER_GROUP'),
              Type.Literal('OBJECT_ACCOUNT'),
              Type.Literal('OBJECT_SUBACCOUNT'),
              Type.Literal('OBJECT_RICHMEDIA_CREATIVE'),
              Type.Literal('OBJECT_INSTREAM_CREATIVE'),
              Type.Literal('OBJECT_MEDIA_ORDER'),
              Type.Literal('OBJECT_CONTENT_CATEGORY'),
              Type.Literal('OBJECT_PLACEMENT_STRATEGY'),
              Type.Literal('OBJECT_SD_SITE'),
              Type.Literal('OBJECT_SIZE'),
              Type.Literal('OBJECT_CREATIVE_GROUP'),
              Type.Literal('OBJECT_CREATIVE_ASSET'),
              Type.Literal('OBJECT_USER_PROFILE_FILTER'),
              Type.Literal('OBJECT_LANDING_PAGE'),
              Type.Literal('OBJECT_CREATIVE_FIELD'),
              Type.Literal('OBJECT_REMARKETING_LIST'),
              Type.Literal('OBJECT_PROVIDED_LIST_CLIENT'),
              Type.Literal('OBJECT_EVENT_TAG'),
              Type.Literal('OBJECT_CREATIVE_BUNDLE'),
              Type.Literal('OBJECT_BILLING_ACCOUNT_GROUP'),
              Type.Literal('OBJECT_BILLING_FEATURE'),
              Type.Literal('OBJECT_RATE_CARD'),
              Type.Literal('OBJECT_ACCOUNT_BILLING_FEATURE'),
              Type.Literal('OBJECT_BILLING_MINIMUM_FEE'),
              Type.Literal('OBJECT_BILLING_PROFILE'),
              Type.Literal('OBJECT_PLAYSTORE_LINK'),
              Type.Literal('OBJECT_TARGETING_TEMPLATE'),
              Type.Literal('OBJECT_SEARCH_LIFT_STUDY'),
              Type.Literal('OBJECT_FLOODLIGHT_DV360_LINK'),
              Type.Literal('OBJECT_ADVERTISER_CUSTOMER_LINK'),
            ]),
          ),
          pageToken: Type.Optional(Type.String()),
          searchString: Type.Optional(Type.String()),
          userProfileIds: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/changeLogs/:id',
    describeRoute({
      description: 'Gets one change log by ID.',
      operationId: 'dfareporting.changeLogs.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ChangeLogSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['changeLogs'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/cities',
    describeRoute({
      description: 'Retrieves a list of cities, possibly filtered.',
      operationId: 'dfareporting.cities.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CitiesListResponseSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['cities'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          countryDartIds: Type.Optional(Type.Array(Type.String())),
          dartIds: Type.Optional(Type.Array(Type.String())),
          namePrefix: Type.Optional(Type.String()),
          regionDartIds: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/connectionTypes',
    describeRoute({
      description: 'Retrieves a list of connection types.',
      operationId: 'dfareporting.connectionTypes.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConnectionTypesListResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['connectionTypes'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/connectionTypes/:id',
    describeRoute({
      description: 'Gets one connection type by ID.',
      operationId: 'dfareporting.connectionTypes.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectionTypeSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['connectionTypes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/contentCategories',
    describeRoute({
      description:
        'Retrieves a list of content categories, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.contentCategories.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ContentCategoriesListResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['contentCategories'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          ids: Type.Optional(Type.Array(Type.String())),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageToken: Type.Optional(Type.String()),
          searchString: Type.Optional(Type.String()),
          sortField: Type.Optional(Type.Union([Type.Literal('ID'), Type.Literal('NAME')])),
          sortOrder: Type.Optional(
            Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/userprofiles/:profileId/contentCategories',
    describeRoute({
      description: 'Updates an existing content category.',
      operationId: 'dfareporting.contentCategories.update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ContentCategorySchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['contentCategories'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ContentCategorySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/contentCategories',
    describeRoute({
      description: 'Inserts a new content category.',
      operationId: 'dfareporting.contentCategories.insert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ContentCategorySchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['contentCategories'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ContentCategorySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userprofiles/:profileId/contentCategories',
    describeRoute({
      description: 'Updates an existing content category. This method supports patch semantics.',
      operationId: 'dfareporting.contentCategories.patch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ContentCategorySchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['contentCategories'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          id: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ContentCategorySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/contentCategories/:id',
    describeRoute({
      description: 'Gets one content category by ID.',
      operationId: 'dfareporting.contentCategories.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ContentCategorySchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['contentCategories'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/userprofiles/:profileId/contentCategories/:id',
    describeRoute({
      description: 'Deletes an existing content category.',
      operationId: 'dfareporting.contentCategories.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['contentCategories'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/conversions/batchinsert',
    describeRoute({
      description: 'Inserts conversions.',
      operationId: 'dfareporting.conversions.batchinsert',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConversionsBatchInsertResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ddmconversions'],
          Oauth2c: ['https://www.googleapis.com/auth/ddmconversions'],
        },
      ],
      tags: ['conversions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ConversionsBatchInsertRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/conversions/batchupdate',
    describeRoute({
      description: 'Updates existing conversions.',
      operationId: 'dfareporting.conversions.batchupdate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConversionsBatchUpdateResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ddmconversions'],
          Oauth2c: ['https://www.googleapis.com/auth/ddmconversions'],
        },
      ],
      tags: ['conversions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ConversionsBatchUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/countries',
    describeRoute({
      description: 'Retrieves a list of countries.',
      operationId: 'dfareporting.countries.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CountriesListResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['countries'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/countries/:dartId',
    describeRoute({
      description: 'Gets one country by ID.',
      operationId: 'dfareporting.countries.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CountrySchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['countries'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), dartId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/creativeAssets/:advertiserId/creativeAssets',
    describeRoute({
      description: 'Inserts a new creative asset.',
      operationId: 'dfareporting.creativeAssets.insert',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreativeAssetMetadataSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['creativeAssets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), advertiserId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/creativeFields',
    describeRoute({
      description:
        'Retrieves a list of creative fields, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.creativeFields.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreativeFieldsListResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['creativeFields'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          advertiserIds: Type.Optional(Type.Array(Type.String())),
          ids: Type.Optional(Type.Array(Type.String())),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageToken: Type.Optional(Type.String()),
          searchString: Type.Optional(Type.String()),
          sortField: Type.Optional(Type.Union([Type.Literal('ID'), Type.Literal('NAME')])),
          sortOrder: Type.Optional(
            Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/userprofiles/:profileId/creativeFields',
    describeRoute({
      description: 'Updates an existing creative field.',
      operationId: 'dfareporting.creativeFields.update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreativeFieldSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['creativeFields'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreativeFieldSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/creativeFields',
    describeRoute({
      description: 'Inserts a new creative field.',
      operationId: 'dfareporting.creativeFields.insert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreativeFieldSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['creativeFields'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreativeFieldSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userprofiles/:profileId/creativeFields',
    describeRoute({
      description: 'Updates an existing creative field. This method supports patch semantics.',
      operationId: 'dfareporting.creativeFields.patch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreativeFieldSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['creativeFields'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          id: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreativeFieldSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/creativeFields/:creativeFieldId/creativeFieldValues',
    describeRoute({
      description:
        'Retrieves a list of creative field values, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.creativeFieldValues.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreativeFieldValuesListResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['creativeFieldValues'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), creativeFieldId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          ids: Type.Optional(Type.Array(Type.String())),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageToken: Type.Optional(Type.String()),
          searchString: Type.Optional(Type.String()),
          sortField: Type.Optional(Type.Union([Type.Literal('ID'), Type.Literal('VALUE')])),
          sortOrder: Type.Optional(
            Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/userprofiles/:profileId/creativeFields/:creativeFieldId/creativeFieldValues',
    describeRoute({
      description: 'Updates an existing creative field value.',
      operationId: 'dfareporting.creativeFieldValues.update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreativeFieldValueSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['creativeFieldValues'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), creativeFieldId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreativeFieldValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/creativeFields/:creativeFieldId/creativeFieldValues',
    describeRoute({
      description: 'Inserts a new creative field value.',
      operationId: 'dfareporting.creativeFieldValues.insert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreativeFieldValueSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['creativeFieldValues'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), creativeFieldId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreativeFieldValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userprofiles/:profileId/creativeFields/:creativeFieldId/creativeFieldValues',
    describeRoute({
      description:
        'Updates an existing creative field value. This method supports patch semantics.',
      operationId: 'dfareporting.creativeFieldValues.patch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreativeFieldValueSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['creativeFieldValues'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), creativeFieldId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          id: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreativeFieldValueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/creativeFields/:creativeFieldId/creativeFieldValues/:id',
    describeRoute({
      description: 'Gets one creative field value by ID.',
      operationId: 'dfareporting.creativeFieldValues.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreativeFieldValueSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['creativeFieldValues'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          profileId: Type.String(),
          creativeFieldId: Type.String(),
          id: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/userprofiles/:profileId/creativeFields/:creativeFieldId/creativeFieldValues/:id',
    describeRoute({
      description: 'Deletes an existing creative field value.',
      operationId: 'dfareporting.creativeFieldValues.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['creativeFieldValues'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          profileId: Type.String(),
          creativeFieldId: Type.String(),
          id: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/creativeFields/:id',
    describeRoute({
      description: 'Gets one creative field by ID.',
      operationId: 'dfareporting.creativeFields.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreativeFieldSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['creativeFields'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/userprofiles/:profileId/creativeFields/:id',
    describeRoute({
      description: 'Deletes an existing creative field.',
      operationId: 'dfareporting.creativeFields.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['creativeFields'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/creativeGroups',
    describeRoute({
      description:
        'Retrieves a list of creative groups, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.creativeGroups.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreativeGroupsListResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['creativeGroups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          advertiserIds: Type.Optional(Type.Array(Type.String())),
          groupNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 2,
                () => 'must be <= 2',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ids: Type.Optional(Type.Array(Type.String())),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageToken: Type.Optional(Type.String()),
          searchString: Type.Optional(Type.String()),
          sortField: Type.Optional(Type.Union([Type.Literal('ID'), Type.Literal('NAME')])),
          sortOrder: Type.Optional(
            Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/userprofiles/:profileId/creativeGroups',
    describeRoute({
      description: 'Updates an existing creative group.',
      operationId: 'dfareporting.creativeGroups.update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreativeGroupSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['creativeGroups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreativeGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/creativeGroups',
    describeRoute({
      description: 'Inserts a new creative group.',
      operationId: 'dfareporting.creativeGroups.insert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreativeGroupSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['creativeGroups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreativeGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userprofiles/:profileId/creativeGroups',
    describeRoute({
      description: 'Updates an existing creative group. This method supports patch semantics.',
      operationId: 'dfareporting.creativeGroups.patch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreativeGroupSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['creativeGroups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          id: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreativeGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/creativeGroups/:id',
    describeRoute({
      description: 'Gets one creative group by ID.',
      operationId: 'dfareporting.creativeGroups.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreativeGroupSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['creativeGroups'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/creatives',
    describeRoute({
      description: 'Retrieves a list of creatives, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.creatives.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreativesListResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['creatives'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          active: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          advertiserId: Type.Optional(Type.String()),
          archived: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          campaignId: Type.Optional(Type.String()),
          companionCreativeIds: Type.Optional(Type.Array(Type.String())),
          creativeFieldIds: Type.Optional(Type.Array(Type.String())),
          ids: Type.Optional(Type.Array(Type.String())),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageToken: Type.Optional(Type.String()),
          renderingIds: Type.Optional(Type.Array(Type.String())),
          searchString: Type.Optional(Type.String()),
          sizeIds: Type.Optional(Type.Array(Type.String())),
          sortField: Type.Optional(Type.Union([Type.Literal('ID'), Type.Literal('NAME')])),
          sortOrder: Type.Optional(
            Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')]),
          ),
          studioCreativeId: Type.Optional(Type.String()),
          types: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('IMAGE'),
                Type.Literal('DISPLAY_REDIRECT'),
                Type.Literal('CUSTOM_DISPLAY'),
                Type.Literal('INTERNAL_REDIRECT'),
                Type.Literal('CUSTOM_DISPLAY_INTERSTITIAL'),
                Type.Literal('INTERSTITIAL_INTERNAL_REDIRECT'),
                Type.Literal('TRACKING_TEXT'),
                Type.Literal('RICH_MEDIA_DISPLAY_BANNER'),
                Type.Literal('RICH_MEDIA_INPAGE_FLOATING'),
                Type.Literal('RICH_MEDIA_IM_EXPAND'),
                Type.Literal('RICH_MEDIA_DISPLAY_EXPANDING'),
                Type.Literal('RICH_MEDIA_DISPLAY_INTERSTITIAL'),
                Type.Literal('RICH_MEDIA_DISPLAY_MULTI_FLOATING_INTERSTITIAL'),
                Type.Literal('RICH_MEDIA_MOBILE_IN_APP'),
                Type.Literal('FLASH_INPAGE'),
                Type.Literal('INSTREAM_VIDEO'),
                Type.Literal('VPAID_LINEAR_VIDEO'),
                Type.Literal('VPAID_NON_LINEAR_VIDEO'),
                Type.Literal('INSTREAM_VIDEO_REDIRECT'),
                Type.Literal('RICH_MEDIA_PEEL_DOWN'),
                Type.Literal('HTML5_BANNER'),
                Type.Literal('DISPLAY'),
                Type.Literal('DISPLAY_IMAGE_GALLERY'),
                Type.Literal('BRAND_SAFE_DEFAULT_INSTREAM_VIDEO'),
                Type.Literal('INSTREAM_AUDIO'),
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/userprofiles/:profileId/creatives',
    describeRoute({
      description: 'Updates an existing creative.',
      operationId: 'dfareporting.creatives.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CreativeSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['creatives'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreativeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/creatives',
    describeRoute({
      description: 'Inserts a new creative.',
      operationId: 'dfareporting.creatives.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CreativeSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['creatives'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreativeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userprofiles/:profileId/creatives',
    describeRoute({
      description: 'Updates an existing creative. This method supports patch semantics.',
      operationId: 'dfareporting.creatives.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CreativeSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['creatives'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          id: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreativeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/creatives/:id',
    describeRoute({
      description: 'Gets one creative by ID.',
      operationId: 'dfareporting.creatives.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CreativeSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['creatives'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/customEvents/batchinsert',
    describeRoute({
      description: 'Inserts custom events.',
      operationId: 'dfareporting.customEvents.batchinsert',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CustomEventsBatchInsertResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/ddmconversions'],
          Oauth2c: ['https://www.googleapis.com/auth/ddmconversions'],
        },
      ],
      tags: ['customEvents'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CustomEventsBatchInsertRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/dimensionvalues/query',
    describeRoute({
      description: 'Retrieves list of report dimension values for a list of filters.',
      operationId: 'dfareporting.dimensionValues.query',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DimensionValueListSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfareporting'],
          Oauth2c: ['https://www.googleapis.com/auth/dfareporting'],
        },
      ],
      tags: ['dimensionValues'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(DimensionValueRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/directorySites',
    describeRoute({
      description:
        'Retrieves a list of directory sites, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.directorySites.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DirectorySitesListResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['directorySites'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          acceptsInStreamVideoPlacements: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          acceptsInterstitialPlacements: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          acceptsPublisherPaidPlacements: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          active: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          dfpNetworkCode: Type.Optional(Type.String()),
          ids: Type.Optional(Type.Array(Type.String())),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageToken: Type.Optional(Type.String()),
          searchString: Type.Optional(Type.String()),
          sortField: Type.Optional(Type.Union([Type.Literal('ID'), Type.Literal('NAME')])),
          sortOrder: Type.Optional(
            Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/directorySites',
    describeRoute({
      description: 'Inserts a new directory site.',
      operationId: 'dfareporting.directorySites.insert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DirectorySiteSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['directorySites'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(DirectorySiteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/directorySites/:id',
    describeRoute({
      description: 'Gets one directory site by ID.',
      operationId: 'dfareporting.directorySites.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DirectorySiteSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['directorySites'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/dynamicTargetingKeys',
    describeRoute({
      description: 'Retrieves a list of dynamic targeting keys.',
      operationId: 'dfareporting.dynamicTargetingKeys.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DynamicTargetingKeysListResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['dynamicTargetingKeys'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          advertiserId: Type.Optional(Type.String()),
          names: Type.Optional(Type.Array(Type.String())),
          objectId: Type.Optional(Type.String()),
          objectType: Type.Optional(
            Type.Union([
              Type.Literal('OBJECT_ADVERTISER'),
              Type.Literal('OBJECT_AD'),
              Type.Literal('OBJECT_CREATIVE'),
              Type.Literal('OBJECT_PLACEMENT'),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/dynamicTargetingKeys',
    describeRoute({
      description:
        "Inserts a new dynamic targeting key. Keys must be created at the advertiser level before being assigned to the advertiser's ads, creatives, or placements. There is a maximum of 1000 keys per advertiser, out of which a maximum of 20 keys can be assigned per ad, creative, or placement.",
      operationId: 'dfareporting.dynamicTargetingKeys.insert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DynamicTargetingKeySchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['dynamicTargetingKeys'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(DynamicTargetingKeySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/userprofiles/:profileId/dynamicTargetingKeys/:objectId',
    describeRoute({
      description: 'Deletes an existing dynamic targeting key.',
      operationId: 'dfareporting.dynamicTargetingKeys.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['dynamicTargetingKeys'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), objectId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          name: Type.String(),
          objectType: Type.Union([
            Type.Literal('OBJECT_ADVERTISER'),
            Type.Literal('OBJECT_AD'),
            Type.Literal('OBJECT_CREATIVE'),
            Type.Literal('OBJECT_PLACEMENT'),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/eventTags',
    describeRoute({
      description: 'Retrieves a list of event tags, possibly filtered.',
      operationId: 'dfareporting.eventTags.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EventTagsListResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['eventTags'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          adId: Type.Optional(Type.String()),
          advertiserId: Type.Optional(Type.String()),
          campaignId: Type.Optional(Type.String()),
          definitionsOnly: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          enabled: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          eventTagTypes: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('IMPRESSION_IMAGE_EVENT_TAG'),
                Type.Literal('IMPRESSION_JAVASCRIPT_EVENT_TAG'),
                Type.Literal('CLICK_THROUGH_EVENT_TAG'),
              ]),
            ),
          ),
          ids: Type.Optional(Type.Array(Type.String())),
          searchString: Type.Optional(Type.String()),
          sortField: Type.Optional(Type.Union([Type.Literal('ID'), Type.Literal('NAME')])),
          sortOrder: Type.Optional(
            Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/userprofiles/:profileId/eventTags',
    describeRoute({
      description: 'Updates an existing event tag.',
      operationId: 'dfareporting.eventTags.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EventTagSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['eventTags'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EventTagSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/eventTags',
    describeRoute({
      description: 'Inserts a new event tag.',
      operationId: 'dfareporting.eventTags.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EventTagSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['eventTags'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EventTagSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userprofiles/:profileId/eventTags',
    describeRoute({
      description: 'Updates an existing event tag. This method supports patch semantics.',
      operationId: 'dfareporting.eventTags.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EventTagSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['eventTags'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          id: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EventTagSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/eventTags/:id',
    describeRoute({
      description: 'Gets one event tag by ID.',
      operationId: 'dfareporting.eventTags.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EventTagSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['eventTags'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/userprofiles/:profileId/eventTags/:id',
    describeRoute({
      description: 'Deletes an existing event tag.',
      operationId: 'dfareporting.eventTags.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['eventTags'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/files',
    describeRoute({
      description: 'Lists files for a user profile.',
      operationId: 'dfareporting.files.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FileListSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfareporting'],
          Oauth2c: ['https://www.googleapis.com/auth/dfareporting'],
        },
      ],
      tags: ['files'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 10,
                () => 'must be <= 10',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageToken: Type.Optional(Type.String()),
          scope: Type.Optional(
            Type.Union([Type.Literal('ALL'), Type.Literal('MINE'), Type.Literal('SHARED_WITH_ME')]),
          ),
          sortField: Type.Optional(
            Type.Union([Type.Literal('ID'), Type.Literal('LAST_MODIFIED_TIME')]),
          ),
          sortOrder: Type.Optional(
            Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/floodlightActivities',
    describeRoute({
      description:
        'Retrieves a list of floodlight activities, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.floodlightActivities.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FloodlightActivitiesListResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['floodlightActivities'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          advertiserId: Type.Optional(Type.String()),
          floodlightActivityGroupIds: Type.Optional(Type.Array(Type.String())),
          floodlightActivityGroupName: Type.Optional(Type.String()),
          floodlightActivityGroupTagString: Type.Optional(Type.String()),
          floodlightActivityGroupType: Type.Optional(
            Type.Union([Type.Literal('COUNTER'), Type.Literal('SALE')]),
          ),
          floodlightConfigurationId: Type.Optional(Type.String()),
          ids: Type.Optional(Type.Array(Type.String())),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageToken: Type.Optional(Type.String()),
          searchString: Type.Optional(Type.String()),
          sortField: Type.Optional(Type.Union([Type.Literal('ID'), Type.Literal('NAME')])),
          sortOrder: Type.Optional(
            Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')]),
          ),
          tagString: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/userprofiles/:profileId/floodlightActivities',
    describeRoute({
      description: 'Updates an existing floodlight activity.',
      operationId: 'dfareporting.floodlightActivities.update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FloodlightActivitySchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['floodlightActivities'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(FloodlightActivitySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/floodlightActivities',
    describeRoute({
      description: 'Inserts a new floodlight activity.',
      operationId: 'dfareporting.floodlightActivities.insert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FloodlightActivitySchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['floodlightActivities'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(FloodlightActivitySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userprofiles/:profileId/floodlightActivities',
    describeRoute({
      description: 'Updates an existing floodlight activity. This method supports patch semantics.',
      operationId: 'dfareporting.floodlightActivities.patch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FloodlightActivitySchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['floodlightActivities'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          id: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(FloodlightActivitySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/floodlightActivities/generatetag',
    describeRoute({
      description: 'Generates a tag for a floodlight activity.',
      operationId: 'dfareporting.floodlightActivities.generatetag',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FloodlightActivitiesGenerateTagResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['floodlightActivities'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          floodlightActivityId: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/floodlightActivities/:id',
    describeRoute({
      description: 'Gets one floodlight activity by ID.',
      operationId: 'dfareporting.floodlightActivities.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FloodlightActivitySchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['floodlightActivities'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/userprofiles/:profileId/floodlightActivities/:id',
    describeRoute({
      description: 'Deletes an existing floodlight activity.',
      operationId: 'dfareporting.floodlightActivities.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['floodlightActivities'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/floodlightActivityGroups',
    describeRoute({
      description:
        'Retrieves a list of floodlight activity groups, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.floodlightActivityGroups.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FloodlightActivityGroupsListResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['floodlightActivityGroups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          advertiserId: Type.Optional(Type.String()),
          floodlightConfigurationId: Type.Optional(Type.String()),
          ids: Type.Optional(Type.Array(Type.String())),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageToken: Type.Optional(Type.String()),
          searchString: Type.Optional(Type.String()),
          sortField: Type.Optional(Type.Union([Type.Literal('ID'), Type.Literal('NAME')])),
          sortOrder: Type.Optional(
            Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')]),
          ),
          type: Type.Optional(Type.Union([Type.Literal('COUNTER'), Type.Literal('SALE')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/userprofiles/:profileId/floodlightActivityGroups',
    describeRoute({
      description: 'Updates an existing floodlight activity group.',
      operationId: 'dfareporting.floodlightActivityGroups.update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FloodlightActivityGroupSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['floodlightActivityGroups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(FloodlightActivityGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/floodlightActivityGroups',
    describeRoute({
      description: 'Inserts a new floodlight activity group.',
      operationId: 'dfareporting.floodlightActivityGroups.insert',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FloodlightActivityGroupSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['floodlightActivityGroups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(FloodlightActivityGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userprofiles/:profileId/floodlightActivityGroups',
    describeRoute({
      description:
        'Updates an existing floodlight activity group. This method supports patch semantics.',
      operationId: 'dfareporting.floodlightActivityGroups.patch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FloodlightActivityGroupSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['floodlightActivityGroups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          id: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(FloodlightActivityGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/floodlightActivityGroups/:id',
    describeRoute({
      description: 'Gets one floodlight activity group by ID.',
      operationId: 'dfareporting.floodlightActivityGroups.get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FloodlightActivityGroupSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['floodlightActivityGroups'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/floodlightConfigurations',
    describeRoute({
      description: 'Retrieves a list of floodlight configurations, possibly filtered.',
      operationId: 'dfareporting.floodlightConfigurations.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FloodlightConfigurationsListResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['floodlightConfigurations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          ids: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/userprofiles/:profileId/floodlightConfigurations',
    describeRoute({
      description: 'Updates an existing floodlight configuration.',
      operationId: 'dfareporting.floodlightConfigurations.update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FloodlightConfigurationSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['floodlightConfigurations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(FloodlightConfigurationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userprofiles/:profileId/floodlightConfigurations',
    describeRoute({
      description:
        'Updates an existing floodlight configuration. This method supports patch semantics.',
      operationId: 'dfareporting.floodlightConfigurations.patch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FloodlightConfigurationSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['floodlightConfigurations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          id: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(FloodlightConfigurationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/floodlightConfigurations/:id',
    describeRoute({
      description: 'Gets one floodlight configuration by ID.',
      operationId: 'dfareporting.floodlightConfigurations.get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FloodlightConfigurationSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['floodlightConfigurations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/languages',
    describeRoute({
      description: 'Retrieves a list of languages.',
      operationId: 'dfareporting.languages.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LanguagesListResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['languages'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/metros',
    describeRoute({
      description: 'Retrieves a list of metros.',
      operationId: 'dfareporting.metros.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MetrosListResponseSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['metros'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/mobileApps',
    describeRoute({
      description: 'Retrieves list of available mobile apps.',
      operationId: 'dfareporting.mobileApps.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MobileAppsListResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['mobileApps'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          directories: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('UNKNOWN'),
                Type.Literal('APPLE_APP_STORE'),
                Type.Literal('GOOGLE_PLAY_STORE'),
                Type.Literal('ROKU_APP_STORE'),
                Type.Literal('AMAZON_FIRETV_APP_STORE'),
                Type.Literal('PLAYSTATION_APP_STORE'),
                Type.Literal('APPLE_TV_APP_STORE'),
                Type.Literal('XBOX_APP_STORE'),
                Type.Literal('SAMSUNG_TV_APP_STORE'),
                Type.Literal('ANDROID_TV_APP_STORE'),
                Type.Literal('GENERIC_CTV_APP_STORE'),
              ]),
            ),
          ),
          ids: Type.Optional(Type.Array(Type.String())),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageToken: Type.Optional(Type.String()),
          searchString: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/mobileApps/:id',
    describeRoute({
      description: 'Gets one mobile app by ID.',
      operationId: 'dfareporting.mobileApps.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MobileAppSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['mobileApps'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/mobileCarriers',
    describeRoute({
      description: 'Retrieves a list of mobile carriers.',
      operationId: 'dfareporting.mobileCarriers.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MobileCarriersListResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['mobileCarriers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/mobileCarriers/:id',
    describeRoute({
      description: 'Gets one mobile carrier by ID.',
      operationId: 'dfareporting.mobileCarriers.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MobileCarrierSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['mobileCarriers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/operatingSystemVersions',
    describeRoute({
      description: 'Retrieves a list of operating system versions.',
      operationId: 'dfareporting.operatingSystemVersions.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OperatingSystemVersionsListResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['operatingSystemVersions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/operatingSystemVersions/:id',
    describeRoute({
      description: 'Gets one operating system version by ID.',
      operationId: 'dfareporting.operatingSystemVersions.get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OperatingSystemVersionSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['operatingSystemVersions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/operatingSystems',
    describeRoute({
      description: 'Retrieves a list of operating systems.',
      operationId: 'dfareporting.operatingSystems.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OperatingSystemsListResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['operatingSystems'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/operatingSystems/:dartId',
    describeRoute({
      description: 'Gets one operating system by DART ID.',
      operationId: 'dfareporting.operatingSystems.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperatingSystemSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['operatingSystems'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), dartId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/placementGroups',
    describeRoute({
      description:
        'Retrieves a list of placement groups, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.placementGroups.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PlacementGroupsListResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['placementGroups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          advertiserIds: Type.Optional(Type.Array(Type.String())),
          archived: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          campaignIds: Type.Optional(Type.Array(Type.String())),
          contentCategoryIds: Type.Optional(Type.Array(Type.String())),
          directorySiteIds: Type.Optional(Type.Array(Type.String())),
          ids: Type.Optional(Type.Array(Type.String())),
          maxEndDate: Type.Optional(Type.String()),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 800,
                () => 'must be <= 800',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxStartDate: Type.Optional(Type.String()),
          minEndDate: Type.Optional(Type.String()),
          minStartDate: Type.Optional(Type.String()),
          pageToken: Type.Optional(Type.String()),
          placementGroupType: Type.Optional(
            Type.Union([Type.Literal('PLACEMENT_PACKAGE'), Type.Literal('PLACEMENT_ROADBLOCK')]),
          ),
          placementStrategyIds: Type.Optional(Type.Array(Type.String())),
          pricingTypes: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('PRICING_TYPE_CPM'),
                Type.Literal('PRICING_TYPE_CPC'),
                Type.Literal('PRICING_TYPE_CPA'),
                Type.Literal('PRICING_TYPE_FLAT_RATE_IMPRESSIONS'),
                Type.Literal('PRICING_TYPE_FLAT_RATE_CLICKS'),
                Type.Literal('PRICING_TYPE_CPM_ACTIVEVIEW'),
              ]),
            ),
          ),
          searchString: Type.Optional(Type.String()),
          siteIds: Type.Optional(Type.Array(Type.String())),
          sortField: Type.Optional(Type.Union([Type.Literal('ID'), Type.Literal('NAME')])),
          sortOrder: Type.Optional(
            Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/userprofiles/:profileId/placementGroups',
    describeRoute({
      description: 'Updates an existing placement group.',
      operationId: 'dfareporting.placementGroups.update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlacementGroupSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['placementGroups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PlacementGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/placementGroups',
    describeRoute({
      description: 'Inserts a new placement group.',
      operationId: 'dfareporting.placementGroups.insert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlacementGroupSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['placementGroups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PlacementGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userprofiles/:profileId/placementGroups',
    describeRoute({
      description: 'Updates an existing placement group. This method supports patch semantics.',
      operationId: 'dfareporting.placementGroups.patch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlacementGroupSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['placementGroups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          id: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PlacementGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/placementGroups/:id',
    describeRoute({
      description: 'Gets one placement group by ID.',
      operationId: 'dfareporting.placementGroups.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlacementGroupSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['placementGroups'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/placementStrategies',
    describeRoute({
      description:
        'Retrieves a list of placement strategies, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.placementStrategies.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PlacementStrategiesListResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['placementStrategies'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          ids: Type.Optional(Type.Array(Type.String())),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageToken: Type.Optional(Type.String()),
          searchString: Type.Optional(Type.String()),
          sortField: Type.Optional(Type.Union([Type.Literal('ID'), Type.Literal('NAME')])),
          sortOrder: Type.Optional(
            Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/userprofiles/:profileId/placementStrategies',
    describeRoute({
      description: 'Updates an existing placement strategy.',
      operationId: 'dfareporting.placementStrategies.update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlacementStrategySchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['placementStrategies'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PlacementStrategySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/placementStrategies',
    describeRoute({
      description: 'Inserts a new placement strategy.',
      operationId: 'dfareporting.placementStrategies.insert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlacementStrategySchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['placementStrategies'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PlacementStrategySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userprofiles/:profileId/placementStrategies',
    describeRoute({
      description: 'Updates an existing placement strategy. This method supports patch semantics.',
      operationId: 'dfareporting.placementStrategies.patch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlacementStrategySchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['placementStrategies'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          id: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PlacementStrategySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/placementStrategies/:id',
    describeRoute({
      description: 'Gets one placement strategy by ID.',
      operationId: 'dfareporting.placementStrategies.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlacementStrategySchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['placementStrategies'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/userprofiles/:profileId/placementStrategies/:id',
    describeRoute({
      description: 'Deletes an existing placement strategy.',
      operationId: 'dfareporting.placementStrategies.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['placementStrategies'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/placements',
    describeRoute({
      description:
        'Retrieves a list of placements, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.placements.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PlacementsListResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['placements'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          advertiserIds: Type.Optional(Type.Array(Type.String())),
          archived: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          campaignIds: Type.Optional(Type.Array(Type.String())),
          compatibilities: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('DISPLAY'),
                Type.Literal('DISPLAY_INTERSTITIAL'),
                Type.Literal('APP'),
                Type.Literal('APP_INTERSTITIAL'),
                Type.Literal('IN_STREAM_VIDEO'),
                Type.Literal('IN_STREAM_AUDIO'),
              ]),
            ),
          ),
          contentCategoryIds: Type.Optional(Type.Array(Type.String())),
          directorySiteIds: Type.Optional(Type.Array(Type.String())),
          groupIds: Type.Optional(Type.Array(Type.String())),
          ids: Type.Optional(Type.Array(Type.String())),
          maxEndDate: Type.Optional(Type.String()),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          maxStartDate: Type.Optional(Type.String()),
          minEndDate: Type.Optional(Type.String()),
          minStartDate: Type.Optional(Type.String()),
          pageToken: Type.Optional(Type.String()),
          paymentSource: Type.Optional(
            Type.Union([
              Type.Literal('PLACEMENT_AGENCY_PAID'),
              Type.Literal('PLACEMENT_PUBLISHER_PAID'),
            ]),
          ),
          placementStrategyIds: Type.Optional(Type.Array(Type.String())),
          pricingTypes: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('PRICING_TYPE_CPM'),
                Type.Literal('PRICING_TYPE_CPC'),
                Type.Literal('PRICING_TYPE_CPA'),
                Type.Literal('PRICING_TYPE_FLAT_RATE_IMPRESSIONS'),
                Type.Literal('PRICING_TYPE_FLAT_RATE_CLICKS'),
                Type.Literal('PRICING_TYPE_CPM_ACTIVEVIEW'),
              ]),
            ),
          ),
          searchString: Type.Optional(Type.String()),
          siteIds: Type.Optional(Type.Array(Type.String())),
          sizeIds: Type.Optional(Type.Array(Type.String())),
          sortField: Type.Optional(Type.Union([Type.Literal('ID'), Type.Literal('NAME')])),
          sortOrder: Type.Optional(
            Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/userprofiles/:profileId/placements',
    describeRoute({
      description: 'Updates an existing placement.',
      operationId: 'dfareporting.placements.update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlacementSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['placements'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PlacementSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/placements',
    describeRoute({
      description: 'Inserts a new placement.',
      operationId: 'dfareporting.placements.insert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlacementSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['placements'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PlacementSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userprofiles/:profileId/placements',
    describeRoute({
      description: 'Updates an existing placement. This method supports patch semantics.',
      operationId: 'dfareporting.placements.patch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlacementSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['placements'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          id: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PlacementSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/placements/generatetags',
    describeRoute({
      description: 'Generates tags for a placement.',
      operationId: 'dfareporting.placements.generatetags',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PlacementsGenerateTagsResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['placements'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          campaignId: Type.Optional(Type.String()),
          placementIds: Type.Optional(Type.Array(Type.String())),
          tagFormats: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('PLACEMENT_TAG_STANDARD'),
                Type.Literal('PLACEMENT_TAG_IFRAME_JAVASCRIPT'),
                Type.Literal('PLACEMENT_TAG_IFRAME_ILAYER'),
                Type.Literal('PLACEMENT_TAG_INTERNAL_REDIRECT'),
                Type.Literal('PLACEMENT_TAG_JAVASCRIPT'),
                Type.Literal('PLACEMENT_TAG_INTERSTITIAL_IFRAME_JAVASCRIPT'),
                Type.Literal('PLACEMENT_TAG_INTERSTITIAL_INTERNAL_REDIRECT'),
                Type.Literal('PLACEMENT_TAG_INTERSTITIAL_JAVASCRIPT'),
                Type.Literal('PLACEMENT_TAG_CLICK_COMMANDS'),
                Type.Literal('PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH'),
                Type.Literal('PLACEMENT_TAG_TRACKING'),
                Type.Literal('PLACEMENT_TAG_TRACKING_IFRAME'),
                Type.Literal('PLACEMENT_TAG_TRACKING_JAVASCRIPT'),
                Type.Literal('PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_3'),
                Type.Literal('PLACEMENT_TAG_IFRAME_JAVASCRIPT_LEGACY'),
                Type.Literal('PLACEMENT_TAG_JAVASCRIPT_LEGACY'),
                Type.Literal('PLACEMENT_TAG_INTERSTITIAL_IFRAME_JAVASCRIPT_LEGACY'),
                Type.Literal('PLACEMENT_TAG_INTERSTITIAL_JAVASCRIPT_LEGACY'),
                Type.Literal('PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_4'),
                Type.Literal('PLACEMENT_TAG_TRACKING_THIRD_PARTY_MEASUREMENT'),
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/placements/:id',
    describeRoute({
      description: 'Gets one placement by ID.',
      operationId: 'dfareporting.placements.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlacementSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['placements'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/platformTypes',
    describeRoute({
      description: 'Retrieves a list of platform types.',
      operationId: 'dfareporting.platformTypes.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PlatformTypesListResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['platformTypes'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/platformTypes/:id',
    describeRoute({
      description: 'Gets one platform type by ID.',
      operationId: 'dfareporting.platformTypes.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlatformTypeSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['platformTypes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/postalCodes',
    describeRoute({
      description: 'Retrieves a list of postal codes.',
      operationId: 'dfareporting.postalCodes.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PostalCodesListResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['postalCodes'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/postalCodes/:code',
    describeRoute({
      description: 'Gets one postal code by ID.',
      operationId: 'dfareporting.postalCodes.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PostalCodeSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['postalCodes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), code: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/projects',
    describeRoute({
      description: 'Retrieves a list of projects, possibly filtered. This method supports paging .',
      operationId: 'dfareporting.projects.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProjectsListResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          advertiserIds: Type.Optional(Type.Array(Type.String())),
          ids: Type.Optional(Type.Array(Type.String())),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageToken: Type.Optional(Type.String()),
          searchString: Type.Optional(Type.String()),
          sortField: Type.Optional(Type.Union([Type.Literal('ID'), Type.Literal('NAME')])),
          sortOrder: Type.Optional(
            Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/projects/:id',
    describeRoute({
      description: 'Gets one project by ID.',
      operationId: 'dfareporting.projects.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProjectSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['projects'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/projects/:projectId/inventoryItems',
    describeRoute({
      description:
        'Retrieves a list of inventory items, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.inventoryItems.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InventoryItemsListResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['inventoryItems'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), projectId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          ids: Type.Optional(Type.Array(Type.String())),
          inPlan: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          orderId: Type.Optional(Type.Array(Type.String())),
          pageToken: Type.Optional(Type.String()),
          siteId: Type.Optional(Type.Array(Type.String())),
          sortField: Type.Optional(Type.Union([Type.Literal('ID'), Type.Literal('NAME')])),
          sortOrder: Type.Optional(
            Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')]),
          ),
          type: Type.Optional(
            Type.Union([
              Type.Literal('PLANNING_PLACEMENT_TYPE_REGULAR'),
              Type.Literal('PLANNING_PLACEMENT_TYPE_CREDIT'),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/projects/:projectId/inventoryItems/:id',
    describeRoute({
      description: 'Gets one inventory item by ID.',
      operationId: 'dfareporting.inventoryItems.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InventoryItemSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['inventoryItems'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ profileId: Type.String(), projectId: Type.String(), id: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/projects/:projectId/orderDocuments',
    describeRoute({
      description:
        'Retrieves a list of order documents, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.orderDocuments.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OrderDocumentsListResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['orderDocuments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), projectId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          approved: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          ids: Type.Optional(Type.Array(Type.String())),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          orderId: Type.Optional(Type.Array(Type.String())),
          pageToken: Type.Optional(Type.String()),
          searchString: Type.Optional(Type.String()),
          siteId: Type.Optional(Type.Array(Type.String())),
          sortField: Type.Optional(Type.Union([Type.Literal('ID'), Type.Literal('NAME')])),
          sortOrder: Type.Optional(
            Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/projects/:projectId/orderDocuments/:id',
    describeRoute({
      description: 'Gets one order document by ID.',
      operationId: 'dfareporting.orderDocuments.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OrderDocumentSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['orderDocuments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ profileId: Type.String(), projectId: Type.String(), id: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/projects/:projectId/orders',
    describeRoute({
      description: 'Retrieves a list of orders, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.orders.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OrdersListResponseSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['orders'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), projectId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          ids: Type.Optional(Type.Array(Type.String())),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageToken: Type.Optional(Type.String()),
          searchString: Type.Optional(Type.String()),
          siteId: Type.Optional(Type.Array(Type.String())),
          sortField: Type.Optional(Type.Union([Type.Literal('ID'), Type.Literal('NAME')])),
          sortOrder: Type.Optional(
            Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/projects/:projectId/orders/:id',
    describeRoute({
      description: 'Gets one order by ID.',
      operationId: 'dfareporting.orders.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(OrderSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['orders'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ profileId: Type.String(), projectId: Type.String(), id: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/regions',
    describeRoute({
      description: 'Retrieves a list of regions.',
      operationId: 'dfareporting.regions.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RegionsListResponseSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['regions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/userprofiles/:profileId/remarketingListShares',
    describeRoute({
      description: 'Updates an existing remarketing list share.',
      operationId: 'dfareporting.remarketingListShares.update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RemarketingListShareSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['remarketingListShares'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(RemarketingListShareSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userprofiles/:profileId/remarketingListShares',
    describeRoute({
      description:
        'Updates an existing remarketing list share. This method supports patch semantics.',
      operationId: 'dfareporting.remarketingListShares.patch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RemarketingListShareSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['remarketingListShares'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          id: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(RemarketingListShareSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/remarketingListShares/:remarketingListId',
    describeRoute({
      description: 'Gets one remarketing list share by remarketing list ID.',
      operationId: 'dfareporting.remarketingListShares.get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RemarketingListShareSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['remarketingListShares'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ profileId: Type.String(), remarketingListId: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/remarketingLists',
    describeRoute({
      description:
        'Retrieves a list of remarketing lists, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.remarketingLists.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RemarketingListsListResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['remarketingLists'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          advertiserId: Type.String(),
          active: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          floodlightActivityId: Type.Optional(Type.String()),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          name: Type.Optional(Type.String()),
          pageToken: Type.Optional(Type.String()),
          sortField: Type.Optional(Type.Union([Type.Literal('ID'), Type.Literal('NAME')])),
          sortOrder: Type.Optional(
            Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/userprofiles/:profileId/remarketingLists',
    describeRoute({
      description: 'Updates an existing remarketing list.',
      operationId: 'dfareporting.remarketingLists.update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RemarketingListSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['remarketingLists'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(RemarketingListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/remarketingLists',
    describeRoute({
      description: 'Inserts a new remarketing list.',
      operationId: 'dfareporting.remarketingLists.insert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RemarketingListSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['remarketingLists'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(RemarketingListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userprofiles/:profileId/remarketingLists',
    describeRoute({
      description: 'Updates an existing remarketing list. This method supports patch semantics.',
      operationId: 'dfareporting.remarketingLists.patch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RemarketingListSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['remarketingLists'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          id: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(RemarketingListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/remarketingLists/:id',
    describeRoute({
      description: 'Gets one remarketing list by ID.',
      operationId: 'dfareporting.remarketingLists.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RemarketingListSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['remarketingLists'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/reports',
    describeRoute({
      description: 'Retrieves list of reports.',
      operationId: 'dfareporting.reports.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ReportListSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfareporting'],
          Oauth2c: ['https://www.googleapis.com/auth/dfareporting'],
        },
      ],
      tags: ['reports'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 10,
                () => 'must be <= 10',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageToken: Type.Optional(Type.String()),
          scope: Type.Optional(Type.Union([Type.Literal('ALL'), Type.Literal('MINE')])),
          sortField: Type.Optional(
            Type.Union([
              Type.Literal('ID'),
              Type.Literal('LAST_MODIFIED_TIME'),
              Type.Literal('NAME'),
            ]),
          ),
          sortOrder: Type.Optional(
            Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/reports',
    describeRoute({
      description: 'Creates a report.',
      operationId: 'dfareporting.reports.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ReportSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfareporting'],
          Oauth2c: ['https://www.googleapis.com/auth/dfareporting'],
        },
      ],
      tags: ['reports'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ReportSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/reports/compatiblefields/query',
    describeRoute({
      description:
        'Returns the fields that are compatible to be selected in the respective sections of a report criteria, given the fields already selected in the input report and user permissions.',
      operationId: 'dfareporting.reports.compatibleFields.query',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CompatibleFieldsSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfareporting'],
          Oauth2c: ['https://www.googleapis.com/auth/dfareporting'],
        },
      ],
      tags: ['reports'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ReportSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/reports/:reportId',
    describeRoute({
      description: 'Retrieves a report by its ID.',
      operationId: 'dfareporting.reports.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ReportSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfareporting'],
          Oauth2c: ['https://www.googleapis.com/auth/dfareporting'],
        },
      ],
      tags: ['reports'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), reportId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/userprofiles/:profileId/reports/:reportId',
    describeRoute({
      description: 'Updates a report.',
      operationId: 'dfareporting.reports.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ReportSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfareporting'],
          Oauth2c: ['https://www.googleapis.com/auth/dfareporting'],
        },
      ],
      tags: ['reports'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), reportId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ReportSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/userprofiles/:profileId/reports/:reportId',
    describeRoute({
      description: 'Deletes a report by its ID.',
      operationId: 'dfareporting.reports.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfareporting'],
          Oauth2c: ['https://www.googleapis.com/auth/dfareporting'],
        },
      ],
      tags: ['reports'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), reportId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userprofiles/:profileId/reports/:reportId',
    describeRoute({
      description: 'Updates an existing report. This method supports patch semantics.',
      operationId: 'dfareporting.reports.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ReportSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfareporting'],
          Oauth2c: ['https://www.googleapis.com/auth/dfareporting'],
        },
      ],
      tags: ['reports'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), reportId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ReportSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/reports/:reportId/files',
    describeRoute({
      description: 'Lists files for a report.',
      operationId: 'dfareporting.reports.files.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FileListSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfareporting'],
          Oauth2c: ['https://www.googleapis.com/auth/dfareporting'],
        },
      ],
      tags: ['reports'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), reportId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 10,
                () => 'must be <= 10',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageToken: Type.Optional(Type.String()),
          sortField: Type.Optional(
            Type.Union([Type.Literal('ID'), Type.Literal('LAST_MODIFIED_TIME')]),
          ),
          sortOrder: Type.Optional(
            Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/reports/:reportId/files/:fileId',
    describeRoute({
      description:
        'Retrieves a report file by its report ID and file ID. This method supports media download.',
      operationId: 'dfareporting.reports.files.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FileSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfareporting'],
          Oauth2c: ['https://www.googleapis.com/auth/dfareporting'],
        },
      ],
      tags: ['reports'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ profileId: Type.String(), reportId: Type.String(), fileId: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/reports/:reportId/run',
    describeRoute({
      description: 'Runs a report.',
      operationId: 'dfareporting.reports.run',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FileSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfareporting'],
          Oauth2c: ['https://www.googleapis.com/auth/dfareporting'],
        },
      ],
      tags: ['reports'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), reportId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          synchronous: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/sites',
    describeRoute({
      description: 'Retrieves a list of sites, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.sites.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SitesListResponseSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['sites'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          acceptsInStreamVideoPlacements: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          acceptsInterstitialPlacements: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          acceptsPublisherPaidPlacements: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          adWordsSite: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          approved: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          campaignIds: Type.Optional(Type.Array(Type.String())),
          directorySiteIds: Type.Optional(Type.Array(Type.String())),
          ids: Type.Optional(Type.Array(Type.String())),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageToken: Type.Optional(Type.String()),
          searchString: Type.Optional(Type.String()),
          sortField: Type.Optional(Type.Union([Type.Literal('ID'), Type.Literal('NAME')])),
          sortOrder: Type.Optional(
            Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')]),
          ),
          subaccountId: Type.Optional(Type.String()),
          unmappedSite: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/userprofiles/:profileId/sites',
    describeRoute({
      description: 'Updates an existing site.',
      operationId: 'dfareporting.sites.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SiteSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['sites'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SiteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/sites',
    describeRoute({
      description: 'Inserts a new site.',
      operationId: 'dfareporting.sites.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SiteSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['sites'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SiteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userprofiles/:profileId/sites',
    describeRoute({
      description: 'Updates an existing site. This method supports patch semantics.',
      operationId: 'dfareporting.sites.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SiteSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['sites'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          id: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SiteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/sites/:id',
    describeRoute({
      description: 'Gets one site by ID.',
      operationId: 'dfareporting.sites.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SiteSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['sites'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/sizes',
    describeRoute({
      description:
        'Retrieves a list of sizes, possibly filtered. Retrieved sizes are globally unique and may include values not currently in use by your account. Due to this, the list of sizes returned by this method may differ from the list seen in the Trafficking UI.',
      operationId: 'dfareporting.sizes.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SizesListResponseSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['sizes'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          height: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 32767,
                () => 'must be <= 32767',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          iabStandard: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          ids: Type.Optional(Type.Array(Type.String())),
          width: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 32767,
                () => 'must be <= 32767',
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
    '/userprofiles/:profileId/sizes',
    describeRoute({
      description: 'Inserts a new size.',
      operationId: 'dfareporting.sizes.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SizeSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['sizes'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SizeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/sizes/:id',
    describeRoute({
      description: 'Gets one size by ID.',
      operationId: 'dfareporting.sizes.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SizeSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['sizes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/subaccounts',
    describeRoute({
      description: 'Gets a list of subaccounts, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.subaccounts.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SubaccountsListResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['subaccounts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          ids: Type.Optional(Type.Array(Type.String())),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageToken: Type.Optional(Type.String()),
          searchString: Type.Optional(Type.String()),
          sortField: Type.Optional(Type.Union([Type.Literal('ID'), Type.Literal('NAME')])),
          sortOrder: Type.Optional(
            Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/userprofiles/:profileId/subaccounts',
    describeRoute({
      description: 'Updates an existing subaccount.',
      operationId: 'dfareporting.subaccounts.update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SubaccountSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['subaccounts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SubaccountSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/subaccounts',
    describeRoute({
      description: 'Inserts a new subaccount.',
      operationId: 'dfareporting.subaccounts.insert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SubaccountSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['subaccounts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SubaccountSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userprofiles/:profileId/subaccounts',
    describeRoute({
      description: 'Updates an existing subaccount. This method supports patch semantics.',
      operationId: 'dfareporting.subaccounts.patch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SubaccountSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['subaccounts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          id: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SubaccountSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/subaccounts/:id',
    describeRoute({
      description: 'Gets one subaccount by ID.',
      operationId: 'dfareporting.subaccounts.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SubaccountSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['subaccounts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/targetableRemarketingLists',
    describeRoute({
      description:
        'Retrieves a list of targetable remarketing lists, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.targetableRemarketingLists.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TargetableRemarketingListsListResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['targetableRemarketingLists'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          advertiserId: Type.String(),
          active: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          name: Type.Optional(Type.String()),
          pageToken: Type.Optional(Type.String()),
          sortField: Type.Optional(Type.Union([Type.Literal('ID'), Type.Literal('NAME')])),
          sortOrder: Type.Optional(
            Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/targetableRemarketingLists/:id',
    describeRoute({
      description: 'Gets one remarketing list by ID.',
      operationId: 'dfareporting.targetableRemarketingLists.get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TargetableRemarketingListSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['targetableRemarketingLists'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/targetingTemplates',
    describeRoute({
      description:
        'Retrieves a list of targeting templates, optionally filtered. This method supports paging.',
      operationId: 'dfareporting.targetingTemplates.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TargetingTemplatesListResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['targetingTemplates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          advertiserId: Type.Optional(Type.String()),
          ids: Type.Optional(Type.Array(Type.String())),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageToken: Type.Optional(Type.String()),
          searchString: Type.Optional(Type.String()),
          sortField: Type.Optional(Type.Union([Type.Literal('ID'), Type.Literal('NAME')])),
          sortOrder: Type.Optional(
            Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/userprofiles/:profileId/targetingTemplates',
    describeRoute({
      description: 'Updates an existing targeting template.',
      operationId: 'dfareporting.targetingTemplates.update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TargetingTemplateSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['targetingTemplates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(TargetingTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/targetingTemplates',
    describeRoute({
      description: 'Inserts a new targeting template.',
      operationId: 'dfareporting.targetingTemplates.insert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TargetingTemplateSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['targetingTemplates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(TargetingTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userprofiles/:profileId/targetingTemplates',
    describeRoute({
      description: 'Updates an existing targeting template. This method supports patch semantics.',
      operationId: 'dfareporting.targetingTemplates.patch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TargetingTemplateSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['targetingTemplates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          id: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(TargetingTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/targetingTemplates/:id',
    describeRoute({
      description: 'Gets one targeting template by ID.',
      operationId: 'dfareporting.targetingTemplates.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TargetingTemplateSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['targetingTemplates'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/userRolePermissionGroups',
    describeRoute({
      description: 'Gets a list of all supported user role permission groups.',
      operationId: 'dfareporting.userRolePermissionGroups.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserRolePermissionGroupsListResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['userRolePermissionGroups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/userRolePermissionGroups/:id',
    describeRoute({
      description: 'Gets one user role permission group by ID.',
      operationId: 'dfareporting.userRolePermissionGroups.get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserRolePermissionGroupSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['userRolePermissionGroups'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/userRolePermissions',
    describeRoute({
      description: 'Gets a list of user role permissions, possibly filtered.',
      operationId: 'dfareporting.userRolePermissions.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserRolePermissionsListResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['userRolePermissions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          ids: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/userRolePermissions/:id',
    describeRoute({
      description: 'Gets one user role permission by ID.',
      operationId: 'dfareporting.userRolePermissions.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserRolePermissionSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['userRolePermissions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/userRoles',
    describeRoute({
      description:
        'Retrieves a list of user roles, possibly filtered. This method supports paging.',
      operationId: 'dfareporting.userRoles.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserRolesListResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['userRoles'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          accountUserRoleOnly: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          ids: Type.Optional(Type.Array(Type.String())),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageToken: Type.Optional(Type.String()),
          searchString: Type.Optional(Type.String()),
          sortField: Type.Optional(Type.Union([Type.Literal('ID'), Type.Literal('NAME')])),
          sortOrder: Type.Optional(
            Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')]),
          ),
          subaccountId: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/userprofiles/:profileId/userRoles',
    describeRoute({
      description: 'Updates an existing user role.',
      operationId: 'dfareporting.userRoles.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserRoleSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['userRoles'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UserRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/userRoles',
    describeRoute({
      description: 'Inserts a new user role.',
      operationId: 'dfareporting.userRoles.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserRoleSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['userRoles'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UserRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userprofiles/:profileId/userRoles',
    describeRoute({
      description: 'Updates an existing user role. This method supports patch semantics.',
      operationId: 'dfareporting.userRoles.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserRoleSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['userRoles'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          id: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UserRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/userRoles/:id',
    describeRoute({
      description: 'Gets one user role by ID.',
      operationId: 'dfareporting.userRoles.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserRoleSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['userRoles'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/userprofiles/:profileId/userRoles/:id',
    describeRoute({
      description: 'Deletes an existing user role.',
      operationId: 'dfareporting.userRoles.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['userRoles'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ profileId: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/videoFormats',
    describeRoute({
      description: 'Lists available video formats.',
      operationId: 'dfareporting.videoFormats.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(VideoFormatsListResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['videoFormats'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ profileId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/videoFormats/:id',
    describeRoute({
      description: 'Gets one video format by ID.',
      operationId: 'dfareporting.videoFormats.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VideoFormatSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/dfatrafficking'],
          Oauth2c: ['https://www.googleapis.com/auth/dfatrafficking'],
        },
      ],
      tags: ['videoFormats'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          profileId: Type.String(),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
