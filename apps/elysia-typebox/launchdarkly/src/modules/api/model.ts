import { t, type UnwrapSchema } from 'elysia'
import {
  MigrationSafetyIssueRepSchema,
  ModelConfigSchema,
  SdkVersionDetailsRepSchema,
} from '../../components/schemas'

export const ApiModel = {
  getRelayProxyConfigParams: t.Object({
    id: t.String({ description: 'The relay auto config id' }),
  }),
  deleteRelayAutoConfigParams: t.Object({
    id: t.String({ description: 'The relay auto config id' }),
  }),
  patchRelayAutoConfigParams: t.Object({
    id: t.String({ description: 'The relay auto config id' }),
  }),
  resetRelayAutoConfigParams: t.Object({
    id: t.String({ description: 'The Relay Proxy configuration ID' }),
  }),
  resetRelayAutoConfigQuery: t.Object({
    expiry: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'An expiration time for the old Relay Proxy configuration key, expressed as a Unix epoch time in milliseconds. By default, the Relay Proxy configuration will expire immediately.',
      }),
    ),
  }),
  getApplicationsQuery: t.Object({
    filter: t.Optional(
      t.String({
        description:
          'Accepts filter by `key`, `name`, `kind`, and `autoAdded`. To learn more about the filter syntax, read [Filtering applications and application versions](https://launchdarkly.com/docs/api/applications-beta#filtering-applications-and-application-versions).',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of applications to return. Defaults to 10.',
      }),
    ),
    offset: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
      }),
    ),
    sort: t.Optional(
      t.String({
        description:
          'Accepts sorting order and fields. Fields can be comma separated. Possible fields are `creationDate`, `name`. Examples: `sort=name` sort by names ascending, `sort=-name,creationDate` sort by names descending and creationDate ascending.',
      }),
    ),
    expand: t.Optional(
      t.String({
        description:
          'A comma-separated list of properties that can reveal additional information in the response. Options: `flags`.',
      }),
    ),
  }),
  getApplicationParams: t.Object({
    applicationKey: t.String({ description: 'The application key' }),
  }),
  getApplicationQuery: t.Object({
    expand: t.Optional(
      t.String({
        description:
          'A comma-separated list of properties that can reveal additional information in the response. Options: `flags`.',
      }),
    ),
  }),
  deleteApplicationParams: t.Object({
    applicationKey: t.String({ description: 'The application key' }),
  }),
  patchApplicationParams: t.Object({
    applicationKey: t.String({ description: 'The application key' }),
  }),
  getApplicationVersionsParams: t.Object({
    applicationKey: t.String({ description: 'The application key' }),
  }),
  getApplicationVersionsQuery: t.Object({
    filter: t.Optional(
      t.String({
        description:
          'Accepts filter by `key`, `name`, `supported`, and `autoAdded`. To learn more about the filter syntax, read [Filtering applications and application versions](https://launchdarkly.com/docs/api/applications-beta#filtering-applications-and-application-versions).',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of versions to return. Defaults to 50.',
      }),
    ),
    offset: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
      }),
    ),
    sort: t.Optional(
      t.String({
        description:
          'Accepts sorting order and fields. Fields can be comma separated. Possible fields are `creationDate`, `name`. Examples: `sort=name` sort by names ascending, `sort=-name,creationDate` sort by names descending and creationDate ascending.',
      }),
    ),
  }),
  deleteApplicationVersionParams: t.Object({
    applicationKey: t.String({ description: 'The application key' }),
    versionKey: t.String({ description: 'The application version key' }),
  }),
  patchApplicationVersionParams: t.Object({
    applicationKey: t.String({ description: 'The application key' }),
    versionKey: t.String({ description: 'The application version key' }),
  }),
  getApprovalRequestsQuery: t.Object({
    filter: t.Optional(
      t.String({
        description:
          'A comma-separated list of filters. Each filter is of the form `field operator value`. Supported fields are explained above.',
      }),
    ),
    expand: t.Optional(
      t.String({
        description:
          'A comma-separated list of fields to expand in the response. Supported fields are explained above.',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of approvals to return. Defaults to 20. Maximum limit is 200.',
      }),
    ),
    offset: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
      }),
    ),
  }),
  getApprovalRequestParams: t.Object({ id: t.String({ description: 'The approval request ID' }) }),
  getApprovalRequestQuery: t.Object({
    expand: t.Optional(
      t.String({
        description:
          'A comma-separated list of fields to expand in the response. Supported fields are explained above.',
      }),
    ),
  }),
  deleteApprovalRequestParams: t.Object({
    id: t.String({ description: 'The approval request ID' }),
  }),
  patchApprovalRequestParams: t.Object({ id: t.String({ description: 'The approval ID' }) }),
  postApprovalRequestApplyParams: t.Object({
    id: t.String({ description: 'The approval request ID' }),
  }),
  postApprovalRequestReviewParams: t.Object({
    id: t.String({ description: 'The approval request ID' }),
  }),
  getAuditLogEntriesQuery: t.Object({
    before: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'A timestamp filter, expressed as a Unix epoch time in milliseconds.  All entries this returns occurred before the timestamp.',
      }),
    ),
    after: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'A timestamp filter, expressed as a Unix epoch time in milliseconds. All entries this returns occurred after the timestamp.',
      }),
    ),
    q: t.Optional(
      t.String({
        description:
          'Text to search for. You can search for the full or partial name of the resource.',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'A limit on the number of audit log entries that return. Set between 1 and 20. The default is 10.',
      }),
    ),
    spec: t.Optional(
      t.String({
        description: 'A resource specifier that lets you filter audit log listings by resource',
      }),
    ),
    member: t.Optional(
      t.String({
        description:
          'A member ID that lets you filter audit log listings by the member who made the change. Repeat the parameter to filter by multiple members.',
      }),
    ),
    token: t.Optional(
      t.String({
        description:
          'An access token ID that lets you filter audit log listings by the token that made the change. Repeat the parameter to filter by multiple tokens.',
      }),
    ),
  }),
  postAuditLogEntriesQuery: t.Object({
    before: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'A timestamp filter, expressed as a Unix epoch time in milliseconds.  All entries returned occurred before the timestamp.',
      }),
    ),
    after: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'A timestamp filter, expressed as a Unix epoch time in milliseconds. All entries returned occurred after the timestamp.',
      }),
    ),
    q: t.Optional(
      t.String({
        description:
          'Text to search for. You can search for the full or partial name of the resource.',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'A limit on the number of audit log entries that return. Set between 1 and 20. The default is 10.',
      }),
    ),
    member: t.Optional(
      t.String({
        description:
          'A member ID that lets you filter audit log listings by the member who made the change. Repeat the parameter to filter by multiple members.',
      }),
    ),
    token: t.Optional(
      t.String({
        description:
          'An access token ID that lets you filter audit log listings by the token that made the change. Repeat the parameter to filter by multiple tokens.',
      }),
    ),
    rollup: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          "Set to 1 to return rolled-up audit log entries, which group related changes into one entry. By default, entries aren't rolled up.",
      }),
    ),
  }),
  postAuditLogEntryCountsQuery: t.Object({
    before: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'A timestamp filter, expressed as a Unix epoch time in milliseconds. Defaults to now.',
      }),
    ),
    after: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'A timestamp filter, expressed as a Unix epoch time in milliseconds. Required.',
    }),
    buckets: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Number of time buckets to divide the range into. Default 50, max 500.',
      }),
    ),
    member: t.Optional(
      t.String({
        description:
          'A member ID that lets you filter counts to changes made by that member. Repeat the parameter to filter by multiple members.',
      }),
    ),
    token: t.Optional(
      t.String({
        description:
          'An access token ID that lets you filter counts to changes made by that token. Repeat the parameter to filter by multiple tokens.',
      }),
    ),
  }),
  getAuditLogEntryParams: t.Object({
    id: t.String({ description: 'The ID of the audit log entry' }),
  }),
  getExtinctionsQuery: t.Object({
    repoName: t.Optional(t.String({ description: 'Filter results to a specific repository' })),
    branchName: t.Optional(
      t.String({
        description:
          'Filter results to a specific branch. By default, only the default branch will be queried for extinctions.',
      }),
    ),
    projKey: t.Optional(t.String({ description: 'Filter results to a specific project' })),
    flagKey: t.Optional(t.String({ description: 'Filter results to a specific flag key' })),
    from: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Filter results to a specific timeframe based on commit time, expressed as a Unix epoch time in milliseconds. Must be used with `to`.',
      }),
    ),
    to: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Filter results to a specific timeframe based on commit time, expressed as a Unix epoch time in milliseconds. Must be used with `from`.',
      }),
    ),
  }),
  getRepositoriesQuery: t.Object({
    withBranches: t.Optional(
      t.String({
        description:
          'If set to any value, the endpoint returns repositories with associated branch data',
      }),
    ),
    withReferencesForDefaultBranch: t.Optional(
      t.String({
        description:
          'If set to any value, the endpoint returns repositories with associated branch data, as well as code references for the default git branch',
      }),
    ),
    projKey: t.Optional(
      t.String({
        description:
          'A LaunchDarkly project key. If provided, this filters code reference results to the specified project.',
      }),
    ),
    flagKey: t.Optional(
      t.String({
        description:
          'If set to any value, the endpoint returns repositories with associated branch data, as well as code references for the default git branch',
      }),
    ),
  }),
  getRepositoryParams: t.Object({ repo: t.String({ description: 'The repository name' }) }),
  deleteRepositoryParams: t.Object({ repo: t.String({ description: 'The repository name' }) }),
  patchRepositoryParams: t.Object({ repo: t.String({ description: 'The repository name' }) }),
  deleteBranchesParams: t.Object({
    repo: t.String({ description: 'The repository name to delete branches for.' }),
  }),
  deleteBranchesBody: t.Array(t.String()),
  getBranchesParams: t.Object({ repo: t.String({ description: 'The repository name' }) }),
  getBranchParams: t.Object({
    repo: t.String({ description: 'The repository name' }),
    branch: t.String({ description: 'The url-encoded branch name' }),
  }),
  getBranchQuery: t.Object({
    projKey: t.Optional(t.String({ description: 'Filter results to a specific project' })),
    flagKey: t.Optional(t.String({ description: 'Filter results to a specific flag key' })),
  }),
  putBranchParams: t.Object({
    repo: t.String({ description: 'The repository name' }),
    branch: t.String({ description: 'The URL-encoded branch name' }),
  }),
  postExtinctionParams: t.Object({
    repo: t.String({ description: 'The repository name' }),
    branch: t.String({ description: 'The URL-encoded branch name' }),
  }),
  getStatisticsParams: t.Object({ projectKey: t.String({ description: 'The project key' }) }),
  getStatisticsQuery: t.Object({
    flagKey: t.Optional(t.String({ description: 'Filter results to a specific flag key' })),
  }),
  postGenerateTrustPolicyParams: t.Object({
    projKey: t.String({ description: 'The project key' }),
    envKey: t.String({ description: 'The environment key' }),
  }),
  postGenerateProjectEnvWarehouseDestinationKeyPairParams: t.Object({
    projKey: t.String({ description: 'The project key' }),
    envKey: t.String({ description: 'The environment key' }),
  }),
  postCompleteWarehouseDestinationSetupParams: t.Object({
    projKey: t.String({ description: 'The project key' }),
    envKey: t.String({ description: 'The environment key' }),
    kind: t.String({
      description:
        'The destination kind (snowflake-v2, bigquery, clickhouse, redshift, databricks)',
    }),
  }),
  postGenerateWarehouseDestinationSetupScriptParams: t.Object({
    projKey: t.String({ description: 'The project key' }),
    envKey: t.String({ description: 'The environment key' }),
    kind: t.String({ description: 'The destination kind (snowflake-v2, redshift, clickhouse)' }),
  }),
  postDestinationParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
  }),
  getDestinationParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    id: t.String({ description: 'The Data Export destination ID' }),
  }),
  deleteDestinationParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    id: t.String({ description: 'The Data Export destination ID' }),
  }),
  patchDestinationParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    id: t.String({ description: 'The Data Export destination ID' }),
  }),
  getFlagLinksParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    featureFlagKey: t.String({ description: 'The feature flag key' }),
  }),
  createFlagLinkParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    featureFlagKey: t.String({ description: 'The feature flag key' }),
  }),
  deleteFlagLinkParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    featureFlagKey: t.String({ description: 'The feature flag key' }),
    id: t.String({ description: 'The flag link ID or Key' }),
  }),
  updateFlagLinkParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    featureFlagKey: t.String({ description: 'The feature flag key' }),
    id: t.String({ description: 'The flag link ID' }),
  }),
  getFeatureFlagStatusAcrossEnvironmentsParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    featureFlagKey: t.String({ description: 'The feature flag key' }),
  }),
  getFeatureFlagStatusAcrossEnvironmentsQuery: t.Object({
    env: t.Optional(t.String({ description: 'Optional environment filter' })),
  }),
  getFeatureFlagStatusesParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
  }),
  getFeatureFlagStatusParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    featureFlagKey: t.String({ description: 'The feature flag key' }),
  }),
  getFeatureFlagsParams: t.Object({ projectKey: t.String({ description: 'The project key' }) }),
  getFeatureFlagsQuery: t.Object({
    env: t.Optional(t.String({ description: 'Filter configurations by environment' })),
    tag: t.Optional(t.String({ description: 'Filter feature flags by tag' })),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of feature flags to return. Defaults to 20.',
      }),
    ),
    offset: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
      }),
    ),
    archived: t.Optional(
      t.Boolean({
        description:
          'Deprecated, use `filter=archived:true` instead. A boolean to filter the list to archived flags. When this is absent, only unarchived flags will be returned',
      }),
    ),
    summary: t.Optional(
      t.Boolean({
        description:
          'By default, flags do _not_ include their lists of prerequisites, targets, or rules for each environment. Set `summary=0` and include the `env` query parameter to include these fields for each flag returned.',
      }),
    ),
    filter: t.Optional(
      t.String({
        description:
          'A comma-separated list of filters. Each filter is of the form field:value. Read the endpoint description for a full list of available filter fields.',
      }),
    ),
    sort: t.Optional(
      t.String({
        description:
          'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order. Read the endpoint description for a full list of available sort fields.',
      }),
    ),
    compare: t.Optional(
      t.Boolean({
        description:
          'Deprecated, unavailable in API version `20240415`. A boolean to filter results by only flags that have differences between environments.',
      }),
    ),
    expand: t.Optional(
      t.String({
        description:
          'A comma-separated list of fields to expand in the response. Supported fields are explained above.',
      }),
    ),
  }),
  postFeatureFlagParams: t.Object({ projectKey: t.String({ description: 'The project key' }) }),
  postFeatureFlagQuery: t.Object({
    clone: t.Optional(
      t.String({
        description:
          'The key of the feature flag to be cloned. The key identifies the flag in your code. For example, setting `clone=flagKey` copies the full targeting configuration for all environments, including `on/off` state, from the original flag to the new flag.',
      }),
    ),
  }),
  getDependentFlagsByEnvParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    featureFlagKey: t.String({ description: 'The feature flag key' }),
  }),
  getFeatureFlagParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The feature flag key' }),
  }),
  getFeatureFlagQuery: t.Object({
    env: t.Optional(t.String({ description: 'Filter configurations by environment' })),
    expand: t.Optional(
      t.String({
        description:
          'A comma-separated list of fields to expand in the response. Supported fields are explained above.',
      }),
    ),
  }),
  deleteFeatureFlagParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({
      description: 'The feature flag key. The key identifies the flag in your code.',
    }),
  }),
  patchFeatureFlagParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({
      description: 'The feature flag key. The key identifies the flag in your code.',
    }),
  }),
  patchFeatureFlagQuery: t.Object({
    ignoreConflicts: t.Optional(
      t.Boolean({
        description:
          'If true, the patch will be applied even if it causes a pending scheduled change or approval request to fail.',
      }),
    ),
    dryRun: t.Optional(
      t.Boolean({
        description:
          'If true, the patch will be validated but not persisted. Returns a preview of the flag after the patch is applied.',
      }),
    ),
  }),
  copyFeatureFlagParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({
      description: 'The feature flag key. The key identifies the flag in your code.',
    }),
  }),
  getDependentFlagsParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The feature flag key' }),
  }),
  getExpiringContextTargetsParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The feature flag key' }),
  }),
  patchExpiringTargetsParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The feature flag key' }),
  }),
  getExpiringUserTargetsParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The feature flag key' }),
  }),
  patchExpiringUserTargetsParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The feature flag key' }),
  }),
  getTriggerWorkflowsParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The feature flag key' }),
  }),
  createTriggerWorkflowParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The feature flag key' }),
  }),
  getTriggerWorkflowByIdParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    id: t.String({ description: 'The flag trigger ID' }),
  }),
  deleteTriggerWorkflowParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The feature flag key' }),
    id: t.String({ description: 'The flag trigger ID' }),
  }),
  patchTriggerWorkflowParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The feature flag key' }),
    id: t.String({ description: 'The flag trigger ID' }),
  }),
  getReleaseByFlagKeyParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The flag key' }),
  }),
  deleteReleaseByFlagKeyParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The flag key' }),
  }),
  patchReleaseByFlagKeyParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The flag key' }),
  }),
  createBigSegmentStoreIntegrationParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    integrationKey: t.String({ description: 'The integration key, either `redis` or `dynamodb`' }),
  }),
  getBigSegmentStoreIntegrationParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    integrationKey: t.String({ description: 'The integration key, either `redis` or `dynamodb`' }),
    integrationId: t.String({ description: 'The integration ID' }),
  }),
  deleteBigSegmentStoreIntegrationParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    integrationKey: t.String({ description: 'The integration key, either `redis` or `dynamodb`' }),
    integrationId: t.String({ description: 'The integration ID' }),
  }),
  patchBigSegmentStoreIntegrationParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    integrationKey: t.String({ description: 'The integration key, either `redis` or `dynamodb`' }),
    integrationId: t.String({ description: 'The integration ID' }),
  }),
  getIntegrationDeliveryConfigurationByEnvironmentParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
  }),
  createIntegrationDeliveryConfigurationParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    integrationKey: t.String({ description: 'The integration key' }),
  }),
  getIntegrationDeliveryConfigurationByIdParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    integrationKey: t.String({ description: 'The integration key' }),
    id: t.String({ description: 'The configuration ID' }),
  }),
  deleteIntegrationDeliveryConfigurationParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    integrationKey: t.String({ description: 'The integration key' }),
    id: t.String({ description: 'The configuration ID' }),
  }),
  patchIntegrationDeliveryConfigurationParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    integrationKey: t.String({ description: 'The integration key' }),
    id: t.String({ description: 'The configuration ID' }),
  }),
  validateIntegrationDeliveryConfigurationParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    integrationKey: t.String({ description: 'The integration key' }),
    id: t.String({ description: 'The configuration ID' }),
  }),
  createFlagImportConfigurationParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    integrationKey: t.String({ description: 'The integration key' }),
  }),
  getFlagImportConfigurationParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    integrationKey: t.String({ description: 'The integration key, for example, `split`' }),
    integrationId: t.String({ description: 'The integration ID' }),
  }),
  deleteFlagImportConfigurationParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    integrationKey: t.String({ description: 'The integration key' }),
    integrationId: t.String({ description: 'The integration ID' }),
  }),
  patchFlagImportConfigurationParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    integrationKey: t.String({ description: 'The integration key' }),
    integrationId: t.String({ description: 'The integration ID' }),
  }),
  triggerFlagImportJobParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    integrationKey: t.String({ description: 'The integration key' }),
    integrationId: t.String({ description: 'The integration ID' }),
  }),
  getAllIntegrationConfigurationsParams: t.Object({
    integrationKey: t.String({
      description:
        'A key that corresponds to the third-party integration you are configuring. For example, `mezmo`.',
    }),
  }),
  getAllIntegrationConfigurationsQuery: t.Object({
    includePending: t.Optional(
      t.Boolean({
        description:
          'When `true`, includes pending two-step setup drafts that were created using `/setup` but are not yet finalized. Defaults to `false`, which returns only active configurations.',
      }),
    ),
  }),
  createIntegrationConfigurationParams: t.Object({
    integrationKey: t.String({ description: 'The integration key' }),
  }),
  getIntegrationConfigurationParams: t.Object({
    integrationConfigurationId: t.String({ description: 'Integration configuration ID' }),
  }),
  deleteIntegrationConfigurationParams: t.Object({
    integrationConfigurationId: t.String({
      description: 'The ID of the integration configuration to be deleted',
    }),
  }),
  updateIntegrationConfigurationParams: t.Object({
    integrationConfigurationId: t.String({
      description: 'The ID of the integration configuration',
    }),
  }),
  getSubscriptionsParams: t.Object({
    integrationKey: t.String({ description: 'The integration key' }),
  }),
  createSubscriptionParams: t.Object({
    integrationKey: t.String({ description: 'The integration key' }),
  }),
  getSubscriptionByIDParams: t.Object({
    integrationKey: t.String({ description: 'The integration key' }),
    id: t.String({ description: 'The subscription ID' }),
  }),
  deleteSubscriptionParams: t.Object({
    integrationKey: t.String({ description: 'The integration key' }),
    id: t.String({ description: 'The subscription ID' }),
  }),
  updateSubscriptionParams: t.Object({
    integrationKey: t.String({ description: 'The integration key' }),
    id: t.String({ description: 'The ID of the audit log subscription' }),
  }),
  getMembersQuery: t.Object({
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of members to return in the response. Defaults to 20.',
      }),
    ),
    offset: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
      }),
    ),
    filter: t.Optional(
      t.String({
        description:
          'A comma-separated list of filters. Each filter is of the form `field:value`. Supported fields are explained above.',
      }),
    ),
    expand: t.Optional(
      t.String({
        description:
          'A comma-separated list of properties that can reveal additional information in the response.',
      }),
    ),
    sort: t.Optional(
      t.String({
        description:
          'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order.',
      }),
    ),
  }),
  getMemberParams: t.Object({ id: t.String({ description: 'The member ID' }) }),
  getMemberQuery: t.Object({
    expand: t.Optional(
      t.String({
        description:
          'A comma-separated list of properties that can reveal additional information in the response.',
      }),
    ),
  }),
  deleteMemberParams: t.Object({ id: t.String({ description: 'The member ID' }) }),
  patchMemberParams: t.Object({ id: t.String({ description: 'The member ID' }) }),
  postMemberTeamsParams: t.Object({ id: t.String({ description: 'The member ID' }) }),
  getMetricsParams: t.Object({ projectKey: t.String({ description: 'The project key' }) }),
  getMetricsQuery: t.Object({
    expand: t.Optional(
      t.String({
        description:
          'A comma-separated list of properties that can reveal additional information in the response.',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The number of metrics to return in the response. Defaults to 20. Maximum limit is 50.',
      }),
    ),
    offset: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and returns the next `limit` items.',
      }),
    ),
    sort: t.Optional(
      t.String({
        description:
          'A field to sort the items by. Prefix field by a dash ( - ) to sort in descending order. This endpoint supports sorting by `createdAt` or `name`.',
      }),
    ),
    filter: t.Optional(
      t.String({
        description:
          "A comma-separated list of filters. This endpoint accepts filtering by `query`, `tags`, `eventKind`, `isNumeric`, `unitAggregationType`, `hasConnections`, `maintainerIds`, `maintainerTeamKey`, `view`, `dataSourceKeys`, `metricUsedIn`, `eventKeys`, and `versionIds`. To learn more about the filter syntax, read the 'Filtering metrics' section above.",
      }),
    ),
  }),
  postMetricParams: t.Object({ projectKey: t.String({ description: 'The project key' }) }),
  getMetricParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    metricKey: t.String({ description: 'The metric key' }),
  }),
  getMetricQuery: t.Object({
    expand: t.Optional(
      t.String({
        description:
          'A comma-separated list of properties that can reveal additional information in the response. Supported fields are `experiments`, `experimentCount`, `metricGroups`, `metricGroupCount`, `eventSources`, `guardedRollouts`, `guardedRolloutCount`, `lastUsedInExperiment`, and `lastUsedInGuardedRollout`.',
      }),
    ),
    versionId: t.Optional(t.String({ description: 'The specific version ID of the metric' })),
  }),
  deleteMetricParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    metricKey: t.String({ description: 'The metric key' }),
  }),
  patchMetricParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    metricKey: t.String({ description: 'The metric key' }),
  }),
  getOAuthClientByIdParams: t.Object({ clientId: t.String({ description: 'The client ID' }) }),
  deleteOAuthClientParams: t.Object({ clientId: t.String({ description: 'The client ID' }) }),
  patchOAuthClientParams: t.Object({ clientId: t.String({ description: 'The client ID' }) }),
  getProjectsQuery: t.Object({
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of projects to return in the response. Defaults to 20.',
      }),
    ),
    offset: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and returns the next `limit` items.',
      }),
    ),
    filter: t.Optional(
      t.String({
        description:
          'A comma-separated list of filters. Each filter is constructed as `field:value`.',
      }),
    ),
    sort: t.Optional(
      t.String({
        description:
          'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order.',
      }),
    ),
    expand: t.Optional(
      t.String({
        description:
          'A comma-separated list of properties that can reveal additional information in the response.',
      }),
    ),
  }),
  getProjectParams: t.Object({ projectKey: t.String({ description: 'The project key.' }) }),
  getProjectQuery: t.Object({
    expand: t.Optional(
      t.String({
        description:
          'A comma-separated list of properties that can reveal additional information in the response.',
      }),
    ),
  }),
  deleteProjectParams: t.Object({ projectKey: t.String({ description: 'The project key' }) }),
  patchProjectParams: t.Object({ projectKey: t.String({ description: 'The project key' }) }),
  getContextKindsByProjectKeyParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
  }),
  getContextKindsByProjectKeyQuery: t.Object({
    expand: t.Optional(
      t.String({
        description:
          'A comma-separated list of properties that can reveal additional information in the response. Options: `environmentObservations`.',
      }),
    ),
  }),
  putContextKindParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    key: t.String({ description: 'The context kind key' }),
  }),
  getEnvironmentsByProjectParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
  }),
  getEnvironmentsByProjectQuery: t.Object({
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of environments to return in the response. Defaults to 20.',
      }),
    ),
    offset: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
      }),
    ),
    filter: t.Optional(
      t.String({
        description: 'A comma-separated list of filters. Each filter is of the form `field:value`.',
      }),
    ),
    sort: t.Optional(
      t.String({
        description:
          'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order.',
      }),
    ),
  }),
  postEnvironmentParams: t.Object({ projectKey: t.String({ description: 'The project key' }) }),
  getEnvironmentParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
  }),
  deleteEnvironmentParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
  }),
  patchEnvironmentParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
  }),
  resetEnvironmentSDKKeyParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
  }),
  resetEnvironmentSDKKeyQuery: t.Object({
    expiry: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The time at which you want the old SDK key to expire, in UNIX milliseconds. By default, the key expires immediately. During the period between this call and the time when the old SDK key expires, both the old SDK key and the new SDK key will work.',
      }),
    ),
  }),
  getContextAttributeNamesParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
  }),
  getContextAttributeNamesQuery: t.Object({
    filter: t.Optional(
      t.String({
        description:
          'A comma-separated list of context filters. This endpoint only accepts `kind` filters, with the `equals` operator, and `name` filters, with the `startsWith` operator. To learn more about the filter syntax, read [Filtering contexts](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts).',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Specifies the maximum number of items in the collection to return (max: 100, default: 100)',
      }),
    ),
  }),
  getContextAttributeValuesParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    attributeName: t.String({ description: 'The attribute name' }),
  }),
  getContextAttributeValuesQuery: t.Object({
    filter: t.Optional(
      t.String({
        description:
          'A comma-separated list of context filters. This endpoint requires a `kind` filter, with the `equals` operator, and also accepts a `value` filter, with the `startsWith` operator. To learn more about the filter syntax, read [Filtering contexts](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts).',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Specifies the maximum number of items in the collection to return (max: 100, default: 50)',
      }),
    ),
  }),
  searchContextsParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
  }),
  searchContextsQuery: t.Object({
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Specifies the maximum number of items in the collection to return (max: 50, default: 20)',
      }),
    ),
    continuationToken: t.Optional(
      t.String({
        description:
          'An opaque cursor that identifies the next page of results. You can use this for pagination, however, we recommend using the `next` link we provide instead.',
      }),
    ),
    sort: t.Optional(
      t.String({
        description:
          'Deprecated. This endpoint does not support sorting. Requests that include this parameter are rejected with a `400` response, so omit it. Results are always sorted by context kind and key.',
      }),
    ),
    filter: t.Optional(
      t.String({
        description:
          'A comma-separated list of context filters. To learn more about the filter syntax, read [Filtering contexts](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts).',
      }),
    ),
    includeTotalCount: t.Optional(
      t.Boolean({
        description:
          'Specifies whether to include or omit the total count of matching contexts. Defaults to true. The total count is approximate and may be omitted if it is unavailable.',
      }),
    ),
  }),
  putContextFlagSettingParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    contextKind: t.String({ description: 'The context kind' }),
    contextKey: t.String({ description: 'The context key' }),
    featureFlagKey: t.String({ description: 'The feature flag key' }),
  }),
  getContextsParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    contextKind: t.String({ description: 'The context kind' }),
    contextKey: t.String({ description: 'The context key' }),
  }),
  getContextsQuery: t.Object({
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Specifies the maximum number of items in the collection to return (max: 50, default: 20)',
      }),
    ),
    continuationToken: t.Optional(
      t.String({
        description:
          'An opaque cursor that identifies the next page of results. You can use this for pagination, however, we recommend using the `next` link we provide instead.',
      }),
    ),
    sort: t.Optional(
      t.String({
        description:
          'Deprecated. This endpoint does not support sorting. Requests that include this parameter are rejected with a `400` response, so omit it. Results are always sorted by context kind and key.',
      }),
    ),
    filter: t.Optional(
      t.String({
        description:
          'A comma-separated list of context filters. This endpoint only accepts an `applicationId` filter. To learn more about the filter syntax, read [Filtering contexts](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts).',
      }),
    ),
    includeTotalCount: t.Optional(
      t.Boolean({
        description:
          'Specifies whether to include or omit the total count of matching contexts. Defaults to true.',
      }),
    ),
  }),
  deleteContextParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    contextKind: t.String({
      description:
        'The context kind. Multi-contexts are not stored, so delete each single context.',
    }),
    contextKey: t.String({ description: 'The context key' }),
  }),
  getExperimentsParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
  }),
  getExperimentsQuery: t.Object({
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The maximum number of experiments to return. Defaults to 20.',
      }),
    ),
    offset: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
      }),
    ),
    filter: t.Optional(
      t.String({
        description:
          'A comma-separated list of filters. Each filter is of the form `field:value`. Supported fields are explained above.',
      }),
    ),
    expand: t.Optional(
      t.String({
        description:
          'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
      }),
    ),
    lifecycleState: t.Optional(
      t.String({
        description:
          'A comma-separated list of experiment archived states. Supports `archived`, `active`, or both. Defaults to `active` experiments.',
      }),
    ),
  }),
  createExperimentParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
  }),
  getExperimentParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    experimentKey: t.String({ description: 'The experiment key' }),
  }),
  getExperimentQuery: t.Object({
    expand: t.Optional(
      t.String({
        description:
          'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
      }),
    ),
  }),
  patchExperimentParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    experimentKey: t.String({ description: 'The experiment key' }),
  }),
  createIterationParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    experimentKey: t.String({ description: 'The experiment key' }),
  }),
  evaluateContextInstanceParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
  }),
  evaluateContextInstanceQuery: t.Object({
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The number of feature flags to return. Defaults to -1, which returns all flags',
      }),
    ),
    offset: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
      }),
    ),
    sort: t.Optional(
      t.String({
        description:
          'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order',
      }),
    ),
    filter: t.Optional(
      t.String({
        description:
          'A comma-separated list of filters. Each filter is of the form `field operator value`. Supported fields are explained above.',
      }),
    ),
  }),
  getFollowersByProjEnvParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
  }),
  getAllHoldoutsParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
  }),
  getAllHoldoutsQuery: t.Object({
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of holdouts to return in the response. Defaults to 20',
      }),
    ),
    offset: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Where to start in the list. Use this with pagination. For example, an `offset` of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
      }),
    ),
  }),
  postHoldoutParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
  }),
  getHoldoutByIdParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    holdoutId: t.String({ description: 'The holdout experiment ID' }),
  }),
  getHoldoutParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    holdoutKey: t.String({ description: 'The holdout experiment key' }),
  }),
  getHoldoutQuery: t.Object({
    expand: t.Optional(
      t.String({
        description:
          'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above. Holdout experiment expansion fields have no prefix. Related experiment expansion fields have `rel-` as a prefix.',
      }),
    ),
  }),
  patchHoldoutParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    holdoutKey: t.String({ description: 'The holdout key' }),
  }),
  resetEnvironmentMobileKeyParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
  }),
  getContextInstanceSegmentsMembershipByEnvParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
  }),
  getExperimentationSettingsParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
  }),
  putExperimentationSettingsParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
  }),
  getExperimentsAnyEnvParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
  }),
  getExperimentsAnyEnvQuery: t.Object({
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The maximum number of experiments to return. Defaults to 20.',
      }),
    ),
    offset: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
      }),
    ),
    filter: t.Optional(
      t.String({
        description:
          'A comma-separated list of filters. Each filter is of the form `field:value`. Supported fields are explained above.',
      }),
    ),
    expand: t.Optional(
      t.String({
        description:
          'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
      }),
    ),
    lifecycleState: t.Optional(
      t.String({
        description:
          'A comma-separated list of experiment archived states. Supports `archived`, `active`, or both. Defaults to `active` experiments.',
      }),
    ),
  }),
  getFlagDefaultsByProjectParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
  }),
  putFlagDefaultsByProjectParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
  }),
  patchFlagDefaultsByProjectParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
  }),
  getApprovalsForFlagParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    featureFlagKey: t.String({ description: 'The feature flag key' }),
    environmentKey: t.String({ description: 'The environment key' }),
  }),
  postApprovalRequestForFlagParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    featureFlagKey: t.String({ description: 'The feature flag key' }),
    environmentKey: t.String({ description: 'The environment key' }),
  }),
  postFlagCopyConfigApprovalRequestParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    featureFlagKey: t.String({ description: 'The feature flag key' }),
    environmentKey: t.String({ description: 'The environment key for the target environment' }),
  }),
  getApprovalForFlagParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    featureFlagKey: t.String({ description: 'The feature flag key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    id: t.String({ description: 'The feature flag approval request ID' }),
  }),
  deleteApprovalRequestForFlagParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    featureFlagKey: t.String({ description: 'The feature flag key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    id: t.String({ description: 'The feature flag approval request ID' }),
  }),
  patchFlagConfigApprovalRequestParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    featureFlagKey: t.String({ description: 'The feature flag key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    id: t.String({ description: 'The approval ID' }),
  }),
  postApprovalRequestApplyForFlagParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    featureFlagKey: t.String({ description: 'The feature flag key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    id: t.String({ description: 'The feature flag approval request ID' }),
  }),
  postApprovalRequestReviewForFlagParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    featureFlagKey: t.String({ description: 'The feature flag key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    id: t.String({ description: 'The feature flag approval request ID' }),
  }),
  getFlagFollowersParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    featureFlagKey: t.String({ description: 'The feature flag key' }),
    environmentKey: t.String({ description: 'The environment key' }),
  }),
  putFlagFollowerParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    featureFlagKey: t.String({ description: 'The feature flag key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    memberId: t.String({
      description:
        'The memberId of the member to add as a follower of the flag. Reader roles can only add themselves.',
    }),
  }),
  deleteFlagFollowerParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    featureFlagKey: t.String({ description: 'The feature flag key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    memberId: t.String({
      description:
        'The memberId of the member to remove as a follower of the flag. Reader roles can only remove themselves.',
    }),
  }),
  getFlagConfigScheduledChangesParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    featureFlagKey: t.String({ description: 'The feature flag key' }),
    environmentKey: t.String({ description: 'The environment key' }),
  }),
  postFlagConfigScheduledChangesParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    featureFlagKey: t.String({ description: 'The feature flag key' }),
    environmentKey: t.String({ description: 'The environment key' }),
  }),
  postFlagConfigScheduledChangesQuery: t.Object({
    ignoreConflicts: t.Optional(
      t.Boolean({
        description:
          'Whether to succeed (`true`) or fail (`false`) when these instructions conflict with existing scheduled changes',
      }),
    ),
  }),
  getFeatureFlagScheduledChangeParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    featureFlagKey: t.String({ description: 'The feature flag key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    id: t.String({ description: 'The scheduled change id' }),
  }),
  deleteFlagConfigScheduledChangesParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    featureFlagKey: t.String({ description: 'The feature flag key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    id: t.String({ description: 'The scheduled change id' }),
  }),
  patchFlagConfigScheduledChangeParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    featureFlagKey: t.String({ description: 'The feature flag key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    id: t.String({ description: 'The scheduled change ID' }),
  }),
  patchFlagConfigScheduledChangeQuery: t.Object({
    ignoreConflicts: t.Optional(
      t.Boolean({
        description:
          'Whether to succeed (`true`) or fail (`false`) when these new instructions conflict with existing scheduled changes',
      }),
    ),
  }),
  getWorkflowsParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    featureFlagKey: t.String({ description: 'The feature flag key' }),
    environmentKey: t.String({ description: 'The environment key' }),
  }),
  getWorkflowsQuery: t.Object({
    status: t.Optional(
      t.String({
        description:
          'Filter results by workflow status. Valid status filters are `active`, `completed`, and `failed`.',
      }),
    ),
    sort: t.Optional(
      t.String({
        description:
          'A field to sort the items by. Prefix field by a dash ( - ) to sort in descending order. This endpoint supports sorting by `creationDate` or `stopDate`.',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The maximum number of workflows to return. Defaults to 20.',
      }),
    ),
    offset: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Where to start in the list. Defaults to 0. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
      }),
    ),
  }),
  postWorkflowParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    featureFlagKey: t.String({ description: 'The feature flag key' }),
    environmentKey: t.String({ description: 'The environment key' }),
  }),
  postWorkflowQuery: t.Object({
    templateKey: t.Optional(
      t.String({
        description: 'The template key to apply as a starting point for the new workflow',
      }),
    ),
    dryRun: t.Optional(t.Boolean({ description: 'Whether to call the endpoint in dry-run mode' })),
  }),
  getCustomWorkflowParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    featureFlagKey: t.String({ description: 'The feature flag key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    workflowId: t.String({ description: 'The workflow ID' }),
  }),
  deleteWorkflowParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    featureFlagKey: t.String({ description: 'The feature flag key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    workflowId: t.String({ description: 'The workflow id' }),
  }),
  postMigrationSafetyIssuesParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    featureFlagKey: t.String({ description: 'The migration flag key' }),
    environmentKey: t.String({ description: 'The environment key' }),
  }),
  postMigrationSafetyIssuesResponse200: t.Array(MigrationSafetyIssueRepSchema),
  createReleaseForFlagParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    featureFlagKey: t.String({ description: 'The flag key' }),
  }),
  updatePhaseStatusParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    featureFlagKey: t.String({ description: 'The flag key' }),
    phaseId: t.String({ description: 'The phase ID' }),
  }),
  getLayersParams: t.Object({ projectKey: t.String({ description: 'The project key' }) }),
  getLayersQuery: t.Object({
    filter: t.Optional(
      t.String({
        description:
          'A comma-separated list of filters. This endpoint only accepts filtering by `experimentKey`. The filter returns layers which include that experiment for the selected environment(s). For example: `filter=reservations.experimentKey contains expKey`.',
      }),
    ),
  }),
  createLayerParams: t.Object({ projectKey: t.String({ description: 'The project key' }) }),
  updateLayerParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    layerKey: t.String({ description: 'The layer key' }),
  }),
  getMetricGroupsParams: t.Object({ projectKey: t.String({ description: 'The project key' }) }),
  getMetricGroupsQuery: t.Object({
    filter: t.Optional(
      t.String({
        description:
          "Accepts filter by `experimentStatus`, `query`, `kind`, `hasConnections`, `maintainerIds`, and `maintainerTeamKey`. Example: `filter=experimentStatus equals 'running' and query equals 'test'`.",
      }),
    ),
    sort: t.Optional(
      t.String({
        description:
          'A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order. Read the endpoint description for a full list of available sort fields.',
      }),
    ),
    expand: t.Optional(
      t.String({
        description:
          'This parameter is reserved for future use and is not currently supported on this endpoint.',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The number of metric groups to return in the response. Defaults to 20. Maximum limit is 50.',
      }),
    ),
    offset: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and returns the next `limit` items.',
      }),
    ),
  }),
  createMetricGroupParams: t.Object({ projectKey: t.String({ description: 'The project key' }) }),
  getMetricGroupParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    metricGroupKey: t.String({ description: 'The metric group key' }),
  }),
  getMetricGroupQuery: t.Object({
    expand: t.Optional(
      t.String({
        description:
          'A comma-separated list of properties that can reveal additional information in the response.',
      }),
    ),
  }),
  deleteMetricGroupParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    metricGroupKey: t.String({ description: 'The metric group key' }),
  }),
  patchMetricGroupParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    metricGroupKey: t.String({ description: 'The metric group key' }),
  }),
  getAllReleasePipelinesParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
  }),
  getAllReleasePipelinesQuery: t.Object({
    filter: t.Optional(
      t.String({
        description:
          'A comma-separated list of filters. Each filter is of the form field:value. Read the endpoint description for a full list of available filter fields.',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The maximum number of items to return. Defaults to 20.',
      }),
    ),
    offset: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Where to start in the list. Defaults to 0. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
      }),
    ),
  }),
  postReleasePipelineParams: t.Object({ projectKey: t.String({ description: 'The project key' }) }),
  getReleasePipelineByKeyParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    pipelineKey: t.String({ description: 'The release pipeline key' }),
  }),
  putReleasePipelineParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    pipelineKey: t.String({ description: 'The release pipeline key' }),
  }),
  deleteReleasePipelineParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    pipelineKey: t.String({ description: 'The release pipeline key' }),
  }),
  getAllReleaseProgressionsForReleasePipelineParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    pipelineKey: t.String({ description: 'The pipeline key' }),
  }),
  getAllReleaseProgressionsForReleasePipelineQuery: t.Object({
    filter: t.Optional(
      t.String({
        description:
          'Accepts filter by `status` and `activePhaseId`. `status` can take a value of `completed` or `active`. `activePhaseId` takes a UUID and will filter results down to releases active on the specified phase. Providing `status equals completed` along with an `activePhaseId` filter will return an error as they are disjoint sets of data. The combination of `status equals active` and `activePhaseId` will return the same results as `activePhaseId` alone.',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The maximum number of items to return. Defaults to 20.',
      }),
    ),
    offset: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Where to start in the list. Defaults to 0. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
      }),
    ),
  }),
  getCustomRolesQuery: t.Object({
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The maximum number of custom roles to return. Defaults to 20.',
      }),
    ),
    offset: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Where to start in the list. Defaults to 0. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
      }),
    ),
  }),
  getCustomRoleParams: t.Object({
    customRoleKey: t.String({ description: 'The custom role key or ID' }),
  }),
  deleteCustomRoleParams: t.Object({
    customRoleKey: t.String({ description: 'The custom role key' }),
  }),
  patchCustomRoleParams: t.Object({
    customRoleKey: t.String({ description: 'The custom role key' }),
  }),
  getSegmentsParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
  }),
  getSegmentsQuery: t.Object({
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of segments to return. Defaults to 20.',
      }),
    ),
    offset: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
      }),
    ),
    sort: t.Optional(
      t.String({
        description:
          "Accepts sorting order and fields. Fields can be comma separated. Possible fields are 'creationDate', 'name', 'lastModified'. Example: `sort=name` sort by names ascending or `sort=-name,creationDate` sort by names descending and creationDate ascending.",
      }),
    ),
    filter: t.Optional(
      t.String({
        description:
          "Accepts filter by `excludedKeys`, `external`, `includedKeys`, `query`, `tags`, `unbounded`, `view`. To learn more about the filter syntax, read the  'Filtering segments' section above.",
      }),
    ),
  }),
  postSegmentParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
  }),
  getSegmentParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    segmentKey: t.String({ description: 'The segment key' }),
  }),
  deleteSegmentParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    segmentKey: t.String({ description: 'The segment key' }),
  }),
  patchSegmentParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    segmentKey: t.String({ description: 'The segment key' }),
  }),
  patchSegmentQuery: t.Object({
    dryRun: t.Optional(
      t.Boolean({
        description:
          'If true, the patch will be validated but not persisted. Returns a preview of the segment after the patch is applied.',
      }),
    ),
  }),
  updateBigSegmentContextTargetsParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    segmentKey: t.String({ description: 'The segment key' }),
  }),
  getSegmentMembershipForContextParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    segmentKey: t.String({ description: 'The segment key' }),
    contextKey: t.String({ description: 'The context key' }),
  }),
  createBigSegmentExportParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    segmentKey: t.String({ description: 'The segment key' }),
  }),
  getBigSegmentExportParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    segmentKey: t.String({ description: 'The segment key' }),
    exportID: t.String({ description: 'The export ID' }),
  }),
  createBigSegmentImportParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    segmentKey: t.String({ description: 'The segment key' }),
  }),
  createBigSegmentImportBody: t.Form({
    file: t.Optional(t.File({ description: 'CSV file containing keys' })),
    mode: t.Optional(t.String({ description: 'Import mode. Use either `merge` or `replace`' })),
    waitOnApprovals: t.Optional(
      t.BooleanString({
        description: 'Whether to wait for approvals before processing the import',
      }),
    ),
  }),
  getBigSegmentImportParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    segmentKey: t.String({ description: 'The segment key' }),
    importID: t.String({ description: 'The import ID' }),
  }),
  updateBigSegmentTargetsParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    segmentKey: t.String({ description: 'The segment key' }),
  }),
  getSegmentMembershipForUserParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    segmentKey: t.String({ description: 'The segment key' }),
    userKey: t.String({ description: 'The user key' }),
  }),
  getExpiringTargetsForSegmentParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The segment key' }),
  }),
  patchExpiringTargetsForSegmentParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The segment key' }),
  }),
  getExpiringUserTargetsForSegmentParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The segment key' }),
  }),
  patchExpiringUserTargetsForSegmentParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The segment key' }),
  }),
  getTeamsQuery: t.Object({
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of teams to return in the response. Defaults to 20.',
      }),
    ),
    offset: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and returns the next `limit` items.',
      }),
    ),
    filter: t.Optional(
      t.String({
        description:
          'A comma-separated list of filters. Each filter is constructed as `field:value`.',
      }),
    ),
    sort: t.Optional(
      t.String({
        description:
          'A comma-separated list of fields to sort by. Fields are sorted in ascending order by default. Prefix a field with `-` to sort in descending order. Supported fields: `name`, `memberCount`.',
      }),
    ),
    expand: t.Optional(
      t.String({
        description:
          'A comma-separated list of properties that can reveal additional information in the response.',
      }),
    ),
  }),
  postTeamQuery: t.Object({
    expand: t.Optional(
      t.String({
        description:
          'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
      }),
    ),
  }),
  getTeamParams: t.Object({ teamKey: t.String({ description: 'The team key.' }) }),
  getTeamQuery: t.Object({
    expand: t.Optional(
      t.String({
        description:
          'A comma-separated list of properties that can reveal additional information in the response.',
      }),
    ),
  }),
  deleteTeamParams: t.Object({ teamKey: t.String({ description: 'The team key' }) }),
  patchTeamParams: t.Object({ teamKey: t.String({ description: 'The team key' }) }),
  patchTeamQuery: t.Object({
    expand: t.Optional(
      t.String({
        description:
          'A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above.',
      }),
    ),
  }),
  getTeamMaintainersParams: t.Object({ teamKey: t.String({ description: 'The team key' }) }),
  getTeamMaintainersQuery: t.Object({
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of maintainers to return in the response. Defaults to 20.',
      }),
    ),
    offset: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
      }),
    ),
  }),
  postTeamMembersParams: t.Object({ teamKey: t.String({ description: 'The team key' }) }),
  postTeamMembersBody: t.Form({
    file: t.Optional(t.File({ description: 'CSV file containing email addresses' })),
  }),
  getTeamRolesParams: t.Object({ teamKey: t.String({ description: 'The team key' }) }),
  getTeamRolesQuery: t.Object({
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of roles to return in the response. Defaults to 20.',
      }),
    ),
    offset: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
      }),
    ),
  }),
  getWorkflowTemplatesQuery: t.Object({
    summary: t.Optional(
      t.Boolean({
        description: 'Whether the entire template object or just a summary should be returned',
      }),
    ),
    search: t.Optional(
      t.String({ description: 'The substring in either the name or description of a template' }),
    ),
  }),
  deleteWorkflowTemplateParams: t.Object({
    templateKey: t.String({ description: 'The template key' }),
  }),
  getTokensQuery: t.Object({
    showAll: t.Optional(
      t.Boolean({
        description:
          "If set to true, and the authentication access token has the 'Admin' role, personal access tokens for all members will be retrieved.",
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of access tokens to return in the response. Defaults to 25.',
      }),
    ),
    offset: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
      }),
    ),
  }),
  getTokenParams: t.Object({ id: t.String({ description: 'The ID of the access token' }) }),
  deleteTokenParams: t.Object({
    id: t.String({ description: 'The ID of the access token to update' }),
  }),
  patchTokenParams: t.Object({
    id: t.String({ description: 'The ID of the access token to update' }),
  }),
  resetTokenParams: t.Object({
    id: t.String({ description: 'The ID of the access token to update' }),
  }),
  resetTokenQuery: t.Object({
    expiry: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'An expiration time for the old token key, expressed as a Unix epoch time in milliseconds. By default, the token will expire immediately.',
      }),
    ),
  }),
  getAIRunsUsageQuery: t.Object({
    from: t.Optional(
      t.String({
        description:
          'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
      }),
    ),
    to: t.Optional(
      t.String({
        description:
          'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
      }),
    ),
    projectKey: t.Optional(
      t.String({
        description:
          'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
      }),
    ),
    environmentKey: t.Optional(
      t.String({
        description:
          'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
      }),
    ),
    sdkName: t.Optional(
      t.String({
        description:
          'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
      }),
    ),
    sdkVersion: t.Optional(
      t.String({
        description:
          'An SDK version to filter results by. Can be specified multiple times, one query parameter per SDK version.',
      }),
    ),
    sdkType: t.Optional(
      t.String({
        description:
          'An SDK type to filter results by. Can be specified multiple times, one query parameter per SDK type.',
      }),
    ),
    groupBy: t.Optional(
      t.String({
        description:
          'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkVersion`, `sdkType`.',
      }),
    ),
    aggregationType: t.Optional(
      t.String({
        description:
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
      }),
    ),
    granularity: t.Optional(
      t.String({
        description:
          'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
      }),
    ),
  }),
  getContextsClientsideUsageQuery: t.Object({
    from: t.Optional(
      t.String({
        description:
          'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
      }),
    ),
    to: t.Optional(
      t.String({
        description:
          'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
      }),
    ),
    projectKey: t.Optional(
      t.String({
        description:
          'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
      }),
    ),
    environmentKey: t.Optional(
      t.String({
        description:
          'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
      }),
    ),
    contextKind: t.Optional(
      t.String({
        description:
          'A context kind to filter results by. Can be specified multiple times, one query parameter per context kind.',
      }),
    ),
    sdkName: t.Optional(
      t.String({
        description:
          'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
      }),
    ),
    anonymous: t.Optional(
      t.String({
        description:
          'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
      }),
    ),
    groupBy: t.Optional(
      t.String({
        description:
          'If specified, returns data for each distinct value of the given field. `contextKind` is always included as a grouping dimension. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkAppId`, `anonymousV2`.',
      }),
    ),
    aggregationType: t.Optional(
      t.String({
        description:
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
      }),
    ),
    granularity: t.Optional(
      t.String({
        description:
          'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
      }),
    ),
  }),
  getMAUClientsideUsageQuery: t.Object({
    from: t.Optional(
      t.String({
        description:
          'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
      }),
    ),
    to: t.Optional(
      t.String({
        description:
          'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
      }),
    ),
    projectKey: t.Optional(
      t.String({
        description:
          'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
      }),
    ),
    environmentKey: t.Optional(
      t.String({
        description:
          'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
      }),
    ),
    sdkName: t.Optional(
      t.String({
        description:
          'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
      }),
    ),
    anonymous: t.Optional(
      t.String({
        description:
          'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
      }),
    ),
    groupBy: t.Optional(
      t.String({
        description:
          'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkAppId`, `anonymousV2`.',
      }),
    ),
    aggregationType: t.Optional(
      t.String({
        description:
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
      }),
    ),
    granularity: t.Optional(
      t.String({
        description:
          'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
      }),
    ),
  }),
  getDataExportEventsUsageQuery: t.Object({
    from: t.Optional(
      t.String({
        description:
          'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
      }),
    ),
    to: t.Optional(
      t.String({
        description:
          'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
      }),
    ),
    projectKey: t.Optional(
      t.String({
        description:
          "A project key to filter results by. Without `groupBy=projectId`, filters to the project's current environments so retained pre-materialization usage remains visible. Can be specified multiple times, one query parameter per project key.",
      }),
    ),
    environmentKey: t.Optional(
      t.String({
        description:
          'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
      }),
    ),
    eventKind: t.Optional(
      t.String({
        description:
          'An event kind to filter results by. Can be specified multiple times, one query parameter per event kind.',
      }),
    ),
    destinationKind: t.Optional(
      t.String({
        description:
          'A Streaming configuration kind to filter results by. Values preserve raw product identity; `snowflake` is legacy Streaming Snowflake and is distinct from Warehouse `snowflake-v2`. Can be specified multiple times.<br/>Valid values: `kinesis`, `google-pubsub`, `mparticle`, `segment`, `azure-event-hubs`, `snowflake`, `unknown`.',
      }),
    ),
    groupBy: t.Optional(
      t.String({
        description:
          "If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension. `projectId` requires one or more explicit `projectKey` filters and is capped at 100 selected projects. `destinationId` returns one series per streaming destination with `destinationName` metadata, plus `destinationViewable` when the destination is in the current configuration. The destination's own kind is added as `destinationKind` only when you can view the destination. A kind requested with `groupBy=destinationKind` is returned unchanged. A destination ID absent from the current configuration is named `Unknown historical destination`. Destinations you cannot view are reported together in one `Unknown destination` series with `destinationId` `hidden` and `destinationViewable` `false`, one per combination of the other requested dimensions, such as `destinationKind`. Usage without a destination ID is one series with an empty `destinationId` named `Unattributed`.<br/>Valid values: `projectId`, `environmentId`, `eventKind`, `destinationKind`, `destinationId`.",
      }),
    ),
    aggregationType: t.Optional(
      t.String({
        description:
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
      }),
    ),
    granularity: t.Optional(
      t.String({
        description:
          'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
      }),
    ),
  }),
  getEvaluationsUsageParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    featureFlagKey: t.String({ description: 'The feature flag key' }),
  }),
  getEvaluationsUsageQuery: t.Object({
    from: t.Optional(
      t.String({
        description:
          'The series of data returned starts from this timestamp. Defaults to 30 days ago.',
      }),
    ),
    to: t.Optional(
      t.String({
        description:
          'The series of data returned ends at this timestamp. Defaults to the current time.',
      }),
    ),
    tz: t.Optional(
      t.String({
        description: 'The timezone to use for breaks between days when returning daily data.',
      }),
    ),
  }),
  getEventsUsageParams: t.Object({
    type: t.String({
      description: 'The type of event to retrieve. Must be either `received` or `published`.',
    }),
  }),
  getEventsUsageQuery: t.Object({
    from: t.Optional(
      t.String({
        description:
          'The series of data returned starts from this timestamp. Defaults to 24 hours ago.',
      }),
    ),
    to: t.Optional(
      t.String({
        description:
          'The series of data returned ends at this timestamp. Defaults to the current time.',
      }),
    ),
  }),
  getExperimentationEventsUsageQuery: t.Object({
    from: t.Optional(
      t.String({
        description:
          'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
      }),
    ),
    to: t.Optional(
      t.String({
        description:
          'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
      }),
    ),
    projectKey: t.Optional(
      t.String({
        description:
          "A project key to filter results by. Without `environmentKey`, filters to the project's current environments. Can be specified multiple times, one query parameter per project key.",
      }),
    ),
    environmentKey: t.Optional(
      t.String({
        description:
          'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
      }),
    ),
    eventKey: t.Optional(
      t.String({
        description:
          'An event key to filter results by. Can be specified multiple times, one query parameter per event key.',
      }),
    ),
    eventKind: t.Optional(
      t.String({
        description:
          'An event kind to filter results by. Can be specified multiple times, one query parameter per event kind.',
      }),
    ),
    groupBy: t.Optional(
      t.String({
        description:
          'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `environmentId`, `eventKey`, `eventKind`.',
      }),
    ),
    aggregationType: t.Optional(
      t.String({
        description:
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
      }),
    ),
    granularity: t.Optional(
      t.String({
        description:
          'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
      }),
    ),
  }),
  getExperimentationKeysUsageQuery: t.Object({
    from: t.Optional(
      t.String({
        description:
          'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
      }),
    ),
    to: t.Optional(
      t.String({
        description:
          'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
      }),
    ),
    projectKey: t.Optional(
      t.String({
        description:
          'A project key to filter results by. Without `environmentKey`, filters by project, including projects that currently have no environments. Can be specified multiple times, one query parameter per project key.',
      }),
    ),
    environmentKey: t.Optional(
      t.String({
        description:
          'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
      }),
    ),
    experimentId: t.Optional(
      t.String({
        description:
          'An experiment ID to filter results by. Can be specified multiple times, one query parameter per experiment ID.',
      }),
    ),
    groupBy: t.Optional(
      t.String({
        description:
          'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `experimentId`.',
      }),
    ),
    aggregationType: t.Optional(
      t.String({
        description:
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
      }),
    ),
    granularity: t.Optional(
      t.String({
        description:
          'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
      }),
    ),
  }),
  getMauUsageQuery: t.Object({
    from: t.Optional(
      t.String({
        description:
          'The series of data returned starts from this timestamp. Defaults to 30 days ago.',
      }),
    ),
    to: t.Optional(
      t.String({
        description:
          'The series of data returned ends at this timestamp. Defaults to the current time.',
      }),
    ),
    project: t.Optional(
      t.String({
        description:
          'A project key to filter results to. Can be specified multiple times, one query parameter per project key, to view data for multiple projects.',
      }),
    ),
    environment: t.Optional(
      t.String({
        description:
          'An environment key to filter results to. When using this parameter, exactly one project key must also be set. Can be specified multiple times as separate query parameters to view data for multiple environments within a single project.',
      }),
    ),
    sdktype: t.Optional(
      t.String({
        description:
          'An SDK type to filter results to. Can be specified multiple times, one query parameter per SDK type. Valid values: client, server',
      }),
    ),
    sdk: t.Optional(
      t.String({
        description:
          'An SDK name to filter results to. Can be specified multiple times, one query parameter per SDK.',
      }),
    ),
    anonymous: t.Optional(
      t.String({
        description: 'If specified, filters results to either anonymous or nonanonymous users.',
      }),
    ),
    groupby: t.Optional(
      t.String({
        description:
          'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions (for example, to group by both project and SDK). Valid values: project, environment, sdktype, sdk, anonymous, contextKind, sdkAppId',
      }),
    ),
    aggregationType: t.Optional(
      t.String({
        description:
          'If specified, queries for rolling 30-day, month-to-date, or daily incremental counts. Default is rolling 30-day. Valid values: rolling_30d, month_to_date, daily_incremental',
      }),
    ),
    contextKind: t.Optional(
      t.String({
        description:
          'Filters results to the specified context kinds. Can be specified multiple times, one query parameter per context kind. If not set, queries for the user context kind.',
      }),
    ),
  }),
  getMauUsageByCategoryQuery: t.Object({
    from: t.Optional(
      t.String({
        description:
          'The series of data returned starts from this timestamp. Defaults to 30 days ago.',
      }),
    ),
    to: t.Optional(
      t.String({
        description:
          'The series of data returned ends at this timestamp. Defaults to the current time.',
      }),
    ),
  }),
  getMauSdksByTypeQuery: t.Object({
    from: t.Optional(
      t.String({
        description:
          'The data returned starts from this timestamp. Defaults to seven days ago. The timestamp is in Unix milliseconds, for example, 1656694800000.',
      }),
    ),
    to: t.Optional(
      t.String({
        description:
          'The data returned ends at this timestamp. Defaults to the current time. The timestamp is in Unix milliseconds, for example, 1657904400000.',
      }),
    ),
    sdktype: t.Optional(
      t.String({
        description:
          'The type of SDK with monthly active users (MAU) to list. Must be either `client` or `server`.',
      }),
    ),
  }),
  getObservabilityErrorsUsageQuery: t.Object({
    from: t.Optional(
      t.String({
        description:
          'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
      }),
    ),
    to: t.Optional(
      t.String({
        description:
          'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
      }),
    ),
    projectKey: t.Optional(
      t.String({
        description:
          'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
      }),
    ),
    granularity: t.Optional(
      t.String({
        description:
          'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
      }),
    ),
    aggregationType: t.Optional(
      t.String({
        description:
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
      }),
    ),
  }),
  getObservabilityLogsUsageQuery: t.Object({
    from: t.Optional(
      t.String({
        description:
          'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
      }),
    ),
    to: t.Optional(
      t.String({
        description:
          'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
      }),
    ),
    projectKey: t.Optional(
      t.String({
        description:
          'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
      }),
    ),
    granularity: t.Optional(
      t.String({
        description:
          'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
      }),
    ),
    aggregationType: t.Optional(
      t.String({
        description:
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
      }),
    ),
  }),
  getObservabilityMetricsUsageQuery: t.Object({
    from: t.Optional(
      t.String({
        description:
          'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
      }),
    ),
    to: t.Optional(
      t.String({
        description:
          'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
      }),
    ),
    projectKey: t.Optional(
      t.String({
        description:
          'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
      }),
    ),
    granularity: t.Optional(
      t.String({
        description:
          'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `hourly`, `daily`, and `monthly`; **average** supports `hourly`, `daily`, and `monthly`.',
      }),
    ),
    aggregationType: t.Optional(
      t.String({
        description:
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `average`.',
      }),
    ),
  }),
  getObservabilitySessionsUsageQuery: t.Object({
    from: t.Optional(
      t.String({
        description:
          'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
      }),
    ),
    to: t.Optional(
      t.String({
        description:
          'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
      }),
    ),
    projectKey: t.Optional(
      t.String({
        description:
          'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
      }),
    ),
    granularity: t.Optional(
      t.String({
        description:
          'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
      }),
    ),
    aggregationType: t.Optional(
      t.String({
        description:
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
      }),
    ),
  }),
  getObservabilityTracesUsageQuery: t.Object({
    from: t.Optional(
      t.String({
        description:
          'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
      }),
    ),
    to: t.Optional(
      t.String({
        description:
          'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
      }),
    ),
    projectKey: t.Optional(
      t.String({
        description:
          'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
      }),
    ),
    granularity: t.Optional(
      t.String({
        description:
          'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
      }),
    ),
    aggregationType: t.Optional(
      t.String({
        description:
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
      }),
    ),
  }),
  getSdkAllVersionsQuery: t.Object({
    environmentId: t.Optional(t.String({ description: 'Filter to a specific environment ID.' })),
    projectId: t.Optional(t.String({ description: 'Filter to a specific project ID.' })),
    sdkName: t.Optional(t.String({ description: 'Filter to a specific SDK name.' })),
    sdkType: t.Optional(
      t.String({
        description: "Filter to a specific SDK type (for example, 'server', 'browser', 'mobile').",
      }),
    ),
    sdkAppId: t.Optional(t.String({ description: 'Filter to a specific SDK application ID.' })),
    connectionType: t.Optional(
      t.String({
        description: "Filter to a specific connection type (for example, 'direct', 'proxy').",
      }),
    ),
  }),
  getSdkAllVersionsResponse200: t.Array(SdkVersionDetailsRepSchema),
  getSdkVersionsDetailsResponse200: t.Array(SdkVersionDetailsRepSchema),
  getContextsServersideUsageQuery: t.Object({
    from: t.Optional(
      t.String({
        description:
          'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
      }),
    ),
    to: t.Optional(
      t.String({
        description:
          'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
      }),
    ),
    projectKey: t.Optional(
      t.String({
        description:
          'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
      }),
    ),
    environmentKey: t.Optional(
      t.String({
        description:
          'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
      }),
    ),
    contextKind: t.Optional(
      t.String({
        description:
          'A context kind to filter results by. Can be specified multiple times, one query parameter per context kind.',
      }),
    ),
    sdkName: t.Optional(
      t.String({
        description:
          'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
      }),
    ),
    anonymous: t.Optional(
      t.String({
        description:
          'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
      }),
    ),
    groupBy: t.Optional(
      t.String({
        description:
          'If specified, returns data for each distinct value of the given field. `contextKind` is always included as a grouping dimension. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkAppId`, `anonymousV2`.',
      }),
    ),
    aggregationType: t.Optional(
      t.String({
        description:
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
      }),
    ),
    granularity: t.Optional(
      t.String({
        description:
          'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
      }),
    ),
  }),
  getServiceConnectionsUsageQuery: t.Object({
    from: t.Optional(
      t.String({
        description:
          'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
      }),
    ),
    to: t.Optional(
      t.String({
        description:
          'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
      }),
    ),
    projectKey: t.Optional(
      t.String({
        description:
          'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
      }),
    ),
    environmentKey: t.Optional(
      t.String({
        description:
          'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
      }),
    ),
    connectionType: t.Optional(
      t.String({
        description:
          'A connection type to filter results by. Can be specified multiple times, one query parameter per connection type.',
      }),
    ),
    relayVersion: t.Optional(
      t.String({
        description:
          'A relay version to filter results by. Can be specified multiple times, one query parameter per relay version.',
      }),
    ),
    sdkName: t.Optional(
      t.String({
        description:
          'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
      }),
    ),
    sdkVersion: t.Optional(
      t.String({
        description:
          'An SDK version to filter results by. Can be specified multiple times, one query parameter per SDK version.',
      }),
    ),
    sdkType: t.Optional(
      t.String({
        description:
          'Deprecated. This endpoint reports server-side connections only, so `server` is the only value that returns data and omitting the parameter is equivalent. Any other value returns an empty series. To report client-side connections, use `GET /api/v2/usage/streams/{source}`.',
      }),
    ),
    sdkAppId: t.Optional(
      t.String({
        description:
          'An SDK app ID to filter results by. Can be specified multiple times, one query parameter per SDK app ID.',
      }),
    ),
    groupBy: t.Optional(
      t.String({
        description:
          'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `connectionType`, `relayVersion`, `sdkName`, `sdkVersion`, `sdkAppId`.<br/>`sdkType` is no longer offered: this endpoint reports server-side connections only, so grouping by it returns a single group. It is still accepted, for compatibility.',
      }),
    ),
    aggregationType: t.Optional(
      t.String({
        description:
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
      }),
    ),
    granularity: t.Optional(
      t.String({
        description:
          'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
      }),
    ),
  }),
  getStreamUsageParams: t.Object({
    source: t.String({
      description:
        'The source of streaming connections to describe. Must be either `client` or `server`.',
    }),
  }),
  getStreamUsageQuery: t.Object({
    from: t.Optional(
      t.String({
        description:
          'The series of data returned starts from this timestamp. Defaults to 30 days ago.',
      }),
    ),
    to: t.Optional(
      t.String({
        description:
          'The series of data returned ends at this timestamp. Defaults to the current time.',
      }),
    ),
    tz: t.Optional(
      t.String({
        description: 'The timezone to use for breaks between days when returning daily data.',
      }),
    ),
  }),
  getStreamUsageBySdkVersionParams: t.Object({
    source: t.String({
      description:
        'The source of streaming connections to describe. Must be either `client` or `server`.',
    }),
  }),
  getStreamUsageBySdkVersionQuery: t.Object({
    from: t.Optional(
      t.String({
        description:
          'The series of data returned starts from this timestamp. Defaults to 24 hours ago.',
      }),
    ),
    to: t.Optional(
      t.String({
        description:
          'The series of data returned ends at this timestamp. Defaults to the current time.',
      }),
    ),
    tz: t.Optional(
      t.String({
        description: 'The timezone to use for breaks between days when returning daily data.',
      }),
    ),
    sdk: t.Optional(
      t.String({
        description:
          'If included, this filters the returned series to only those that match this SDK name.',
      }),
    ),
    version: t.Optional(
      t.String({
        description:
          'If included, this filters the returned series to only those that match this SDK version.',
      }),
    ),
  }),
  getStreamUsageSdkversionParams: t.Object({
    source: t.String({
      description:
        'The source of streaming connections to describe. Must be either `client` or `server`.',
    }),
  }),
  getContextsTotalUsageQuery: t.Object({
    from: t.Optional(
      t.String({
        description:
          'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
      }),
    ),
    to: t.Optional(
      t.String({
        description:
          'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
      }),
    ),
    projectKey: t.Optional(
      t.String({
        description:
          'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
      }),
    ),
    environmentKey: t.Optional(
      t.String({
        description:
          'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
      }),
    ),
    contextKind: t.Optional(
      t.String({
        description:
          'A context kind to filter results by. Can be specified multiple times, one query parameter per context kind.',
      }),
    ),
    sdkName: t.Optional(
      t.String({
        description:
          'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
      }),
    ),
    sdkType: t.Optional(
      t.String({
        description:
          'An SDK type to filter results by. Can be specified multiple times, one query parameter per SDK type.',
      }),
    ),
    anonymous: t.Optional(
      t.String({
        description:
          'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
      }),
    ),
    groupBy: t.Optional(
      t.String({
        description:
          'If specified, returns data for each distinct value of the given field. `contextKind` is always included as a grouping dimension. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkType`, `sdkAppId`, `anonymousV2`.',
      }),
    ),
    aggregationType: t.Optional(
      t.String({
        description:
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
      }),
    ),
    granularity: t.Optional(
      t.String({
        description:
          'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
      }),
    ),
  }),
  getMAUTotalUsageQuery: t.Object({
    from: t.Optional(
      t.String({
        description:
          'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
      }),
    ),
    to: t.Optional(
      t.String({
        description:
          'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
      }),
    ),
    projectKey: t.Optional(
      t.String({
        description:
          'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
      }),
    ),
    environmentKey: t.Optional(
      t.String({
        description:
          'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
      }),
    ),
    sdkName: t.Optional(
      t.String({
        description:
          'An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name.',
      }),
    ),
    sdkType: t.Optional(
      t.String({
        description:
          'An SDK type to filter results by. Can be specified multiple times, one query parameter per SDK type.',
      }),
    ),
    anonymous: t.Optional(
      t.String({
        description:
          'An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`.',
      }),
    ),
    groupBy: t.Optional(
      t.String({
        description:
          'If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkType`, `sdkAppId`, `anonymousV2`.',
      }),
    ),
    aggregationType: t.Optional(
      t.String({
        description:
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
      }),
    ),
    granularity: t.Optional(
      t.String({
        description:
          'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
      }),
    ),
  }),
  getVegaAIUsageQuery: t.Object({
    from: t.Optional(
      t.String({
        description:
          'The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month.',
      }),
    ),
    to: t.Optional(
      t.String({
        description:
          'The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time.',
      }),
    ),
    projectKey: t.Optional(
      t.String({
        description:
          'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
      }),
    ),
    granularity: t.Optional(
      t.String({
        description:
          'Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only.',
      }),
    ),
    aggregationType: t.Optional(
      t.String({
        description:
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`.',
      }),
    ),
  }),
  getWarehouseExportUsageQuery: t.Object({
    from: t.Optional(
      t.String({
        description:
          'The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month.',
      }),
    ),
    to: t.Optional(
      t.String({
        description:
          'The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time.',
      }),
    ),
    projectKey: t.Optional(
      t.String({
        description:
          'A project key to filter results by. Can be specified multiple times, one query parameter per project key.',
      }),
    ),
    environmentKey: t.Optional(
      t.String({
        description:
          'An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key.',
      }),
    ),
    destinationKind: t.Optional(
      t.String({
        description:
          'A Warehouse configuration kind to filter results by. Cannot be combined with `destination`. Can be specified multiple times.<br/>Valid values: `snowflake-v2`, `databricks`, `bigquery`, `redshift`, `clickhouse`, `s3`.',
      }),
    ),
    destination: t.Optional(
      t.String({
        description:
          'A Warehouse configuration kind to filter results by. Cannot be combined with `destinationKind`. Existing behavior is unchanged. Can be specified multiple times.<br/>Valid values: `snowflake-v2`, `databricks`, `bigquery`, `redshift`, `clickhouse`.',
      }),
    ),
    groupBy: t.Optional(
      t.String({
        description:
          "If specified, returns data for each distinct value of the given field. Can be specified multiple times.<br/>Valid values: `projectId`, `environmentId`, `destination`, `destinationKind`, `destinationId`. `destination` and `destinationKind` return the same raw Warehouse configuration kinds. `destinationId` returns one series per warehouse destination with `destinationName` metadata. When a current destination you can view matches, its `destinationId` is the LaunchDarkly destination ID, with `destinationViewable`. Otherwise, it is the warehouse provider's destination ID, named `Unknown destination`. The destination's own kind is added as `destinationKind` only when you can view the destination. A kind requested with `groupBy=destinationKind` is returned unchanged. Destinations you cannot view are reported together in one `Unknown destination` series with `destinationId` `hidden` and `destinationViewable` `false`, one per combination of the other requested dimensions, such as `destinationKind`. Usage without a destination ID is one series with an empty `destinationId` named `Unattributed`.",
      }),
    ),
    aggregationType: t.Optional(
      t.String({
        description:
          'Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`.',
      }),
    ),
    granularity: t.Optional(
      t.String({
        description:
          'Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`.',
      }),
    ),
  }),
  getSearchUsersParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
  }),
  getSearchUsersQuery: t.Object({
    q: t.Optional(
      t.String({
        description:
          'Full-text search for users based on name, first name, last name, e-mail address, or key',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Specifies the maximum number of items in the collection to return (max: 50, default: 20)',
      }),
    ),
    searchAfter: t.Optional(
      t.String({
        description:
          'Limits results to users with sort values after the value you specify. You can use this for pagination, but we recommend using the `next` link we provide instead.',
      }),
    ),
    filter: t.Optional(
      t.String({
        description:
          'A comma-separated list of user attribute filters. Each filter is in the form of attributeKey:attributeValue',
      }),
    ),
  }),
  getUsersParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
  }),
  getUsersQuery: t.Object({
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of elements to return per page',
      }),
    ),
    searchAfter: t.Optional(
      t.String({
        description:
          'Limits results to users with sort values after the value you specify. You can use this for pagination, but we recommend using the `next` link we provide instead.',
      }),
    ),
  }),
  getUserParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    userKey: t.String({ description: 'The user key' }),
  }),
  getUserFlagSettingsParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    userKey: t.String({ description: 'The user key' }),
  }),
  getUserFlagSettingParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    userKey: t.String({ description: 'The user key' }),
    featureFlagKey: t.String({ description: 'The feature flag key' }),
  }),
  putFlagSettingParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    userKey: t.String({ description: 'The user key' }),
    featureFlagKey: t.String({ description: 'The feature flag key' }),
  }),
  getExpiringFlagsForUserParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
  }),
  patchExpiringFlagsForUserParams: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
  }),
  getWebhookParams: t.Object({ id: t.String({ description: 'The ID of the webhook' }) }),
  deleteWebhookParams: t.Object({
    id: t.String({ description: 'The ID of the webhook to delete' }),
  }),
  patchWebhookParams: t.Object({
    id: t.String({ description: 'The ID of the webhook to update' }),
  }),
  getTagsQuery: t.Object({
    kind: t.Optional(t.Array(t.String())),
    pre: t.Optional(t.String()),
    archived: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    asOf: t.Optional(t.String()),
  }),
  getDataExportProjectRankingQuery: t.Object({
    from: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    to: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    source: t.Optional(t.String({ default: 'streaming' })),
    dimension: t.Optional(t.String({ default: 'project' })),
    projectKey: t.Optional(t.Array(t.String())),
    search: t.Optional(t.String()),
    cursor: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 5 })),
  }),
  getAIConfigTargetingParams: t.Object({ projectKey: t.String(), configKey: t.String() }),
  patchAIConfigTargetingParams: t.Object({ projectKey: t.String(), configKey: t.String() }),
  getAIConfigsParams: t.Object({ projectKey: t.String() }),
  getAIConfigsQuery: t.Object({
    sort: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    filter: t.Optional(t.String()),
  }),
  postAIConfigParams: t.Object({ projectKey: t.String() }),
  getAIConfigParams: t.Object({ projectKey: t.String(), configKey: t.String() }),
  deleteAIConfigParams: t.Object({ projectKey: t.String(), configKey: t.String() }),
  patchAIConfigParams: t.Object({ projectKey: t.String(), configKey: t.String() }),
  postAIConfigVariationParams: t.Object({ projectKey: t.String(), configKey: t.String() }),
  getAIConfigVariationParams: t.Object({
    projectKey: t.String(),
    configKey: t.String(),
    variationKey: t.String(),
  }),
  deleteAIConfigVariationParams: t.Object({
    projectKey: t.String(),
    configKey: t.String(),
    variationKey: t.String(),
  }),
  patchAIConfigVariationParams: t.Object({
    projectKey: t.String(),
    configKey: t.String(),
    variationKey: t.String(),
  }),
  getAIConfigQuickStatsParams: t.Object({ projectKey: t.String() }),
  getAIConfigQuickStatsQuery: t.Object({ env: t.String() }),
  getAIConfigMetricsParams: t.Object({ projectKey: t.String(), configKey: t.String() }),
  getAIConfigMetricsQuery: t.Object({
    from: t.Integer({ maximum: 9007199254740991 }),
    to: t.Integer({ maximum: 9007199254740991 }),
    env: t.String(),
    contextKind: t.Optional(t.String()),
    contextKey: t.Optional(t.String()),
    includeShadow: t.Optional(t.Boolean()),
  }),
  getAIConfigMetricsByVariationParams: t.Object({ projectKey: t.String(), configKey: t.String() }),
  getAIConfigMetricsByVariationQuery: t.Object({
    from: t.Integer({ maximum: 9007199254740991 }),
    to: t.Integer({ maximum: 9007199254740991 }),
    env: t.String(),
    contextKind: t.Optional(t.String()),
    contextKey: t.Optional(t.String()),
    includeShadow: t.Optional(t.Boolean()),
  }),
  postRestrictedModelsParams: t.Object({ projectKey: t.String() }),
  deleteRestrictedModelsParams: t.Object({ projectKey: t.String() }),
  listModelConfigsParams: t.Object({ projectKey: t.String() }),
  listModelConfigsQuery: t.Object({
    restricted: t.Optional(t.Boolean()),
    sort: t.Optional(t.String()),
    filter: t.Optional(t.String()),
  }),
  listModelConfigsResponse200: t.Array(ModelConfigSchema),
  postModelConfigParams: t.Object({ projectKey: t.String() }),
  getModelConfigParams: t.Object({ projectKey: t.String(), modelConfigKey: t.String() }),
  getModelConfigQuery: t.Object({
    version: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
  }),
  deleteModelConfigParams: t.Object({ projectKey: t.String(), modelConfigKey: t.String() }),
  patchModelConfigParams: t.Object({ projectKey: t.String(), modelConfigKey: t.String() }),
  listModelConfigVersionsParams: t.Object({ projectKey: t.String(), modelConfigKey: t.String() }),
  listModelConfigVersionsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listAIToolsParams: t.Object({ projectKey: t.String() }),
  listAIToolsQuery: t.Object({
    sort: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    filter: t.Optional(t.String()),
  }),
  postAIToolParams: t.Object({ projectKey: t.String() }),
  listAIToolVersionsParams: t.Object({ projectKey: t.String(), toolKey: t.String() }),
  listAIToolVersionsQuery: t.Object({
    sort: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listAIToolReferencesParams: t.Object({ projectKey: t.String(), toolKey: t.String() }),
  listAIToolReferencesQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getAIToolParams: t.Object({ projectKey: t.String(), toolKey: t.String() }),
  deleteAIToolParams: t.Object({ projectKey: t.String(), toolKey: t.String() }),
  patchAIToolParams: t.Object({ projectKey: t.String(), toolKey: t.String() }),
  listPromptSnippetsParams: t.Object({ projectKey: t.String() }),
  listPromptSnippetsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    filter: t.Optional(t.String()),
  }),
  postPromptSnippetParams: t.Object({ projectKey: t.String() }),
  getPromptSnippetParams: t.Object({ projectKey: t.String(), snippetKey: t.String() }),
  deletePromptSnippetParams: t.Object({ projectKey: t.String(), snippetKey: t.String() }),
  patchPromptSnippetParams: t.Object({ projectKey: t.String(), snippetKey: t.String() }),
  listPromptSnippetReferencesParams: t.Object({ projectKey: t.String(), snippetKey: t.String() }),
  listPromptSnippetReferencesQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listPromptSnippetVersionsParams: t.Object({ projectKey: t.String(), snippetKey: t.String() }),
  listPromptSnippetVersionsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listAgentSkillsParams: t.Object({ projectKey: t.String() }),
  listAgentSkillsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    filter: t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
  postAgentSkillParams: t.Object({ projectKey: t.String() }),
  getAgentSkillParams: t.Object({ projectKey: t.String(), skillKey: t.String() }),
  deleteAgentSkillParams: t.Object({ projectKey: t.String(), skillKey: t.String() }),
  patchAgentSkillParams: t.Object({ projectKey: t.String(), skillKey: t.String() }),
  listAgentSkillReferencesParams: t.Object({ projectKey: t.String(), skillKey: t.String() }),
  listAgentSkillReferencesQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listAgentSkillVersionsParams: t.Object({ projectKey: t.String(), skillKey: t.String() }),
  listAgentSkillVersionsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listAgentGraphsParams: t.Object({ projectKey: t.String() }),
  listAgentGraphsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    filter: t.Optional(t.String()),
  }),
  listAgentGraphsHeaders: t.Object({ 'ld-api-version': t.Literal('beta') }),
  postAgentGraphParams: t.Object({ projectKey: t.String() }),
  postAgentGraphHeaders: t.Object({ 'ld-api-version': t.Literal('beta') }),
  getAgentGraphParams: t.Object({ projectKey: t.String(), graphKey: t.String() }),
  getAgentGraphHeaders: t.Object({ 'ld-api-version': t.Literal('beta') }),
  deleteAgentGraphParams: t.Object({ projectKey: t.String(), graphKey: t.String() }),
  deleteAgentGraphHeaders: t.Object({ 'ld-api-version': t.Literal('beta') }),
  patchAgentGraphParams: t.Object({ projectKey: t.String(), graphKey: t.String() }),
  patchAgentGraphHeaders: t.Object({ 'ld-api-version': t.Literal('beta') }),
  listAgentOptimizationsParams: t.Object({ projectKey: t.String() }),
  listAgentOptimizationsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    filter: t.Optional(t.String()),
  }),
  postAgentOptimizationParams: t.Object({ projectKey: t.String() }),
  getAgentOptimizationParams: t.Object({ projectKey: t.String(), optimizationKey: t.String() }),
  deleteAgentOptimizationParams: t.Object({ projectKey: t.String(), optimizationKey: t.String() }),
  patchAgentOptimizationParams: t.Object({ projectKey: t.String(), optimizationKey: t.String() }),
  listAgentOptimizationResultsParams: t.Object({
    projectKey: t.String(),
    optimizationKey: t.String(),
  }),
  listAgentOptimizationResultsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  postAgentOptimizationResultParams: t.Object({
    projectKey: t.String(),
    optimizationKey: t.String(),
  }),
  listAllAgentOptimizationResultsParams: t.Object({
    projectKey: t.String(),
    optimizationKey: t.String(),
  }),
  listAllAgentOptimizationResultsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listAgentOptimizationRunsParams: t.Object({
    projectKey: t.String(),
    optimizationKey: t.String(),
  }),
  listAgentOptimizationRunsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  deleteAgentOptimizationRunParams: t.Object({
    projectKey: t.String(),
    optimizationKey: t.String(),
    runId: t.String({ format: 'uuid' }),
  }),
  deleteAgentOptimizationRunHeaders: t.Object({ 'ld-api-version': t.Literal('beta') }),
  listAgentOptimizationResultsByRunIdParams: t.Object({
    projectKey: t.String(),
    optimizationKey: t.String(),
    runId: t.String({ format: 'uuid' }),
  }),
  patchAgentOptimizationResultParams: t.Object({
    projectKey: t.String(),
    optimizationKey: t.String(),
    resultId: t.String({ format: 'uuid' }),
  }),
  getAnnouncementsPublicQuery: t.Object({
    status: t.Optional(t.UnionEnum(['active', 'inactive', 'scheduled'], { default: undefined })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  deleteAnnouncementPublicParams: t.Object({ announcementId: t.String() }),
  updateAnnouncementPublicParams: t.Object({ announcementId: t.String() }),
  getApprovalRequestSettingsParams: t.Object({ projectKey: t.String() }),
  getApprovalRequestSettingsQuery: t.Object({
    environmentKey: t.Optional(t.String()),
    resourceKind: t.Optional(t.String()),
    expand: t.Optional(t.String()),
  }),
  getApprovalRequestSettingsHeaders: t.Object({ 'ld-api-version': t.Literal('beta') }),
  patchApprovalRequestSettingsParams: t.Object({ projectKey: t.String() }),
  patchApprovalRequestSettingsHeaders: t.Object({ 'ld-api-version': t.Literal('beta') }),
  getViewsParams: t.Object({ projectKey: t.String() }),
  getViewsQuery: t.Object({
    sort: t.Optional(t.UnionEnum(['key', 'name', 'updatedAt'], { default: undefined })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    filter: t.Optional(t.String()),
    expand: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'flagsSummary',
            'segmentsSummary',
            'metricsSummary',
            'aiConfigsSummary',
            'resourceSummary',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  createViewParams: t.Object({ projectKey: t.String() }),
  getViewParams: t.Object({ projectKey: t.String(), viewKey: t.String() }),
  getViewQuery: t.Object({
    sort: t.Optional(t.UnionEnum(['key', 'name', 'updatedAt'], { default: undefined })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    filter: t.Optional(t.String()),
    expand: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'allFlags',
            'allSegments',
            'allMetrics',
            'allAIConfigs',
            'allResources',
            'maintainer',
            'flagsSummary',
            'segmentsSummary',
            'metricsSummary',
            'aiConfigsSummary',
            'resourceSummary',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  deleteViewParams: t.Object({ projectKey: t.String(), viewKey: t.String() }),
  updateViewParams: t.Object({ projectKey: t.String(), viewKey: t.String() }),
  linkResourceParams: t.Object({
    projectKey: t.String(),
    viewKey: t.String(),
    resourceType: t.UnionEnum(['flags', 'segments', 'aiConfigs'], { default: undefined }),
  }),
  unlinkResourceParams: t.Object({
    projectKey: t.String(),
    viewKey: t.String(),
    resourceType: t.UnionEnum(['flags', 'segments', 'aiConfigs'], { default: undefined }),
  }),
  getLinkedResourcesParams: t.Object({
    projectKey: t.String(),
    viewKey: t.String(),
    resourceType: t.UnionEnum(['flags', 'segments', 'aiConfigs'], { default: undefined }),
  }),
  getLinkedResourcesQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.UnionEnum(['linkedAt', 'name'], { default: 'linkedAt' })),
    query: t.Optional(t.String()),
    filter: t.Optional(t.String()),
    expand: t.Optional(
      t.Array(t.UnionEnum(['maintainer', 'resourceDetails'], { default: undefined })),
    ),
  }),
  getLinkedViewsParams: t.Object({
    projectKey: t.String(),
    resourceType: t.UnionEnum(['flags', 'segments', 'aiConfigs'], { default: undefined }),
    resourceKey: t.String(),
  }),
  getLinkedViewsQuery: t.Object({
    environmentId: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listEnvironmentReleasesParams: t.Object({
    projectKey: t.String(),
    featureFlagKey: t.String(),
    environmentKey: t.String(),
  }),
  listEnvironmentReleasesQuery: t.Object({
    filter: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 25 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    _snapshot: t.Optional(t.String()),
  }),
  listEnvironmentReleasesHeaders: t.Object({ 'ld-api-version': t.Literal('beta') }),
  startEnvironmentReleaseParams: t.Object({
    projectKey: t.String(),
    featureFlagKey: t.String(),
    environmentKey: t.String(),
  }),
  startEnvironmentReleaseHeaders: t.Object({ 'ld-api-version': t.Literal('beta') }),
  getEnvironmentReleaseParams: t.Object({
    projectKey: t.String(),
    featureFlagKey: t.String(),
    environmentKey: t.String(),
    releaseId: t.String({ format: 'uuid' }),
  }),
  getEnvironmentReleaseQuery: t.Object({
    expand: t.Optional(t.Array(t.Literal('metrics'), { uniqueItems: true })),
  }),
  getEnvironmentReleaseHeaders: t.Object({ 'ld-api-version': t.Literal('beta') }),
  stopEnvironmentReleaseParams: t.Object({
    projectKey: t.String(),
    featureFlagKey: t.String(),
    environmentKey: t.String(),
    releaseId: t.String({ format: 'uuid' }),
  }),
  stopEnvironmentReleaseHeaders: t.Object({ 'ld-api-version': t.Literal('beta') }),
  GetEnvironmentReleasePlansParams: t.Object({
    projectKey: t.String(),
    environmentKey: t.String(),
  }),
  GetEnvironmentReleasePlansQuery: t.Object({
    filter: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GetEnvironmentReleasePlansHeaders: t.Object({ 'ld-api-version': t.Literal('beta') }),
  PostEnvironmentReleasePlanParams: t.Object({
    projectKey: t.String(),
    environmentKey: t.String(),
  }),
  PostEnvironmentReleasePlanHeaders: t.Object({ 'ld-api-version': t.Literal('beta') }),
  GetEnvironmentReleasePlanParams: t.Object({
    projectKey: t.String(),
    environmentKey: t.String(),
    releasePlanKey: t.String(),
  }),
  GetEnvironmentReleasePlanHeaders: t.Object({ 'ld-api-version': t.Literal('beta') }),
  PutEnvironmentReleasePlanParams: t.Object({
    projectKey: t.String(),
    environmentKey: t.String(),
    releasePlanKey: t.String(),
  }),
  PutEnvironmentReleasePlanHeaders: t.Object({ 'ld-api-version': t.Literal('beta') }),
  DeleteEnvironmentReleasePlanParams: t.Object({
    projectKey: t.String(),
    environmentKey: t.String(),
    releasePlanKey: t.String(),
  }),
  DeleteEnvironmentReleasePlanHeaders: t.Object({ 'ld-api-version': t.Literal('beta') }),
  GetDefaultEnvironmentReleasePlanParams: t.Object({
    projectKey: t.String(),
    environmentKey: t.String(),
  }),
  GetDefaultEnvironmentReleasePlanHeaders: t.Object({ 'ld-api-version': t.Literal('beta') }),
  PutDefaultEnvironmentReleasePlanParams: t.Object({
    projectKey: t.String(),
    environmentKey: t.String(),
  }),
  PutDefaultEnvironmentReleasePlanHeaders: t.Object({ 'ld-api-version': t.Literal('beta') }),
  DeleteDefaultEnvironmentReleasePlanParams: t.Object({
    projectKey: t.String(),
    environmentKey: t.String(),
  }),
  DeleteDefaultEnvironmentReleasePlanHeaders: t.Object({ 'ld-api-version': t.Literal('beta') }),
  listFlagReleasePlansParams: t.Object({ projectKey: t.String({ minLength: 1 }) }),
  listFlagReleasePlansQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50, default: 25 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
  }),
  listFlagReleasePlansHeaders: t.Object({ 'ld-api-version': t.Literal('beta') }),
  createFlagReleasePlanParams: t.Object({ projectKey: t.String({ minLength: 1 }) }),
  createFlagReleasePlanHeaders: t.Object({ 'ld-api-version': t.Literal('beta') }),
  getFlagReleasePlanParams: t.Object({
    projectKey: t.String({ minLength: 1 }),
    planKey: t.String({ minLength: 1 }),
  }),
  getFlagReleasePlanHeaders: t.Object({ 'ld-api-version': t.Literal('beta') }),
  updateFlagReleasePlanParams: t.Object({
    projectKey: t.String({ minLength: 1 }),
    planKey: t.String({ minLength: 1 }),
  }),
  updateFlagReleasePlanHeaders: t.Object({ 'ld-api-version': t.Literal('beta') }),
  deleteFlagReleasePlanParams: t.Object({
    projectKey: t.String({ minLength: 1 }),
    planKey: t.String({ minLength: 1 }),
  }),
  deleteFlagReleasePlanHeaders: t.Object({ 'ld-api-version': t.Literal('beta') }),
  getSegmentScheduledChangesParams: t.Object({
    projectKey: t.String(),
    environmentKey: t.String(),
    segmentKey: t.String(),
  }),
  postSegmentScheduledChangeParams: t.Object({
    projectKey: t.String(),
    environmentKey: t.String(),
    segmentKey: t.String(),
  }),
  getSegmentScheduledChangeParams: t.Object({
    projectKey: t.String(),
    environmentKey: t.String(),
    segmentKey: t.String(),
    id: t.String(),
  }),
  deleteSegmentScheduledChangeParams: t.Object({
    projectKey: t.String(),
    environmentKey: t.String(),
    segmentKey: t.String(),
    id: t.String(),
  }),
  patchSegmentScheduledChangeParams: t.Object({
    projectKey: t.String(),
    environmentKey: t.String(),
    segmentKey: t.String(),
    id: t.String(),
  }),
  getIpAllowlistQuery: t.Object({
    search: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  deleteIpAllowlistEntryParams: t.Object({ id: t.String() }),
  patchIpAllowlistEntryParams: t.Object({ id: t.String() }),
  getProjectSdkKeysParams: t.Object({ projectKey: t.String() }),
  getProjectSdkKeysQuery: t.Object({
    filter: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    expand: t.Optional(t.String()),
    sort: t.Optional(
      t.UnionEnum(['createdAt', '-createdAt', 'environmentKey'], { default: undefined }),
    ),
  }),
  getProjectSdkKeysHeaders: t.Object({ 'ld-api-version': t.Literal('beta') }),
  getSdkKeysParams: t.Object({ projectKey: t.String(), environmentKey: t.String() }),
  getSdkKeysQuery: t.Object({
    filter: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.UnionEnum(['createdAt', '-createdAt'], { default: undefined })),
  }),
  getSdkKeysHeaders: t.Object({ 'ld-api-version': t.Literal('beta') }),
  postSdkKeyParams: t.Object({ projectKey: t.String(), environmentKey: t.String() }),
  postSdkKeyHeaders: t.Object({ 'ld-api-version': t.Literal('beta') }),
  getSdkKeyByKeyParams: t.Object({
    projectKey: t.String(),
    environmentKey: t.String(),
    sdkKeyKey: t.String(),
  }),
  getSdkKeyByKeyHeaders: t.Object({ 'ld-api-version': t.Literal('beta') }),
  deleteSdkKeyByKeyParams: t.Object({
    projectKey: t.String(),
    environmentKey: t.String(),
    sdkKeyKey: t.String(),
  }),
  deleteSdkKeyByKeyHeaders: t.Object({ 'ld-api-version': t.Literal('beta') }),
  patchSdkKeyByKeyParams: t.Object({
    projectKey: t.String(),
    environmentKey: t.String(),
    sdkKeyKey: t.String(),
  }),
  patchSdkKeyByKeyQuery: t.Object({
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  patchSdkKeyByKeyHeaders: t.Object({ 'ld-api-version': t.Literal('beta') }),
  putSdkKeyViewsParams: t.Object({
    projectKey: t.String(),
    environmentKey: t.String(),
    sdkKeyKey: t.String(),
  }),
  putSdkKeyViewsQuery: t.Object({ expand: t.Optional(t.String()) }),
  putSdkKeyViewsHeaders: t.Object({ 'ld-api-version': t.Literal('beta') }),
  listAdaptiveTriggersParams: t.Object({ projectKey: t.String(), environmentKey: t.String() }),
  listAdaptiveTriggersQuery: t.Object({
    resourceKind: t.UnionEnum(['flag', 'ai-config'], { default: undefined }),
    resourceKey: t.String(),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50, default: 25 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
  }),
  postAdaptiveTriggerParams: t.Object({ projectKey: t.String(), environmentKey: t.String() }),
  getAdaptiveTriggerParams: t.Object({
    projectKey: t.String(),
    environmentKey: t.String(),
    triggerID: t.String({ format: 'uuid' }),
  }),
  deleteAdaptiveTriggerParams: t.Object({
    projectKey: t.String(),
    environmentKey: t.String(),
    triggerID: t.String({ format: 'uuid' }),
  }),
  patchAdaptiveTriggerParams: t.Object({
    projectKey: t.String(),
    environmentKey: t.String(),
    triggerID: t.String({ format: 'uuid' }),
  }),
  postEnableAdaptiveTriggerParams: t.Object({
    projectKey: t.String(),
    environmentKey: t.String(),
    triggerID: t.String({ format: 'uuid' }),
  }),
  postDisableAdaptiveTriggerParams: t.Object({
    projectKey: t.String(),
    environmentKey: t.String(),
    triggerID: t.String({ format: 'uuid' }),
  }),
  getDeploymentFrequencyChartQuery: t.Object({
    projectKey: t.Optional(t.String({ description: 'The project key' })),
    environmentKey: t.Optional(t.String({ description: 'The environment key' })),
    applicationKey: t.Optional(
      t.String({ description: 'Comma separated list of application keys' }),
    ),
    from: t.Optional(t.Date()),
    to: t.Optional(t.Date()),
    bucketType: t.Optional(
      t.String({
        description:
          'Specify type of bucket. Options: `rolling`, `hour`, `day`. Default: `rolling`.',
      }),
    ),
    bucketMs: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Duration of intervals for x-axis in milliseconds. Default value is one day (`86400000` milliseconds).',
      }),
    ),
    groupBy: t.Optional(t.String({ description: 'Options: `application`, `kind`' })),
    expand: t.Optional(t.String({ description: 'Options: `metrics`' })),
  }),
  getStaleFlagsChartQuery: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    applicationKey: t.Optional(
      t.String({ description: 'Comma separated list of application keys' }),
    ),
    groupBy: t.Optional(
      t.String({ description: 'Property to group results by. Options: `maintainer`' }),
    ),
    maintainerId: t.Optional(
      t.String({
        description: 'Comma-separated list of individual maintainers to filter results.',
      }),
    ),
    maintainerTeamKey: t.Optional(
      t.String({ description: 'Comma-separated list of team maintainer keys to filter results.' }),
    ),
    expand: t.Optional(t.String({ description: 'Options: `metrics`' })),
  }),
  getFlagStatusChartQuery: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    applicationKey: t.Optional(
      t.String({ description: 'Comma separated list of application keys' }),
    ),
  }),
  getLeadTimeChartQuery: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.Optional(t.String({ description: 'The environment key' })),
    applicationKey: t.Optional(
      t.String({ description: 'Comma separated list of application keys' }),
    ),
    from: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Unix timestamp in milliseconds. Default value is 7 days ago.',
      }),
    ),
    to: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Unix timestamp in milliseconds. Default value is now.',
      }),
    ),
    bucketType: t.Optional(
      t.String({
        description:
          'Specify type of bucket. Options: `rolling`, `hour`, `day`. Default: `rolling`.',
      }),
    ),
    bucketMs: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Duration of intervals for x-axis in milliseconds. Default value is one day (`86400000` milliseconds).',
      }),
    ),
    groupBy: t.Optional(
      t.String({ description: 'Options: `application`, `stage`. Default: `stage`.' }),
    ),
    expand: t.Optional(t.String({ description: 'Options: `metrics`, `percentiles`.' })),
  }),
  getReleaseFrequencyChartQuery: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    applicationKey: t.Optional(
      t.String({ description: 'Comma separated list of application keys' }),
    ),
    hasExperiments: t.Optional(
      t.Boolean({
        format: 'boolean',
        description:
          'Filter events to those associated with an experiment (`true`) or without an experiment (`false`)',
      }),
    ),
    global: t.Optional(
      t.String({
        description:
          'Filter to include or exclude global events. Default value is `include`. Options: `include`, `exclude`',
      }),
    ),
    groupBy: t.Optional(
      t.String({ description: 'Property to group results by. Options: `impact`' }),
    ),
    from: t.Optional(t.Date()),
    to: t.Optional(t.Date()),
    bucketType: t.Optional(
      t.String({
        description:
          'Specify type of bucket. Options: `rolling`, `hour`, `day`. Default: `rolling`.',
      }),
    ),
    bucketMs: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Duration of intervals for x-axis in milliseconds. Default value is one day (`86400000` milliseconds).',
      }),
    ),
    expand: t.Optional(t.String({ description: 'Options: `metrics`' })),
  }),
  getDeploymentsQuery: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    applicationKey: t.Optional(
      t.String({ description: 'Comma separated list of application keys' }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of deployments to return. Default is 20. Maximum allowed is 100.',
      }),
    ),
    expand: t.Optional(
      t.String({
        description: 'Expand properties in response. Options: `pullRequests`, `flagReferences`',
      }),
    ),
    from: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Unix timestamp in milliseconds. Default value is 7 days ago.',
      }),
    ),
    to: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Unix timestamp in milliseconds. Default value is now.',
      }),
    ),
    after: t.Optional(t.String({ description: 'Identifier used for pagination' })),
    before: t.Optional(t.String({ description: 'Identifier used for pagination' })),
    kind: t.Optional(t.String({ description: 'The deployment kind' })),
    status: t.Optional(t.String({ description: 'The deployment status' })),
  }),
  getDeploymentParams: t.Object({ deploymentID: t.String({ description: 'The deployment ID' }) }),
  getDeploymentQuery: t.Object({
    expand: t.Optional(
      t.String({
        description: 'Expand properties in response. Options: `pullRequests`, `flagReferences`',
      }),
    ),
  }),
  updateDeploymentParams: t.Object({
    deploymentID: t.String({ description: 'The deployment ID' }),
  }),
  getFlagEventsQuery: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    applicationKey: t.Optional(
      t.String({ description: 'Comma separated list of application keys' }),
    ),
    query: t.Optional(t.String({ description: 'Filter events by flag key' })),
    impactSize: t.Optional(
      t.String({
        description:
          'Filter events by impact size. A small impact created a less than 20% change in the proportion of end users receiving one or more flag variations. A medium impact created between a 20%-80% change. A large impact created a more than 80% change. Options: `none`, `small`, `medium`, `large`',
      }),
    ),
    hasExperiments: t.Optional(
      t.Boolean({
        format: 'boolean',
        description:
          'Filter events to those associated with an experiment (`true`) or without an experiment (`false`)',
      }),
    ),
    global: t.Optional(
      t.String({
        description:
          'Filter to include or exclude global events. Default value is `include`. Options: `include`, `exclude`',
      }),
    ),
    expand: t.Optional(
      t.String({ description: 'Expand properties in response. Options: `experiments`' }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of deployments to return. Default is 20. Maximum allowed is 100.',
      }),
    ),
    from: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Unix timestamp in milliseconds. Default value is 7 days ago.',
      }),
    ),
    to: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Unix timestamp in milliseconds. Default value is now.',
      }),
    ),
    after: t.Optional(t.String({ description: 'Identifier used for pagination' })),
    before: t.Optional(t.String({ description: 'Identifier used for pagination' })),
  }),
  getInsightGroupsQuery: t.Object({
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The number of insight groups to return. Default is 20. Must be between 1 and 20 inclusive.',
      }),
    ),
    offset: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`.',
      }),
    ),
    sort: t.Optional(
      t.String({
        description:
          'Sort flag list by field. Prefix field with <code>-</code> to sort in descending order. Allowed fields: name',
      }),
    ),
    query: t.Optional(t.String({ description: 'Filter list of insights groups by name.' })),
    expand: t.Optional(t.String({ description: 'Options: `scores`, `environment`, `metadata`' })),
  }),
  getInsightGroupParams: t.Object({
    insightGroupKey: t.String({ description: 'The insight group key' }),
  }),
  getInsightGroupQuery: t.Object({
    expand: t.Optional(t.String({ description: 'Options: `scores`, `environment`' })),
  }),
  deleteInsightGroupParams: t.Object({
    insightGroupKey: t.String({ description: 'The insight group key' }),
  }),
  patchInsightGroupParams: t.Object({
    insightGroupKey: t.String({ description: 'The insight group key' }),
  }),
  getInsightsScoresQuery: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.String({ description: 'The environment key' }),
    applicationKey: t.Optional(
      t.String({ description: 'Comma separated list of application keys' }),
    ),
  }),
  getPullRequestsQuery: t.Object({
    projectKey: t.String({ description: 'The project key' }),
    environmentKey: t.Optional(
      t.String({
        description:
          "Required if you are using the <code>sort</code> parameter's <code>leadTime</code> option to sort pull requests.",
      }),
    ),
    applicationKey: t.Optional(
      t.String({
        description:
          'Filter the results to pull requests deployed to a comma separated list of applications',
      }),
    ),
    status: t.Optional(
      t.String({
        description:
          'Filter results to pull requests with the given status. Options: `open`, `merged`, `closed`, `deployed`.',
      }),
    ),
    query: t.Optional(t.String({ description: 'Filter list of pull requests by title or author' })),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The number of pull requests to return. Default is 20. Maximum allowed is 100.',
      }),
    ),
    expand: t.Optional(
      t.String({
        description:
          'Expand properties in response. Options: `deployments`, `flagReferences`, `leadTime`.',
      }),
    ),
    sort: t.Optional(
      t.String({
        description:
          'Sort results. Requires the `environmentKey` to be set. Options: `leadTime` (asc) and `-leadTime` (desc). When query option is excluded, default sort is by created or merged date.',
      }),
    ),
    from: t.Optional(t.Date()),
    to: t.Optional(t.Date()),
    after: t.Optional(t.String({ description: 'Identifier used for pagination' })),
    before: t.Optional(t.String({ description: 'Identifier used for pagination' })),
  }),
  getInsightsRepositoriesQuery: t.Object({
    expand: t.Optional(
      t.String({ description: 'Expand properties in response. Options: `projects`' }),
    ),
  }),
  deleteRepositoryProjectParams: t.Object({
    repositoryKey: t.String({ description: 'The repository key' }),
    projectKey: t.String({ description: 'The project key' }),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
