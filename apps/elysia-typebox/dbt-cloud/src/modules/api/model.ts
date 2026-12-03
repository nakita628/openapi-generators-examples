import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  ListAccountsQuery: t.Object({ include_related: t.Optional(t.String()) }),
  ListAnalyticsCredentialssParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListAnalyticsCredentialssQuery: t.Object({
    adapter_version: t.Optional(t.String()),
    connection_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    include_related: t.Optional(t.String()),
  }),
  CreateAnalyticsCredentialsParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveAnalyticsCredentialsParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveAnalyticsCredentialsQuery: t.Object({ include_related: t.Optional(t.String()) }),
  DeleteAnalyticsCredentialsDetailViewParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  UpdateAnalyticsCredentialsParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  AssignUserToGroupsParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListRecentAuditLogEventsParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListRecentAuditLogEventsQuery: t.Object({ include_related: t.Optional(t.String()) }),
  GetRecentAuditLogEventsCSVParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GetRecentAuditLogEventsCSVQuery: t.Object({ include_related: t.Optional(t.String()) }),
  GetBulkAuditLogExportStatusParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GetBulkAuditLogExportStatusQuery: t.Object({ include_related: t.Optional(t.String()) }),
  SubmitBulkAuditLogExportRequestParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DownloadBulkAuditLogExportParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    job_identifier: t.String(),
  }),
  DownloadBulkAuditLogExportQuery: t.Object({ include_related: t.Optional(t.String()) }),
  ListAccountConnectionsParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListAccountConnectionsQuery: t.Object({
    adapter_version: t.Optional(
      t.UnionEnum(
        [
          'apache_spark_v0',
          'athena_v0',
          'bigquery_v0',
          'bigquery_v1',
          'clickhouse_v0',
          'databricks_spark_v0',
          'databricks_v0',
          'fabric_v0',
          'postgres_v0',
          'redshift_v0',
          'salesforce_v0',
          'snowflake_v0',
          'synapse_v0',
          'teradata_v0',
          'trino_v0',
        ],
        { default: undefined },
      ),
    ),
    has_analytics_credentials: t.Optional(t.Boolean()),
    has_catalog_ingestion_enabled: t.Optional(t.Boolean()),
    has_cost_insights_enabled: t.Optional(t.Boolean()),
    has_cost_management_enabled: t.Optional(t.Boolean()),
    has_platform_metadata_credentials: t.Optional(t.Boolean()),
    include_related: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    name__icontains: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    private_endpoint_id: t.Optional(t.String()),
  }),
  CreateAccountConnectionParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  CreateAccountConnectionQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  RetrieveAccountConnectionParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveAccountConnectionQuery: t.Object({ include_related: t.Optional(t.String()) }),
  DeleteAccountConnectionDeleteParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  UpdateAccountConnectionParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DeleteEnvironmentSAOCacheParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    environment_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListFavoriteAssetResponsesParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListFavoriteAssetResponsesQuery: t.Object({
    environment_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    include_related: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    project_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    user_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  ListGithubApplicationsParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListGithubApplicationsQuery: t.Object({
    app_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    github_base_url: t.Optional(t.String()),
    include_related: t.Optional(t.String()),
    install_url: t.Optional(t.String()),
  }),
  CreateGithubApplicationParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveGithubApplicationParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveGithubApplicationQuery: t.Object({ include_related: t.Optional(t.String()) }),
  DeleteGithubApplicationParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  UpdateGithubApplicationParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  AssignGroupPermissionsParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    group_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListGroupsParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListGroupsQuery: t.Object({
    include_related: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
    name: t.Optional(t.String()),
    name__icontains: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    order_by: t.Optional(t.String({ default: 'id' })),
    pk: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    pk__in: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
    state: t.Optional(
      t.Union(
        [
          t.Integer({ maximum: 9007199254740991 }),
          t.UnionEnum(['active', 'deleted', 'all'], { default: undefined }),
        ],
        { default: 'active' },
      ),
    ),
  }),
  CreateGroupParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveGroupParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveGroupQuery: t.Object({ include_related: t.Optional(t.String()) }),
  UpdateGroupParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  SendUserInvitesParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListIPRestrictionsParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListIPRestrictionsQuery: t.Object({ include_related: t.Optional(t.String()) }),
  SaveIPRestrictionParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  EnableIPRestrictionsParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ValidateClientIPAgainstIPRestrictionsParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ValidateClientIPAgainstIPRestrictionsQuery: t.Object({ include_related: t.Optional(t.String()) }),
  ValidateClientIPAgainstIPRestrictionsExcludingSpecifiedIPRuleParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    rule_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ValidateClientIPAgainstIPRestrictionsExcludingSpecifiedIPRuleQuery: t.Object({
    include_related: t.Optional(t.String()),
  }),
  RetrieveIPRestrictionParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveIPRestrictionQuery: t.Object({ include_related: t.Optional(t.String()) }),
  UpdateIPRestrictionParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DeleteIPRestrictionParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveJobTimezonesParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveJobTimezonesQuery: t.Object({ include_related: t.Optional(t.String()) }),
  ListLicenseMapsParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListLicenseMapsQuery: t.Object({
    include_related: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    order_by: t.Optional(t.String({ default: 'id' })),
    pk: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    state: t.Optional(
      t.Union(
        [
          t.Integer({ maximum: 9007199254740991 }),
          t.UnionEnum(['active', 'deleted', 'all'], { default: undefined }),
        ],
        { default: 'active' },
      ),
    ),
  }),
  CreateLicenseMapParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveLicenseMapParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveLicenseMapQuery: t.Object({ include_related: t.Optional(t.String()) }),
  UpdateLicenseMapParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DestroyLicenseMapParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveWizardMigrationEligibilityParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveWizardMigrationEligibilityQuery: t.Object({
    project_ids: t.Array(t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }), {
      minItems: 1,
      maxItems: 100,
      uniqueItems: true,
    }),
  }),
  DisableEnvironmentOverridesParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  EnableEnvironmentOverridesParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListInventoryEnvironmentsParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListInventoryEnvironmentsQuery: t.Object({
    include_run_summary: t.Optional(t.Boolean()),
    include_summary: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    project_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    view: t.Optional(t.UnionEnum(['all', 'enabled'], { default: undefined })),
  }),
  RetrieveInventoryJobGroupsParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    environment_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveInventoryJobGroupsQuery: t.Object({
    compliant_limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    compliant_offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    include_related: t.Optional(t.String()),
    legacy_limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    legacy_offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  RetrieveInventorySummaryParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveInventorySummaryQuery: t.Object({
    excluded_environment_ids: t.Optional(
      t.Array(t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }), {
        maxItems: 100,
        uniqueItems: true,
      }),
    ),
    include_action_counts: t.Optional(t.Boolean()),
    project_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    view: t.Optional(t.UnionEnum(['all', 'enabled'], { default: undefined })),
  }),
  ListOAuthConfigurationsParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListOAuthConfigurationsQuery: t.Object({
    client_id: t.Optional(t.String()),
    include_related: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    order_by: t.Optional(t.String({ default: 'id' })),
    pk: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    state: t.Optional(
      t.Union(
        [
          t.Integer({ maximum: 9007199254740991 }),
          t.UnionEnum(['active', 'deleted', 'all'], { default: undefined }),
        ],
        { default: 'active' },
      ),
    ),
    type: t.Optional(t.String()),
  }),
  CreateOAuthConfigurationParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveOAuthConfigurationParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveOAuthConfigurationQuery: t.Object({ include_related: t.Optional(t.String()) }),
  UpdateOAuthConfigurationParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DestroyOAuthConfigurationParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListPrivateEndpointsParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListPrivateEndpointsQuery: t.Object({
    include_related: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
    type: t.Optional(t.String()),
  }),
  CreatePrivateEndpointParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  CreatePrivateEndpointQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  RetrievePrivateEndpointParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    pl_endpoint_ksuid: t.String(),
  }),
  RetrievePrivateEndpointQuery: t.Object({ include_related: t.Optional(t.String()) }),
  DeletePrivateEndpointParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    pl_endpoint_ksuid: t.String(),
  }),
  UpdatePrivateEndpointParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    pl_endpoint_ksuid: t.String(),
  }),
  ListProjectsParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListProjectsQuery: t.Object({
    include_related: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
    name__icontains: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    order_by: t.Optional(t.String({ default: 'id' })),
    pk: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    pk__gt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    pk__in: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
    state: t.Optional(
      t.Union(
        [
          t.Integer({ maximum: 9007199254740991 }),
          t.UnionEnum(['active', 'deleted', 'all'], { default: undefined }),
        ],
        { default: 'active' },
      ),
    ),
  }),
  CreateProjectParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveProjectParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveProjectQuery: t.Object({ include_related: t.Optional(t.String()) }),
  UpdateProjectParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DestroyProjectParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  CreateAdapterParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveAdapterParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveAdapterQuery: t.Object({ include_related: t.Optional(t.String()) }),
  UpdateAdapterParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DestroyAdapterParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListConnectionsParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListConnectionsQuery: t.Object({
    adapter_version: t.Optional(
      t.UnionEnum(
        [
          'apache_spark_v0',
          'databricks_spark_v0',
          'databricks_v0',
          'trino_v0',
          'snowflake_v0',
          'bigquery_v0',
          'bigquery_v1',
          'postgres_v0',
          'redshift_v0',
          'salesforce_v0',
          'synapse_v0',
          'fabric_v0',
          'athena_v0',
          'teradata_v0',
          'clickhouse_v0',
        ],
        { default: undefined },
      ),
    ),
    has_catalog_ingestion_enabled: t.Optional(t.Boolean()),
    has_cost_insights_enabled: t.Optional(t.Boolean()),
    has_cost_management_enabled: t.Optional(t.Boolean()),
    has_platform_metadata_credentials: t.Optional(t.Boolean()),
    include_related: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    order_by: t.Optional(t.String({ default: 'id' })),
    pk: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    state: t.Optional(
      t.Union(
        [
          t.Integer({ maximum: 9007199254740991 }),
          t.UnionEnum(['active', 'deleted', 'all'], { default: undefined }),
        ],
        { default: 'active' },
      ),
    ),
  }),
  CreateConnectionParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveConnectionParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveConnectionQuery: t.Object({ include_related: t.Optional(t.String()) }),
  UpdateConnectionParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DestroyConnectionParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListCredentialsParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListCredentialsQuery: t.Object({ include_related: t.Optional(t.String()) }),
  CreateCredentialsParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GetCredentialsParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GetCredentialsQuery: t.Object({ include_related: t.Optional(t.String()) }),
  UpdateCredentialsParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DeleteCredentialsParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  PartialUpdateCredentialsParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  CreateProjectsEnvironmentVariableParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  UpdateProjectsEnvironmentVariableParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DestroyProjectsEnvironmentVariableParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  UpdateProjectsEnvironmentVariablesBulkParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  CreateProjectsEnvironmentVariablesBulkParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DestroyProjectsEnvironmentVariablesBulkParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveProjectsEnvironmentVariablesEnvironmentParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveProjectsEnvironmentVariablesEnvironmentQuery: t.Object({
    include_related: t.Optional(t.String()),
  }),
  RetrieveProjectsEnvironmentVariablesJobParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveProjectsEnvironmentVariablesJobQuery: t.Object({
    include_related: t.Optional(t.String()),
    job_definition_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveProjectsEnvironmentVariablesUserParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveProjectsEnvironmentVariablesUserQuery: t.Object({
    include_related: t.Optional(t.String()),
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListEnvironmentsParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListEnvironmentsQuery: t.Object({
    credentials_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    dbt_version: t.Optional(t.String()),
    dbt_version__in: t.Optional(t.Array(t.String())),
    deployment_type: t.Optional(t.UnionEnum(['production', 'staging'], { default: undefined })),
    deployment_type__in: t.Optional(
      t.Array(t.UnionEnum(['production', 'staging'], { default: undefined })),
    ),
    id__gt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    include_related: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
    name: t.Optional(t.String()),
    name__icontains: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    order_by: t.Optional(t.String({ default: 'id' })),
    pk: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    pk__in: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
    project_id__in: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
    state: t.Optional(
      t.Union(
        [
          t.Integer({ maximum: 9007199254740991 }),
          t.UnionEnum(['active', 'deleted', 'all'], { default: undefined }),
        ],
        { default: 'active' },
      ),
    ),
    type: t.Optional(t.String()),
  }),
  CreateEnvironmentParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveEnvironmentParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveEnvironmentQuery: t.Object({ include_related: t.Optional(t.String()) }),
  UpdateEnvironmentParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DestroyEnvironmentParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  CreateExtendedAttributesParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveExtendedAttributesParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveExtendedAttributesQuery: t.Object({ include_related: t.Optional(t.String()) }),
  DestroyExtendedAttributesParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  UpdateExtendedAttributesParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListLineageIntegrationsParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListLineageIntegrationsQuery: t.Object({ include_related: t.Optional(t.String()) }),
  CreateLineageIntegrationParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GetLineageIntegrationParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GetLineageIntegrationQuery: t.Object({ include_related: t.Optional(t.String()) }),
  DeleteLineageIntegrationParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  UpdateLineageIntegrationParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListCollectionsFromBIToolParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListCollectionsFromBIToolQuery: t.Object({
    collection_id: t.Optional(t.String()),
    include_related: t.Optional(t.String()),
  }),
  ListCollectionsFromBITool2Params: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    collection_id: t.String(),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListCollectionsFromBITool2Query: t.Object({ include_related: t.Optional(t.String()) }),
  UpdateLineageIntegrationSelectionsParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  CreateManagedRepositoryParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveProjectsManagedRepositoriesDownloadParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    repository_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveProjectsManagedRepositoriesDownloadQuery: t.Object({
    include_related: t.Optional(t.String()),
  }),
  ListProfilesParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListProfilesQuery: t.Object({
    connection_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    include_related: t.Optional(t.String()),
    key: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    profile_ids: t.Optional(t.Unknown()),
  }),
  CreateProfileParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  CreateProfileQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  RetrieveProfileParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveProfileQuery: t.Object({ include_related: t.Optional(t.String()) }),
  DeleteProfileParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  UpdateProfileParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListRepositoriesParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListRepositoriesQuery: t.Object({
    include_related: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    order_by: t.Optional(t.String({ default: 'id' })),
    pk: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    project_id__in: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
    remote_url: t.Optional(t.String()),
    state: t.Optional(
      t.Union(
        [
          t.Integer({ maximum: 9007199254740991 }),
          t.UnionEnum(['active', 'deleted', 'all'], { default: undefined }),
        ],
        { default: 'active' },
      ),
    ),
  }),
  CreateRepositoryParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveRepositoryParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveRepositoryQuery: t.Object({ include_related: t.Optional(t.String()) }),
  UpdateRepositoryParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DestroyRepositoryParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    project_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveSCIMConfigurationParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveSCIMConfigurationQuery: t.Object({ include_related: t.Optional(t.String()) }),
  CreateSCIMConfigurationParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveSCIMTokensParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveSCIMTokensQuery: t.Object({ include_related: t.Optional(t.String()) }),
  CreateSCIMTokenParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveSCIMTokenParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveSCIMTokenQuery: t.Object({ include_related: t.Optional(t.String()) }),
  DeleteSCIMTokenParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListSCIMGroupsParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListSCIMGroupsQuery: t.Object({ include_related: t.Optional(t.String()) }),
  CreateSCIMGroupParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GetSCIMGroupParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    group_id: t.String(),
  }),
  GetSCIMGroupQuery: t.Object({ include_related: t.Optional(t.String()) }),
  UpdateSCIMGroupParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    group_id: t.String(),
  }),
  DeleteSCIMGroupParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    group_id: t.String(),
  }),
  PatchSCIMGroupParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    group_id: t.String(),
  }),
  GetSCIMResourceTypesParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GetSCIMResourceTypesQuery: t.Object({ include_related: t.Optional(t.String()) }),
  GetSCIMResourceTypeDetailsParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    resource_type: t.String(),
  }),
  GetSCIMResourceTypeDetailsQuery: t.Object({ include_related: t.Optional(t.String()) }),
  GetSCIMSchemasParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GetSCIMSchemasQuery: t.Object({ include_related: t.Optional(t.String()) }),
  GetSCIMSchemaDetailsParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    schema_uri: t.String(),
  }),
  GetSCIMSchemaDetailsQuery: t.Object({ include_related: t.Optional(t.String()) }),
  RetrieveScimV2ServiceproviderconfigParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveScimV2ServiceproviderconfigQuery: t.Object({ include_related: t.Optional(t.String()) }),
  ListSCIMUsersParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListSCIMUsersQuery: t.Object({ include_related: t.Optional(t.String()) }),
  CreateSCIMUserParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GetSCIMUserParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    user_id: t.String(),
  }),
  GetSCIMUserQuery: t.Object({ include_related: t.Optional(t.String()) }),
  ReplaceSCIMUserParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    user_id: t.String(),
  }),
  DeleteSCIMUserParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    user_id: t.String(),
  }),
  UpdateSCIMUserParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    user_id: t.String(),
  }),
  ListSemanticLayerCredentialsParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListSemanticLayerCredentialsQuery: t.Object({
    include_related: t.Optional(t.String()),
    order_by: t.Optional(t.String({ default: 'id' })),
    pk: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    project_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    state: t.Optional(
      t.Union(
        [
          t.Integer({ maximum: 9007199254740991 }),
          t.UnionEnum(['active', 'deleted', 'all'], { default: undefined }),
        ],
        { default: 'active' },
      ),
    ),
  }),
  ListServiceTokensParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListServiceTokensQuery: t.Object({
    include_related: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  CreateServiceTokenParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  CreateServiceTokenQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  RetrieveServiceTokenParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    service_token_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveServiceTokenQuery: t.Object({ include_related: t.Optional(t.String()) }),
  UpdateServiceTokenParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    service_token_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DestroyServiceTokenParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    service_token_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveServiceTokensPermissionParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    service_token_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveServiceTokensPermissionQuery: t.Object({ include_related: t.Optional(t.String()) }),
  ListUsersParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListUsersQuery: t.Object({
    group_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    include_related: t.Optional(t.String()),
    license_type: t.Optional(
      t.UnionEnum(['analyst', 'developer', 'it', 'read_only'], { default: undefined }),
    ),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    omit_permissions: t.Optional(t.UnionEnum(['0', '1'], { default: undefined })),
    order_by: t.Optional(
      t.UnionEnum(
        [
          '-created_at',
          '-date_joined',
          '-email',
          '-email_verified',
          '-first_name',
          '-id',
          '-last_login',
          '-last_name',
          '-license_type',
          '-pk',
          '-scim_managed',
          '-updated_at',
          '-username',
          'created_at',
          'date_joined',
          'email',
          'email_verified',
          'first_name',
          'id',
          'last_login',
          'last_name',
          'license_type',
          'pk',
          'scim_managed',
          'updated_at',
          'username',
        ],
        { default: undefined },
      ),
    ),
    pk: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    pk__in: t.Optional(t.String()),
    search: t.Optional(t.String()),
  }),
  RetrieveUserParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveUserQuery: t.Object({ include_related: t.Optional(t.String()) }),
  ListAccountScopedPATsParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListAccountScopedPATsQuery: t.Object({ include_related: t.Optional(t.String()) }),
  CreateAccountScopedPATParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GetAccountScopedPATParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GetAccountScopedPATQuery: t.Object({ include_related: t.Optional(t.String()) }),
  RotateAccountScopedPATParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DeleteAccountScopedPATParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  RetrieveWebhooksEventParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    event_id: t.String(),
  }),
  RetrieveWebhooksEventQuery: t.Object({ include_related: t.Optional(t.String()) }),
  ListWebhooksEventReceiptsParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    event_id: t.String(),
  }),
  ListWebhooksEventReceiptsQuery: t.Object({ include_related: t.Optional(t.String()) }),
  RetrieveWebhooksReceiptParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    receipt_id: t.String(),
  }),
  RetrieveWebhooksReceiptQuery: t.Object({ include_related: t.Optional(t.String()) }),
  RetrieveWebhooksSubscriptionParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    subscription_id: t.String(),
  }),
  RetrieveWebhooksSubscriptionQuery: t.Object({ include_related: t.Optional(t.String()) }),
  UpdateWebhooksSubscriptionParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    subscription_id: t.String(),
  }),
  DestroyWebhooksSubscriptionParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    subscription_id: t.String(),
  }),
  ListWebhooksSubscriptionEventReceiptParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    event_id: t.String(),
    subscription_id: t.String(),
  }),
  ListWebhooksSubscriptionEventReceiptQuery: t.Object({ include_related: t.Optional(t.String()) }),
  ListWebhooksEventsParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    subscription_id: t.String(),
  }),
  ListWebhooksEventsQuery: t.Object({ include_related: t.Optional(t.String()) }),
  TestWebhooksSubscriptionParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    subscription_id: t.String(),
  }),
  TestWebhooksSubscriptionQuery: t.Object({ include_related: t.Optional(t.String()) }),
  ListWebhooksSubscriptionsParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListWebhooksSubscriptionsQuery: t.Object({
    include_related: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  CreateWebhooksSubscriptionParams: t.Object({
    account_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  CreateWebhooksSubscriptionQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  RetrieveAdapterSchemaQuery: t.Object({
    adapter_version: t.UnionEnum(
      [
        'apache_spark_v0',
        'athena_v0',
        'bigquery_v0',
        'bigquery_v1',
        'clickhouse_v0',
        'databricks_spark_v0',
        'databricks_v0',
        'fabric_v0',
        'postgres_v0',
        'redshift_v0',
        'salesforce_v0',
        'snowflake_v0',
        'synapse_v0',
        'teradata_v0',
        'trino_v0',
      ],
      { default: undefined },
    ),
    include_related: t.Optional(t.String()),
  }),
  ListUserCredentialsParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  ListUserCredentialsQuery: t.Object({ include_related: t.Optional(t.String()) }),
  CreateUserCredentialsParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GetUserCredentialsParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GetUserCredentialsQuery: t.Object({ include_related: t.Optional(t.String()) }),
  UpdateUserCredentialsParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  DeleteUserCredentialsParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
