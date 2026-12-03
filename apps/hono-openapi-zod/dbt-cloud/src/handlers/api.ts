import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AccountConnectionCreateBodyRequestSchema,
  AccountConnectionDetailResponseSchema,
  AccountConnectionListResponseSchema,
  AccountConnectionUpdateBodyRequestSchema,
  AccountListEnvelopedSchema,
  AccountScopedPATResponseEnvelopedSchema,
  AccountScopedPATRotateRequestRequestSchema,
  AdapterSchemaResponseEnvelopedSchema,
  AdapterVersionEnumSchema,
  AnalyticsCredentialsDeleteResponseSchema,
  AnalyticsCredentialsDetailResponseSchema,
  AnalyticsCredentialsListResponseSchema,
  AssignGroupsRequestRequestSchema,
  AuditLogBulkExportDownloadResponseEnvelopedSchema,
  AuditLogBulkExportStatusResponseEnvelopedSchema,
  AuditLogStartBulkExportResponseEnvelopedSchema,
  BaseConnectionV3EnvelopedSchema,
  BaseConnectionV3ListEnvelopedSchema,
  BaseConnectionV3RequestSchema,
  BulkPutErrorResponseEnvelopedSchema,
  BulkPutSuccessResponseEnvelopedSchema,
  ConnectionMethodSchema,
  ConnectionTypeEnumSchema,
  CreateAccountScopedPATBodyRequestSchema,
  CreateAnalyticsCredentialBodyRequestSchema,
  CreateEnvironmentVariableValuesBodySchema,
  CreateEnvironmentVariablesBulkBodyRequestSchema,
  CreateGroupBodyRequestSchema,
  CreateIPRestrictionBodyRequestSchema,
  CreateManagedRepositoryRequestRequestSchema,
  CreateOrReplaceGroupSCIMRequestRequestSchema,
  CreateProfileBodyRequestSchema,
  CreateSCIMConfigurationRequestRequestSchema,
  CreateSCIMTokenRequestRequestSchema,
  CreateServiceTokenRequestRequestSchema,
  CreateSubscriptionResponseEnvelopeSchema,
  CreateUserSCIMRequestRequestSchema,
  CredentialsRequestRequestSchema,
  CredentialsResponseEnvelopedSchema,
  CredentialsResponseListEnvelopedSchema,
  CustomEnvironmentVariableBulkResponseFailListEnvelopedSchema,
  CustomEnvironmentVariableBulkResponseListEnvelopedSchema,
  CustomEnvironmentVariableEnvelopedSchema,
  CustomEnvironmentVariableRequestSchema,
  CustomEnvironmentVariableTypeEnumSchema,
  DbtAdapterEnvelopedSchema,
  DbtAdapterRequestSchema,
  DbtAdapterVersionSchema,
  DeleteSubscriptionResponseEnvelopeSchema,
  DeploymentEnvironmentAuthTypeSchema,
  DeploymentTypeEnumSchema,
  DetailAccountUserResponseSchema,
  DetailCreateAccountScopedPATResponseSchema,
  DetailCreateSCIMTokenResponseSchema,
  DetailCreateServiceTokenResponseSchema,
  DetailFavoriteAssetResponseSchema,
  DetailGithubApplicationResponseSchema,
  DetailGroupSCIMResponseSchema,
  DetailLineageIntegrationResponseSchema,
  DetailSCIMConfigResponseSchema,
  DetailSCIMListResponseSchema,
  DetailSCIMResourceTypeResponseSchema,
  DetailSCIMTokenResponseSchema,
  DetailServiceTokenResponseSchema,
  DetailUserSCIMResponseSchema,
  DisableEnvironmentOverridesBodyRequestSchema,
  EnableEnvironmentOverridesBodyRequestSchema,
  EnableIPRestrictionsBodyRequestSchema,
  EncryptedJSONValueRequestSchema,
  EntraExtraDataRequestSchema,
  EnvVarEnvironmentResponseSchema,
  EnvVarJobResponseSchema,
  EnvVarUserResponseSchema,
  EnvironmentOverridesResponseSchema,
  EnvironmentV3EnvelopedSchema,
  EnvironmentV3ListEnvelopedSchema,
  EnvironmentV3RequestSchema,
  EventResponseEnvelopeSchema,
  ExtendedAttributesCreateBodyRequestSchema,
  ExtendedAttributesResponseSchema,
  ExtendedAttributesUpdateBodyRequestSchema,
  GetLineageIntegrationWatchSelectionResponseSchema,
  GetWebhooksReceiptResponseEnvelopeSchema,
  GitCloneStrategyEnumSchema,
  GroupEnvelopedSchema,
  GroupListEnvelopedSchema,
  GroupPermissionListEnvelopedSchema,
  GroupPermissionListRequestSchema,
  GroupRequestSchema,
  IPRestrictionRuleSchema,
  IPRestrictionRuleEnvelopedSchema,
  IPRestrictionRuleListEnvelopedSchema,
  IPRestrictionRuleSetEnvelopedSchema,
  IPRestrictionSetValidateSchema,
  InventoryEnvironmentResponseSchema,
  InventoryJobGroupsResponseSchema,
  InventorySummaryResponseSchema,
  InviteUsersRequestRequestSchema,
  InviteUsersResponseEnvelopedSchema,
  JobTimezonesResponseSchema,
  LicenseMapEnvelopedSchema,
  LicenseMapListEnvelopedSchema,
  LicenseMapRequestSchema,
  LicenseTypeEnumSchema,
  LineageIntegrationConfigSchemaSchema,
  LineageIntegrationTypeSchema,
  ListGithubApplicationResponseSchema,
  ListGroupSCIMResponseSchema,
  ListLineageIntegrationCollectionResponseSchema,
  ListLineageIntegrationResponseSchema,
  ListSCIMTokenResponseSchema,
  ListServiceTokenResponseSchema,
  ListUserSCIMResponseSchema,
  ListWebhooksReceiptsResponseEnvelopeSchema,
  MantleEligibilityResponseSchema,
  MethodSchema,
  NotFoundSchema,
  OAuthConfigurationEnvelopedSchema,
  OAuthConfigurationListEnvelopedSchema,
  OAuthConfigurationRequestSchema,
  OptionalLineageIntegrationConfigSchemaSchema,
  PaginatedWebhooksEventsSchema,
  PaginatedWebhooksSubscriptionsSchema,
  PatchGithubApplicationRequestRequestSchema,
  PatchGroupSCIMRequestRequestSchema,
  PatchLineageIntegrationRequestSchema,
  PermissionSetEnumSchema,
  PostGithubApplicationRequestRequestSchema,
  PostLineageIntegrationRequestSchema,
  PostLineageIntegrationWatchSelectionRequestSchema,
  PredefinedPermissionSetSchema,
  PrivateEndpointDetailResponseSchema,
  PrivateEndpointListResponseSchema,
  ProfileDetailResponseSchema,
  ProfileListResponseSchema,
  ProjectEnvelopedSchema,
  ProjectListEnvelopedSchema,
  ProjectRequestSchema,
  PublicAuditLogListEnvelopedSchema,
  RedshiftCredentialsAuthTypeEnumSchema,
  RemoteBackendEnumSchema,
  ReplaceUserSCIMRequestRequestSchema,
  RepositoryV3EnvelopedSchema,
  RepositoryV3ListEnvelopedSchema,
  RepositoryV3RequestSchema,
  SemanticLayerCredentialsListEnvelopedSchema,
  ServiceTokenListEnvelopedSchema,
  ServiceTokenPermissionListEnvelopedSchema,
  SnowflakeCredentialsAuthTypeEnumSchema,
  SubscriptionRequestSchema,
  SubscriptionResponseEnvelopeSchema,
  TestSubscriptionResponseEnvelopeSchema,
  Type76eEnumSchema,
  UpdateAnalyticsCredentialBodyRequestSchema,
  UpdateEnvironmentVariablesBulkBodyRequestSchema,
  UpdateIPRestrictionBodyRequestSchema,
  UpdateProfileBodyRequestSchema,
  UpdateServiceTokenRequestRequestSchema,
  UpdateSubscriptionResponseEnvelopeSchema,
  UpdateUserSCIMRequestRequestSchema,
  UserCredentialsEnvelopedSchema,
  UserCredentialsListEnvelopedSchema,
  UserCredentialsRequestSchema,
  UserListEnvelopedSchema,
  WatchSelectionTypeSchema,
  SchemasAdaptersBigqueryV0ConnectionSchemaPrioritySchema,
  SchemasAdaptersBigqueryV1ConnectionSchemaPrioritySchema,
  SchemasAdaptersSalesforceConnectionSchemaAuthTypeSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v3/accounts/',
    describeRoute({
      operationId: 'List Accounts',
      description: 'List the Accounts that your API Token is authorized to access.',
      tags: ['Accounts'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountListEnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/analytics-credentials/',
    describeRoute({
      operationId: 'List Analytics Credentialss',
      description: 'List all Analytics Credentialss.',
      tags: ['Analytics Credentials'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AnalyticsCredentialsListResponseSchema) },
          },
          description: '',
        },
      },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator(
      'query',
      z.object({
        adapter_version: z.string().exactOptional(),
        connection_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        include_related: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/analytics-credentials/',
    describeRoute({
      operationId: 'Create Analytics Credentials',
      description: 'Create a new Analytics Credentials.',
      tags: ['Analytics Credentials'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AnalyticsCredentialsDetailResponseSchema) },
          },
          description: '',
        },
      },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator('json', CreateAnalyticsCredentialBodyRequestSchema),
    validator(
      'form',
      z
        .strictObject({
          connection_id: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ description: 'The Connection ID' }),
          config: z
            .object({})
            .meta({ description: 'The adapter-specific configuration for the credentials' })
            .exactOptional(),
          account_id: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ description: 'Read-only, ignored.' })
            .exactOptional(),
        })
        .meta({ description: 'Analytics credentials for a connection.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/analytics-credentials/:id/',
    describeRoute({
      operationId: 'Retrieve Analytics Credentials',
      description: 'Retrieve details of a specific Analytics Credentials.',
      tags: ['Analytics Credentials'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AnalyticsCredentialsDetailResponseSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/analytics-credentials/:id/',
    describeRoute({
      operationId: 'Delete Analytics Credentials Detail View',
      description: 'Delete an existing Analytics Credentials Detail View.',
      tags: ['Analytics Credentials'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AnalyticsCredentialsDeleteResponseSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v3/accounts/:account_id/analytics-credentials/:id/',
    describeRoute({
      operationId: 'Update Analytics Credentials',
      description: 'Update an existing Analytics Credentials.',
      tags: ['Analytics Credentials'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AnalyticsCredentialsDetailResponseSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('json', UpdateAnalyticsCredentialBodyRequestSchema),
    validator(
      'form',
      z
        .strictObject({
          config: z
            .object({})
            .meta({ description: 'The adapter-specific configuration for the credentials' })
            .exactOptional(),
          account_id: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ description: 'Read-only, ignored.' })
            .exactOptional(),
        })
        .meta({ description: 'New values for analytics credentials.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/assign-groups/',
    describeRoute({
      operationId: 'Assign User to Groups',
      tags: ['Groups'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupListEnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator('json', AssignGroupsRequestRequestSchema),
    validator(
      'form',
      z.object({
        user_id: z.coerce.bigint().pipe(z.int64()),
        desired_group_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.coerce.bigint().pipe(z.int64())),
          )
          .exactOptional(),
        add_group_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.coerce.bigint().pipe(z.int64())),
          )
          .exactOptional(),
        remove_group_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.coerce.bigint().pipe(z.int64())),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/audit-logs/',
    describeRoute({
      operationId: 'List Recent Audit Log Events',
      description:
        'Fetch paginated audit log events.\n\nNote: This API is only available to enterprise customers.',
      tags: ['Audit Logs'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PublicAuditLogListEnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/audit-logs/download/',
    describeRoute({
      operationId: 'Get Recent Audit Log Events CSV',
      description:
        'Generate audit log CSV\n\nNote: This API is only available to enterprise customers.',
      tags: ['Audit Logs'],
      security: [{ BearerAuthentication: [] }],
      responses: { '200': { description: 'A CSV file' } },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/audit-logs/export/',
    describeRoute({
      operationId: 'Get Bulk Audit Log Export Status',
      description:
        'Check the status of a bulk export request.\n\nNote: This API is only available to enterprise customers.',
      tags: ['Audit Logs'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(AuditLogBulkExportStatusResponseEnvelopedSchema),
            },
          },
          description: '',
        },
      },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/audit-logs/export/',
    describeRoute({
      operationId: 'Submit Bulk Audit Log Export Request',
      description:
        'Submit a bulk export request.\n\nNote: This API is only available to enterprise customers.',
      tags: ['Audit Logs'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(AuditLogStartBulkExportResponseEnvelopedSchema),
            },
          },
          description: '',
        },
      },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/audit-logs/export/:job_identifier/download/',
    describeRoute({
      operationId: 'Download Bulk Audit Log Export',
      description:
        'Download a bulk export of audit log events.\n\nNote: This API is only available to enterprise customers.',
      tags: ['Audit Logs'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(AuditLogBulkExportDownloadResponseEnvelopedSchema),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({ account_id: z.coerce.bigint().pipe(z.int64()), job_identifier: z.string() }),
    ),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/connections/',
    describeRoute({
      operationId: 'List Account Connections',
      description: 'List all Account Connections.',
      tags: ['Connections'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AccountConnectionListResponseSchema) },
          },
          description: '',
        },
      },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator(
      'query',
      z.object({
        adapter_version: z
          .enum([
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
          ])
          .exactOptional(),
        has_analytics_credentials: z.stringbool().exactOptional(),
        has_catalog_ingestion_enabled: z.stringbool().exactOptional(),
        has_cost_insights_enabled: z.stringbool().exactOptional(),
        has_cost_management_enabled: z.stringbool().exactOptional(),
        has_platform_metadata_credentials: z.stringbool().exactOptional(),
        include_related: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        name__icontains: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        private_endpoint_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/connections/',
    describeRoute({
      operationId: 'Create Account Connection',
      description: 'Create a new Account Connection.',
      tags: ['Connections'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AccountConnectionDetailResponseSchema) },
          },
          description: '',
        },
      },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator('json', AccountConnectionCreateBodyRequestSchema),
    validator(
      'form',
      z
        .strictObject({
          account_id: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ description: 'The account the connection is associated with' }),
          name: z.string().meta({ description: 'The name of the connection' }),
          adapter_version: DbtAdapterVersionSchema.meta({
            description:
              'Identifies the warehouse and version of its adapter. Please note that Clickhouse is in private beta; to request access, contact your account representative.',
          }),
          private_link_endpoint_id: z.string().exactOptional(),
          is_ssh_tunnel_enabled: z.stringbool().default(false).exactOptional(),
          oauth_configuration_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
          config: z
            .union([
              z.object({
                account: z.string().min(1).max(255),
                database: z.string().min(1).max(255),
                warehouse: z.string().min(1).max(255),
                client_session_keep_alive: z.stringbool().default(false).exactOptional(),
                role: z.string().min(1).max(255).exactOptional(),
                allow_sso: z.stringbool().default(false).exactOptional(),
                oauth_client_id: z.string().meta({ writeOnly: true }).exactOptional(),
                oauth_client_secret: z.string().meta({ writeOnly: true }).exactOptional(),
              }),
              z.object({
                hostname: z.string().min(1).max(1024),
                dbname: z.string().min(1).max(63),
                port: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().gt(0).max(65535),
                  )
                  .default(5432)
                  .exactOptional(),
                retries: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(0).max(10),
                  )
                  .exactOptional(),
              }),
              z.object({
                hostname: z.string(),
                dbname: z.string(),
                port: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().gt(0).max(65535),
                  )
                  .default(5439)
                  .exactOptional(),
                retries: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(0).max(10),
                  )
                  .exactOptional(),
              }),
              z.object({
                project_id: z.string().min(1).max(255),
                timeout_seconds: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().gt(0).max(86400),
                ),
                private_key_id: z.string().min(1).max(255),
                private_key: z.string().meta({ writeOnly: true }),
                client_email: z.string().min(1).max(1024),
                client_id: z.string().min(1).max(255),
                auth_uri: z.string(),
                token_uri: z.string(),
                auth_provider_x509_cert_url: z.string(),
                client_x509_cert_url: z.string(),
                priority: SchemasAdaptersBigqueryV0ConnectionSchemaPrioritySchema.exactOptional(),
                scopes: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .exactOptional(),
                location: z.string().min(1).max(255).exactOptional(),
                maximum_bytes_billed: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                execution_project: z.string().exactOptional(),
                impersonate_service_account: z.string().exactOptional(),
                retries: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(0).max(60),
                  )
                  .default(1)
                  .exactOptional(),
                job_retry_deadline_seconds: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                job_creation_timeout_seconds: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                application_id: z.string().meta({ writeOnly: true }).exactOptional(),
                application_secret: z.string().meta({ writeOnly: true }).exactOptional(),
                gcs_bucket: z.string().exactOptional(),
                dataproc_region: z.string().exactOptional(),
                dataproc_cluster_name: z.string().exactOptional(),
                api_endpoint: z.string().exactOptional(),
              }),
              z.object({
                deployment_env_auth_type:
                  DeploymentEnvironmentAuthTypeSchema.default(
                    'service-account-json',
                  ).exactOptional(),
                project_id: z.string().min(1).max(255),
                private_key_id: z.string().max(255).exactOptional(),
                private_key: z.string().meta({ writeOnly: true }).exactOptional(),
                client_email: z.string().max(1024).exactOptional(),
                client_id: z.string().max(255).exactOptional(),
                auth_uri: z.string().exactOptional(),
                token_uri: z.string().exactOptional(),
                auth_provider_x509_cert_url: z.string().exactOptional(),
                client_x509_cert_url: z.string().exactOptional(),
                job_execution_timeout_seconds: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().gt(0).max(86400),
                  )
                  .exactOptional(),
                priority: SchemasAdaptersBigqueryV1ConnectionSchemaPrioritySchema.exactOptional(),
                scopes: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .exactOptional(),
                location: z.string().min(1).max(255).exactOptional(),
                maximum_bytes_billed: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                execution_project: z.string().exactOptional(),
                impersonate_service_account: z.string().exactOptional(),
                retries: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(0).max(60),
                  )
                  .exactOptional(),
                job_retry_deadline_seconds: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                job_creation_timeout_seconds: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                application_id: z.string().meta({ writeOnly: true }).exactOptional(),
                application_secret: z.string().meta({ writeOnly: true }).exactOptional(),
                gcs_bucket: z.string().exactOptional(),
                dataproc_region: z.string().exactOptional(),
                dataproc_cluster_name: z.string().exactOptional(),
                api_endpoint: z.string().exactOptional(),
                adapter_id: z.coerce
                  .bigint()
                  .pipe(z.int64())
                  .meta({ description: 'Deprecated, use credentials.adapter_version' })
                  .exactOptional(),
              }),
              z.object({
                host: z.string().min(1).max(1024),
                port: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().gt(0).max(65535),
                  )
                  .default(8443)
                  .exactOptional(),
                database: z.string().max(255).default('').exactOptional(),
                adapter_id: z.coerce
                  .bigint()
                  .pipe(z.int64())
                  .meta({ description: 'Deprecated, use credentials.adapter_version' })
                  .exactOptional(),
              }),
              z.object({
                host: z.string().regex(/.*databricks.*/),
                http_path: z.string().regex(/^(\/sql\/|sql\/)/),
                catalog: z.string().default('').exactOptional(),
                client_id: z.string().meta({ writeOnly: true }).exactOptional(),
                client_secret: z.string().meta({ writeOnly: true }).exactOptional(),
                scopes: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .exactOptional(),
                adapter_id: z.coerce
                  .bigint()
                  .pipe(z.int64())
                  .meta({ description: 'Deprecated, use connection_details.adapter_version' })
                  .exactOptional(),
              }),
              z.object({
                host: z.string(),
                method: MethodSchema.default('odbc').exactOptional(),
                port: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(1).max(65535),
                  )
                  .default(443)
                  .exactOptional(),
                cluster: z.string().default('').exactOptional(),
                endpoint: z.string().default('').exactOptional(),
                driver: z
                  .string()
                  .default('/opt/simba/spark/lib/64/libsparkodbc_sb64.so')
                  .exactOptional(),
                organization: z.string().default('').exactOptional(),
                user: z.string().default('').exactOptional(),
                adapter_id: z.coerce
                  .bigint()
                  .pipe(z.int64())
                  .meta({ description: 'Deprecated, use connection_details.adapter_version' })
                  .exactOptional(),
              }),
              z.object({
                host: z.string(),
                method: z.string().default('ldap').exactOptional(),
                port: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().gt(0).max(65535),
                  )
                  .default(443)
                  .exactOptional(),
                adapter_id: z.coerce
                  .bigint()
                  .pipe(z.int64())
                  .meta({ description: 'Deprecated, use connection_details.adapter_version' })
                  .exactOptional(),
              }),
              z.object({
                server: z.string(),
                database: z.string(),
                driver: z.string().default('ODBC Driver 18 for SQL Server').exactOptional(),
                port: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(1).max(65535),
                  )
                  .default(1433)
                  .exactOptional(),
                retries: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .default(1)
                  .exactOptional(),
                login_timeout: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .default(0)
                  .exactOptional(),
                query_timeout: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .default(0)
                  .exactOptional(),
                adapter_id: z.coerce
                  .bigint()
                  .pipe(z.int64())
                  .meta({ description: 'Deprecated, use connection_details.adapter_version' })
                  .exactOptional(),
              }),
              z.object({
                host: z.string(),
                database: z.string(),
                driver: z.string().default('ODBC Driver 18 for SQL Server').exactOptional(),
                port: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().gt(0).max(65535),
                  )
                  .default(1433)
                  .exactOptional(),
                retries: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .default(1)
                  .exactOptional(),
                login_timeout: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .default(0)
                  .exactOptional(),
                query_timeout: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .default(0)
                  .exactOptional(),
                adapter_id: z.coerce
                  .bigint()
                  .pipe(z.int64())
                  .meta({ description: 'Deprecated, use connection_details.adapter_version' })
                  .exactOptional(),
              }),
              z.object({
                host: z.string(),
                cluster: z.string(),
                method: ConnectionMethodSchema.default('http').exactOptional(),
                connect_timeout: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .default(10)
                  .exactOptional(),
                connect_retries: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .default(0)
                  .exactOptional(),
                organization: z.string().default('').exactOptional(),
                user: z.string().default('').exactOptional(),
                auth: z.string().default('').exactOptional(),
                kerberos_service_name: z.string().default('').exactOptional(),
                port: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(1).max(65535),
                  )
                  .default(443)
                  .exactOptional(),
                adapter_id: z.coerce
                  .bigint()
                  .pipe(z.int64())
                  .meta({ description: 'Deprecated, use connection_details.adapter_version' })
                  .exactOptional(),
              }),
              z.object({
                region_name: z.string(),
                database: z.string(),
                work_group: z.string().exactOptional(),
                spark_work_group: z.string().exactOptional(),
                s3_staging_dir: z.string(),
                s3_data_dir: z.string().exactOptional(),
                s3_data_naming: z.string().exactOptional(),
                s3_tmp_table_dir: z.string().exactOptional(),
                poll_interval: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                num_retries: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                num_boto3_retries: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                num_iceberg_retries: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                adapter_id: z.coerce
                  .bigint()
                  .pipe(z.int64())
                  .meta({ description: 'Deprecated, use connection_details.adapter_version' })
                  .exactOptional(),
              }),
              z.object({
                login_url: z.string().min(1).max(255),
                database: z.string().min(1).max(255).default('default').exactOptional(),
                data_transform_run_timeout: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .default(180000)
                  .exactOptional(),
                auth_type:
                  SchemasAdaptersSalesforceConnectionSchemaAuthTypeSchema.default(
                    'jwt_bearer',
                  ).exactOptional(),
                adapter_id: z.coerce
                  .bigint()
                  .pipe(z.int64())
                  .meta({ description: 'Deprecated, use connection_details.adapter_version' })
                  .exactOptional(),
              }),
              z.object({
                port: z.string().exactOptional(),
                tmode: z.literal('ANSI').default('ANSI').exactOptional(),
                host: z.string(),
                retries: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                request_timeout: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                adapter_id: z.coerce
                  .bigint()
                  .pipe(z.int64())
                  .meta({ description: 'Deprecated, use connection_details.adapter_version' })
                  .exactOptional(),
              }),
            ])
            .meta({ description: 'The adapter-specific configuration for the connection' }),
        })
        .meta({
          description:
            'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/connections/:id/',
    describeRoute({
      operationId: 'Retrieve Account Connection',
      description: 'Retrieve details of a specific Account Connection.',
      tags: ['Connections'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AccountConnectionDetailResponseSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/connections/:id/',
    describeRoute({
      operationId: 'Delete Account Connection Delete',
      description: 'Delete an existing Account Connection Delete.',
      tags: ['Connections'],
      security: [{ BearerAuthentication: [] }],
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v3/accounts/:account_id/connections/:id/',
    describeRoute({
      operationId: 'Update Account Connection',
      description: 'Update an existing Account Connection.',
      tags: ['Connections'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AccountConnectionDetailResponseSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('json', AccountConnectionUpdateBodyRequestSchema),
    validator(
      'form',
      z
        .strictObject({
          account_id: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ description: 'The account the connection is associated with' })
            .exactOptional(),
          name: z.string().meta({ description: 'The name of the connection' }).exactOptional(),
          private_link_endpoint_id: z.string().exactOptional(),
          is_ssh_tunnel_enabled: z.stringbool().default(false).exactOptional(),
          oauth_configuration_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
          config: z
            .union([
              z.object({
                account: z.string().exactOptional(),
                database: z.string().exactOptional(),
                warehouse: z.string().exactOptional(),
                client_session_keep_alive: z.stringbool().exactOptional(),
                role: z.string().exactOptional(),
                allow_sso: z.stringbool().exactOptional(),
                oauth_client_id: z.string().meta({ writeOnly: true }).exactOptional(),
                oauth_client_secret: z.string().meta({ writeOnly: true }).exactOptional(),
              }),
              z.object({
                hostname: z.string().exactOptional(),
                dbname: z.string().exactOptional(),
                port: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                retries: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
              }),
              z.object({
                hostname: z.string().exactOptional(),
                dbname: z.string().exactOptional(),
                port: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                retries: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
              }),
              z.object({
                project_id: z.string().exactOptional(),
                timeout_seconds: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                private_key_id: z.string().exactOptional(),
                private_key: z.string().meta({ writeOnly: true }).exactOptional(),
                client_email: z.string().exactOptional(),
                client_id: z.string().exactOptional(),
                auth_uri: z.string().exactOptional(),
                token_uri: z.string().exactOptional(),
                auth_provider_x509_cert_url: z.string().exactOptional(),
                client_x509_cert_url: z.string().exactOptional(),
                priority: SchemasAdaptersBigqueryV0ConnectionSchemaPrioritySchema.exactOptional(),
                scopes: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .exactOptional(),
                location: z.string().exactOptional(),
                maximum_bytes_billed: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                execution_project: z.string().exactOptional(),
                impersonate_service_account: z.string().exactOptional(),
                retries: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                job_retry_deadline_seconds: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                job_creation_timeout_seconds: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                application_id: z.string().meta({ writeOnly: true }).exactOptional(),
                application_secret: z.string().meta({ writeOnly: true }).exactOptional(),
                gcs_bucket: z.string().exactOptional(),
                dataproc_region: z.string().exactOptional(),
                dataproc_cluster_name: z.string().exactOptional(),
                api_endpoint: z.string().exactOptional(),
              }),
              z.object({
                deployment_env_auth_type: DeploymentEnvironmentAuthTypeSchema.exactOptional(),
                project_id: z.string().exactOptional(),
                private_key_id: z.string().exactOptional(),
                private_key: z.string().meta({ writeOnly: true }).exactOptional(),
                client_email: z.string().exactOptional(),
                client_id: z.string().exactOptional(),
                auth_uri: z.string().exactOptional(),
                token_uri: z.string().exactOptional(),
                auth_provider_x509_cert_url: z.string().exactOptional(),
                client_x509_cert_url: z.string().exactOptional(),
                job_execution_timeout_seconds: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                priority: SchemasAdaptersBigqueryV1ConnectionSchemaPrioritySchema.exactOptional(),
                scopes: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .exactOptional(),
                location: z.string().exactOptional(),
                maximum_bytes_billed: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                execution_project: z.string().exactOptional(),
                impersonate_service_account: z.string().exactOptional(),
                retries: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                job_retry_deadline_seconds: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                job_creation_timeout_seconds: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                application_id: z.string().meta({ writeOnly: true }).exactOptional(),
                application_secret: z.string().meta({ writeOnly: true }).exactOptional(),
                gcs_bucket: z.string().exactOptional(),
                dataproc_region: z.string().exactOptional(),
                dataproc_cluster_name: z.string().exactOptional(),
                api_endpoint: z.string().exactOptional(),
                adapter_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
              }),
              z.object({
                host: z.string().exactOptional(),
                port: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                database: z.string().exactOptional(),
                adapter_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
              }),
              z.object({
                host: z.string().exactOptional(),
                http_path: z.string().exactOptional(),
                catalog: z.string().exactOptional(),
                client_id: z.string().meta({ writeOnly: true }).exactOptional(),
                client_secret: z.string().meta({ writeOnly: true }).exactOptional(),
                scopes: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .exactOptional(),
                adapter_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
              }),
              z.object({
                host: z.string().exactOptional(),
                method: MethodSchema.exactOptional(),
                port: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                cluster: z.string().exactOptional(),
                endpoint: z.string().exactOptional(),
                driver: z.string().exactOptional(),
                organization: z.string().exactOptional(),
                user: z.string().exactOptional(),
                adapter_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
              }),
              z.object({
                host: z.string().exactOptional(),
                method: z.string().exactOptional(),
                port: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                adapter_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
              }),
              z.object({
                server: z.string().exactOptional(),
                database: z.string().exactOptional(),
                driver: z.string().exactOptional(),
                port: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                retries: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                login_timeout: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                query_timeout: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                adapter_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
              }),
              z.object({
                host: z.string().exactOptional(),
                database: z.string().exactOptional(),
                driver: z.string().exactOptional(),
                port: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                retries: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                login_timeout: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                query_timeout: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                adapter_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
              }),
              z.object({
                host: z.string().exactOptional(),
                cluster: z.string().exactOptional(),
                method: ConnectionMethodSchema.exactOptional(),
                connect_timeout: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                connect_retries: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                organization: z.string().exactOptional(),
                user: z.string().exactOptional(),
                auth: z.string().exactOptional(),
                kerberos_service_name: z.string().exactOptional(),
                port: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                adapter_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
              }),
              z.object({
                region_name: z.string().exactOptional(),
                database: z.string().exactOptional(),
                work_group: z.string().exactOptional(),
                spark_work_group: z.string().exactOptional(),
                s3_staging_dir: z.string().exactOptional(),
                s3_data_dir: z.string().exactOptional(),
                s3_data_naming: z.string().exactOptional(),
                s3_tmp_table_dir: z.string().exactOptional(),
                poll_interval: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                num_retries: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                num_boto3_retries: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                num_iceberg_retries: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                adapter_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
              }),
              z.object({
                login_url: z.string().exactOptional(),
                database: z.string().exactOptional(),
                data_transform_run_timeout: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                auth_type: SchemasAdaptersSalesforceConnectionSchemaAuthTypeSchema.exactOptional(),
                adapter_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
              }),
              z.object({
                port: z.string().exactOptional(),
                tmode: z.string().exactOptional(),
                host: z.string().exactOptional(),
                retries: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                request_timeout: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .exactOptional(),
                adapter_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
              }),
            ])
            .meta({ description: 'The adapter-specific configuration for the connection' })
            .exactOptional(),
        })
        .meta({
          description:
            'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/environments/:environment_id/sao-cache/',
    describeRoute({
      operationId: 'Delete Environment SAO Cache',
      description:
        'Clear the environment SAO (State Aware Orchestration) cache in Redis for the given environment',
      tags: ['Environments'],
      security: [{ BearerAuthentication: [] }],
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        environment_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/favorite-assets/',
    describeRoute({
      operationId: 'List Favorite Asset Responses',
      description: 'List all Favorite Asset Responses.',
      tags: ['Favorite Assets'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DetailFavoriteAssetResponseSchema) } },
          description: '',
        },
      },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator(
      'query',
      z.object({
        environment_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        include_related: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        project_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        user_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/github-applications/',
    describeRoute({
      operationId: 'List Github Applications',
      description: 'List all Github Applications.',
      tags: ['Github Applications'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ListGithubApplicationResponseSchema) },
          },
          description: '',
        },
      },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator(
      'query',
      z.object({
        app_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        github_base_url: z.string().exactOptional(),
        include_related: z.string().exactOptional(),
        install_url: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/github-applications/',
    describeRoute({
      operationId: 'Create Github Application',
      description: 'Create a new Github Application.',
      tags: ['Github Applications'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(DetailGithubApplicationResponseSchema) },
          },
          description: '',
        },
      },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator('json', PostGithubApplicationRequestRequestSchema),
    validator(
      'form',
      z
        .strictObject({
          github_base_url: z.string(),
          app_id: z.coerce.bigint().pipe(z.int64()),
          client_id: z.string(),
          private_key: z.string().meta({ writeOnly: true }),
          client_secret: z.string().meta({ writeOnly: true }),
          install_url: z.string().exactOptional(),
          private_link_endpoint_id: z.string().exactOptional(),
        })
        .meta({
          description:
            'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/github-applications/:id/',
    describeRoute({
      operationId: 'Retrieve Github Application',
      description: 'Retrieve details of a specific Github Application.',
      tags: ['Github Applications'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(DetailGithubApplicationResponseSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/github-applications/:id/',
    describeRoute({
      operationId: 'Delete Github Application',
      description: 'Delete an existing Github Application.',
      tags: ['Github Applications'],
      security: [{ BearerAuthentication: [] }],
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v3/accounts/:account_id/github-applications/:id/',
    describeRoute({
      operationId: 'Update Github Application',
      description: 'Update an existing Github Application.',
      tags: ['Github Applications'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(DetailGithubApplicationResponseSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('json', PatchGithubApplicationRequestRequestSchema),
    validator(
      'form',
      z
        .strictObject({
          app_id: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ description: "The GitHub App's ID" })
            .exactOptional(),
          github_base_url: z
            .string()
            .meta({ description: 'The base URL of the GitHub instance' })
            .exactOptional(),
          install_url: z
            .string()
            .meta({ description: 'The URL used to install the GitHub App' })
            .exactOptional(),
          client_id: z
            .string()
            .meta({ description: 'The OAuth client ID for the GitHub App' })
            .exactOptional(),
          client_secret: z
            .string()
            .meta({ description: 'The OAuth client secret for the GitHub App', writeOnly: true })
            .exactOptional(),
          private_key: z
            .string()
            .meta({ description: 'The private key for the GitHub App', writeOnly: true })
            .exactOptional(),
          private_link_endpoint_id: z
            .string()
            .meta({
              description:
                'The PrivateLink endpoint used to reach a GitHub Enterprise Server; null unlinks it',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/group-permissions/:group_id/',
    describeRoute({
      operationId: 'Assign Group Permissions',
      tags: ['Groups'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupPermissionListEnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        group_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('json', GroupPermissionListRequestSchema),
    validator(
      'form',
      z.object({
        '': z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.object({
              account_id: z.coerce.bigint().pipe(z.int64()),
              group_id: z.coerce.bigint().pipe(z.int64()),
              project_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
              all_projects: z.stringbool(),
              permission_set: PermissionSetEnumSchema,
              permission_level: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .exactOptional(),
              state: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .default(1)
                .meta({
                  description:
                    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
                  examples: [1],
                })
                .exactOptional(),
              writable_environment_categories: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string().min(1)),
                )
                .meta({
                  description:
                    'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
                }),
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/groups/',
    describeRoute({
      operationId: 'List Groups',
      tags: ['Groups'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupListEnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator(
      'query',
      z.object({
        include_related: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        name: z.string().exactOptional(),
        name__icontains: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        order_by: z.string().default('id').exactOptional(),
        pk: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        pk__in: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.coerce.bigint().pipe(z.int64())),
          )
          .exactOptional(),
        state: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.enum(['active', 'deleted', 'all']),
          ])
          .default('active')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/groups/',
    describeRoute({
      operationId: 'Create Group',
      tags: ['Groups'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupEnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator('json', CreateGroupBodyRequestSchema),
    validator(
      'form',
      z
        .strictObject({
          name: z.string(),
          account_id: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ description: 'Defaults to the account in the path.' })
            .exactOptional(),
          state: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .default(1)
            .meta({ description: '1 is active, 2 deletes the group.' })
            .exactOptional(),
          assign_by_default: z.stringbool().default(false).exactOptional(),
          sso_mapping_groups: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .exactOptional(),
          id: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ description: 'Read-only, ignored.' })
            .exactOptional(),
          created_at: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Read-only, ignored.' })
            .exactOptional(),
          updated_at: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Read-only, ignored.' })
            .exactOptional(),
          group_permissions: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.object({})),
            )
            .meta({ description: 'Read-only, ignored.' })
            .exactOptional(),
          member_count: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({ description: 'Read-only, ignored.' })
            .exactOptional(),
          scim_managed: z.stringbool().meta({ description: 'Read-only, ignored.' }).exactOptional(),
        })
        .meta({ description: 'A permission group.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/groups/:id/',
    describeRoute({
      operationId: 'Retrieve Group',
      tags: ['Groups'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupEnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/groups/:id/',
    describeRoute({
      operationId: 'Update Group',
      tags: ['Groups'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupEnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('json', GroupRequestSchema),
    validator(
      'form',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        name: z.string().min(1),
        state: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            examples: [1],
          }),
        assign_by_default: z.stringbool(),
        sso_mapping_groups: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().min(1)),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/invites/',
    describeRoute({
      operationId: 'Send user invites',
      description: 'Send email invites to users who you wish to add to this account',
      tags: ['Invites'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InviteUsersResponseEnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator('json', InviteUsersRequestRequestSchema),
    validator(
      'form',
      z.object({
        id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        email_addresses: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().min(1)),
        ),
        license_type: LicenseTypeEnumSchema,
        group_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.coerce.bigint().pipe(z.int64())),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/ip-restrictions/',
    describeRoute({
      operationId: 'List IP Restrictions',
      tags: ['IP Restriction Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(IPRestrictionRuleListEnvelopedSchema) },
          },
          description: '',
        },
      },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/ip-restrictions/',
    describeRoute({
      operationId: 'Save IP Restriction',
      description:
        'Save net-new ip restriction rule\n\nNote: As long as at least one cidr was successfully saved a 2XX will be returned.\nCheck the `extra` key within the response for a list of cidrs that failed to save.',
      tags: ['IP Restriction Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IPRestrictionRuleEnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator('json', CreateIPRestrictionBodyRequestSchema),
    validator(
      'form',
      z
        .strictObject({
          name: z.string().min(1),
          type: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.union([z.literal(1), z.literal(2)]),
            )
            .meta({ description: 'An enumeration.' })
            .meta({ description: '1 allows the ranges, 2 denies them.' }),
          description: z.string().exactOptional(),
          rule_set_enabled: z.stringbool().exactOptional(),
          cidrs: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .strictObject({
                    id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                    cidr: z.string(),
                    enabled: z.stringbool().default(true).exactOptional(),
                    state: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .meta({ description: '1 keeps the range, 2 deletes it.' })
                      .exactOptional(),
                    ip_restriction_rule_id: z.coerce
                      .bigint()
                      .pipe(z.int64())
                      .meta({ description: 'Read-only, ignored.' })
                      .exactOptional(),
                    cidr_ipv6: z
                      .string()
                      .meta({ description: 'Read-only, ignored.' })
                      .exactOptional(),
                    created_at: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'Read-only, ignored.' })
                      .exactOptional(),
                    updated_at: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'Read-only, ignored.' })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'A CIDR range in an IP restriction rule. Include `id` to update an existing range.',
                  }),
              ),
            )
            .default([])
            .exactOptional(),
          account_id: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ description: 'Read-only, ignored.' })
            .exactOptional(),
          ip_restriction_rule_set_id: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ description: 'Read-only, ignored.' })
            .exactOptional(),
          state: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({ description: 'Read-only, ignored.' })
            .exactOptional(),
          created_by_id: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ description: 'Read-only, ignored.' })
            .exactOptional(),
          enabled_for_service_tokens: z
            .stringbool()
            .meta({ description: 'Read-only, ignored.' })
            .exactOptional(),
        })
        .meta({ description: 'An IP restriction rule and its CIDR ranges.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/ip-restrictions-set/',
    describeRoute({
      operationId: 'Enable IP Restrictions',
      description: 'Toggle the enablement of the IP restriction feature.',
      tags: ['IP Restriction Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(IPRestrictionRuleSetEnvelopedSchema) },
          },
          description: '',
        },
      },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator('json', EnableIPRestrictionsBodyRequestSchema),
    validator(
      'form',
      z
        .strictObject({
          enabled: z.stringbool(),
          account_id: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ description: 'Read-only, ignored.' })
            .exactOptional(),
          state: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({ description: 'Read-only, ignored.' })
            .exactOptional(),
        })
        .meta({ description: 'Turns IP restrictions on or off for the account.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/ip-restrictions-set/:id/validate/',
    describeRoute({
      operationId: 'Validate Client IP Against IP Restrictions',
      description:
        'This endpoint returns whether the client ip is acceptable based on the\nconfigured ip restriction rules associated to the rule set.',
      tags: ['IP Restriction Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IPRestrictionSetValidateSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/ip-restrictions-set/:id/validate/:rule_id',
    describeRoute({
      operationId: 'Validate Client IP Against IP Restrictions Excluding Specified IP Rule',
      description:
        'This endpoint returns whether the client ip is acceptable based on the\nconfigured ip restriction rules associated to the rule set - excluding the ip rule id\npassed into the url',
      tags: ['IP Restriction Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IPRestrictionSetValidateSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        rule_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/ip-restrictions/:id',
    describeRoute({
      operationId: 'Retrieve IP Restriction',
      tags: ['IP Restriction Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IPRestrictionRuleEnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/accounts/:account_id/ip-restrictions/:id',
    describeRoute({
      operationId: 'Update IP Restriction',
      description:
        'Update an existing ip restriction rule\n\nNote: As long as at least one cidr was successfully saved a 2XX will be returned.\nCheck the `extra` key within the response for a list of cidrs that failed to save.',
      tags: ['IP Restriction Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IPRestrictionRuleSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('json', UpdateIPRestrictionBodyRequestSchema),
    validator(
      'form',
      z
        .strictObject({
          name: z.string().min(1),
          type: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.union([z.literal(1), z.literal(2)]),
            )
            .meta({ description: 'An enumeration.' })
            .meta({ description: '1 allows the ranges, 2 denies them.' }),
          description: z.string().exactOptional(),
          rule_set_enabled: z.stringbool().exactOptional(),
          cidrs: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .strictObject({
                    id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                    cidr: z.string(),
                    enabled: z.stringbool().default(true).exactOptional(),
                    state: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .meta({ description: '1 keeps the range, 2 deletes it.' })
                      .exactOptional(),
                    ip_restriction_rule_id: z.coerce
                      .bigint()
                      .pipe(z.int64())
                      .meta({ description: 'Read-only, ignored.' })
                      .exactOptional(),
                    cidr_ipv6: z
                      .string()
                      .meta({ description: 'Read-only, ignored.' })
                      .exactOptional(),
                    created_at: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'Read-only, ignored.' })
                      .exactOptional(),
                    updated_at: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'Read-only, ignored.' })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'A CIDR range in an IP restriction rule. Include `id` to update an existing range.',
                  }),
              ),
            )
            .default([])
            .exactOptional(),
          account_id: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ description: 'Read-only, ignored.' })
            .exactOptional(),
          ip_restriction_rule_set_id: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ description: 'Read-only, ignored.' })
            .exactOptional(),
          state: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({ description: 'Read-only, ignored.' })
            .exactOptional(),
          created_by_id: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ description: 'Read-only, ignored.' })
            .exactOptional(),
          enabled_for_service_tokens: z
            .stringbool()
            .meta({ description: 'Read-only, ignored.' })
            .exactOptional(),
          id: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ description: 'Read-only, ignored.' })
            .exactOptional(),
        })
        .meta({ description: 'New values for an IP restriction rule and its CIDR ranges.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/ip-restrictions/:id',
    describeRoute({
      operationId: 'Delete IP Restriction',
      tags: ['IP Restriction Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/jobs/timezones/',
    describeRoute({
      operationId: 'Retrieve Job Timezones',
      description: 'The IANA timezone names a job schedule may use.',
      tags: ['Jobs'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(JobTimezonesResponseSchema) } },
          description: '',
        },
      },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/license-maps/',
    describeRoute({
      operationId: 'List License Maps',
      tags: ['License Maps'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LicenseMapListEnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator(
      'query',
      z.object({
        include_related: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        order_by: z.string().default('id').exactOptional(),
        pk: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        state: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.enum(['active', 'deleted', 'all']),
          ])
          .default('active')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/license-maps/',
    describeRoute({
      operationId: 'Create License Map',
      tags: ['License Maps'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LicenseMapEnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator('json', LicenseMapRequestSchema),
    validator(
      'form',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        license_type: LicenseTypeEnumSchema,
        state: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .meta({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            examples: [1],
          })
          .exactOptional(),
        sso_license_mapping_groups: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().min(1)),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/license-maps/:id/',
    describeRoute({
      operationId: 'Retrieve License Map',
      tags: ['License Maps'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LicenseMapEnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/license-maps/:id/',
    describeRoute({
      operationId: 'Update License Map',
      tags: ['License Maps'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LicenseMapEnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('json', LicenseMapRequestSchema),
    validator(
      'form',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        license_type: LicenseTypeEnumSchema,
        state: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .meta({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            examples: [1],
          })
          .exactOptional(),
        sso_license_mapping_groups: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().min(1)),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/license-maps/:id/',
    describeRoute({
      operationId: 'Destroy License Map',
      tags: ['License Maps'],
      security: [{ BearerAuthentication: [] }],
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/mantle-migration/status/',
    describeRoute({
      operationId: 'Retrieve Wizard Migration Eligibility',
      description:
        'Return ordered eligibility results for 1-100 projects. Unavailable projects have no status.',
      tags: ['Mantle Migration'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MantleEligibilityResponseSchema) } },
          description: '',
        },
      },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator(
      'query',
      z.object({
        project_ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(z.coerce.bigint().pipe(z.int64().min(1n)))
            .min(1)
            .max(100)
            .refine((val) => new Set(val).size === val.length),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/migration-inventory/environment-overrides/disable/',
    describeRoute({
      operationId: 'Disable Environment Overrides',
      description:
        'Revert environments to their configured versions without changing version pins. Each actual revert records a new migration change; already reverted or never upgraded environments are unchanged. Explicit 1-100 IDs are atomic. all:true with view applies to the next slice of up to 1000 matching environments in one transaction and returns a cursor when more remain. 408 means a slice timed out and nothing in it changed. For explicit IDs, 404 hides unavailable resources; 403 indicates insufficient token scopes. Invalid selections return 400.',
      tags: ['Migration Inventory'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EnvironmentOverridesResponseSchema) } },
          description: '',
        },
      },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator('json', DisableEnvironmentOverridesBodyRequestSchema),
    validator(
      'form',
      z
        .union([
          z
            .any()
            .refine((val) => !z.union([z.any(), z.any(), z.any(), z.any()]).safeParse(val).success),
          z.any(),
        ])
        .meta({
          description:
            'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/migration-inventory/environment-overrides/enable/',
    describeRoute({
      operationId: 'Enable Environment Overrides',
      description:
        'Upgrade environments to latest. Each actual change records a new migration change; environments already on latest keep their current change. Explicit 1-100 IDs are atomic. all:true with view applies to the next slice of up to 1000 matching environments in one transaction, skips environments the actor cannot change, and returns a cursor when more remain. 408 means a slice timed out and nothing in it changed. For explicit IDs, 404 hides unavailable resources; 403 indicates insufficient token scopes; 409 means an environment no longer has legacy workloads. Invalid selections or unsupported targets return 400.',
      tags: ['Migration Inventory'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EnvironmentOverridesResponseSchema) } },
          description: '',
        },
      },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator('json', EnableEnvironmentOverridesBodyRequestSchema),
    validator(
      'form',
      z
        .union([
          z
            .any()
            .refine((val) => !z.union([z.any(), z.any(), z.any(), z.any()]).safeParse(val).success),
          z.any(),
        ])
        .meta({
          description:
            'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/migration-inventory/environments/',
    describeRoute({
      operationId: 'List Inventory Environments',
      description:
        'List readable environments with legacy workloads or a saved migration override, in ascending ID order. include_summary adds the same scoped summary as GET /summary/ under extra.migration_summary, using the same read permissions. Returns 400 for invalid pagination or ordering and 404 for an unavailable account or project. Write capabilities are advisory: insufficient_permissions blocks changes, and no_legacy_workloads blocks enabling an environment without legacy workloads.',
      tags: ['Migration Inventory'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InventoryEnvironmentResponseSchema) } },
          description: '',
        },
      },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator(
      'query',
      z.object({
        include_run_summary: z.stringbool().exactOptional(),
        include_summary: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        project_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        view: z.enum(['all', 'enabled']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/migration-inventory/environments/:environment_id/job-groups/',
    describeRoute({
      operationId: 'Retrieve Inventory Job Groups',
      description:
        'Return independently paginated compliant and legacy jobs with all-history last runs and runs attributed to the current migration change.',
      tags: ['Migration Inventory'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InventoryJobGroupsResponseSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        environment_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator(
      'query',
      z.object({
        compliant_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        compliant_offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        include_related: z.string().exactOptional(),
        legacy_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        legacy_offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/migration-inventory/summary/',
    describeRoute({
      operationId: 'Retrieve Inventory Summary',
      description:
        'Summarize readable inventory for an account or project. The view filters environment_count; compliance covers all readable resources in scope. Pagination and ordering parameters are rejected. include_action_counts adds advisory counts for all matching environments after optional deselections. Returns 404 for an unavailable account or project.',
      tags: ['Migration Inventory'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InventorySummaryResponseSchema) } },
          description: '',
        },
      },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator(
      'query',
      z.object({
        excluded_environment_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.coerce.bigint().pipe(z.int64().min(1n)))
              .max(100)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        include_action_counts: z.stringbool().exactOptional(),
        project_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        view: z.enum(['all', 'enabled']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/oauth-configurations/',
    describeRoute({
      operationId: 'List OAuthConfigurations',
      description: 'List OAuthConfigurations',
      tags: ['OAuth Configurations'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(OAuthConfigurationListEnvelopedSchema) },
          },
          description: '',
        },
      },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator(
      'query',
      z.object({
        client_id: z.string().exactOptional(),
        include_related: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        order_by: z.string().default('id').exactOptional(),
        pk: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        state: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.enum(['active', 'deleted', 'all']),
          ])
          .default('active')
          .exactOptional(),
        type: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/oauth-configurations/',
    describeRoute({
      operationId: 'Create OAuthConfiguration',
      description: 'Create a new OAuthConfiguration',
      tags: ['OAuth Configurations'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OAuthConfigurationEnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator('json', OAuthConfigurationRequestSchema),
    validator(
      'form',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        type: z.string().min(1),
        name: z.string().min(1).exactOptional(),
        extra_data: EntraExtraDataRequestSchema.exactOptional(),
        client_id: z.string().min(1).exactOptional(),
        client_secret: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
        authorize_url: z.string().min(1).exactOptional(),
        token_url: z.string().min(1).exactOptional(),
        redirect_uri: z.string().min(1).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/oauth-configurations/:id/',
    describeRoute({
      operationId: 'Retrieve OAuth Configuration',
      description: 'Retrieve an OAuth Configuration',
      tags: ['OAuth Configurations'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OAuthConfigurationEnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/oauth-configurations/:id/',
    describeRoute({
      operationId: 'Update OAuth Configuration',
      description: 'Update an OAuthConfiguration',
      tags: ['OAuth Configurations'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OAuthConfigurationEnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('json', OAuthConfigurationRequestSchema),
    validator(
      'form',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        type: z.string().min(1),
        name: z.string().min(1).exactOptional(),
        extra_data: EntraExtraDataRequestSchema.exactOptional(),
        client_id: z.string().min(1).exactOptional(),
        client_secret: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
        authorize_url: z.string().min(1).exactOptional(),
        token_url: z.string().min(1).exactOptional(),
        redirect_uri: z.string().min(1).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/oauth-configurations/:id/',
    describeRoute({
      operationId: 'Destroy OAuth Configuration',
      description: 'Delete an OAuth Configuration',
      tags: ['OAuth Configurations'],
      security: [{ BearerAuthentication: [] }],
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/private-endpoints/',
    describeRoute({
      operationId: 'List Private Endpoints',
      description: 'List all Private Endpoints.',
      tags: ['Private Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PrivateEndpointListResponseSchema) } },
          description: '',
        },
      },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator(
      'query',
      z.object({
        include_related: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/private-endpoints/',
    describeRoute({
      operationId: 'Create Private Endpoint',
      description: 'Create a new Private Endpoints List Alias View.',
      tags: ['Private Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: { '200': { description: 'No response body' } },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/private-endpoints/:pl_endpoint_ksuid/',
    describeRoute({
      operationId: 'Retrieve Private Endpoint',
      description: 'Retrieve details of a specific Private Endpoint.',
      tags: ['Private Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PrivateEndpointDetailResponseSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({ account_id: z.coerce.bigint().pipe(z.int64()), pl_endpoint_ksuid: z.string() }),
    ),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/private-endpoints/:pl_endpoint_ksuid/',
    describeRoute({
      operationId: 'Delete Private Endpoint',
      description: '-',
      tags: ['Private Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      z.object({ account_id: z.coerce.bigint().pipe(z.int64()), pl_endpoint_ksuid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v3/accounts/:account_id/private-endpoints/:pl_endpoint_ksuid/',
    describeRoute({
      operationId: 'Update Private Endpoint',
      description: '-',
      tags: ['Private Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: { '200': { description: 'No response body' } },
    }),
    validator(
      'param',
      z.object({ account_id: z.coerce.bigint().pipe(z.int64()), pl_endpoint_ksuid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/',
    describeRoute({
      operationId: 'List Projects',
      description: 'List Projects',
      tags: ['Projects'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProjectListEnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator(
      'query',
      z.object({
        include_related: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        name__icontains: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        order_by: z.string().default('id').exactOptional(),
        pk: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        pk__gt: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        pk__in: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.coerce.bigint().pipe(z.int64())),
          )
          .exactOptional(),
        state: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.enum(['active', 'deleted', 'all']),
          ])
          .default('active')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/',
    describeRoute({
      operationId: 'Create Project',
      description: 'Create a new Project',
      tags: ['Projects'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProjectEnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator('json', ProjectRequestSchema),
    validator(
      'form',
      z.object({
        name: z.string().min(1).meta({ description: 'The name of the project' }),
        account_id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The account the project is associated with' }),
        description: z
          .string()
          .min(1)
          .meta({ description: 'The description of the project' })
          .exactOptional(),
        connection_id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The active connection' })
          .exactOptional(),
        repository_id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The active repository' })
          .exactOptional(),
        semantic_layer_config_id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The active semantic layer configuration' })
          .exactOptional(),
        state: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            examples: [1],
          }),
        dbt_project_subdirectory: z
          .string()
          .min(1)
          .meta({
            description: 'The path in the associated repository where a dbt project can be found',
          })
          .exactOptional(),
        docs_job_id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The job used for docs generation' })
          .exactOptional(),
        freshness_job_id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The job used for source freshness generation' })
          .exactOptional(),
        type: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .meta({ description: '* `0` - DEFAULT\n* `1` - HYBRID' })
          .meta({ description: 'The type of the project\n\n* `0` - DEFAULT\n* `1` - HYBRID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:id/',
    describeRoute({
      operationId: 'Retrieve Project',
      description: 'Retrieve a Project',
      tags: ['Projects'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProjectEnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:id/',
    describeRoute({
      operationId: 'Update Project',
      description: 'Update a Project',
      tags: ['Projects'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProjectEnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('json', ProjectRequestSchema),
    validator(
      'form',
      z.object({
        name: z.string().min(1).meta({ description: 'The name of the project' }),
        account_id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The account the project is associated with' }),
        description: z
          .string()
          .min(1)
          .meta({ description: 'The description of the project' })
          .exactOptional(),
        connection_id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The active connection' })
          .exactOptional(),
        repository_id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The active repository' })
          .exactOptional(),
        semantic_layer_config_id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The active semantic layer configuration' })
          .exactOptional(),
        state: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            examples: [1],
          }),
        dbt_project_subdirectory: z
          .string()
          .min(1)
          .meta({
            description: 'The path in the associated repository where a dbt project can be found',
          })
          .exactOptional(),
        docs_job_id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The job used for docs generation' })
          .exactOptional(),
        freshness_job_id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The job used for source freshness generation' })
          .exactOptional(),
        type: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .meta({ description: '* `0` - DEFAULT\n* `1` - HYBRID' })
          .meta({ description: 'The type of the project\n\n* `0` - DEFAULT\n* `1` - HYBRID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/projects/:id/',
    describeRoute({
      operationId: 'Destroy Project',
      description: 'Delete Project',
      tags: ['Projects'],
      security: [{ BearerAuthentication: [] }],
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/adapters/',
    describeRoute({
      operationId: 'Create Adapter',
      description:
        'Create a new adapter for a project. The ID from this adapter can be used to create Connections or Credentials when necessary.',
      tags: ['Adapters'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DbtAdapterEnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('json', DbtAdapterRequestSchema),
    validator(
      'form',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
        created_by_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        created_by_service_token_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        adapter_version: AdapterVersionEnumSchema,
        metadata_json: z.any(),
        state: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            examples: [1],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/adapters/:id/',
    describeRoute({
      operationId: 'Retrieve Adapter',
      description: 'Get an adapter by ID.',
      tags: ['Adapters'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DbtAdapterEnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/adapters/:id/',
    describeRoute({
      operationId: 'Update Adapter',
      description: 'Update an adapter.',
      tags: ['Adapters'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DbtAdapterEnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('json', DbtAdapterRequestSchema),
    validator(
      'form',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
        created_by_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        created_by_service_token_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        adapter_version: AdapterVersionEnumSchema,
        metadata_json: z.any(),
        state: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            examples: [1],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/projects/:project_id/adapters/:id/',
    describeRoute({
      operationId: 'Destroy Adapter',
      description: 'Delete an adapter.',
      tags: ['Adapters'],
      security: [{ BearerAuthentication: [] }],
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/connections/',
    describeRoute({
      operationId: 'List Connections',
      description: 'List Connections',
      tags: ['Connections'],
      security: [{ BearerAuthentication: [] }],
      deprecated: true,
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BaseConnectionV3ListEnvelopedSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator(
      'query',
      z.object({
        adapter_version: z
          .enum([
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
          ])
          .exactOptional(),
        has_catalog_ingestion_enabled: z.stringbool().exactOptional(),
        has_cost_insights_enabled: z.stringbool().exactOptional(),
        has_cost_management_enabled: z.stringbool().exactOptional(),
        has_platform_metadata_credentials: z.stringbool().exactOptional(),
        include_related: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        order_by: z.string().default('id').exactOptional(),
        pk: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        state: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.enum(['active', 'deleted', 'all']),
          ])
          .default('active')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/connections/',
    describeRoute({
      operationId: 'Create Connection',
      description: 'Create a new Connection',
      tags: ['Connections'],
      security: [{ BearerAuthentication: [] }],
      deprecated: true,
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BaseConnectionV3EnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('json', BaseConnectionV3RequestSchema),
    validator(
      'form',
      z.object({
        account_id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The account the connection is associated with' }),
        project_id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The project the connection is associated with' }),
        name: z.string().min(1).meta({ description: 'The name of the connection' }),
        type: ConnectionTypeEnumSchema,
        adapter_version: AdapterVersionEnumSchema.exactOptional(),
        created_by_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        created_by_service_token_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        state: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            examples: [1],
          }),
        private_link_endpoint_id: z.string().min(1).exactOptional(),
        oauth_configuration_id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'The OAuth Configuration associated with this connection. When set,developer credentials leveraging OAuth may be created.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/connections/:id/',
    describeRoute({
      operationId: 'Retrieve Connection',
      description: 'Retrieve a Connection',
      tags: ['Connections'],
      security: [{ BearerAuthentication: [] }],
      deprecated: true,
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BaseConnectionV3EnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/connections/:id/',
    describeRoute({
      operationId: 'Update Connection',
      description: 'Update a Connection',
      tags: ['Connections'],
      security: [{ BearerAuthentication: [] }],
      deprecated: true,
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BaseConnectionV3EnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('json', BaseConnectionV3RequestSchema),
    validator(
      'form',
      z.object({
        account_id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The account the connection is associated with' }),
        project_id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The project the connection is associated with' }),
        name: z.string().min(1).meta({ description: 'The name of the connection' }),
        type: ConnectionTypeEnumSchema,
        adapter_version: AdapterVersionEnumSchema.exactOptional(),
        created_by_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        created_by_service_token_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        state: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            examples: [1],
          }),
        private_link_endpoint_id: z.string().min(1).exactOptional(),
        oauth_configuration_id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'The OAuth Configuration associated with this connection. When set,developer credentials leveraging OAuth may be created.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/projects/:project_id/connections/:id/',
    describeRoute({
      operationId: 'Destroy Connection',
      description: 'Delete a Connection',
      tags: ['Connections'],
      security: [{ BearerAuthentication: [] }],
      deprecated: true,
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/credentials/',
    describeRoute({
      operationId: 'List Credentials',
      description:
        'List the credentials for a given project.\n\nFor adapter credentials (`type: "adapter"`), this endpoint returns `null` for `unencrypted_credential_details`. To view non-secret settings in `unencrypted_credential_details`, call Get Credentials for a specific credential ID.',
      tags: ['Credentials'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CredentialsResponseListEnvelopedSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/credentials/',
    describeRoute({
      operationId: 'Create Credentials',
      description:
        'Create a new set of credentials to associate with a user or environment.\n\nFor adapter credentials (`type: "adapter"`), this endpoint returns `null` for `unencrypted_credential_details`. Call Get Credentials for the credential ID to view non-secret settings.',
      tags: ['Credentials'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CredentialsResponseEnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('json', CredentialsRequestRequestSchema),
    validator(
      'form',
      z.discriminatedUnion('type', [
        z.object({
          account_id: z.coerce.bigint().pipe(z.int64()),
          project_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
          type: ConnectionTypeEnumSchema,
          state: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
              examples: [1],
            }),
          threads: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          username: z.string().min(1),
          default_schema: z.string().min(1),
          target_name: z.string().min(1),
          password: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
          adapter_version: AdapterVersionEnumSchema.meta({
            description:
              'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
          }).exactOptional(),
        }),
        z.object({
          account_id: z.coerce.bigint().pipe(z.int64()),
          project_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
          type: ConnectionTypeEnumSchema,
          state: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
              examples: [1],
            }),
          threads: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          auth_type: RedshiftCredentialsAuthTypeEnumSchema,
          username: z.string().min(1).default('').exactOptional(),
          default_schema: z.string().min(1),
          target_name: z.string().min(1),
          password: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
          adapter_version: AdapterVersionEnumSchema.meta({
            description:
              'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
          }).exactOptional(),
        }),
        z.object({
          account_id: z.coerce.bigint().pipe(z.int64()),
          project_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
          type: ConnectionTypeEnumSchema,
          state: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
              examples: [1],
            }),
          threads: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          auth_type: SnowflakeCredentialsAuthTypeEnumSchema,
          schema: z.string().min(1),
          user: z.string().min(1).exactOptional(),
          target_name: z.string().min(1),
          role: z.string().min(1).exactOptional(),
          database: z.string().min(1).exactOptional(),
          warehouse: z.string().min(1).exactOptional(),
          _refresh_token: z.string().min(1).exactOptional(),
          password: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
          private_key: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
          private_key_passphrase: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
          adapter_version: AdapterVersionEnumSchema.meta({
            description:
              'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
          }).exactOptional(),
        }),
        z.object({
          account_id: z.coerce.bigint().pipe(z.int64()),
          project_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
          type: ConnectionTypeEnumSchema,
          state: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
              examples: [1],
            }),
          threads: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          schema: z.string().min(1),
          target_name: z.string().min(1),
          _refresh_token: z.string().min(1).exactOptional(),
          adapter_version: AdapterVersionEnumSchema.meta({
            description:
              'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
          }).exactOptional(),
        }),
        z.object({
          account_id: z.coerce.bigint().pipe(z.int64()),
          project_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
          type: ConnectionTypeEnumSchema,
          state: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
              examples: [1],
            }),
          threads: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          adapter_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
          credential_details: EncryptedJSONValueRequestSchema.meta({
            writeOnly: true,
          }).exactOptional(),
          target_name: z.string().min(1),
          adapter_version: AdapterVersionEnumSchema.meta({
            description:
              'The version of the adapter used to create this connection. Can use instead of adapter_id. Please note that Clickhouse is in private beta; to request access, contact your account representative.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
          }).exactOptional(),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/credentials/:id/',
    describeRoute({
      operationId: 'Get Credentials',
      description:
        'Fetch a specific set of credentials.\n\nFor adapter credentials (`type: "adapter"`), this endpoint returns non-secret settings in `unencrypted_credential_details`. Non-adapter credential types omit this field. Other project credentials endpoints (List, Create, Update, and Partial Update) return `null` for `unencrypted_credential_details`.',
      tags: ['Credentials'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CredentialsResponseEnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/credentials/:id/',
    describeRoute({
      operationId: 'Update Credentials',
      description:
        'Update a set of credentials.\n\nFor adapter credentials (`type: "adapter"`), this endpoint returns `null` for `unencrypted_credential_details`. Call Get Credentials for the credential ID to view non-secret settings.',
      tags: ['Credentials'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CredentialsResponseEnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('json', CredentialsRequestRequestSchema),
    validator(
      'form',
      z.discriminatedUnion('type', [
        z.object({
          account_id: z.coerce.bigint().pipe(z.int64()),
          project_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
          type: ConnectionTypeEnumSchema,
          state: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
              examples: [1],
            }),
          threads: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          username: z.string().min(1),
          default_schema: z.string().min(1),
          target_name: z.string().min(1),
          password: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
          adapter_version: AdapterVersionEnumSchema.meta({
            description:
              'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
          }).exactOptional(),
        }),
        z.object({
          account_id: z.coerce.bigint().pipe(z.int64()),
          project_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
          type: ConnectionTypeEnumSchema,
          state: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
              examples: [1],
            }),
          threads: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          auth_type: RedshiftCredentialsAuthTypeEnumSchema,
          username: z.string().min(1).default('').exactOptional(),
          default_schema: z.string().min(1),
          target_name: z.string().min(1),
          password: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
          adapter_version: AdapterVersionEnumSchema.meta({
            description:
              'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
          }).exactOptional(),
        }),
        z.object({
          account_id: z.coerce.bigint().pipe(z.int64()),
          project_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
          type: ConnectionTypeEnumSchema,
          state: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
              examples: [1],
            }),
          threads: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          auth_type: SnowflakeCredentialsAuthTypeEnumSchema,
          schema: z.string().min(1),
          user: z.string().min(1).exactOptional(),
          target_name: z.string().min(1),
          role: z.string().min(1).exactOptional(),
          database: z.string().min(1).exactOptional(),
          warehouse: z.string().min(1).exactOptional(),
          _refresh_token: z.string().min(1).exactOptional(),
          password: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
          private_key: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
          private_key_passphrase: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
          adapter_version: AdapterVersionEnumSchema.meta({
            description:
              'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
          }).exactOptional(),
        }),
        z.object({
          account_id: z.coerce.bigint().pipe(z.int64()),
          project_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
          type: ConnectionTypeEnumSchema,
          state: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
              examples: [1],
            }),
          threads: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          schema: z.string().min(1),
          target_name: z.string().min(1),
          _refresh_token: z.string().min(1).exactOptional(),
          adapter_version: AdapterVersionEnumSchema.meta({
            description:
              'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
          }).exactOptional(),
        }),
        z.object({
          account_id: z.coerce.bigint().pipe(z.int64()),
          project_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
          type: ConnectionTypeEnumSchema,
          state: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
              examples: [1],
            }),
          threads: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          adapter_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
          credential_details: EncryptedJSONValueRequestSchema.meta({
            writeOnly: true,
          }).exactOptional(),
          target_name: z.string().min(1),
          adapter_version: AdapterVersionEnumSchema.meta({
            description:
              'The version of the adapter used to create this connection. Can use instead of adapter_id. Please note that Clickhouse is in private beta; to request access, contact your account representative.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
          }).exactOptional(),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/projects/:project_id/credentials/:id/',
    describeRoute({
      operationId: 'Delete Credentials',
      description: 'Delete a set of credentials.',
      tags: ['Credentials'],
      security: [{ BearerAuthentication: [] }],
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v3/accounts/:account_id/projects/:project_id/credentials/:id/',
    describeRoute({
      operationId: 'Partial Update Credentials',
      description:
        'Partially update a set of credentials.\n\nFor adapter credentials (`type: "adapter"`), this endpoint returns `null` for `unencrypted_credential_details`. Call Get Credentials for the credential ID to view non-secret settings.',
      tags: ['Credentials'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CredentialsResponseEnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('json', CredentialsRequestRequestSchema),
    validator(
      'form',
      z.discriminatedUnion('type', [
        z.object({
          account_id: z.coerce.bigint().pipe(z.int64()),
          project_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
          type: ConnectionTypeEnumSchema,
          state: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
              examples: [1],
            }),
          threads: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          username: z.string().min(1),
          default_schema: z.string().min(1),
          target_name: z.string().min(1),
          password: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
          adapter_version: AdapterVersionEnumSchema.meta({
            description:
              'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
          }).exactOptional(),
        }),
        z.object({
          account_id: z.coerce.bigint().pipe(z.int64()),
          project_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
          type: ConnectionTypeEnumSchema,
          state: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
              examples: [1],
            }),
          threads: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          auth_type: RedshiftCredentialsAuthTypeEnumSchema,
          username: z.string().min(1).default('').exactOptional(),
          default_schema: z.string().min(1),
          target_name: z.string().min(1),
          password: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
          adapter_version: AdapterVersionEnumSchema.meta({
            description:
              'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
          }).exactOptional(),
        }),
        z.object({
          account_id: z.coerce.bigint().pipe(z.int64()),
          project_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
          type: ConnectionTypeEnumSchema,
          state: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
              examples: [1],
            }),
          threads: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          auth_type: SnowflakeCredentialsAuthTypeEnumSchema,
          schema: z.string().min(1),
          user: z.string().min(1).exactOptional(),
          target_name: z.string().min(1),
          role: z.string().min(1).exactOptional(),
          database: z.string().min(1).exactOptional(),
          warehouse: z.string().min(1).exactOptional(),
          _refresh_token: z.string().min(1).exactOptional(),
          password: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
          private_key: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
          private_key_passphrase: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
          adapter_version: AdapterVersionEnumSchema.meta({
            description:
              'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
          }).exactOptional(),
        }),
        z.object({
          account_id: z.coerce.bigint().pipe(z.int64()),
          project_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
          type: ConnectionTypeEnumSchema,
          state: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
              examples: [1],
            }),
          threads: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          schema: z.string().min(1),
          target_name: z.string().min(1),
          _refresh_token: z.string().min(1).exactOptional(),
          adapter_version: AdapterVersionEnumSchema.meta({
            description:
              'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
          }).exactOptional(),
        }),
        z.object({
          account_id: z.coerce.bigint().pipe(z.int64()),
          project_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
          type: ConnectionTypeEnumSchema,
          state: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({
              description:
                'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
              examples: [1],
            }),
          threads: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          adapter_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
          credential_details: EncryptedJSONValueRequestSchema.meta({
            writeOnly: true,
          }).exactOptional(),
          target_name: z.string().min(1),
          adapter_version: AdapterVersionEnumSchema.meta({
            description:
              'The version of the adapter used to create this connection. Can use instead of adapter_id. Please note that Clickhouse is in private beta; to request access, contact your account representative.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
          }).exactOptional(),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/environment-variables/',
    describeRoute({
      operationId: 'Create Projects Environment Variable',
      tags: ['Environment Variables'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CustomEnvironmentVariableEnvelopedSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('json', CustomEnvironmentVariableRequestSchema),
    validator(
      'form',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
        name: z.string().min(1),
        type: CustomEnvironmentVariableTypeEnumSchema,
        user_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        environment_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        job_definition_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        raw_value: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
        display_value: z.string().min(1).exactOptional(),
        state: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .meta({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            examples: [1],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/environment-variables/:id/',
    describeRoute({
      operationId: 'Update Projects Environment Variable',
      tags: ['Environment Variables'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CustomEnvironmentVariableEnvelopedSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('json', CustomEnvironmentVariableRequestSchema),
    validator(
      'form',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
        name: z.string().min(1),
        type: CustomEnvironmentVariableTypeEnumSchema,
        user_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        environment_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        job_definition_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        raw_value: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
        display_value: z.string().min(1).exactOptional(),
        state: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .meta({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            examples: [1],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/projects/:project_id/environment-variables/:id/',
    describeRoute({
      operationId: 'Destroy Projects Environment Variable',
      tags: ['Environment Variables'],
      security: [{ BearerAuthentication: [] }],
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/accounts/:account_id/projects/:project_id/environment-variables/bulk/',
    describeRoute({
      operationId: 'Update Projects Environment Variables Bulk',
      tags: ['Environment Variables'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BulkPutSuccessResponseEnvelopedSchema) },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(BulkPutErrorResponseEnvelopedSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('json', UpdateEnvironmentVariablesBulkBodyRequestSchema),
    validator('form', UpdateEnvironmentVariablesBulkBodyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/environment-variables/bulk/',
    describeRoute({
      operationId: 'Create Projects Environment Variables Bulk',
      tags: ['Environment Variables'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(CustomEnvironmentVariableBulkResponseListEnvelopedSchema),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(CustomEnvironmentVariableBulkResponseFailListEnvelopedSchema),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('json', CreateEnvironmentVariablesBulkBodyRequestSchema),
    validator(
      'form',
      z
        .strictObject({
          env_var: z.union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CreateEnvironmentVariableValuesBodySchema),
            ),
            CreateEnvironmentVariableValuesBodySchema,
          ]),
        })
        .meta({ description: 'One variable, or a list of variables, to create.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/projects/:project_id/environment-variables/bulk/',
    describeRoute({
      operationId: 'Destroy Projects Environment Variables Bulk',
      tags: ['Environment Variables'],
      security: [{ BearerAuthentication: [] }],
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/environment-variables/environment/',
    describeRoute({
      operationId: 'Retrieve Projects Environment Variables Environment',
      tags: ['Environment Variables'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(EnvVarEnvironmentResponseSchema),
              examples: {
                EnvironmentVariablesByEnvironment: {
                  value: {
                    data: {
                      environments: ['project', 'production', 'staging', 'dev'],
                      variables: {
                        DBT_ENV_SECRET_1: {
                          project: { id: 1, value: '**********' },
                          production: { id: 2, value: '**********' },
                        },
                        DBT_ENV_CUSTOM_2: {
                          project: { id: 3, value: 'project_default' },
                          staging: { id: 4, value: 'staging_value' },
                          dev: { id: 5, value: 'dev_value' },
                        },
                      },
                    },
                    status: {
                      code: 200,
                      is_success: true,
                      user_message: 'Success!',
                      developer_message: '',
                    },
                    extra: {},
                  },
                  summary: 'Environment variables by environment',
                },
              },
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/environment-variables/job/',
    describeRoute({
      operationId: 'Retrieve Projects Environment Variables Job',
      tags: ['Environment Variables'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(EnvVarJobResponseSchema),
              examples: {
                JobEnvironmentVariables: {
                  value: {
                    data: {
                      DBT_ENV_SECRET_1: { project: { id: 1, value: '**********' } },
                      DBT_ENV_CUSTOM_2: {
                        project: { id: 2, value: 'project_default' },
                        environment: { id: 3, value: 'dev_override' },
                        job: { id: 4, value: 'job_override' },
                      },
                    },
                    status: {
                      code: 200,
                      is_success: true,
                      user_message: 'Success!',
                      developer_message: '',
                    },
                    extra: {},
                  },
                  summary: 'Job environment variables',
                },
              },
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator(
      'query',
      z.object({
        include_related: z.string().exactOptional(),
        job_definition_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/environment-variables/user/',
    describeRoute({
      operationId: 'Retrieve Projects Environment Variables User',
      tags: ['Environment Variables'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(EnvVarUserResponseSchema),
              examples: {
                UserEnvironmentVariables: {
                  value: {
                    data: {
                      DBT_ENV_SECRET_1: { project: { id: 1, value: '**********' } },
                      DBT_ENV_CUSTOM_2: {
                        project: { id: 2, value: 'project_default' },
                        environment: { id: 3, value: 'dev_override' },
                        user: { id: 4, value: 'user_override' },
                      },
                    },
                    status: {
                      code: 200,
                      is_success: true,
                      user_message: 'Success!',
                      developer_message: '',
                    },
                    extra: {},
                  },
                  summary: 'User environment variables',
                },
              },
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator(
      'query',
      z.object({
        include_related: z.string().exactOptional(),
        user_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/environments/',
    describeRoute({
      operationId: 'List Environments',
      description: 'List Environments',
      tags: ['Environments'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EnvironmentV3ListEnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator(
      'query',
      z.object({
        credentials_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        dbt_version: z.string().exactOptional(),
        dbt_version__in: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        deployment_type: z.enum(['production', 'staging']).exactOptional(),
        deployment_type__in: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['production', 'staging'])),
          )
          .exactOptional(),
        id__gt: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        include_related: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        name: z.string().exactOptional(),
        name__icontains: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        order_by: z.string().default('id').exactOptional(),
        pk: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        pk__in: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.coerce.bigint().pipe(z.int64())),
          )
          .exactOptional(),
        project_id__in: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.coerce.bigint().pipe(z.int64())),
          )
          .exactOptional(),
        state: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.enum(['active', 'deleted', 'all']),
          ])
          .default('active')
          .exactOptional(),
        type: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/environments/',
    describeRoute({
      operationId: 'Create Environment',
      description: 'Create a new Environment',
      tags: ['Environments'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EnvironmentV3EnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('json', EnvironmentV3RequestSchema),
    validator(
      'form',
      z.object({
        account_id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The account the environment is associated with' }),
        project_id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The project the environment is associated with' }),
        credentials_id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'The id of the associated credentials. Null for development environments. Must be included when updating a deployment environment or the value will be reset to null.',
          })
          .exactOptional(),
        connection_id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'The id of the associated connection. Must be included when updating an environment or the value will be reset to null.',
          })
          .exactOptional(),
        extended_attributes_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        name: z.string().min(1).meta({ description: 'The name of the environment' }),
        dbt_version: z
          .string()
          .min(1)
          .meta({ description: 'The default dbt Version to use for this environment' }),
        type: Type76eEnumSchema,
        use_custom_branch: z.stringbool(),
        custom_branch: z.string().min(1).exactOptional(),
        supports_docs: z.stringbool(),
        deployment_type: DeploymentTypeEnumSchema.exactOptional(),
        enable_model_query_history: z.stringbool().default(false).exactOptional(),
        enable_dbt_state: z.stringbool().default(false).exactOptional(),
        enable_dbt_state_model_lock: z.stringbool(),
        state: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            examples: [1],
          }),
        primary_profile_id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The id of the primary profile for this environment' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/environments/:id/',
    describeRoute({
      operationId: 'Retrieve Environment',
      description: 'Retrieve an Environment',
      tags: ['Environments'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EnvironmentV3EnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/environments/:id/',
    describeRoute({
      operationId: 'Update Environment',
      description:
        'Replace an Environment. This is a full replace operation — all fields must be provided. Any omitted fields will be reset to their default values (typically null). To avoid unintentionally clearing fields such as credentials_id or connection_id, first retrieve the environment with a GET request and include all current values in the update payload.',
      tags: ['Environments'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EnvironmentV3EnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('json', EnvironmentV3RequestSchema),
    validator(
      'form',
      z.object({
        account_id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The account the environment is associated with' }),
        project_id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The project the environment is associated with' }),
        credentials_id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'The id of the associated credentials. Null for development environments. Must be included when updating a deployment environment or the value will be reset to null.',
          })
          .exactOptional(),
        connection_id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'The id of the associated connection. Must be included when updating an environment or the value will be reset to null.',
          })
          .exactOptional(),
        extended_attributes_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        name: z.string().min(1).meta({ description: 'The name of the environment' }),
        dbt_version: z
          .string()
          .min(1)
          .meta({ description: 'The default dbt Version to use for this environment' }),
        type: Type76eEnumSchema,
        use_custom_branch: z.stringbool(),
        custom_branch: z.string().min(1).exactOptional(),
        supports_docs: z.stringbool(),
        deployment_type: DeploymentTypeEnumSchema.exactOptional(),
        enable_model_query_history: z.stringbool().default(false).exactOptional(),
        enable_dbt_state: z.stringbool().default(false).exactOptional(),
        enable_dbt_state_model_lock: z.stringbool(),
        state: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            examples: [1],
          }),
        primary_profile_id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The id of the primary profile for this environment' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/projects/:project_id/environments/:id/',
    describeRoute({
      operationId: 'Destroy Environment',
      description: 'Delete an Environment',
      tags: ['Environments'],
      security: [{ BearerAuthentication: [] }],
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/extended-attributes/',
    describeRoute({
      operationId: 'Create Extended Attributes',
      description: 'Create a new Extended Attributes record.',
      tags: ['Extended Attributes'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ExtendedAttributesResponseSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('json', ExtendedAttributesCreateBodyRequestSchema),
    validator('form', ExtendedAttributesCreateBodyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/extended-attributes/:id/',
    describeRoute({
      operationId: 'Retrieve Extended Attributes',
      description: 'Retrieve an existing Extended Attributes record.',
      tags: ['Extended Attributes'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ExtendedAttributesResponseSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/projects/:project_id/extended-attributes/:id/',
    describeRoute({
      operationId: 'Destroy Extended Attributes',
      description: 'Delete an existing Extended Attributes record.',
      tags: ['Extended Attributes'],
      security: [{ BearerAuthentication: [] }],
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v3/accounts/:account_id/projects/:project_id/extended-attributes/:id/',
    describeRoute({
      operationId: 'Update Extended Attributes',
      description: 'Update an existing Extended Attributes record.',
      tags: ['Extended Attributes'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ExtendedAttributesResponseSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('json', ExtendedAttributesUpdateBodyRequestSchema),
    validator(
      'form',
      z
        .object({
          extended_attributes: z
            .object({})
            .meta({
              description:
                'The key-value pairs to be stored as extended attributes. dbt guarantees to support extended attributes up to 4096 bytes in serialized JSON form.',
            }),
          state: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/integrations/lineage/',
    describeRoute({
      operationId: 'List Lineage Integrations',
      tags: ['Lineage Integrations'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ListLineageIntegrationResponseSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/integrations/lineage/',
    describeRoute({
      operationId: 'Create Lineage Integration',
      tags: ['Lineage Integrations'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(DetailLineageIntegrationResponseSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('json', PostLineageIntegrationRequestSchema),
    validator(
      'form',
      z
        .strictObject({
          name: LineageIntegrationTypeSchema.meta({ description: 'The name of the integration' }),
          account_id: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ description: 'The account the integration is associated with' }),
          project_id: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ description: 'The project the integration is associated with' })
            .exactOptional(),
          config: LineageIntegrationConfigSchemaSchema.meta({
            description: 'The integration configuration for this type of integration',
          }).exactOptional(),
        })
        .meta({
          description:
            'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/integrations/lineage/:id/',
    describeRoute({
      operationId: 'Get Lineage Integration',
      tags: ['Lineage Integrations'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(DetailLineageIntegrationResponseSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/projects/:project_id/integrations/lineage/:id/',
    describeRoute({
      operationId: 'Delete Lineage Integration',
      tags: ['Lineage Integrations'],
      security: [{ BearerAuthentication: [] }],
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v3/accounts/:account_id/projects/:project_id/integrations/lineage/:id/',
    describeRoute({
      operationId: 'Update Lineage Integration',
      tags: ['Lineage Integrations'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(DetailLineageIntegrationResponseSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('json', PatchLineageIntegrationRequestSchema),
    validator(
      'form',
      z
        .strictObject({
          name: LineageIntegrationTypeSchema.meta({
            description: 'The name of the integration',
          }).exactOptional(),
          account_id: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ description: 'The account the integration is associated with' })
            .exactOptional(),
          project_id: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ description: 'The project the integration is associated with' })
            .exactOptional(),
          config: OptionalLineageIntegrationConfigSchemaSchema.meta({
            description: 'The integration configuration for this type of integration',
          }).exactOptional(),
        })
        .meta({
          description:
            'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/integrations/lineage/:id/collections/',
    describeRoute({
      operationId: 'List collections from BI tool',
      tags: ['Lineage Integrations'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(ListLineageIntegrationCollectionResponseSchema),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator(
      'query',
      z.object({
        collection_id: z.string().exactOptional(),
        include_related: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/integrations/lineage/:id/collections/:collection_id/',
    describeRoute({
      operationId: 'List collections from BI tool_2',
      tags: ['Lineage Integrations'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(ListLineageIntegrationCollectionResponseSchema),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        collection_id: z.string(),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/integrations/lineage/:id/selections',
    describeRoute({
      operationId: 'Update Lineage Integration Selections',
      tags: ['Lineage Integrations'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GetLineageIntegrationWatchSelectionResponseSchema),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('json', PostLineageIntegrationWatchSelectionRequestSchema),
    validator(
      'form',
      z
        .strictObject({
          to_add: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.object({
                  identifier: z.string(),
                  name: z.string(),
                  type: WatchSelectionTypeSchema,
                  watching: z.stringbool().exactOptional(),
                }),
              ),
            )
            .meta({ description: 'Collections to start watching' })
            .exactOptional(),
          to_remove: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({ description: 'Identifiers of collections to stop watching' })
            .exactOptional(),
        })
        .meta({
          description:
            'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/managed-repositories/',
    describeRoute({
      operationId: 'Create Managed Repository',
      description: 'Create a new dbt Cloud managed repository.',
      tags: ['Repositories'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RepositoryV3EnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('json', CreateManagedRepositoryRequestRequestSchema),
    validator('form', CreateManagedRepositoryRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/managed-repositories/:repository_id/download/',
    describeRoute({
      operationId: 'Retrieve Projects Managed Repositories Download',
      description: 'Download a managed repository as a ZIP archive',
      tags: ['Projects Managed Repositories'],
      security: [{ BearerAuthentication: [] }],
      responses: { '200': { description: 'No response body' } },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
        repository_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/profiles/',
    describeRoute({
      operationId: 'List Profiles',
      description:
        'List profiles.\n\nProfiles are the set of connection, credentials, and attributes used to connect to a data warehouse. They can be assigned to deployment environments to run jobs.',
      tags: ['Profiles'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProfileListResponseSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator(
      'query',
      z.object({
        connection_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        include_related: z.string().exactOptional(),
        key: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        profile_ids: z.any().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/profiles/',
    describeRoute({
      operationId: 'Create Profile',
      description:
        'Create a new profile.\n\nProfiles are the set of connection, credentials, and attributes used to connect to a data warehouse. They can be assigned to deployment environments to run jobs.',
      tags: ['Profiles'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProfileDetailResponseSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator('json', CreateProfileBodyRequestSchema),
    validator(
      'form',
      z
        .strictObject({
          key: z
            .string()
            .meta({
              description:
                'Unique name for the profile. The profile key must be unique per project and can only contain letters, numbers, dashes, and underscores. It must begin with a letter and end with a letter or number. It cannot contain consecutive dashes or underscores.',
            }),
          connection_id: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ description: 'The ID of the connection' }),
          credentials_id: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ description: 'The ID of the credentials' }),
          extended_attributes_id: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ description: 'The ID of the extended attributes' })
            .exactOptional(),
          account_id: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ description: 'Read-only, ignored.' })
            .exactOptional(),
          project_id: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ description: 'Read-only, ignored.' })
            .exactOptional(),
        })
        .meta({
          description: 'A profile: a connection, credentials and optional extended attributes.',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/profiles/:id/',
    describeRoute({
      operationId: 'Retrieve Profile',
      description:
        'Retrieve a specific profile.\n\nProfiles are the set of connection, credentials, and attributes used to connect to a data warehouse. They can be assigned to deployment environments to run jobs.',
      tags: ['Profiles'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProfileDetailResponseSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/projects/:project_id/profiles/:id/',
    describeRoute({
      operationId: 'Delete Profile',
      description:
        'Delete an existing profile. The profile must not be assigned to any deployment environments in order to be deleted.\n\nProfiles are the set of connection, credentials, and attributes used to connect to a data warehouse. They can be assigned to deployment environments to run jobs.',
      tags: ['Profiles'],
      security: [{ BearerAuthentication: [] }],
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v3/accounts/:account_id/projects/:project_id/profiles/:id/',
    describeRoute({
      operationId: 'Update Profile',
      description:
        'Update an existing profile.\n\nProfiles are the set of connection, credentials, and attributes used to connect to a data warehouse. They can be assigned to deployment environments to run jobs.',
      tags: ['Profiles'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProfileDetailResponseSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('json', UpdateProfileBodyRequestSchema),
    validator(
      'form',
      z
        .strictObject({
          key: z
            .string()
            .meta({
              description:
                'Unique name for the profile. The profile key must be unique per project and can only contain letters, numbers, dashes, and underscores. It must begin with a letter and end with a letter or number. It cannot contain consecutive dashes or underscores.',
            })
            .exactOptional(),
          connection_id: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({
              description:
                "The ID of the connection. Null is only accepted for a profile that has no connection; a profile's connection cannot be removed once set.",
            })
            .exactOptional(),
          credentials_id: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({
              description:
                'The ID of the credentials. Null is only accepted for a profile that has no credentials; credentials cannot be removed once set.',
            })
            .exactOptional(),
          extended_attributes_id: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ description: 'The ID of the extended attributes. Set to null to unset.' })
            .exactOptional(),
          id: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ description: 'Read-only, ignored.' })
            .exactOptional(),
          account_id: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ description: 'Read-only, ignored.' })
            .exactOptional(),
          project_id: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ description: 'Read-only, ignored.' })
            .exactOptional(),
        })
        .meta({ description: 'New values for a profile.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/repositories/',
    describeRoute({
      operationId: 'List Repositories',
      description: 'List repositories for the given project',
      tags: ['Repositories'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RepositoryV3ListEnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator(
      'query',
      z.object({
        include_related: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        order_by: z.string().default('id').exactOptional(),
        pk: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        project_id__in: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.coerce.bigint().pipe(z.int64())),
          )
          .exactOptional(),
        remote_url: z.string().exactOptional(),
        state: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.enum(['active', 'deleted', 'all']),
          ])
          .default('active')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/repositories/',
    describeRoute({
      operationId: 'Create Repository',
      description: 'Create a new repository for the given project',
      tags: ['Repositories'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RepositoryV3EnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('json', RepositoryV3RequestSchema),
    validator(
      'form',
      z.object({
        account_id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The account the repo is associated with' }),
        project_id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The project the repo is associated with' })
          .exactOptional(),
        full_name: z
          .string()
          .min(1)
          .meta({
            description:
              "(Deprecated) The name of the repo. The returned value is computed from the remote URL, for example 'your_org/your_repo_name' for 'git://github.com/your_org/your_repo_name.git'.",
          })
          .exactOptional(),
        remote_backend: RemoteBackendEnumSchema.meta({
          description:
            'The associated git provider⚠️ If not set to the correct values, CI jobs may not trigger and the branch link from the dbt Cloud IDE may not work.\n\n* `ado` - ado\n* `github` - github\n* `managed` - managed\n* `gitlab` - gitlab\n* `manual_config` - manual_config',
        }).exactOptional(),
        git_clone_strategy: GitCloneStrategyEnumSchema.meta({
          description:
            'The strategy to use when cloning the repo\n\n* `azure_active_directory_app` - azure_active_directory_app\n* `deploy_key` - deploy_key\n* `deploy_token` - deploy_token\n* `github_app` - github_app\n* `git_token` - git_token',
        }).exactOptional(),
        deploy_key_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        repository_credentials_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        github_installation_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        github_webhook_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        state: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            examples: [1],
          }),
        private_link_endpoint_id: z.string().min(1).exactOptional(),
        git_provider_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/repositories/:id/',
    describeRoute({
      operationId: 'Retrieve Repository',
      description: 'Get a repository by ID',
      tags: ['Repositories'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RepositoryV3EnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/repositories/:id/',
    describeRoute({
      operationId: 'Update Repository',
      description: 'Update a repository',
      tags: ['Repositories'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RepositoryV3EnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('json', RepositoryV3RequestSchema),
    validator(
      'form',
      z.object({
        account_id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The account the repo is associated with' }),
        project_id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The project the repo is associated with' })
          .exactOptional(),
        full_name: z
          .string()
          .min(1)
          .meta({
            description:
              "(Deprecated) The name of the repo. The returned value is computed from the remote URL, for example 'your_org/your_repo_name' for 'git://github.com/your_org/your_repo_name.git'.",
          })
          .exactOptional(),
        remote_backend: RemoteBackendEnumSchema.meta({
          description:
            'The associated git provider⚠️ If not set to the correct values, CI jobs may not trigger and the branch link from the dbt Cloud IDE may not work.\n\n* `ado` - ado\n* `github` - github\n* `managed` - managed\n* `gitlab` - gitlab\n* `manual_config` - manual_config',
        }).exactOptional(),
        git_clone_strategy: GitCloneStrategyEnumSchema.meta({
          description:
            'The strategy to use when cloning the repo\n\n* `azure_active_directory_app` - azure_active_directory_app\n* `deploy_key` - deploy_key\n* `deploy_token` - deploy_token\n* `github_app` - github_app\n* `git_token` - git_token',
        }).exactOptional(),
        deploy_key_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        repository_credentials_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        github_installation_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        github_webhook_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        state: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            examples: [1],
          }),
        private_link_endpoint_id: z.string().min(1).exactOptional(),
        git_provider_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/projects/:project_id/repositories/:id/',
    describeRoute({
      operationId: 'Destroy Repository',
      description: 'Delete a repository',
      tags: ['Repositories'],
      security: [{ BearerAuthentication: [] }],
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/scim-config/',
    describeRoute({
      operationId: 'Retrieve SCIM configuration',
      description: 'Retrieve the SCIM configuration for the account',
      tags: ['SCIM Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DetailSCIMConfigResponseSchema) } },
          description: '',
        },
      },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/scim-config/',
    describeRoute({
      operationId: 'Create SCIM configuration',
      description: 'Create SCIM configuration for the account',
      tags: ['SCIM Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DetailSCIMConfigResponseSchema) } },
          description: '',
        },
      },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator('json', CreateSCIMConfigurationRequestRequestSchema),
    validator(
      'form',
      z
        .strictObject({
          enabled: z.stringbool(),
          manual_updates_allowed: z.stringbool(),
          scim_controlled_license_type: z.stringbool().exactOptional(),
        })
        .meta({
          description:
            'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/scim-config/tokens/',
    describeRoute({
      operationId: 'Retrieve SCIM tokens',
      description: 'Retrieve all SCIM tokens',
      tags: ['SCIM Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListSCIMTokenResponseSchema) } },
          description: '',
        },
      },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/scim-config/tokens/',
    describeRoute({
      operationId: 'Create SCIM token',
      description: 'Create a SCIM token',
      tags: ['SCIM Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(DetailCreateSCIMTokenResponseSchema) },
          },
          description: '',
        },
      },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator('json', CreateSCIMTokenRequestRequestSchema),
    validator('form', CreateSCIMTokenRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/scim-config/tokens/:id/',
    describeRoute({
      operationId: 'Retrieve SCIM token',
      description: 'Retrieve the specified SCIM token',
      tags: ['SCIM Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DetailSCIMTokenResponseSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/scim-config/tokens/:id/',
    describeRoute({
      operationId: 'Delete SCIM token',
      description: 'Delete the specified SCIM token',
      tags: ['SCIM Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/scim/v2/Groups',
    describeRoute({
      operationId: 'List SCIM Groups',
      description: 'List all groups via SCIM',
      tags: ['SCIM Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/scim+json': { schema: resolver(ListGroupSCIMResponseSchema) } },
          description: '',
        },
      },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/scim/v2/Groups',
    describeRoute({
      operationId: 'Create SCIM Group',
      description: 'Create a group via SCIM',
      tags: ['SCIM Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/scim+json': { schema: resolver(DetailGroupSCIMResponseSchema) } },
          description: '',
        },
      },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator('json', CreateOrReplaceGroupSCIMRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/scim/v2/Groups/:group_id',
    describeRoute({
      operationId: 'Get SCIM Group',
      description: 'Get a group via SCIM',
      tags: ['SCIM Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/scim+json': { schema: resolver(DetailGroupSCIMResponseSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({ account_id: z.coerce.bigint().pipe(z.int64()), group_id: z.string() }),
    ),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/accounts/:account_id/scim/v2/Groups/:group_id',
    describeRoute({
      operationId: 'Update SCIM Group',
      description: 'Update a group via SCIM using PUT',
      tags: ['SCIM Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/scim+json': { schema: resolver(DetailGroupSCIMResponseSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({ account_id: z.coerce.bigint().pipe(z.int64()), group_id: z.string() }),
    ),
    validator('json', CreateOrReplaceGroupSCIMRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/scim/v2/Groups/:group_id',
    describeRoute({
      operationId: 'Delete SCIM Group',
      description: 'Delete a group via SCIM',
      tags: ['SCIM Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      z.object({ account_id: z.coerce.bigint().pipe(z.int64()), group_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v3/accounts/:account_id/scim/v2/Groups/:group_id',
    describeRoute({
      operationId: 'Patch SCIM Group',
      description: 'Update a group via SCIM using PATCH',
      tags: ['SCIM Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/scim+json': { schema: resolver(DetailGroupSCIMResponseSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({ account_id: z.coerce.bigint().pipe(z.int64()), group_id: z.string() }),
    ),
    validator('json', PatchGroupSCIMRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/scim/v2/ResourceTypes',
    describeRoute({
      operationId: 'Get SCIM Resource Types',
      description: 'Get Supported SCIM Resource Types',
      tags: ['SCIM Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/scim+json': { schema: resolver(DetailSCIMListResponseSchema) } },
          description: '',
        },
      },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/scim/v2/ResourceTypes/:resource_type',
    describeRoute({
      operationId: 'Get SCIM Resource Type Details',
      description: 'Get Supported SCIM Resource Type Details',
      tags: ['SCIM Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/scim+json': { schema: resolver(DetailSCIMResourceTypeResponseSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({ account_id: z.coerce.bigint().pipe(z.int64()), resource_type: z.string() }),
    ),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/scim/v2/Schemas',
    describeRoute({
      operationId: 'Get SCIM Schemas',
      description: 'Get Supported SCIM Schemas',
      tags: ['SCIM Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/scim+json': { schema: resolver(DetailSCIMListResponseSchema) } },
          description: '',
        },
      },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/scim/v2/Schemas/:schema_uri',
    describeRoute({
      operationId: 'Get SCIM Schema Details',
      description: 'Get Supported SCIM Schema Details',
      tags: ['SCIM Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/scim+json': { schema: resolver(DetailSCIMResourceTypeResponseSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({ account_id: z.coerce.bigint().pipe(z.int64()), schema_uri: z.string() }),
    ),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/scim/v2/ServiceProviderConfig',
    describeRoute({
      operationId: 'Retrieve Scim V2 Serviceproviderconfig',
      description: 'Get the SCIM Service Provider Config',
      tags: ['SCIM Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: { '200': { description: 'No response body' } },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/scim/v2/Users',
    describeRoute({
      operationId: 'List SCIM Users',
      description: 'List all users via SCIM',
      tags: ['SCIM Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/scim+json': { schema: resolver(ListUserSCIMResponseSchema) } },
          description: '',
        },
      },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/scim/v2/Users',
    describeRoute({
      operationId: 'Create SCIM User',
      description: 'Create a user via SCIM',
      tags: ['SCIM Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/scim+json': { schema: resolver(DetailUserSCIMResponseSchema) } },
          description: '',
        },
      },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator('json', CreateUserSCIMRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/scim/v2/Users/:user_id',
    describeRoute({
      operationId: 'Get SCIM User',
      description: 'Get a user via SCIM',
      tags: ['SCIM Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/scim+json': { schema: resolver(DetailUserSCIMResponseSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({ account_id: z.coerce.bigint().pipe(z.int64()), user_id: z.string() }),
    ),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/accounts/:account_id/scim/v2/Users/:user_id',
    describeRoute({
      operationId: 'Replace SCIM User',
      description: 'Replace a user via SCIM using PUT',
      tags: ['SCIM Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/scim+json': { schema: resolver(DetailUserSCIMResponseSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({ account_id: z.coerce.bigint().pipe(z.int64()), user_id: z.string() }),
    ),
    validator('json', ReplaceUserSCIMRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/scim/v2/Users/:user_id',
    describeRoute({
      operationId: 'Delete SCIM User',
      description:
        'Delete a user via SCIM. This endpoint will remove the users license from the account.',
      tags: ['SCIM Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      z.object({ account_id: z.coerce.bigint().pipe(z.int64()), user_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v3/accounts/:account_id/scim/v2/Users/:user_id',
    describeRoute({
      operationId: 'Update SCIM User',
      description: 'Update a user attribute(s) via SCIM',
      tags: ['SCIM Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/scim+json': { schema: resolver(DetailUserSCIMResponseSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({ account_id: z.coerce.bigint().pipe(z.int64()), user_id: z.string() }),
    ),
    validator('json', UpdateUserSCIMRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/semantic-layer-credentials/',
    describeRoute({
      operationId: 'List Semantic Layer Credentials',
      tags: ['Semantic Layer Credentials'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SemanticLayerCredentialsListEnvelopedSchema) },
          },
          description: '',
        },
      },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator(
      'query',
      z.object({
        include_related: z.string().exactOptional(),
        order_by: z.string().default('id').exactOptional(),
        pk: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        project_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        state: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.enum(['active', 'deleted', 'all']),
          ])
          .default('active')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/service-tokens/',
    describeRoute({
      operationId: 'List Service Tokens',
      description:
        "Lists the tokens the caller can see. With `service_principal_id`, that principal's tokens, or\nnone if the caller can't see it. Without it, a caller who can read service tokens gets the\naccount's tokens as before; anyone else gets the tokens of every principal they can see.",
      tags: ['Service Tokens'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListServiceTokenResponseSchema) } },
          description: '',
        },
      },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator(
      'query',
      z.object({
        include_related: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/service-tokens/',
    describeRoute({
      operationId: 'Create Service Token',
      description: 'This endpoint is used to generate a new service token for the account.',
      tags: ['Service Tokens'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(DetailCreateServiceTokenResponseSchema) },
          },
          description: '',
        },
      },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator('json', CreateServiceTokenRequestRequestSchema),
    validator(
      'form',
      z
        .object({
          name: z.string().meta({ description: 'The name of the service token' }),
          permission_grants: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.object({
                  permission_set: PredefinedPermissionSetSchema,
                  project_id: z.coerce
                    .bigint()
                    .pipe(z.int64())
                    .meta({
                      description:
                        'The project to which the permissions are scoped. If none, then the permissions apply to all projects.',
                    })
                    .exactOptional(),
                  writable_environment_categories: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string()),
                    )
                    .meta({
                      description:
                        'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
                    })
                    .exactOptional(),
                }),
              ),
            )
            .meta({ description: 'Permissions to assign to the service token' })
            .exactOptional(),
          expires_at: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'When the token stops authenticating. Omit for no expiry. Must be in the future, no more than 365 days out, with a timezone offset.',
            })
            .exactOptional(),
          service_principal_id: z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({
              description:
                'Issues the token on this service principal, which holds its permissions. Takes no permission grants.',
            })
            .exactOptional(),
          metadata_only: z
            .stringbool()
            .default(false)
            .meta({ description: 'Deprecated. Use the metadata_only permission set instead.' })
            .exactOptional(),
          webhooks_only: z.stringbool().default(false).exactOptional(),
        })
        .meta({
          description:
            'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/service-tokens/:id/',
    describeRoute({
      operationId: 'Retrieve Service Token',
      tags: ['Service Tokens'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DetailServiceTokenResponseSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/accounts/:account_id/service-tokens/:id/',
    describeRoute({
      operationId: 'Update Service Token',
      tags: ['Service Tokens'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DetailServiceTokenResponseSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('json', UpdateServiceTokenRequestRequestSchema),
    validator('form', UpdateServiceTokenRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/service-tokens/:id/',
    describeRoute({
      operationId: 'Destroy Service Token',
      tags: ['Service Tokens'],
      security: [{ BearerAuthentication: [] }],
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/service-tokens/:service_token_id/permissions/',
    describeRoute({
      operationId: 'Retrieve Service Tokens Permission',
      description: 'List permissions of a given ServiceToken for an account.',
      tags: ['Service Tokens'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ServiceTokenPermissionListEnvelopedSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        service_token_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/users/',
    describeRoute({
      operationId: 'List Users',
      description: 'List users for a given account.',
      tags: ['Users'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserListEnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator(
      'query',
      z.object({
        group_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        include_related: z.string().exactOptional(),
        license_type: z.enum(['analyst', 'developer', 'it', 'read_only']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        omit_permissions: z.enum(['0', '1']).exactOptional(),
        order_by: z
          .enum([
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
          ])
          .exactOptional(),
        pk: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        pk__in: z.string().exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/users/:id/',
    describeRoute({
      operationId: 'Retrieve User',
      tags: ['Users'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DetailAccountUserResponseSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/users/:user_id/account-apikeys/',
    describeRoute({
      operationId: 'List Account Scoped PATs',
      tags: ['Users'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServiceTokenListEnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        user_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/users/:user_id/account-apikeys/',
    describeRoute({
      operationId: 'Create Account Scoped PAT',
      tags: ['Users'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(DetailCreateAccountScopedPATResponseSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        user_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('json', CreateAccountScopedPATBodyRequestSchema),
    validator(
      'form',
      z
        .object({
          name: z.string().min(1),
          type: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.union([z.literal(1), z.literal(2)]),
            )
            .exactOptional(),
          expires_at: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'When the token stops authenticating, ISO 8601 with a timezone offset. Omit for no expiry.',
            })
            .exactOptional(),
        })
        .meta({
          description: 'Request body for creating an account-scoped personal access token.',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/users/:user_id/account-apikeys/:id/',
    describeRoute({
      operationId: 'Get Account Scoped PAT',
      tags: ['Users'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AccountScopedPATResponseEnvelopedSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        user_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/users/:user_id/account-apikeys/:id/',
    describeRoute({
      operationId: 'Rotate Account Scoped PAT',
      tags: ['Users'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(DetailCreateAccountScopedPATResponseSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        user_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('json', AccountScopedPATRotateRequestRequestSchema),
    validator('form', AccountScopedPATRotateRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/users/:user_id/account-apikeys/:id/',
    describeRoute({
      operationId: 'Delete Account Scoped PAT',
      tags: ['Users'],
      security: [{ BearerAuthentication: [] }],
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        user_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/webhooks/event/:event_id',
    describeRoute({
      operationId: 'Retrieve Webhooks Event',
      description:
        'Get a specific event given an event_id.\nThis endpoint is deprecated and should not be called anymore.',
      tags: ['Webhooks'],
      security: [{ BearerAuthentication: [] }],
      deprecated: true,
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EventResponseEnvelopeSchema) } },
          description: '',
        },
        '404': {
          content: { 'application/json': { schema: resolver(NotFoundSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({ account_id: z.coerce.bigint().pipe(z.int64()), event_id: z.string() }),
    ),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/webhooks/event/:event_id/receipts',
    describeRoute({
      operationId: 'List Webhooks Event Receipts',
      description:
        'Get all receipts for a given event id.\nThis endpoint is deprecated and should not be called anymore.',
      tags: ['Webhooks'],
      security: [{ BearerAuthentication: [] }],
      deprecated: true,
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ListWebhooksReceiptsResponseEnvelopeSchema) },
          },
          description: '',
        },
        '404': {
          content: { 'application/json': { schema: resolver(NotFoundSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({ account_id: z.coerce.bigint().pipe(z.int64()), event_id: z.string() }),
    ),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/webhooks/receipt/:receipt_id',
    describeRoute({
      operationId: 'Retrieve Webhooks Receipt',
      description:
        'Get a specific receipt given its id.\nThis endpoint is deprecated and should not be called anymore.',
      tags: ['Webhooks'],
      security: [{ BearerAuthentication: [] }],
      deprecated: true,
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GetWebhooksReceiptResponseEnvelopeSchema) },
          },
          description: '',
        },
        '404': {
          content: { 'application/json': { schema: resolver(NotFoundSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({ account_id: z.coerce.bigint().pipe(z.int64()), receipt_id: z.string() }),
    ),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/webhooks/subscription/:subscription_id',
    describeRoute({
      operationId: 'Retrieve Webhooks Subscription',
      description: 'Get a specific subscription with a subscription id',
      tags: ['Webhooks'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SubscriptionResponseEnvelopeSchema) } },
          description: '',
        },
        '404': {
          content: { 'application/json': { schema: resolver(NotFoundSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({ account_id: z.coerce.bigint().pipe(z.int64()), subscription_id: z.string() }),
    ),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/accounts/:account_id/webhooks/subscription/:subscription_id',
    describeRoute({
      operationId: 'Update Webhooks Subscription',
      description: 'Edit a subscription given a subscription id',
      tags: ['Webhooks'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(UpdateSubscriptionResponseEnvelopeSchema) },
          },
          description: '',
        },
        '404': {
          content: { 'application/json': { schema: resolver(NotFoundSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({ account_id: z.coerce.bigint().pipe(z.int64()), subscription_id: z.string() }),
    ),
    validator('json', SubscriptionRequestSchema),
    validator(
      'form',
      z.object({
        id: z.string().min(1).exactOptional(),
        name: z.string().min(1).meta({ description: 'Webhook name' }),
        description: z.string().min(1).meta({ description: 'Webhook description' }).exactOptional(),
        event_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.any()),
          )
          .meta({ description: 'Event types that trigger this webhook. Must not be empty.' }),
        job_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.coerce.bigint().pipe(z.int64())),
          )
          .meta({
            description: 'Job IDs that trigger this webhook. Leave empty to trigger for all jobs.',
          })
          .exactOptional(),
        client_url: z.string().min(1).meta({ description: 'Endpoint where events are sent' }),
        active: z
          .stringbool()
          .meta({ description: 'Whether or not this Webhook is currently active' }),
        http_status_code: z
          .string()
          .min(1)
          .meta({
            description:
              'The latest HTTP status code received from the client URL. 0 indicates that the webhook has not been dispatched.',
          })
          .exactOptional(),
        dispatched_at: z
          .string()
          .min(1)
          .meta({ description: 'Timestamp of when the webhook was last dispatched.' })
          .exactOptional(),
        deactivate_reason: z
          .string()
          .min(1)
          .meta({ description: 'Reason for deactivation' })
          .exactOptional(),
        account_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        account_identifier: z.string().min(1).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/webhooks/subscription/:subscription_id',
    describeRoute({
      operationId: 'Destroy Webhooks Subscription',
      description: 'Delete a specific subscription',
      tags: ['Webhooks'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(DeleteSubscriptionResponseEnvelopeSchema) },
          },
          description: '',
        },
        '404': {
          content: { 'application/json': { schema: resolver(NotFoundSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({ account_id: z.coerce.bigint().pipe(z.int64()), subscription_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/webhooks/subscription/:subscription_id/event/:event_id/receipt',
    describeRoute({
      operationId: 'List Webhooks Subscription Event Receipt',
      description: 'Get the receipt for a given subscription id and event id.',
      tags: ['Webhooks'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ListWebhooksReceiptsResponseEnvelopeSchema) },
          },
          description: '',
        },
        '404': {
          content: { 'application/json': { schema: resolver(NotFoundSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        event_id: z.string(),
        subscription_id: z.string(),
      }),
    ),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/webhooks/subscription/:subscription_id/events',
    describeRoute({
      operationId: 'List Webhooks Events',
      description: 'Get all events for a specific subscription',
      tags: ['Webhooks'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedWebhooksEventsSchema) } },
          description: '',
        },
        '404': {
          content: { 'application/json': { schema: resolver(NotFoundSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({ account_id: z.coerce.bigint().pipe(z.int64()), subscription_id: z.string() }),
    ),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/webhooks/subscription/:subscription_id/test',
    describeRoute({
      operationId: 'Test Webhooks Subscription',
      description: 'Test the client endpoint for a given subscription',
      tags: ['Webhooks'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(TestSubscriptionResponseEnvelopeSchema) },
          },
          description: '',
        },
        '404': {
          content: { 'application/json': { schema: resolver(NotFoundSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({ account_id: z.coerce.bigint().pipe(z.int64()), subscription_id: z.string() }),
    ),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/webhooks/subscriptions',
    describeRoute({
      operationId: 'List Webhooks Subscriptions',
      description: 'Given an account id list all webhook subscriptions',
      tags: ['Webhooks'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedWebhooksSubscriptionsSchema) },
          },
          description: '',
        },
      },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator(
      'query',
      z.object({
        include_related: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/webhooks/subscriptions',
    describeRoute({
      operationId: 'Create Webhooks Subscription',
      description: 'Create a new webhook subscription',
      tags: ['Webhooks'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(CreateSubscriptionResponseEnvelopeSchema) },
          },
          description: '',
        },
        '404': {
          content: { 'application/json': { schema: resolver(NotFoundSchema) } },
          description: '',
        },
      },
    }),
    validator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator('json', SubscriptionRequestSchema),
    validator(
      'form',
      z.object({
        id: z.string().min(1).exactOptional(),
        name: z.string().min(1).meta({ description: 'Webhook name' }),
        description: z.string().min(1).meta({ description: 'Webhook description' }).exactOptional(),
        event_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.any()),
          )
          .meta({ description: 'Event types that trigger this webhook. Must not be empty.' }),
        job_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.coerce.bigint().pipe(z.int64())),
          )
          .meta({
            description: 'Job IDs that trigger this webhook. Leave empty to trigger for all jobs.',
          })
          .exactOptional(),
        client_url: z.string().min(1).meta({ description: 'Endpoint where events are sent' }),
        active: z
          .stringbool()
          .meta({ description: 'Whether or not this Webhook is currently active' }),
        http_status_code: z
          .string()
          .min(1)
          .meta({
            description:
              'The latest HTTP status code received from the client URL. 0 indicates that the webhook has not been dispatched.',
          })
          .exactOptional(),
        dispatched_at: z
          .string()
          .min(1)
          .meta({ description: 'Timestamp of when the webhook was last dispatched.' })
          .exactOptional(),
        deactivate_reason: z
          .string()
          .min(1)
          .meta({ description: 'Reason for deactivation' })
          .exactOptional(),
        account_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        account_identifier: z.string().min(1).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/adapter-schema/',
    describeRoute({
      operationId: 'Retrieve Adapter Schema',
      description:
        '"\n        Fetch the schema for a given adapter. The schema will include details on available fields for connections and credentials.\n\n        Notes:\n        - salesforce_v0 is currently in beta and not available to all users.\n        ',
      tags: ['Adapter Schema'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AdapterSchemaResponseEnvelopedSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      z.object({
        adapter_version: z.enum([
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
        ]),
        include_related: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/users/:user_id/credentials/',
    describeRoute({
      operationId: 'List User Credentials',
      description:
        "List the development credentials associated with a given user. Authentication: Requires a personal access token (PAT) for the user specified by `user_id`. The authenticated user must match `user_id`. Service tokens are not supported, including Account Admin service tokens. An admin cannot use their PAT to manage another user's credentials.",
      tags: ['Users'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserCredentialsListEnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/users/:user_id/credentials/',
    describeRoute({
      operationId: 'Create User Credentials',
      description:
        "Associate a set of development credentials with a given user. Authentication: Requires a personal access token (PAT) for the user specified by `user_id`. The authenticated user must match `user_id`. Service tokens are not supported, including Account Admin service tokens. An admin cannot use their PAT to manage another user's credentials.",
      tags: ['Users'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserCredentialsEnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    validator('json', UserCredentialsRequestSchema),
    validator(
      'form',
      z.object({
        account_id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The account the user credentials are associated with' }),
        user_id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The user the user credentials are associated with' }),
        project_id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The project the user credentials are associated with' }),
        credentials_id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The credentials the user is associated with' }),
        state: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            examples: [1],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/users/:user_id/credentials/:id/',
    describeRoute({
      operationId: 'Get User Credentials',
      description:
        "Get a development credentials association for a given user. Authentication: Requires a personal access token (PAT) for the user specified by `user_id`. The authenticated user must match `user_id`. Service tokens are not supported, including Account Admin service tokens. An admin cannot use their PAT to manage another user's credentials.",
      tags: ['Users'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserCredentialsListEnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        user_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/users/:user_id/credentials/:id/',
    describeRoute({
      operationId: 'Update User Credentials',
      description:
        "Update which development credentials are associated with a specific user. Authentication: Requires a personal access token (PAT) for the user specified by `user_id`. The authenticated user must match `user_id`. Service tokens are not supported, including Account Admin service tokens. An admin cannot use their PAT to manage another user's credentials.",
      tags: ['Users'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserCredentialsEnvelopedSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        user_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('json', UserCredentialsRequestSchema),
    validator(
      'form',
      z.object({
        account_id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The account the user credentials are associated with' }),
        user_id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The user the user credentials are associated with' }),
        project_id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The project the user credentials are associated with' }),
        credentials_id: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The credentials the user is associated with' }),
        state: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            examples: [1],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/users/:user_id/credentials/:id/',
    describeRoute({
      operationId: 'Delete User Credentials',
      description:
        "Delete a development credentials / user association. Authentication: Requires a personal access token (PAT) for the user specified by `user_id`. The authenticated user must match `user_id`. Service tokens are not supported, including Account Admin service tokens. An admin cannot use their PAT to manage another user's credentials.",
      tags: ['Users'],
      security: [{ BearerAuthentication: [] }],
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        user_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
