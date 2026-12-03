import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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

export const userprofilesHandler = new Hono()
  .get(
    '/userprofiles',
    describeRoute({
      description: 'Retrieves list of user profiles for a user.',
      operationId: 'dfareporting.userProfiles.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserProfileListSchema) } },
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(UserProfileSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(AccountActiveAdSummarySchema) } },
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
    validator('param', z.object({ profileId: z.string(), summaryAccountId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
            'application/json': { schema: resolver(AccountPermissionGroupsListResponseSchema) },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(AccountPermissionGroupSchema) } },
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
    validator('param', z.object({ profileId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
            'application/json': { schema: resolver(AccountPermissionsListResponseSchema) },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(AccountPermissionSchema) } },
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
    validator('param', z.object({ profileId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
            'application/json': { schema: resolver(AccountUserProfilesListResponseSchema) },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        active: z.stringbool().exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
        subaccountId: z.string().exactOptional(),
        userRoleId: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(AccountUserProfileSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', AccountUserProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/accountUserProfiles',
    describeRoute({
      description: 'Inserts a new account user profile.',
      operationId: 'dfareporting.accountUserProfiles.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountUserProfileSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', AccountUserProfileSchema),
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
          content: { 'application/json': { schema: resolver(AccountUserProfileSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
      }),
    ),
    validator('json', AccountUserProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/accountUserProfiles/:id',
    describeRoute({
      description: 'Gets one account user profile by ID.',
      operationId: 'dfareporting.accountUserProfiles.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountUserProfileSchema) } },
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
    validator('param', z.object({ profileId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(AccountsListResponseSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        active: z.stringbool().exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(AccountSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', AccountSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userprofiles/:profileId/accounts',
    describeRoute({
      description: 'Updates an existing account. This method supports patch semantics.',
      operationId: 'dfareporting.accounts.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
      }),
    ),
    validator('json', AccountSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/accounts/:id',
    describeRoute({
      description: 'Gets one account by ID.',
      operationId: 'dfareporting.accounts.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountSchema) } },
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
    validator('param', z.object({ profileId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(AdsListResponseSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        active: z.stringbool().exactOptional(),
        advertiserId: z.string().exactOptional(),
        archived: z.stringbool().exactOptional(),
        audienceSegmentIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        campaignIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        compatibility: z
          .enum([
            'DISPLAY',
            'DISPLAY_INTERSTITIAL',
            'APP',
            'APP_INTERSTITIAL',
            'IN_STREAM_VIDEO',
            'IN_STREAM_AUDIO',
          ])
          .exactOptional(),
        creativeIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        creativeOptimizationConfigurationIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        dynamicClickTracker: z.stringbool().exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        landingPageIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        overriddenEventTagId: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
        placementIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        remarketingListIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        searchString: z.string().exactOptional(),
        sizeIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
        sslCompliant: z.stringbool().exactOptional(),
        sslRequired: z.stringbool().exactOptional(),
        type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'AD_SERVING_STANDARD_AD',
                'AD_SERVING_DEFAULT_AD',
                'AD_SERVING_CLICK_TRACKER',
                'AD_SERVING_TRACKING',
                'AD_SERVING_BRAND_SAFE_AD',
              ]),
            ),
          )
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(AdSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', AdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/ads',
    describeRoute({
      description: 'Inserts a new ad.',
      operationId: 'dfareporting.ads.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AdSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', AdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userprofiles/:profileId/ads',
    describeRoute({
      description: 'Updates an existing ad. This method supports patch semantics.',
      operationId: 'dfareporting.ads.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AdSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
      }),
    ),
    validator('json', AdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/ads/:id',
    describeRoute({
      description: 'Gets one ad by ID.',
      operationId: 'dfareporting.ads.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AdSchema) } },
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
    validator('param', z.object({ profileId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(AdvertiserGroupsListResponseSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(AdvertiserGroupSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', AdvertiserGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/advertiserGroups',
    describeRoute({
      description: 'Inserts a new advertiser group.',
      operationId: 'dfareporting.advertiserGroups.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AdvertiserGroupSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', AdvertiserGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userprofiles/:profileId/advertiserGroups',
    describeRoute({
      description: 'Updates an existing advertiser group. This method supports patch semantics.',
      operationId: 'dfareporting.advertiserGroups.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AdvertiserGroupSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
      }),
    ),
    validator('json', AdvertiserGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/advertiserGroups/:id',
    describeRoute({
      description: 'Gets one advertiser group by ID.',
      operationId: 'dfareporting.advertiserGroups.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AdvertiserGroupSchema) } },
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
    validator('param', z.object({ profileId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
    validator('param', z.object({ profileId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
            'application/json': { schema: resolver(AdvertiserLandingPagesListResponseSchema) },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        archived: z.stringbool().exactOptional(),
        campaignIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
        subaccountId: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(LandingPageSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', LandingPageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/advertiserLandingPages',
    describeRoute({
      description: 'Inserts a new landing page.',
      operationId: 'dfareporting.advertiserLandingPages.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LandingPageSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', LandingPageSchema),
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
          content: { 'application/json': { schema: resolver(LandingPageSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
      }),
    ),
    validator('json', LandingPageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/advertiserLandingPages/:id',
    describeRoute({
      description: 'Gets one landing page by ID.',
      operationId: 'dfareporting.advertiserLandingPages.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LandingPageSchema) } },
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
    validator('param', z.object({ profileId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(AdvertisersListResponseSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        floodlightConfigurationIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        includeAdvertisersWithoutGroupsOnly: z.stringbool().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        onlyParent: z.stringbool().exactOptional(),
        pageToken: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
        status: z.enum(['APPROVED', 'ON_HOLD']).exactOptional(),
        subaccountId: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(AdvertiserSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', AdvertiserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/advertisers',
    describeRoute({
      description: 'Inserts a new advertiser.',
      operationId: 'dfareporting.advertisers.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AdvertiserSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', AdvertiserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userprofiles/:profileId/advertisers',
    describeRoute({
      description: 'Updates an existing advertiser. This method supports patch semantics.',
      operationId: 'dfareporting.advertisers.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AdvertiserSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
      }),
    ),
    validator('json', AdvertiserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/advertisers/:id',
    describeRoute({
      description: 'Gets one advertiser by ID.',
      operationId: 'dfareporting.advertisers.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AdvertiserSchema) } },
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
    validator('param', z.object({ profileId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(BrowsersListResponseSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(CampaignsListResponseSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        advertiserIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        archived: z.stringbool().exactOptional(),
        atLeastOneOptimizationActivity: z.stringbool().exactOptional(),
        excludedIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        overriddenEventTagId: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
        subaccountId: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(CampaignSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', CampaignSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/campaigns',
    describeRoute({
      description: 'Inserts a new campaign.',
      operationId: 'dfareporting.campaigns.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CampaignSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', CampaignSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userprofiles/:profileId/campaigns',
    describeRoute({
      description: 'Updates an existing campaign. This method supports patch semantics.',
      operationId: 'dfareporting.campaigns.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CampaignSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
      }),
    ),
    validator('json', CampaignSchema),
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
              schema: resolver(CampaignCreativeAssociationsListResponseSchema),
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
    validator('param', z.object({ profileId: z.string(), campaignId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(CampaignCreativeAssociationSchema) } },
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
    validator('param', z.object({ profileId: z.string(), campaignId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', CampaignCreativeAssociationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/campaigns/:id',
    describeRoute({
      description: 'Gets one campaign by ID.',
      operationId: 'dfareporting.campaigns.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CampaignSchema) } },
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
    validator('param', z.object({ profileId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(ChangeLogsListResponseSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        action: z
          .enum([
            'ACTION_CREATE',
            'ACTION_UPDATE',
            'ACTION_DELETE',
            'ACTION_ENABLE',
            'ACTION_DISABLE',
            'ACTION_ADD',
            'ACTION_REMOVE',
            'ACTION_MARK_AS_DEFAULT',
            'ACTION_ASSOCIATE',
            'ACTION_ASSIGN',
            'ACTION_UNASSIGN',
            'ACTION_SEND',
            'ACTION_LINK',
            'ACTION_UNLINK',
            'ACTION_PUSH',
            'ACTION_EMAIL_TAGS',
            'ACTION_SHARE',
          ])
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxChangeTime: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        minChangeTime: z.string().exactOptional(),
        objectIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        objectType: z
          .enum([
            'OBJECT_ADVERTISER',
            'OBJECT_FLOODLIGHT_CONFIGURATION',
            'OBJECT_AD',
            'OBJECT_FLOODLIGHT_ACTVITY',
            'OBJECT_CAMPAIGN',
            'OBJECT_FLOODLIGHT_ACTIVITY_GROUP',
            'OBJECT_CREATIVE',
            'OBJECT_PLACEMENT',
            'OBJECT_DFA_SITE',
            'OBJECT_USER_ROLE',
            'OBJECT_USER_PROFILE',
            'OBJECT_ADVERTISER_GROUP',
            'OBJECT_ACCOUNT',
            'OBJECT_SUBACCOUNT',
            'OBJECT_RICHMEDIA_CREATIVE',
            'OBJECT_INSTREAM_CREATIVE',
            'OBJECT_MEDIA_ORDER',
            'OBJECT_CONTENT_CATEGORY',
            'OBJECT_PLACEMENT_STRATEGY',
            'OBJECT_SD_SITE',
            'OBJECT_SIZE',
            'OBJECT_CREATIVE_GROUP',
            'OBJECT_CREATIVE_ASSET',
            'OBJECT_USER_PROFILE_FILTER',
            'OBJECT_LANDING_PAGE',
            'OBJECT_CREATIVE_FIELD',
            'OBJECT_REMARKETING_LIST',
            'OBJECT_PROVIDED_LIST_CLIENT',
            'OBJECT_EVENT_TAG',
            'OBJECT_CREATIVE_BUNDLE',
            'OBJECT_BILLING_ACCOUNT_GROUP',
            'OBJECT_BILLING_FEATURE',
            'OBJECT_RATE_CARD',
            'OBJECT_ACCOUNT_BILLING_FEATURE',
            'OBJECT_BILLING_MINIMUM_FEE',
            'OBJECT_BILLING_PROFILE',
            'OBJECT_PLAYSTORE_LINK',
            'OBJECT_TARGETING_TEMPLATE',
            'OBJECT_SEARCH_LIFT_STUDY',
            'OBJECT_FLOODLIGHT_DV360_LINK',
            'OBJECT_ADVERTISER_CUSTOMER_LINK',
          ])
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        userProfileIds: z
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
    '/userprofiles/:profileId/changeLogs/:id',
    describeRoute({
      description: 'Gets one change log by ID.',
      operationId: 'dfareporting.changeLogs.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChangeLogSchema) } },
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
    validator('param', z.object({ profileId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(CitiesListResponseSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        countryDartIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        dartIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        namePrefix: z.string().exactOptional(),
        regionDartIds: z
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
    '/userprofiles/:profileId/connectionTypes',
    describeRoute({
      description: 'Retrieves a list of connection types.',
      operationId: 'dfareporting.connectionTypes.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConnectionTypesListResponseSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(ConnectionTypeSchema) } },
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
    validator('param', z.object({ profileId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
            'application/json': { schema: resolver(ContentCategoriesListResponseSchema) },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(ContentCategorySchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', ContentCategorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/contentCategories',
    describeRoute({
      description: 'Inserts a new content category.',
      operationId: 'dfareporting.contentCategories.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContentCategorySchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', ContentCategorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userprofiles/:profileId/contentCategories',
    describeRoute({
      description: 'Updates an existing content category. This method supports patch semantics.',
      operationId: 'dfareporting.contentCategories.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContentCategorySchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
      }),
    ),
    validator('json', ContentCategorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/contentCategories/:id',
    describeRoute({
      description: 'Gets one content category by ID.',
      operationId: 'dfareporting.contentCategories.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContentCategorySchema) } },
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
    validator('param', z.object({ profileId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
    validator('param', z.object({ profileId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
            'application/json': { schema: resolver(ConversionsBatchInsertResponseSchema) },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', ConversionsBatchInsertRequestSchema),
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
            'application/json': { schema: resolver(ConversionsBatchUpdateResponseSchema) },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', ConversionsBatchUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/countries',
    describeRoute({
      description: 'Retrieves a list of countries.',
      operationId: 'dfareporting.countries.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CountriesListResponseSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(CountrySchema) } },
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
    validator('param', z.object({ profileId: z.string(), dartId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(CreativeAssetMetadataSchema) } },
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
    validator('param', z.object({ profileId: z.string(), advertiserId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(CreativeFieldsListResponseSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(CreativeFieldSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', CreativeFieldSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/creativeFields',
    describeRoute({
      description: 'Inserts a new creative field.',
      operationId: 'dfareporting.creativeFields.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CreativeFieldSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', CreativeFieldSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userprofiles/:profileId/creativeFields',
    describeRoute({
      description: 'Updates an existing creative field. This method supports patch semantics.',
      operationId: 'dfareporting.creativeFields.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CreativeFieldSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
      }),
    ),
    validator('json', CreativeFieldSchema),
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
            'application/json': { schema: resolver(CreativeFieldValuesListResponseSchema) },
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
    validator('param', z.object({ profileId: z.string(), creativeFieldId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        sortField: z.enum(['ID', 'VALUE']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(CreativeFieldValueSchema) } },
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
    validator('param', z.object({ profileId: z.string(), creativeFieldId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', CreativeFieldValueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/creativeFields/:creativeFieldId/creativeFieldValues',
    describeRoute({
      description: 'Inserts a new creative field value.',
      operationId: 'dfareporting.creativeFieldValues.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CreativeFieldValueSchema) } },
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
    validator('param', z.object({ profileId: z.string(), creativeFieldId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', CreativeFieldValueSchema),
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
          content: { 'application/json': { schema: resolver(CreativeFieldValueSchema) } },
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
    validator('param', z.object({ profileId: z.string(), creativeFieldId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
      }),
    ),
    validator('json', CreativeFieldValueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/creativeFields/:creativeFieldId/creativeFieldValues/:id',
    describeRoute({
      description: 'Gets one creative field value by ID.',
      operationId: 'dfareporting.creativeFieldValues.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CreativeFieldValueSchema) } },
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
      z.object({ profileId: z.string(), creativeFieldId: z.string(), id: z.string() }),
    ),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
      z.object({ profileId: z.string(), creativeFieldId: z.string(), id: z.string() }),
    ),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(CreativeFieldSchema) } },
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
    validator('param', z.object({ profileId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
    validator('param', z.object({ profileId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(CreativeGroupsListResponseSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        groupNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(2),
          )
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(CreativeGroupSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', CreativeGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/creativeGroups',
    describeRoute({
      description: 'Inserts a new creative group.',
      operationId: 'dfareporting.creativeGroups.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CreativeGroupSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', CreativeGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userprofiles/:profileId/creativeGroups',
    describeRoute({
      description: 'Updates an existing creative group. This method supports patch semantics.',
      operationId: 'dfareporting.creativeGroups.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CreativeGroupSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
      }),
    ),
    validator('json', CreativeGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/creativeGroups/:id',
    describeRoute({
      description: 'Gets one creative group by ID.',
      operationId: 'dfareporting.creativeGroups.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CreativeGroupSchema) } },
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
    validator('param', z.object({ profileId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(CreativesListResponseSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        active: z.stringbool().exactOptional(),
        advertiserId: z.string().exactOptional(),
        archived: z.stringbool().exactOptional(),
        campaignId: z.string().exactOptional(),
        companionCreativeIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        creativeFieldIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        renderingIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        searchString: z.string().exactOptional(),
        sizeIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
        studioCreativeId: z.string().exactOptional(),
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'IMAGE',
                'DISPLAY_REDIRECT',
                'CUSTOM_DISPLAY',
                'INTERNAL_REDIRECT',
                'CUSTOM_DISPLAY_INTERSTITIAL',
                'INTERSTITIAL_INTERNAL_REDIRECT',
                'TRACKING_TEXT',
                'RICH_MEDIA_DISPLAY_BANNER',
                'RICH_MEDIA_INPAGE_FLOATING',
                'RICH_MEDIA_IM_EXPAND',
                'RICH_MEDIA_DISPLAY_EXPANDING',
                'RICH_MEDIA_DISPLAY_INTERSTITIAL',
                'RICH_MEDIA_DISPLAY_MULTI_FLOATING_INTERSTITIAL',
                'RICH_MEDIA_MOBILE_IN_APP',
                'FLASH_INPAGE',
                'INSTREAM_VIDEO',
                'VPAID_LINEAR_VIDEO',
                'VPAID_NON_LINEAR_VIDEO',
                'INSTREAM_VIDEO_REDIRECT',
                'RICH_MEDIA_PEEL_DOWN',
                'HTML5_BANNER',
                'DISPLAY',
                'DISPLAY_IMAGE_GALLERY',
                'BRAND_SAFE_DEFAULT_INSTREAM_VIDEO',
                'INSTREAM_AUDIO',
              ]),
            ),
          )
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(CreativeSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', CreativeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/creatives',
    describeRoute({
      description: 'Inserts a new creative.',
      operationId: 'dfareporting.creatives.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CreativeSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', CreativeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userprofiles/:profileId/creatives',
    describeRoute({
      description: 'Updates an existing creative. This method supports patch semantics.',
      operationId: 'dfareporting.creatives.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CreativeSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
      }),
    ),
    validator('json', CreativeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/creatives/:id',
    describeRoute({
      description: 'Gets one creative by ID.',
      operationId: 'dfareporting.creatives.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CreativeSchema) } },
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
    validator('param', z.object({ profileId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
            'application/json': { schema: resolver(CustomEventsBatchInsertResponseSchema) },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', CustomEventsBatchInsertRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/dimensionvalues/query',
    describeRoute({
      description: 'Retrieves list of report dimension values for a list of filters.',
      operationId: 'dfareporting.dimensionValues.query',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DimensionValueListSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    validator('json', DimensionValueRequestSchema),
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
          content: { 'application/json': { schema: resolver(DirectorySitesListResponseSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        acceptsInStreamVideoPlacements: z.stringbool().exactOptional(),
        acceptsInterstitialPlacements: z.stringbool().exactOptional(),
        acceptsPublisherPaidPlacements: z.stringbool().exactOptional(),
        active: z.stringbool().exactOptional(),
        dfpNetworkCode: z.string().exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(DirectorySiteSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', DirectorySiteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/directorySites/:id',
    describeRoute({
      description: 'Gets one directory site by ID.',
      operationId: 'dfareporting.directorySites.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DirectorySiteSchema) } },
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
    validator('param', z.object({ profileId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
            'application/json': { schema: resolver(DynamicTargetingKeysListResponseSchema) },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string().exactOptional(),
        names: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        objectId: z.string().exactOptional(),
        objectType: z
          .enum(['OBJECT_ADVERTISER', 'OBJECT_AD', 'OBJECT_CREATIVE', 'OBJECT_PLACEMENT'])
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(DynamicTargetingKeySchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', DynamicTargetingKeySchema),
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
    validator('param', z.object({ profileId: z.string(), objectId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        objectType: z.enum([
          'OBJECT_ADVERTISER',
          'OBJECT_AD',
          'OBJECT_CREATIVE',
          'OBJECT_PLACEMENT',
        ]),
      }),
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
          content: { 'application/json': { schema: resolver(EventTagsListResponseSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        adId: z.string().exactOptional(),
        advertiserId: z.string().exactOptional(),
        campaignId: z.string().exactOptional(),
        definitionsOnly: z.stringbool().exactOptional(),
        enabled: z.stringbool().exactOptional(),
        eventTagTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'IMPRESSION_IMAGE_EVENT_TAG',
                'IMPRESSION_JAVASCRIPT_EVENT_TAG',
                'CLICK_THROUGH_EVENT_TAG',
              ]),
            ),
          )
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        searchString: z.string().exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(EventTagSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', EventTagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/eventTags',
    describeRoute({
      description: 'Inserts a new event tag.',
      operationId: 'dfareporting.eventTags.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EventTagSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', EventTagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userprofiles/:profileId/eventTags',
    describeRoute({
      description: 'Updates an existing event tag. This method supports patch semantics.',
      operationId: 'dfareporting.eventTags.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EventTagSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
      }),
    ),
    validator('json', EventTagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/eventTags/:id',
    describeRoute({
      description: 'Gets one event tag by ID.',
      operationId: 'dfareporting.eventTags.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EventTagSchema) } },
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
    validator('param', z.object({ profileId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
    validator('param', z.object({ profileId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(FileListSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        scope: z.enum(['ALL', 'MINE', 'SHARED_WITH_ME']).exactOptional(),
        sortField: z.enum(['ID', 'LAST_MODIFIED_TIME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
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
            'application/json': { schema: resolver(FloodlightActivitiesListResponseSchema) },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string().exactOptional(),
        floodlightActivityGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        floodlightActivityGroupName: z.string().exactOptional(),
        floodlightActivityGroupTagString: z.string().exactOptional(),
        floodlightActivityGroupType: z.enum(['COUNTER', 'SALE']).exactOptional(),
        floodlightConfigurationId: z.string().exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
        tagString: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(FloodlightActivitySchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', FloodlightActivitySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/floodlightActivities',
    describeRoute({
      description: 'Inserts a new floodlight activity.',
      operationId: 'dfareporting.floodlightActivities.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FloodlightActivitySchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', FloodlightActivitySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userprofiles/:profileId/floodlightActivities',
    describeRoute({
      description: 'Updates an existing floodlight activity. This method supports patch semantics.',
      operationId: 'dfareporting.floodlightActivities.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FloodlightActivitySchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
      }),
    ),
    validator('json', FloodlightActivitySchema),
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
            'application/json': { schema: resolver(FloodlightActivitiesGenerateTagResponseSchema) },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        floodlightActivityId: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(FloodlightActivitySchema) } },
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
    validator('param', z.object({ profileId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
    validator('param', z.object({ profileId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
            'application/json': { schema: resolver(FloodlightActivityGroupsListResponseSchema) },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string().exactOptional(),
        floodlightConfigurationId: z.string().exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
        type: z.enum(['COUNTER', 'SALE']).exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(FloodlightActivityGroupSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', FloodlightActivityGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/floodlightActivityGroups',
    describeRoute({
      description: 'Inserts a new floodlight activity group.',
      operationId: 'dfareporting.floodlightActivityGroups.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FloodlightActivityGroupSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', FloodlightActivityGroupSchema),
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
          content: { 'application/json': { schema: resolver(FloodlightActivityGroupSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
      }),
    ),
    validator('json', FloodlightActivityGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/floodlightActivityGroups/:id',
    describeRoute({
      description: 'Gets one floodlight activity group by ID.',
      operationId: 'dfareporting.floodlightActivityGroups.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FloodlightActivityGroupSchema) } },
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
    validator('param', z.object({ profileId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
            'application/json': { schema: resolver(FloodlightConfigurationsListResponseSchema) },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(FloodlightConfigurationSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', FloodlightConfigurationSchema),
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
          content: { 'application/json': { schema: resolver(FloodlightConfigurationSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
      }),
    ),
    validator('json', FloodlightConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/floodlightConfigurations/:id',
    describeRoute({
      description: 'Gets one floodlight configuration by ID.',
      operationId: 'dfareporting.floodlightConfigurations.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FloodlightConfigurationSchema) } },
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
    validator('param', z.object({ profileId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(LanguagesListResponseSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(MetrosListResponseSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(MobileAppsListResponseSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        directories: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'UNKNOWN',
                'APPLE_APP_STORE',
                'GOOGLE_PLAY_STORE',
                'ROKU_APP_STORE',
                'AMAZON_FIRETV_APP_STORE',
                'PLAYSTATION_APP_STORE',
                'APPLE_TV_APP_STORE',
                'XBOX_APP_STORE',
                'SAMSUNG_TV_APP_STORE',
                'ANDROID_TV_APP_STORE',
                'GENERIC_CTV_APP_STORE',
              ]),
            ),
          )
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(MobileAppSchema) } },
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
    validator('param', z.object({ profileId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(MobileCarriersListResponseSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(MobileCarrierSchema) } },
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
    validator('param', z.object({ profileId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
            'application/json': { schema: resolver(OperatingSystemVersionsListResponseSchema) },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(OperatingSystemVersionSchema) } },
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
    validator('param', z.object({ profileId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(OperatingSystemsListResponseSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(OperatingSystemSchema) } },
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
    validator('param', z.object({ profileId: z.string(), dartId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(PlacementGroupsListResponseSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        archived: z.stringbool().exactOptional(),
        campaignIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        contentCategoryIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        directorySiteIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxEndDate: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(800),
          )
          .exactOptional(),
        maxStartDate: z.string().exactOptional(),
        minEndDate: z.string().exactOptional(),
        minStartDate: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
        placementGroupType: z.enum(['PLACEMENT_PACKAGE', 'PLACEMENT_ROADBLOCK']).exactOptional(),
        placementStrategyIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        pricingTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'PRICING_TYPE_CPM',
                'PRICING_TYPE_CPC',
                'PRICING_TYPE_CPA',
                'PRICING_TYPE_FLAT_RATE_IMPRESSIONS',
                'PRICING_TYPE_FLAT_RATE_CLICKS',
                'PRICING_TYPE_CPM_ACTIVEVIEW',
              ]),
            ),
          )
          .exactOptional(),
        searchString: z.string().exactOptional(),
        siteIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(PlacementGroupSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', PlacementGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/placementGroups',
    describeRoute({
      description: 'Inserts a new placement group.',
      operationId: 'dfareporting.placementGroups.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlacementGroupSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', PlacementGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userprofiles/:profileId/placementGroups',
    describeRoute({
      description: 'Updates an existing placement group. This method supports patch semantics.',
      operationId: 'dfareporting.placementGroups.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlacementGroupSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
      }),
    ),
    validator('json', PlacementGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/placementGroups/:id',
    describeRoute({
      description: 'Gets one placement group by ID.',
      operationId: 'dfareporting.placementGroups.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlacementGroupSchema) } },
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
    validator('param', z.object({ profileId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
            'application/json': { schema: resolver(PlacementStrategiesListResponseSchema) },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(PlacementStrategySchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', PlacementStrategySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/placementStrategies',
    describeRoute({
      description: 'Inserts a new placement strategy.',
      operationId: 'dfareporting.placementStrategies.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlacementStrategySchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', PlacementStrategySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userprofiles/:profileId/placementStrategies',
    describeRoute({
      description: 'Updates an existing placement strategy. This method supports patch semantics.',
      operationId: 'dfareporting.placementStrategies.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlacementStrategySchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
      }),
    ),
    validator('json', PlacementStrategySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/placementStrategies/:id',
    describeRoute({
      description: 'Gets one placement strategy by ID.',
      operationId: 'dfareporting.placementStrategies.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlacementStrategySchema) } },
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
    validator('param', z.object({ profileId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
    validator('param', z.object({ profileId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(PlacementsListResponseSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        archived: z.stringbool().exactOptional(),
        campaignIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        compatibilities: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'DISPLAY',
                'DISPLAY_INTERSTITIAL',
                'APP',
                'APP_INTERSTITIAL',
                'IN_STREAM_VIDEO',
                'IN_STREAM_AUDIO',
              ]),
            ),
          )
          .exactOptional(),
        contentCategoryIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        directorySiteIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        groupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxEndDate: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        maxStartDate: z.string().exactOptional(),
        minEndDate: z.string().exactOptional(),
        minStartDate: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
        paymentSource: z
          .enum(['PLACEMENT_AGENCY_PAID', 'PLACEMENT_PUBLISHER_PAID'])
          .exactOptional(),
        placementStrategyIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        pricingTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'PRICING_TYPE_CPM',
                'PRICING_TYPE_CPC',
                'PRICING_TYPE_CPA',
                'PRICING_TYPE_FLAT_RATE_IMPRESSIONS',
                'PRICING_TYPE_FLAT_RATE_CLICKS',
                'PRICING_TYPE_CPM_ACTIVEVIEW',
              ]),
            ),
          )
          .exactOptional(),
        searchString: z.string().exactOptional(),
        siteIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sizeIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(PlacementSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', PlacementSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/placements',
    describeRoute({
      description: 'Inserts a new placement.',
      operationId: 'dfareporting.placements.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlacementSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', PlacementSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userprofiles/:profileId/placements',
    describeRoute({
      description: 'Updates an existing placement. This method supports patch semantics.',
      operationId: 'dfareporting.placements.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlacementSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
      }),
    ),
    validator('json', PlacementSchema),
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
            'application/json': { schema: resolver(PlacementsGenerateTagsResponseSchema) },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        campaignId: z.string().exactOptional(),
        placementIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        tagFormats: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'PLACEMENT_TAG_STANDARD',
                'PLACEMENT_TAG_IFRAME_JAVASCRIPT',
                'PLACEMENT_TAG_IFRAME_ILAYER',
                'PLACEMENT_TAG_INTERNAL_REDIRECT',
                'PLACEMENT_TAG_JAVASCRIPT',
                'PLACEMENT_TAG_INTERSTITIAL_IFRAME_JAVASCRIPT',
                'PLACEMENT_TAG_INTERSTITIAL_INTERNAL_REDIRECT',
                'PLACEMENT_TAG_INTERSTITIAL_JAVASCRIPT',
                'PLACEMENT_TAG_CLICK_COMMANDS',
                'PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH',
                'PLACEMENT_TAG_TRACKING',
                'PLACEMENT_TAG_TRACKING_IFRAME',
                'PLACEMENT_TAG_TRACKING_JAVASCRIPT',
                'PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_3',
                'PLACEMENT_TAG_IFRAME_JAVASCRIPT_LEGACY',
                'PLACEMENT_TAG_JAVASCRIPT_LEGACY',
                'PLACEMENT_TAG_INTERSTITIAL_IFRAME_JAVASCRIPT_LEGACY',
                'PLACEMENT_TAG_INTERSTITIAL_JAVASCRIPT_LEGACY',
                'PLACEMENT_TAG_INSTREAM_VIDEO_PREFETCH_VAST_4',
                'PLACEMENT_TAG_TRACKING_THIRD_PARTY_MEASUREMENT',
              ]),
            ),
          )
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(PlacementSchema) } },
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
    validator('param', z.object({ profileId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(PlatformTypesListResponseSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(PlatformTypeSchema) } },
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
    validator('param', z.object({ profileId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(PostalCodesListResponseSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(PostalCodeSchema) } },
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
    validator('param', z.object({ profileId: z.string(), code: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(ProjectsListResponseSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(ProjectSchema) } },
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
    validator('param', z.object({ profileId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(InventoryItemsListResponseSchema) } },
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
    validator('param', z.object({ profileId: z.string(), projectId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        inPlan: z.stringbool().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        orderId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        siteId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
        type: z
          .enum(['PLANNING_PLACEMENT_TYPE_REGULAR', 'PLANNING_PLACEMENT_TYPE_CREDIT'])
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(InventoryItemSchema) } },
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
    validator('param', z.object({ profileId: z.string(), projectId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(OrderDocumentsListResponseSchema) } },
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
    validator('param', z.object({ profileId: z.string(), projectId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        approved: z.stringbool().exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        orderId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        siteId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(OrderDocumentSchema) } },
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
    validator('param', z.object({ profileId: z.string(), projectId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(OrdersListResponseSchema) } },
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
    validator('param', z.object({ profileId: z.string(), projectId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        siteId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(OrderSchema) } },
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
    validator('param', z.object({ profileId: z.string(), projectId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(RegionsListResponseSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(RemarketingListShareSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', RemarketingListShareSchema),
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
          content: { 'application/json': { schema: resolver(RemarketingListShareSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
      }),
    ),
    validator('json', RemarketingListShareSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/remarketingListShares/:remarketingListId',
    describeRoute({
      description: 'Gets one remarketing list share by remarketing list ID.',
      operationId: 'dfareporting.remarketingListShares.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RemarketingListShareSchema) } },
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
    validator('param', z.object({ profileId: z.string(), remarketingListId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(RemarketingListsListResponseSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        active: z.stringbool().exactOptional(),
        floodlightActivityId: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(RemarketingListSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', RemarketingListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/remarketingLists',
    describeRoute({
      description: 'Inserts a new remarketing list.',
      operationId: 'dfareporting.remarketingLists.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RemarketingListSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', RemarketingListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userprofiles/:profileId/remarketingLists',
    describeRoute({
      description: 'Updates an existing remarketing list. This method supports patch semantics.',
      operationId: 'dfareporting.remarketingLists.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RemarketingListSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
      }),
    ),
    validator('json', RemarketingListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/remarketingLists/:id',
    describeRoute({
      description: 'Gets one remarketing list by ID.',
      operationId: 'dfareporting.remarketingLists.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RemarketingListSchema) } },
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
    validator('param', z.object({ profileId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(ReportListSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        scope: z.enum(['ALL', 'MINE']).exactOptional(),
        sortField: z.enum(['ID', 'LAST_MODIFIED_TIME', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(ReportSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', ReportSchema),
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
          content: { 'application/json': { schema: resolver(CompatibleFieldsSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', ReportSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/reports/:reportId',
    describeRoute({
      description: 'Retrieves a report by its ID.',
      operationId: 'dfareporting.reports.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ReportSchema) } },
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
    validator('param', z.object({ profileId: z.string(), reportId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(ReportSchema) } },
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
    validator('param', z.object({ profileId: z.string(), reportId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', ReportSchema),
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
    validator('param', z.object({ profileId: z.string(), reportId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(ReportSchema) } },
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
    validator('param', z.object({ profileId: z.string(), reportId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', ReportSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/reports/:reportId/files',
    describeRoute({
      description: 'Lists files for a report.',
      operationId: 'dfareporting.reports.files.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FileListSchema) } },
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
    validator('param', z.object({ profileId: z.string(), reportId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        sortField: z.enum(['ID', 'LAST_MODIFIED_TIME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(FileSchema) } },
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
      z.object({ profileId: z.string(), reportId: z.string(), fileId: z.string() }),
    ),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(FileSchema) } },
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
    validator('param', z.object({ profileId: z.string(), reportId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        synchronous: z.stringbool().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(SitesListResponseSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        acceptsInStreamVideoPlacements: z.stringbool().exactOptional(),
        acceptsInterstitialPlacements: z.stringbool().exactOptional(),
        acceptsPublisherPaidPlacements: z.stringbool().exactOptional(),
        adWordsSite: z.stringbool().exactOptional(),
        approved: z.stringbool().exactOptional(),
        campaignIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        directorySiteIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
        subaccountId: z.string().exactOptional(),
        unmappedSite: z.stringbool().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(SiteSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', SiteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/sites',
    describeRoute({
      description: 'Inserts a new site.',
      operationId: 'dfareporting.sites.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SiteSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', SiteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userprofiles/:profileId/sites',
    describeRoute({
      description: 'Updates an existing site. This method supports patch semantics.',
      operationId: 'dfareporting.sites.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SiteSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
      }),
    ),
    validator('json', SiteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/sites/:id',
    describeRoute({
      description: 'Gets one site by ID.',
      operationId: 'dfareporting.sites.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SiteSchema) } },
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
    validator('param', z.object({ profileId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(SizesListResponseSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(32767),
          )
          .exactOptional(),
        iabStandard: z.stringbool().exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(32767),
          )
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(SizeSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', SizeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/sizes/:id',
    describeRoute({
      description: 'Gets one size by ID.',
      operationId: 'dfareporting.sizes.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SizeSchema) } },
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
    validator('param', z.object({ profileId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(SubaccountsListResponseSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(SubaccountSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', SubaccountSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/subaccounts',
    describeRoute({
      description: 'Inserts a new subaccount.',
      operationId: 'dfareporting.subaccounts.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SubaccountSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', SubaccountSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userprofiles/:profileId/subaccounts',
    describeRoute({
      description: 'Updates an existing subaccount. This method supports patch semantics.',
      operationId: 'dfareporting.subaccounts.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SubaccountSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
      }),
    ),
    validator('json', SubaccountSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/subaccounts/:id',
    describeRoute({
      description: 'Gets one subaccount by ID.',
      operationId: 'dfareporting.subaccounts.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SubaccountSchema) } },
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
    validator('param', z.object({ profileId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
            'application/json': { schema: resolver(TargetableRemarketingListsListResponseSchema) },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string(),
        active: z.stringbool().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(TargetableRemarketingListSchema) } },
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
    validator('param', z.object({ profileId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
            'application/json': { schema: resolver(TargetingTemplatesListResponseSchema) },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        advertiserId: z.string().exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(TargetingTemplateSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', TargetingTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/targetingTemplates',
    describeRoute({
      description: 'Inserts a new targeting template.',
      operationId: 'dfareporting.targetingTemplates.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TargetingTemplateSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', TargetingTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userprofiles/:profileId/targetingTemplates',
    describeRoute({
      description: 'Updates an existing targeting template. This method supports patch semantics.',
      operationId: 'dfareporting.targetingTemplates.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TargetingTemplateSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
      }),
    ),
    validator('json', TargetingTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/targetingTemplates/:id',
    describeRoute({
      description: 'Gets one targeting template by ID.',
      operationId: 'dfareporting.targetingTemplates.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TargetingTemplateSchema) } },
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
    validator('param', z.object({ profileId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
            'application/json': { schema: resolver(UserRolePermissionGroupsListResponseSchema) },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(UserRolePermissionGroupSchema) } },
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
    validator('param', z.object({ profileId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
            'application/json': { schema: resolver(UserRolePermissionsListResponseSchema) },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        ids: z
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
    '/userprofiles/:profileId/userRolePermissions/:id',
    describeRoute({
      description: 'Gets one user role permission by ID.',
      operationId: 'dfareporting.userRolePermissions.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserRolePermissionSchema) } },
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
    validator('param', z.object({ profileId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(UserRolesListResponseSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountUserRoleOnly: z.stringbool().exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        sortField: z.enum(['ID', 'NAME']).exactOptional(),
        sortOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
        subaccountId: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(UserRoleSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', UserRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userprofiles/:profileId/userRoles',
    describeRoute({
      description: 'Inserts a new user role.',
      operationId: 'dfareporting.userRoles.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserRoleSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', UserRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userprofiles/:profileId/userRoles',
    describeRoute({
      description: 'Updates an existing user role. This method supports patch semantics.',
      operationId: 'dfareporting.userRoles.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserRoleSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
      }),
    ),
    validator('json', UserRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userprofiles/:profileId/userRoles/:id',
    describeRoute({
      description: 'Gets one user role by ID.',
      operationId: 'dfareporting.userRoles.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserRoleSchema) } },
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
    validator('param', z.object({ profileId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
    validator('param', z.object({ profileId: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(VideoFormatsListResponseSchema) } },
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
    validator('param', z.object({ profileId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(VideoFormatSchema) } },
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
      z.object({
        profileId: z.string(),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
