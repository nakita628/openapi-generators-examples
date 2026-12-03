import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AccountConnectionCreateBodyRequestSchema,
  AccountConnectionUpdateBodyRequestSchema,
  AccountScopedPATRotateRequestRequestSchema,
  AdapterVersionEnumSchema,
  AssignGroupsRequestRequestSchema,
  BaseConnectionV3RequestSchema,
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
  CreateUserSCIMRequestRequestSchema,
  CredentialsRequestRequestSchema,
  CustomEnvironmentVariableRequestSchema,
  CustomEnvironmentVariableTypeEnumSchema,
  DbtAdapterRequestSchema,
  DbtAdapterVersionSchema,
  DeploymentEnvironmentAuthTypeSchema,
  DeploymentTypeEnumSchema,
  DisableEnvironmentOverridesBodyRequestSchema,
  EnableEnvironmentOverridesBodyRequestSchema,
  EnableIPRestrictionsBodyRequestSchema,
  EncryptedJSONValueRequestSchema,
  EntraExtraDataRequestSchema,
  EnvironmentV3RequestSchema,
  ExtendedAttributesCreateBodyRequestSchema,
  ExtendedAttributesUpdateBodyRequestSchema,
  GitCloneStrategyEnumSchema,
  GroupPermissionListRequestSchema,
  GroupRequestSchema,
  InviteUsersRequestRequestSchema,
  LicenseMapRequestSchema,
  LicenseTypeEnumSchema,
  LineageIntegrationConfigSchemaSchema,
  LineageIntegrationTypeSchema,
  MethodSchema,
  OAuthConfigurationRequestSchema,
  OptionalLineageIntegrationConfigSchemaSchema,
  PatchGithubApplicationRequestRequestSchema,
  PatchGroupSCIMRequestRequestSchema,
  PatchLineageIntegrationRequestSchema,
  PermissionSetEnumSchema,
  PostGithubApplicationRequestRequestSchema,
  PostLineageIntegrationRequestSchema,
  PostLineageIntegrationWatchSelectionRequestSchema,
  PredefinedPermissionSetSchema,
  ProjectRequestSchema,
  RedshiftCredentialsAuthTypeEnumSchema,
  RemoteBackendEnumSchema,
  ReplaceUserSCIMRequestRequestSchema,
  RepositoryV3RequestSchema,
  SnowflakeCredentialsAuthTypeEnumSchema,
  SubscriptionRequestSchema,
  Type76eEnumSchema,
  UpdateAnalyticsCredentialBodyRequestSchema,
  UpdateEnvironmentVariablesBulkBodyRequestSchema,
  UpdateIPRestrictionBodyRequestSchema,
  UpdateProfileBodyRequestSchema,
  UpdateServiceTokenRequestRequestSchema,
  UpdateUserSCIMRequestRequestSchema,
  UserCredentialsRequestSchema,
  WatchSelectionTypeSchema,
  SchemasAdaptersBigqueryV0ConnectionSchemaPrioritySchema,
  SchemasAdaptersBigqueryV1ConnectionSchemaPrioritySchema,
  SchemasAdaptersSalesforceConnectionSchemaAuthTypeSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v3/accounts/',
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/analytics-credentials/',
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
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
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', CreateAnalyticsCredentialBodyRequestSchema),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/analytics-credentials/:id/',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', UpdateAnalyticsCredentialBodyRequestSchema),
    sValidator(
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
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', AssignGroupsRequestRequestSchema),
    sValidator(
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
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/audit-logs/download/',
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/audit-logs/export/',
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/audit-logs/export/',
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/audit-logs/export/:job_identifier/download/',
    sValidator(
      'param',
      z.object({ account_id: z.coerce.bigint().pipe(z.int64()), job_identifier: z.string() }),
    ),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/connections/',
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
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
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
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
    sValidator('json', AccountConnectionCreateBodyRequestSchema),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/connections/:id/',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', AccountConnectionUpdateBodyRequestSchema),
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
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
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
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
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', PostGithubApplicationRequestRequestSchema),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/github-applications/:id/',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', PatchGithubApplicationRequestRequestSchema),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        group_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', GroupPermissionListRequestSchema),
    sValidator(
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
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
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
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', CreateGroupBodyRequestSchema),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/groups/:id/',
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', GroupRequestSchema),
    sValidator(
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
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', InviteUsersRequestRequestSchema),
    sValidator(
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
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/ip-restrictions/',
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', CreateIPRestrictionBodyRequestSchema),
    sValidator(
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
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', EnableIPRestrictionsBodyRequestSchema),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/ip-restrictions-set/:id/validate/:rule_id',
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        rule_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/ip-restrictions/:id',
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/accounts/:account_id/ip-restrictions/:id',
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', UpdateIPRestrictionBodyRequestSchema),
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/license-maps/',
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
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
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', LicenseMapRequestSchema),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/license-maps/:id/',
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', LicenseMapRequestSchema),
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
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
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', DisableEnvironmentOverridesBodyRequestSchema),
    sValidator(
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
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', EnableEnvironmentOverridesBodyRequestSchema),
    sValidator(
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
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        environment_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator(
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
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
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
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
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
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', OAuthConfigurationRequestSchema),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/oauth-configurations/:id/',
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', OAuthConfigurationRequestSchema),
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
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
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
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
    sValidator(
      'param',
      z.object({ account_id: z.coerce.bigint().pipe(z.int64()), pl_endpoint_ksuid: z.string() }),
    ),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/private-endpoints/:pl_endpoint_ksuid/',
    sValidator(
      'param',
      z.object({ account_id: z.coerce.bigint().pipe(z.int64()), pl_endpoint_ksuid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v3/accounts/:account_id/private-endpoints/:pl_endpoint_ksuid/',
    sValidator(
      'param',
      z.object({ account_id: z.coerce.bigint().pipe(z.int64()), pl_endpoint_ksuid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/',
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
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
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', ProjectRequestSchema),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:id/',
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', ProjectRequestSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', DbtAdapterRequestSchema),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/adapters/:id/',
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', DbtAdapterRequestSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', BaseConnectionV3RequestSchema),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/connections/:id/',
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', BaseConnectionV3RequestSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/credentials/',
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', CredentialsRequestRequestSchema),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/credentials/:id/',
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', CredentialsRequestRequestSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', CredentialsRequestRequestSchema),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', CustomEnvironmentVariableRequestSchema),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', CustomEnvironmentVariableRequestSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', UpdateEnvironmentVariablesBulkBodyRequestSchema),
    sValidator('form', UpdateEnvironmentVariablesBulkBodyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/environment-variables/bulk/',
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', CreateEnvironmentVariablesBulkBodyRequestSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/environment-variables/job/',
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', EnvironmentV3RequestSchema),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/environments/:id/',
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', EnvironmentV3RequestSchema),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', ExtendedAttributesCreateBodyRequestSchema),
    sValidator('form', ExtendedAttributesCreateBodyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/extended-attributes/:id/',
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/projects/:project_id/extended-attributes/:id/',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', ExtendedAttributesUpdateBodyRequestSchema),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/integrations/lineage/',
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', PostLineageIntegrationRequestSchema),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/projects/:project_id/integrations/lineage/:id/',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', PatchLineageIntegrationRequestSchema),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        collection_id: z.string(),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/integrations/lineage/:id/selections',
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', PostLineageIntegrationWatchSelectionRequestSchema),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', CreateManagedRepositoryRequestRequestSchema),
    sValidator('form', CreateManagedRepositoryRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/managed-repositories/:repository_id/download/',
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
        repository_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/profiles/',
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator(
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
    sValidator('json', CreateProfileBodyRequestSchema),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/projects/:project_id/profiles/:id/',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', UpdateProfileBodyRequestSchema),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', RepositoryV3RequestSchema),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/repositories/:id/',
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        project_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', RepositoryV3RequestSchema),
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/scim-config/',
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', CreateSCIMConfigurationRequestRequestSchema),
    sValidator(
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
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/scim-config/tokens/',
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', CreateSCIMTokenRequestRequestSchema),
    sValidator('form', CreateSCIMTokenRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/scim-config/tokens/:id/',
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/scim-config/tokens/:id/',
    sValidator(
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
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/scim/v2/Groups',
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', CreateOrReplaceGroupSCIMRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/scim/v2/Groups/:group_id',
    sValidator(
      'param',
      z.object({ account_id: z.coerce.bigint().pipe(z.int64()), group_id: z.string() }),
    ),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/accounts/:account_id/scim/v2/Groups/:group_id',
    sValidator(
      'param',
      z.object({ account_id: z.coerce.bigint().pipe(z.int64()), group_id: z.string() }),
    ),
    sValidator('json', CreateOrReplaceGroupSCIMRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/scim/v2/Groups/:group_id',
    sValidator(
      'param',
      z.object({ account_id: z.coerce.bigint().pipe(z.int64()), group_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v3/accounts/:account_id/scim/v2/Groups/:group_id',
    sValidator(
      'param',
      z.object({ account_id: z.coerce.bigint().pipe(z.int64()), group_id: z.string() }),
    ),
    sValidator('json', PatchGroupSCIMRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/scim/v2/ResourceTypes',
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/scim/v2/ResourceTypes/:resource_type',
    sValidator(
      'param',
      z.object({ account_id: z.coerce.bigint().pipe(z.int64()), resource_type: z.string() }),
    ),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/scim/v2/Schemas',
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/scim/v2/Schemas/:schema_uri',
    sValidator(
      'param',
      z.object({ account_id: z.coerce.bigint().pipe(z.int64()), schema_uri: z.string() }),
    ),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/scim/v2/ServiceProviderConfig',
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/scim/v2/Users',
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/scim/v2/Users',
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', CreateUserSCIMRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/scim/v2/Users/:user_id',
    sValidator(
      'param',
      z.object({ account_id: z.coerce.bigint().pipe(z.int64()), user_id: z.string() }),
    ),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/accounts/:account_id/scim/v2/Users/:user_id',
    sValidator(
      'param',
      z.object({ account_id: z.coerce.bigint().pipe(z.int64()), user_id: z.string() }),
    ),
    sValidator('json', ReplaceUserSCIMRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/scim/v2/Users/:user_id',
    sValidator(
      'param',
      z.object({ account_id: z.coerce.bigint().pipe(z.int64()), user_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v3/accounts/:account_id/scim/v2/Users/:user_id',
    sValidator(
      'param',
      z.object({ account_id: z.coerce.bigint().pipe(z.int64()), user_id: z.string() }),
    ),
    sValidator('json', UpdateUserSCIMRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/semantic-layer-credentials/',
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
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
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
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
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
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
    sValidator('json', CreateServiceTokenRequestRequestSchema),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/accounts/:account_id/service-tokens/:id/',
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', UpdateServiceTokenRequestRequestSchema),
    sValidator('form', UpdateServiceTokenRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/service-tokens/:id/',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        service_token_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/users/',
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/users/:user_id/account-apikeys/',
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        user_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/users/:user_id/account-apikeys/',
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        user_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', CreateAccountScopedPATBodyRequestSchema),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        user_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/users/:user_id/account-apikeys/:id/',
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
        user_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', AccountScopedPATRotateRequestRequestSchema),
    sValidator('form', AccountScopedPATRotateRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/users/:user_id/account-apikeys/:id/',
    sValidator(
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
    sValidator(
      'param',
      z.object({ account_id: z.coerce.bigint().pipe(z.int64()), event_id: z.string() }),
    ),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/webhooks/event/:event_id/receipts',
    sValidator(
      'param',
      z.object({ account_id: z.coerce.bigint().pipe(z.int64()), event_id: z.string() }),
    ),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/webhooks/receipt/:receipt_id',
    sValidator(
      'param',
      z.object({ account_id: z.coerce.bigint().pipe(z.int64()), receipt_id: z.string() }),
    ),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/webhooks/subscription/:subscription_id',
    sValidator(
      'param',
      z.object({ account_id: z.coerce.bigint().pipe(z.int64()), subscription_id: z.string() }),
    ),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/accounts/:account_id/webhooks/subscription/:subscription_id',
    sValidator(
      'param',
      z.object({ account_id: z.coerce.bigint().pipe(z.int64()), subscription_id: z.string() }),
    ),
    sValidator('json', SubscriptionRequestSchema),
    sValidator(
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
    sValidator(
      'param',
      z.object({ account_id: z.coerce.bigint().pipe(z.int64()), subscription_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/webhooks/subscription/:subscription_id/event/:event_id/receipt',
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64()),
        event_id: z.string(),
        subscription_id: z.string(),
      }),
    ),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/webhooks/subscription/:subscription_id/events',
    sValidator(
      'param',
      z.object({ account_id: z.coerce.bigint().pipe(z.int64()), subscription_id: z.string() }),
    ),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/webhooks/subscription/:subscription_id/test',
    sValidator(
      'param',
      z.object({ account_id: z.coerce.bigint().pipe(z.int64()), subscription_id: z.string() }),
    ),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/webhooks/subscriptions',
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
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
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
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
    sValidator('json', SubscriptionRequestSchema),
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/users/:user_id/credentials/',
    sValidator('param', z.object({ user_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', UserCredentialsRequestSchema),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        user_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('query', z.object({ include_related: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/users/:user_id/credentials/:id/',
    sValidator(
      'param',
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        user_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', UserCredentialsRequestSchema),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        user_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
