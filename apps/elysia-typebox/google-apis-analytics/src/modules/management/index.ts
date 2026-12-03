import { Elysia, t } from 'elysia'
import {
  AccountSchema,
  AccountRefSchema,
  AccountSummariesSchema,
  AccountSummarySchema,
  AccountsSchema,
  AdWordsAccountSchema,
  AnalyticsDataimportDeleteUploadDataRequestSchema,
  CustomDataSourceSchema,
  CustomDataSourcesSchema,
  CustomDimensionSchema,
  CustomDimensionsSchema,
  CustomMetricSchema,
  CustomMetricsSchema,
  EntityAdWordsLinkSchema,
  EntityAdWordsLinksSchema,
  EntityUserLinkSchema,
  EntityUserLinksSchema,
  ExperimentSchema,
  ExperimentsSchema,
  FilterSchema,
  FilterExpressionSchema,
  FilterRefSchema,
  FiltersSchema,
  GoalSchema,
  GoalsSchema,
  HashClientIdRequestSchema,
  HashClientIdResponseSchema,
  IncludeConditionsSchema,
  LinkedForeignAccountSchema,
  ProfileSchema,
  ProfileFilterLinkSchema,
  ProfileFilterLinksSchema,
  ProfileRefSchema,
  ProfileSummarySchema,
  ProfilesSchema,
  RemarketingAudienceSchema,
  RemarketingAudiencesSchema,
  SegmentSchema,
  SegmentsSchema,
  UnsampledReportSchema,
  UnsampledReportsSchema,
  UploadSchema,
  UploadsSchema,
  UserRefSchema,
  WebPropertyRefSchema,
  WebPropertySummarySchema,
  WebpropertiesSchema,
  WebpropertySchema,
} from '../../components/schemas'
import { ManagementModel } from './model'

export const management = new Elysia()
  .model({
    Account: AccountSchema,
    AccountRef: AccountRefSchema,
    AccountSummaries: AccountSummariesSchema,
    AccountSummary: AccountSummarySchema,
    Accounts: AccountsSchema,
    AdWordsAccount: AdWordsAccountSchema,
    AnalyticsDataimportDeleteUploadDataRequest: AnalyticsDataimportDeleteUploadDataRequestSchema,
    CustomDataSource: CustomDataSourceSchema,
    CustomDataSources: CustomDataSourcesSchema,
    CustomDimension: CustomDimensionSchema,
    CustomDimensions: CustomDimensionsSchema,
    CustomMetric: CustomMetricSchema,
    CustomMetrics: CustomMetricsSchema,
    EntityAdWordsLink: EntityAdWordsLinkSchema,
    EntityAdWordsLinks: EntityAdWordsLinksSchema,
    EntityUserLink: EntityUserLinkSchema,
    EntityUserLinks: EntityUserLinksSchema,
    Experiment: ExperimentSchema,
    Experiments: ExperimentsSchema,
    Filter: FilterSchema,
    FilterExpression: FilterExpressionSchema,
    FilterRef: FilterRefSchema,
    Filters: FiltersSchema,
    Goal: GoalSchema,
    Goals: GoalsSchema,
    HashClientIdRequest: HashClientIdRequestSchema,
    HashClientIdResponse: HashClientIdResponseSchema,
    IncludeConditions: IncludeConditionsSchema,
    LinkedForeignAccount: LinkedForeignAccountSchema,
    Profile: ProfileSchema,
    ProfileFilterLink: ProfileFilterLinkSchema,
    ProfileFilterLinks: ProfileFilterLinksSchema,
    ProfileRef: ProfileRefSchema,
    ProfileSummary: ProfileSummarySchema,
    Profiles: ProfilesSchema,
    RemarketingAudience: RemarketingAudienceSchema,
    RemarketingAudiences: RemarketingAudiencesSchema,
    Segment: SegmentSchema,
    Segments: SegmentsSchema,
    UnsampledReport: UnsampledReportSchema,
    UnsampledReports: UnsampledReportsSchema,
    Upload: UploadSchema,
    Uploads: UploadsSchema,
    UserRef: UserRefSchema,
    WebPropertyRef: WebPropertyRefSchema,
    WebPropertySummary: WebPropertySummarySchema,
    Webproperties: WebpropertiesSchema,
    Webproperty: WebpropertySchema,
  })
  .get('/management/accountSummaries', ({ query }) => { throw new Error('Not implemented') }, {
    query: ManagementModel.analyticsManagementAccountSummariesListQuery,
    response: { 200: 'AccountSummaries' },
    detail: {
      tags: ['management'],
      description:
        'Lists account summaries (lightweight tree comprised of accounts/properties/profiles) to which the user has access.',
      operationId: 'analytics.management.accountSummaries.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
    },
  })
  .get('/management/accounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ManagementModel.analyticsManagementAccountsListQuery,
    response: { 200: 'Accounts' },
    detail: {
      tags: ['management'],
      description: 'Lists all accounts to which the user has access.',
      operationId: 'analytics.management.accounts.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
    },
  })
  .get('/management/accounts/:accountId/entityUserLinks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ManagementModel.analyticsManagementAccountUserLinksListParams,
    query: ManagementModel.analyticsManagementAccountUserLinksListQuery,
    response: { 200: 'EntityUserLinks' },
    detail: {
      tags: ['management'],
      description: 'Lists account-user links for a given account.',
      operationId: 'analytics.management.accountUserLinks.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.manage.users'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.manage.users'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.manage.users.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.manage.users.readonly'],
        },
      ],
    },
  })
  .post('/management/accounts/:accountId/entityUserLinks', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ManagementModel.analyticsManagementAccountUserLinksInsertParams,
    query: ManagementModel.analyticsManagementAccountUserLinksInsertQuery,
    body: 'EntityUserLink',
    response: { 200: 'EntityUserLink' },
    detail: {
      tags: ['management'],
      description: 'Adds a new user to the given account.',
      operationId: 'analytics.management.accountUserLinks.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.manage.users'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.manage.users'],
        },
      ],
    },
  })
  .put('/management/accounts/:accountId/entityUserLinks/:linkId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ManagementModel.analyticsManagementAccountUserLinksUpdateParams,
    query: ManagementModel.analyticsManagementAccountUserLinksUpdateQuery,
    body: 'EntityUserLink',
    response: { 200: 'EntityUserLink' },
    detail: {
      tags: ['management'],
      description: 'Updates permissions for an existing user on the given account.',
      operationId: 'analytics.management.accountUserLinks.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.manage.users'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.manage.users'],
        },
      ],
    },
  })
  .delete('/management/accounts/:accountId/entityUserLinks/:linkId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ManagementModel.analyticsManagementAccountUserLinksDeleteParams,
    query: ManagementModel.analyticsManagementAccountUserLinksDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['management'],
      description: 'Removes a user from the given account.',
      operationId: 'analytics.management.accountUserLinks.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.manage.users'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.manage.users'],
        },
      ],
    },
  })
  .get('/management/accounts/:accountId/filters', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ManagementModel.analyticsManagementFiltersListParams,
    query: ManagementModel.analyticsManagementFiltersListQuery,
    response: { 200: 'Filters' },
    detail: {
      tags: ['management'],
      description: 'Lists all filters for an account',
      operationId: 'analytics.management.filters.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
    },
  })
  .post('/management/accounts/:accountId/filters', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ManagementModel.analyticsManagementFiltersInsertParams,
    query: ManagementModel.analyticsManagementFiltersInsertQuery,
    body: 'Filter',
    response: { 200: 'Filter' },
    detail: {
      tags: ['management'],
      description: 'Create a new filter.',
      operationId: 'analytics.management.filters.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
    },
  })
  .get('/management/accounts/:accountId/filters/:filterId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ManagementModel.analyticsManagementFiltersGetParams,
    query: ManagementModel.analyticsManagementFiltersGetQuery,
    response: { 200: 'Filter' },
    detail: {
      tags: ['management'],
      description: 'Returns filters to which the user has access.',
      operationId: 'analytics.management.filters.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
    },
  })
  .put('/management/accounts/:accountId/filters/:filterId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ManagementModel.analyticsManagementFiltersUpdateParams,
    query: ManagementModel.analyticsManagementFiltersUpdateQuery,
    body: 'Filter',
    response: { 200: 'Filter' },
    detail: {
      tags: ['management'],
      description: 'Updates an existing filter.',
      operationId: 'analytics.management.filters.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
    },
  })
  .delete('/management/accounts/:accountId/filters/:filterId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ManagementModel.analyticsManagementFiltersDeleteParams,
    query: ManagementModel.analyticsManagementFiltersDeleteQuery,
    response: { 200: 'Filter' },
    detail: {
      tags: ['management'],
      description: 'Delete a filter.',
      operationId: 'analytics.management.filters.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
    },
  })
  .patch('/management/accounts/:accountId/filters/:filterId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ManagementModel.analyticsManagementFiltersPatchParams,
    query: ManagementModel.analyticsManagementFiltersPatchQuery,
    body: 'Filter',
    response: { 200: 'Filter' },
    detail: {
      tags: ['management'],
      description: 'Updates an existing filter. This method supports patch semantics.',
      operationId: 'analytics.management.filters.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
    },
  })
  .get('/management/accounts/:accountId/webproperties', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ManagementModel.analyticsManagementWebpropertiesListParams,
    query: ManagementModel.analyticsManagementWebpropertiesListQuery,
    response: { 200: 'Webproperties' },
    detail: {
      tags: ['management'],
      description: 'Lists web properties to which the user has access.',
      operationId: 'analytics.management.webproperties.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
    },
  })
  .post('/management/accounts/:accountId/webproperties', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ManagementModel.analyticsManagementWebpropertiesInsertParams,
    query: ManagementModel.analyticsManagementWebpropertiesInsertQuery,
    body: 'Webproperty',
    response: { 200: 'Webproperty' },
    detail: {
      tags: ['management'],
      description:
        'Create a new property if the account has fewer than 20 properties. Web properties are visible in the Google Analytics interface only if they have at least one profile.',
      operationId: 'analytics.management.webproperties.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
      ],
    },
  })
  .get('/management/accounts/:accountId/webproperties/:webPropertyId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ManagementModel.analyticsManagementWebpropertiesGetParams,
    query: ManagementModel.analyticsManagementWebpropertiesGetQuery,
    response: { 200: 'Webproperty' },
    detail: {
      tags: ['management'],
      description: 'Gets a web property to which the user has access.',
      operationId: 'analytics.management.webproperties.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
    },
  })
  .put(
    '/management/accounts/:accountId/webproperties/:webPropertyId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementWebpropertiesUpdateParams,
      query: ManagementModel.analyticsManagementWebpropertiesUpdateQuery,
      body: 'Webproperty',
      response: { 200: 'Webproperty' },
      detail: {
        tags: ['management'],
        description: 'Updates an existing web property.',
        operationId: 'analytics.management.webproperties.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
        ],
      },
    },
  )
  .patch(
    '/management/accounts/:accountId/webproperties/:webPropertyId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementWebpropertiesPatchParams,
      query: ManagementModel.analyticsManagementWebpropertiesPatchQuery,
      body: 'Webproperty',
      response: { 200: 'Webproperty' },
      detail: {
        tags: ['management'],
        description: 'Updates an existing web property. This method supports patch semantics.',
        operationId: 'analytics.management.webproperties.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
        ],
      },
    },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/customDataSources',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementCustomDataSourcesListParams,
      query: ManagementModel.analyticsManagementCustomDataSourcesListQuery,
      response: { 200: 'CustomDataSources' },
      detail: {
        tags: ['management'],
        description: 'List custom data sources to which the user has access.',
        operationId: 'analytics.management.customDataSources.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/management/accounts/:accountId/webproperties/:webPropertyId/customDataSources/:customDataSourceId/deleteUploadData',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementUploadsDeleteUploadDataParams,
      query: ManagementModel.analyticsManagementUploadsDeleteUploadDataQuery,
      body: 'AnalyticsDataimportDeleteUploadDataRequest',
      response: { 200: t.Void() },
      detail: {
        tags: ['management'],
        description: 'Delete data associated with a previous upload.',
        operationId: 'analytics.management.uploads.deleteUploadData',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
        ],
      },
    },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/customDataSources/:customDataSourceId/uploads',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementUploadsListParams,
      query: ManagementModel.analyticsManagementUploadsListQuery,
      response: { 200: 'Uploads' },
      detail: {
        tags: ['management'],
        description: 'List uploads to which the user has access.',
        operationId: 'analytics.management.uploads.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/management/accounts/:accountId/webproperties/:webPropertyId/customDataSources/:customDataSourceId/uploads',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementUploadsUploadDataParams,
      query: ManagementModel.analyticsManagementUploadsUploadDataQuery,
      response: { 200: 'Upload' },
      detail: {
        tags: ['management'],
        description: 'Upload data for a custom data source.',
        operationId: 'analytics.management.uploads.uploadData',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
        ],
      },
    },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/customDataSources/:customDataSourceId/uploads/:uploadId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementUploadsGetParams,
      query: ManagementModel.analyticsManagementUploadsGetQuery,
      response: { 200: 'Upload' },
      detail: {
        tags: ['management'],
        description: 'List uploads to which the user has access.',
        operationId: 'analytics.management.uploads.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
          },
        ],
      },
    },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/customDimensions',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementCustomDimensionsListParams,
      query: ManagementModel.analyticsManagementCustomDimensionsListQuery,
      response: { 200: 'CustomDimensions' },
      detail: {
        tags: ['management'],
        description: 'Lists custom dimensions to which the user has access.',
        operationId: 'analytics.management.customDimensions.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/management/accounts/:accountId/webproperties/:webPropertyId/customDimensions',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementCustomDimensionsInsertParams,
      query: ManagementModel.analyticsManagementCustomDimensionsInsertQuery,
      body: 'CustomDimension',
      response: { 200: 'CustomDimension' },
      detail: {
        tags: ['management'],
        description: 'Create a new custom dimension.',
        operationId: 'analytics.management.customDimensions.insert',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
        ],
      },
    },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/customDimensions/:customDimensionId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementCustomDimensionsGetParams,
      query: ManagementModel.analyticsManagementCustomDimensionsGetQuery,
      response: { 200: 'CustomDimension' },
      detail: {
        tags: ['management'],
        description: 'Get a custom dimension to which the user has access.',
        operationId: 'analytics.management.customDimensions.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
          },
        ],
      },
    },
  )
  .put(
    '/management/accounts/:accountId/webproperties/:webPropertyId/customDimensions/:customDimensionId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementCustomDimensionsUpdateParams,
      query: ManagementModel.analyticsManagementCustomDimensionsUpdateQuery,
      body: 'CustomDimension',
      response: { 200: 'CustomDimension' },
      detail: {
        tags: ['management'],
        description: 'Updates an existing custom dimension.',
        operationId: 'analytics.management.customDimensions.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
        ],
      },
    },
  )
  .patch(
    '/management/accounts/:accountId/webproperties/:webPropertyId/customDimensions/:customDimensionId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementCustomDimensionsPatchParams,
      query: ManagementModel.analyticsManagementCustomDimensionsPatchQuery,
      body: 'CustomDimension',
      response: { 200: 'CustomDimension' },
      detail: {
        tags: ['management'],
        description: 'Updates an existing custom dimension. This method supports patch semantics.',
        operationId: 'analytics.management.customDimensions.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
        ],
      },
    },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/customMetrics',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementCustomMetricsListParams,
      query: ManagementModel.analyticsManagementCustomMetricsListQuery,
      response: { 200: 'CustomMetrics' },
      detail: {
        tags: ['management'],
        description: 'Lists custom metrics to which the user has access.',
        operationId: 'analytics.management.customMetrics.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/management/accounts/:accountId/webproperties/:webPropertyId/customMetrics',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementCustomMetricsInsertParams,
      query: ManagementModel.analyticsManagementCustomMetricsInsertQuery,
      body: 'CustomMetric',
      response: { 200: 'CustomMetric' },
      detail: {
        tags: ['management'],
        description: 'Create a new custom metric.',
        operationId: 'analytics.management.customMetrics.insert',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
        ],
      },
    },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/customMetrics/:customMetricId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementCustomMetricsGetParams,
      query: ManagementModel.analyticsManagementCustomMetricsGetQuery,
      response: { 200: 'CustomMetric' },
      detail: {
        tags: ['management'],
        description: 'Get a custom metric to which the user has access.',
        operationId: 'analytics.management.customMetrics.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
          },
        ],
      },
    },
  )
  .put(
    '/management/accounts/:accountId/webproperties/:webPropertyId/customMetrics/:customMetricId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementCustomMetricsUpdateParams,
      query: ManagementModel.analyticsManagementCustomMetricsUpdateQuery,
      body: 'CustomMetric',
      response: { 200: 'CustomMetric' },
      detail: {
        tags: ['management'],
        description: 'Updates an existing custom metric.',
        operationId: 'analytics.management.customMetrics.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
        ],
      },
    },
  )
  .patch(
    '/management/accounts/:accountId/webproperties/:webPropertyId/customMetrics/:customMetricId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementCustomMetricsPatchParams,
      query: ManagementModel.analyticsManagementCustomMetricsPatchQuery,
      body: 'CustomMetric',
      response: { 200: 'CustomMetric' },
      detail: {
        tags: ['management'],
        description: 'Updates an existing custom metric. This method supports patch semantics.',
        operationId: 'analytics.management.customMetrics.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
        ],
      },
    },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/entityAdWordsLinks',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementWebPropertyAdWordsLinksListParams,
      query: ManagementModel.analyticsManagementWebPropertyAdWordsLinksListQuery,
      response: { 200: 'EntityAdWordsLinks' },
      detail: {
        tags: ['management'],
        description: 'Lists webProperty-Google Ads links for a given web property.',
        operationId: 'analytics.management.webPropertyAdWordsLinks.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/management/accounts/:accountId/webproperties/:webPropertyId/entityAdWordsLinks',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementWebPropertyAdWordsLinksInsertParams,
      query: ManagementModel.analyticsManagementWebPropertyAdWordsLinksInsertQuery,
      body: 'EntityAdWordsLink',
      response: { 200: 'EntityAdWordsLink' },
      detail: {
        tags: ['management'],
        description: 'Creates a webProperty-Google Ads link.',
        operationId: 'analytics.management.webPropertyAdWordsLinks.insert',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
        ],
      },
    },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/entityAdWordsLinks/:webPropertyAdWordsLinkId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementWebPropertyAdWordsLinksGetParams,
      query: ManagementModel.analyticsManagementWebPropertyAdWordsLinksGetQuery,
      response: { 200: 'EntityAdWordsLink' },
      detail: {
        tags: ['management'],
        description: 'Returns a web property-Google Ads link to which the user has access.',
        operationId: 'analytics.management.webPropertyAdWordsLinks.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
          },
        ],
      },
    },
  )
  .put(
    '/management/accounts/:accountId/webproperties/:webPropertyId/entityAdWordsLinks/:webPropertyAdWordsLinkId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementWebPropertyAdWordsLinksUpdateParams,
      query: ManagementModel.analyticsManagementWebPropertyAdWordsLinksUpdateQuery,
      body: 'EntityAdWordsLink',
      response: { 200: 'EntityAdWordsLink' },
      detail: {
        tags: ['management'],
        description: 'Updates an existing webProperty-Google Ads link.',
        operationId: 'analytics.management.webPropertyAdWordsLinks.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
        ],
      },
    },
  )
  .delete(
    '/management/accounts/:accountId/webproperties/:webPropertyId/entityAdWordsLinks/:webPropertyAdWordsLinkId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementWebPropertyAdWordsLinksDeleteParams,
      query: ManagementModel.analyticsManagementWebPropertyAdWordsLinksDeleteQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['management'],
        description: 'Deletes a web property-Google Ads link.',
        operationId: 'analytics.management.webPropertyAdWordsLinks.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
        ],
      },
    },
  )
  .patch(
    '/management/accounts/:accountId/webproperties/:webPropertyId/entityAdWordsLinks/:webPropertyAdWordsLinkId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementWebPropertyAdWordsLinksPatchParams,
      query: ManagementModel.analyticsManagementWebPropertyAdWordsLinksPatchQuery,
      body: 'EntityAdWordsLink',
      response: { 200: 'EntityAdWordsLink' },
      detail: {
        tags: ['management'],
        description:
          'Updates an existing webProperty-Google Ads link. This method supports patch semantics.',
        operationId: 'analytics.management.webPropertyAdWordsLinks.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
        ],
      },
    },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/entityUserLinks',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementWebpropertyUserLinksListParams,
      query: ManagementModel.analyticsManagementWebpropertyUserLinksListQuery,
      response: { 200: 'EntityUserLinks' },
      detail: {
        tags: ['management'],
        description: 'Lists webProperty-user links for a given web property.',
        operationId: 'analytics.management.webpropertyUserLinks.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.manage.users'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.manage.users'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.manage.users.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.manage.users.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/management/accounts/:accountId/webproperties/:webPropertyId/entityUserLinks',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementWebpropertyUserLinksInsertParams,
      query: ManagementModel.analyticsManagementWebpropertyUserLinksInsertQuery,
      body: 'EntityUserLink',
      response: { 200: 'EntityUserLink' },
      detail: {
        tags: ['management'],
        description: 'Adds a new user to the given web property.',
        operationId: 'analytics.management.webpropertyUserLinks.insert',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.manage.users'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.manage.users'],
          },
        ],
      },
    },
  )
  .put(
    '/management/accounts/:accountId/webproperties/:webPropertyId/entityUserLinks/:linkId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementWebpropertyUserLinksUpdateParams,
      query: ManagementModel.analyticsManagementWebpropertyUserLinksUpdateQuery,
      body: 'EntityUserLink',
      response: { 200: 'EntityUserLink' },
      detail: {
        tags: ['management'],
        description: 'Updates permissions for an existing user on the given web property.',
        operationId: 'analytics.management.webpropertyUserLinks.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.manage.users'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.manage.users'],
          },
        ],
      },
    },
  )
  .delete(
    '/management/accounts/:accountId/webproperties/:webPropertyId/entityUserLinks/:linkId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementWebpropertyUserLinksDeleteParams,
      query: ManagementModel.analyticsManagementWebpropertyUserLinksDeleteQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['management'],
        description: 'Removes a user from the given web property.',
        operationId: 'analytics.management.webpropertyUserLinks.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.manage.users'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.manage.users'],
          },
        ],
      },
    },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementProfilesListParams,
      query: ManagementModel.analyticsManagementProfilesListQuery,
      response: { 200: 'Profiles' },
      detail: {
        tags: ['management'],
        description: 'Lists views (profiles) to which the user has access.',
        operationId: 'analytics.management.profiles.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementProfilesInsertParams,
      query: ManagementModel.analyticsManagementProfilesInsertQuery,
      body: 'Profile',
      response: { 200: 'Profile' },
      detail: {
        tags: ['management'],
        description: 'Create a new view (profile).',
        operationId: 'analytics.management.profiles.insert',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
        ],
      },
    },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementProfilesGetParams,
      query: ManagementModel.analyticsManagementProfilesGetQuery,
      response: { 200: 'Profile' },
      detail: {
        tags: ['management'],
        description: 'Gets a view (profile) to which the user has access.',
        operationId: 'analytics.management.profiles.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
          },
        ],
      },
    },
  )
  .put(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementProfilesUpdateParams,
      query: ManagementModel.analyticsManagementProfilesUpdateQuery,
      body: 'Profile',
      response: { 200: 'Profile' },
      detail: {
        tags: ['management'],
        description: 'Updates an existing view (profile).',
        operationId: 'analytics.management.profiles.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
        ],
      },
    },
  )
  .delete(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementProfilesDeleteParams,
      query: ManagementModel.analyticsManagementProfilesDeleteQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['management'],
        description: 'Deletes a view (profile).',
        operationId: 'analytics.management.profiles.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
        ],
      },
    },
  )
  .patch(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementProfilesPatchParams,
      query: ManagementModel.analyticsManagementProfilesPatchQuery,
      body: 'Profile',
      response: { 200: 'Profile' },
      detail: {
        tags: ['management'],
        description: 'Updates an existing view (profile). This method supports patch semantics.',
        operationId: 'analytics.management.profiles.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
        ],
      },
    },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/entityUserLinks',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementProfileUserLinksListParams,
      query: ManagementModel.analyticsManagementProfileUserLinksListQuery,
      response: { 200: 'EntityUserLinks' },
      detail: {
        tags: ['management'],
        description: 'Lists profile-user links for a given view (profile).',
        operationId: 'analytics.management.profileUserLinks.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.manage.users'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.manage.users'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.manage.users.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.manage.users.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/entityUserLinks',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementProfileUserLinksInsertParams,
      query: ManagementModel.analyticsManagementProfileUserLinksInsertQuery,
      body: 'EntityUserLink',
      response: { 200: 'EntityUserLink' },
      detail: {
        tags: ['management'],
        description: 'Adds a new user to the given view (profile).',
        operationId: 'analytics.management.profileUserLinks.insert',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.manage.users'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.manage.users'],
          },
        ],
      },
    },
  )
  .put(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/entityUserLinks/:linkId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementProfileUserLinksUpdateParams,
      query: ManagementModel.analyticsManagementProfileUserLinksUpdateQuery,
      body: 'EntityUserLink',
      response: { 200: 'EntityUserLink' },
      detail: {
        tags: ['management'],
        description: 'Updates permissions for an existing user on the given view (profile).',
        operationId: 'analytics.management.profileUserLinks.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.manage.users'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.manage.users'],
          },
        ],
      },
    },
  )
  .delete(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/entityUserLinks/:linkId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementProfileUserLinksDeleteParams,
      query: ManagementModel.analyticsManagementProfileUserLinksDeleteQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['management'],
        description: 'Removes a user from the given view (profile).',
        operationId: 'analytics.management.profileUserLinks.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.manage.users'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.manage.users'],
          },
        ],
      },
    },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/experiments',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementExperimentsListParams,
      query: ManagementModel.analyticsManagementExperimentsListQuery,
      response: { 200: 'Experiments' },
      detail: {
        tags: ['management'],
        description: 'Lists experiments to which the user has access.',
        operationId: 'analytics.management.experiments.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/experiments',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementExperimentsInsertParams,
      query: ManagementModel.analyticsManagementExperimentsInsertQuery,
      body: 'Experiment',
      response: { 200: 'Experiment' },
      detail: {
        tags: ['management'],
        description: 'Create a new experiment.',
        operationId: 'analytics.management.experiments.insert',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
        ],
      },
    },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/experiments/:experimentId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementExperimentsGetParams,
      query: ManagementModel.analyticsManagementExperimentsGetQuery,
      response: { 200: 'Experiment' },
      detail: {
        tags: ['management'],
        description: 'Returns an experiment to which the user has access.',
        operationId: 'analytics.management.experiments.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
          },
        ],
      },
    },
  )
  .put(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/experiments/:experimentId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementExperimentsUpdateParams,
      query: ManagementModel.analyticsManagementExperimentsUpdateQuery,
      body: 'Experiment',
      response: { 200: 'Experiment' },
      detail: {
        tags: ['management'],
        description: 'Update an existing experiment.',
        operationId: 'analytics.management.experiments.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
        ],
      },
    },
  )
  .delete(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/experiments/:experimentId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementExperimentsDeleteParams,
      query: ManagementModel.analyticsManagementExperimentsDeleteQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['management'],
        description: 'Delete an experiment.',
        operationId: 'analytics.management.experiments.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
        ],
      },
    },
  )
  .patch(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/experiments/:experimentId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementExperimentsPatchParams,
      query: ManagementModel.analyticsManagementExperimentsPatchQuery,
      body: 'Experiment',
      response: { 200: 'Experiment' },
      detail: {
        tags: ['management'],
        description: 'Update an existing experiment. This method supports patch semantics.',
        operationId: 'analytics.management.experiments.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
        ],
      },
    },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/goals',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementGoalsListParams,
      query: ManagementModel.analyticsManagementGoalsListQuery,
      response: { 200: 'Goals' },
      detail: {
        tags: ['management'],
        description: 'Lists goals to which the user has access.',
        operationId: 'analytics.management.goals.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/goals',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementGoalsInsertParams,
      query: ManagementModel.analyticsManagementGoalsInsertQuery,
      body: 'Goal',
      response: { 200: 'Goal' },
      detail: {
        tags: ['management'],
        description: 'Create a new goal.',
        operationId: 'analytics.management.goals.insert',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
        ],
      },
    },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/goals/:goalId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementGoalsGetParams,
      query: ManagementModel.analyticsManagementGoalsGetQuery,
      response: { 200: 'Goal' },
      detail: {
        tags: ['management'],
        description: 'Gets a goal to which the user has access.',
        operationId: 'analytics.management.goals.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
          },
        ],
      },
    },
  )
  .put(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/goals/:goalId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementGoalsUpdateParams,
      query: ManagementModel.analyticsManagementGoalsUpdateQuery,
      body: 'Goal',
      response: { 200: 'Goal' },
      detail: {
        tags: ['management'],
        description: 'Updates an existing goal.',
        operationId: 'analytics.management.goals.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
        ],
      },
    },
  )
  .patch(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/goals/:goalId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementGoalsPatchParams,
      query: ManagementModel.analyticsManagementGoalsPatchQuery,
      body: 'Goal',
      response: { 200: 'Goal' },
      detail: {
        tags: ['management'],
        description: 'Updates an existing goal. This method supports patch semantics.',
        operationId: 'analytics.management.goals.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
        ],
      },
    },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/profileFilterLinks',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementProfileFilterLinksListParams,
      query: ManagementModel.analyticsManagementProfileFilterLinksListQuery,
      response: { 200: 'ProfileFilterLinks' },
      detail: {
        tags: ['management'],
        description: 'Lists all profile filter links for a profile.',
        operationId: 'analytics.management.profileFilterLinks.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/profileFilterLinks',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementProfileFilterLinksInsertParams,
      query: ManagementModel.analyticsManagementProfileFilterLinksInsertQuery,
      body: 'ProfileFilterLink',
      response: { 200: 'ProfileFilterLink' },
      detail: {
        tags: ['management'],
        description: 'Create a new profile filter link.',
        operationId: 'analytics.management.profileFilterLinks.insert',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
        ],
      },
    },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/profileFilterLinks/:linkId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementProfileFilterLinksGetParams,
      query: ManagementModel.analyticsManagementProfileFilterLinksGetQuery,
      response: { 200: 'ProfileFilterLink' },
      detail: {
        tags: ['management'],
        description: 'Returns a single profile filter link.',
        operationId: 'analytics.management.profileFilterLinks.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
          },
        ],
      },
    },
  )
  .put(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/profileFilterLinks/:linkId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementProfileFilterLinksUpdateParams,
      query: ManagementModel.analyticsManagementProfileFilterLinksUpdateQuery,
      body: 'ProfileFilterLink',
      response: { 200: 'ProfileFilterLink' },
      detail: {
        tags: ['management'],
        description: 'Update an existing profile filter link.',
        operationId: 'analytics.management.profileFilterLinks.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
        ],
      },
    },
  )
  .delete(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/profileFilterLinks/:linkId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementProfileFilterLinksDeleteParams,
      query: ManagementModel.analyticsManagementProfileFilterLinksDeleteQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['management'],
        description: 'Delete a profile filter link.',
        operationId: 'analytics.management.profileFilterLinks.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
        ],
      },
    },
  )
  .patch(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/profileFilterLinks/:linkId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementProfileFilterLinksPatchParams,
      query: ManagementModel.analyticsManagementProfileFilterLinksPatchQuery,
      body: 'ProfileFilterLink',
      response: { 200: 'ProfileFilterLink' },
      detail: {
        tags: ['management'],
        description:
          'Update an existing profile filter link. This method supports patch semantics.',
        operationId: 'analytics.management.profileFilterLinks.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
        ],
      },
    },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/unsampledReports',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementUnsampledReportsListParams,
      query: ManagementModel.analyticsManagementUnsampledReportsListQuery,
      response: { 200: 'UnsampledReports' },
      detail: {
        tags: ['management'],
        description: 'Lists unsampled reports to which the user has access.',
        operationId: 'analytics.management.unsampledReports.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/unsampledReports',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementUnsampledReportsInsertParams,
      query: ManagementModel.analyticsManagementUnsampledReportsInsertQuery,
      body: 'UnsampledReport',
      response: { 200: 'UnsampledReport' },
      detail: {
        tags: ['management'],
        description: 'Create a new unsampled report.',
        operationId: 'analytics.management.unsampledReports.insert',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
        ],
      },
    },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/unsampledReports/:unsampledReportId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementUnsampledReportsGetParams,
      query: ManagementModel.analyticsManagementUnsampledReportsGetQuery,
      response: { 200: 'UnsampledReport' },
      detail: {
        tags: ['management'],
        description: 'Returns a single unsampled report.',
        operationId: 'analytics.management.unsampledReports.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
          },
        ],
      },
    },
  )
  .delete(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/unsampledReports/:unsampledReportId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementUnsampledReportsDeleteParams,
      query: ManagementModel.analyticsManagementUnsampledReportsDeleteQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['management'],
        description: 'Deletes an unsampled report.',
        operationId: 'analytics.management.unsampledReports.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
        ],
      },
    },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/remarketingAudiences',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementRemarketingAudienceListParams,
      query: ManagementModel.analyticsManagementRemarketingAudienceListQuery,
      response: { 200: 'RemarketingAudiences' },
      detail: {
        tags: ['management'],
        description: 'Lists remarketing audiences to which the user has access.',
        operationId: 'analytics.management.remarketingAudience.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/management/accounts/:accountId/webproperties/:webPropertyId/remarketingAudiences',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementRemarketingAudienceInsertParams,
      query: ManagementModel.analyticsManagementRemarketingAudienceInsertQuery,
      body: 'RemarketingAudience',
      response: { 200: 'RemarketingAudience' },
      detail: {
        tags: ['management'],
        description: 'Creates a new remarketing audience.',
        operationId: 'analytics.management.remarketingAudience.insert',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
        ],
      },
    },
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/remarketingAudiences/:remarketingAudienceId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementRemarketingAudienceGetParams,
      query: ManagementModel.analyticsManagementRemarketingAudienceGetQuery,
      response: { 200: 'RemarketingAudience' },
      detail: {
        tags: ['management'],
        description: 'Gets a remarketing audience to which the user has access.',
        operationId: 'analytics.management.remarketingAudience.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
          },
        ],
      },
    },
  )
  .put(
    '/management/accounts/:accountId/webproperties/:webPropertyId/remarketingAudiences/:remarketingAudienceId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementRemarketingAudienceUpdateParams,
      query: ManagementModel.analyticsManagementRemarketingAudienceUpdateQuery,
      body: 'RemarketingAudience',
      response: { 200: 'RemarketingAudience' },
      detail: {
        tags: ['management'],
        description: 'Updates an existing remarketing audience.',
        operationId: 'analytics.management.remarketingAudience.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
        ],
      },
    },
  )
  .delete(
    '/management/accounts/:accountId/webproperties/:webPropertyId/remarketingAudiences/:remarketingAudienceId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementRemarketingAudienceDeleteParams,
      query: ManagementModel.analyticsManagementRemarketingAudienceDeleteQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['management'],
        description: 'Delete a remarketing audience.',
        operationId: 'analytics.management.remarketingAudience.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
        ],
      },
    },
  )
  .patch(
    '/management/accounts/:accountId/webproperties/:webPropertyId/remarketingAudiences/:remarketingAudienceId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ManagementModel.analyticsManagementRemarketingAudiencePatchParams,
      query: ManagementModel.analyticsManagementRemarketingAudiencePatchQuery,
      body: 'RemarketingAudience',
      response: { 200: 'RemarketingAudience' },
      detail: {
        tags: ['management'],
        description:
          'Updates an existing remarketing audience. This method supports patch semantics.',
        operationId: 'analytics.management.remarketingAudience.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
            Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
          },
        ],
      },
    },
  )
  .post('/management/clientId:hashClientId', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ManagementModel.analyticsManagementClientIdHashClientIdQuery,
    body: 'HashClientIdRequest',
    response: { 200: 'HashClientIdResponse' },
    detail: {
      tags: ['management'],
      description: 'Hashes the given Client ID.',
      operationId: 'analytics.management.clientId.hashClientId',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
    },
  })
  .get('/management/segments', ({ query }) => { throw new Error('Not implemented') }, {
    query: ManagementModel.analyticsManagementSegmentsListQuery,
    response: { 200: 'Segments' },
    detail: {
      tags: ['management'],
      description: 'Lists segments to which the user has access.',
      operationId: 'analytics.management.segments.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
    },
  })
