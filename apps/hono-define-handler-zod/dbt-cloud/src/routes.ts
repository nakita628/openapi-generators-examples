import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const DbtAdapterVersionSchema = z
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
  .meta({ description: 'An enumeration.' })

export type DbtAdapterVersion = z.infer<typeof DbtAdapterVersionSchema>

export const SnowflakeConnectionSchema = z.object({
  account: z.string().min(1).max(255),
  database: z.string().min(1).max(255),
  warehouse: z.string().min(1).max(255),
  client_session_keep_alive: z.boolean().default(false).exactOptional(),
  role: z.string().min(1).max(255).exactOptional(),
  allow_sso: z.boolean().default(false).exactOptional(),
  oauth_client_id: z.string().meta({ writeOnly: true }).exactOptional(),
  oauth_client_secret: z.string().meta({ writeOnly: true }).exactOptional(),
})

export type SnowflakeConnection = z.infer<typeof SnowflakeConnectionSchema>

export const PostgresConnectionSchema = z.object({
  hostname: z.string().min(1).max(1024),
  dbname: z.string().min(1).max(63),
  port: z.int().gt(0).max(65535).default(5432).exactOptional(),
  retries: z.int().min(0).max(10).exactOptional(),
})

export type PostgresConnection = z.infer<typeof PostgresConnectionSchema>

export const RedshiftConnectionSchema = z.object({
  hostname: z.string(),
  dbname: z.string(),
  port: z.int().gt(0).max(65535).default(5439).exactOptional(),
  retries: z.int().min(0).max(10).exactOptional(),
})

export type RedshiftConnection = z.infer<typeof RedshiftConnectionSchema>

export const SchemasAdaptersBigqueryV0ConnectionSchemaPrioritySchema = z
  .enum(['interactive', 'batch'])
  .meta({ description: 'An enumeration.' })

export type SchemasAdaptersBigqueryV0ConnectionSchemaPriority = z.infer<
  typeof SchemasAdaptersBigqueryV0ConnectionSchemaPrioritySchema
>

export const BigqueryConnectionSchema = z.object({
  project_id: z.string().min(1).max(255),
  timeout_seconds: z.int().gt(0).max(86400),
  private_key_id: z.string().min(1).max(255),
  private_key: z.string().meta({ writeOnly: true }),
  client_email: z.string().min(1).max(1024),
  client_id: z.string().min(1).max(255),
  auth_uri: z.string(),
  token_uri: z.string(),
  auth_provider_x509_cert_url: z.string(),
  client_x509_cert_url: z.string(),
  priority: SchemasAdaptersBigqueryV0ConnectionSchemaPrioritySchema.exactOptional(),
  scopes: z.array(z.string()).exactOptional(),
  location: z.string().min(1).max(255).exactOptional(),
  maximum_bytes_billed: z.int().exactOptional(),
  execution_project: z.string().exactOptional(),
  impersonate_service_account: z.string().exactOptional(),
  retries: z.int().min(0).max(60).default(1).exactOptional(),
  job_retry_deadline_seconds: z.int().exactOptional(),
  job_creation_timeout_seconds: z.int().exactOptional(),
  application_id: z.string().meta({ writeOnly: true }).exactOptional(),
  application_secret: z.string().meta({ writeOnly: true }).exactOptional(),
  gcs_bucket: z.string().exactOptional(),
  dataproc_region: z.string().exactOptional(),
  dataproc_cluster_name: z.string().exactOptional(),
  api_endpoint: z.string().exactOptional(),
})

export type BigqueryConnection = z.infer<typeof BigqueryConnectionSchema>

export const DeploymentEnvironmentAuthTypeSchema = z
  .enum(['service-account-json', 'external-oauth-wif'])
  .meta({ description: 'An enumeration.' })

export type DeploymentEnvironmentAuthType = z.infer<typeof DeploymentEnvironmentAuthTypeSchema>

export const SchemasAdaptersBigqueryV1ConnectionSchemaPrioritySchema = z
  .enum(['interactive', 'batch'])
  .meta({ description: 'An enumeration.' })

export type SchemasAdaptersBigqueryV1ConnectionSchemaPriority = z.infer<
  typeof SchemasAdaptersBigqueryV1ConnectionSchemaPrioritySchema
>

export const BigqueryConnectionV1Schema = z.object({
  deployment_env_auth_type:
    DeploymentEnvironmentAuthTypeSchema.default('service-account-json').exactOptional(),
  project_id: z.string().min(1).max(255),
  private_key_id: z.string().max(255).exactOptional(),
  private_key: z.string().meta({ writeOnly: true }).exactOptional(),
  client_email: z.string().max(1024).exactOptional(),
  client_id: z.string().max(255).exactOptional(),
  auth_uri: z.string().exactOptional(),
  token_uri: z.string().exactOptional(),
  auth_provider_x509_cert_url: z.string().exactOptional(),
  client_x509_cert_url: z.string().exactOptional(),
  job_execution_timeout_seconds: z.int().gt(0).max(86400).exactOptional(),
  priority: SchemasAdaptersBigqueryV1ConnectionSchemaPrioritySchema.exactOptional(),
  scopes: z.array(z.string()).exactOptional(),
  location: z.string().min(1).max(255).exactOptional(),
  maximum_bytes_billed: z.int().exactOptional(),
  execution_project: z.string().exactOptional(),
  impersonate_service_account: z.string().exactOptional(),
  retries: z.int().min(0).max(60).exactOptional(),
  job_retry_deadline_seconds: z.int().exactOptional(),
  job_creation_timeout_seconds: z.int().exactOptional(),
  application_id: z.string().meta({ writeOnly: true }).exactOptional(),
  application_secret: z.string().meta({ writeOnly: true }).exactOptional(),
  gcs_bucket: z.string().exactOptional(),
  dataproc_region: z.string().exactOptional(),
  dataproc_cluster_name: z.string().exactOptional(),
  api_endpoint: z.string().exactOptional(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Deprecated, use credentials.adapter_version' })
    .exactOptional(),
})

export type BigqueryConnectionV1 = z.infer<typeof BigqueryConnectionV1Schema>

export const ClickHouseConnectionSchema = z.object({
  host: z.string().min(1).max(1024),
  port: z.int().gt(0).max(65535).default(8443).exactOptional(),
  database: z.string().max(255).default('').exactOptional(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Deprecated, use credentials.adapter_version' })
    .exactOptional(),
})

export type ClickHouseConnection = z.infer<typeof ClickHouseConnectionSchema>

export const DatabricksConnectionSchema = z.object({
  host: z.string().regex(/.*databricks.*/),
  http_path: z.string().regex(/^(\/sql\/|sql\/)/),
  catalog: z.string().default('').exactOptional(),
  client_id: z.string().meta({ writeOnly: true }).exactOptional(),
  client_secret: z.string().meta({ writeOnly: true }).exactOptional(),
  scopes: z.array(z.string()).exactOptional(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Deprecated, use connection_details.adapter_version' })
    .exactOptional(),
})

export type DatabricksConnection = z.infer<typeof DatabricksConnectionSchema>

export const MethodSchema = z.literal('odbc').meta({ description: 'An enumeration.' })

export type Method = z.infer<typeof MethodSchema>

export const DatabricksSparkConnectionSchema = z.object({
  host: z.string(),
  method: MethodSchema.default('odbc').exactOptional(),
  port: z.int().min(1).max(65535).default(443).exactOptional(),
  cluster: z.string().default('').exactOptional(),
  endpoint: z.string().default('').exactOptional(),
  driver: z.string().default('/opt/simba/spark/lib/64/libsparkodbc_sb64.so').exactOptional(),
  organization: z.string().default('').exactOptional(),
  user: z.string().default('').exactOptional(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Deprecated, use connection_details.adapter_version' })
    .exactOptional(),
})

export type DatabricksSparkConnection = z.infer<typeof DatabricksSparkConnectionSchema>

export const TrinoConnectionSchema = z.object({
  host: z.string(),
  method: z.string().default('ldap').exactOptional(),
  port: z.int().gt(0).max(65535).default(443).exactOptional(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Deprecated, use connection_details.adapter_version' })
    .exactOptional(),
})

export type TrinoConnection = z.infer<typeof TrinoConnectionSchema>

export const FabricConnectionSchema = z.object({
  server: z.string(),
  database: z.string(),
  driver: z.string().default('ODBC Driver 18 for SQL Server').exactOptional(),
  port: z.int().min(1).max(65535).default(1433).exactOptional(),
  retries: z.int().default(1).exactOptional(),
  login_timeout: z.int().default(0).exactOptional(),
  query_timeout: z.int().default(0).exactOptional(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Deprecated, use connection_details.adapter_version' })
    .exactOptional(),
})

export type FabricConnection = z.infer<typeof FabricConnectionSchema>

export const SynapseConnectionSchema = z.object({
  host: z.string(),
  database: z.string(),
  driver: z.string().default('ODBC Driver 18 for SQL Server').exactOptional(),
  port: z.int().gt(0).max(65535).default(1433).exactOptional(),
  retries: z.int().default(1).exactOptional(),
  login_timeout: z.int().default(0).exactOptional(),
  query_timeout: z.int().default(0).exactOptional(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Deprecated, use connection_details.adapter_version' })
    .exactOptional(),
})

export type SynapseConnection = z.infer<typeof SynapseConnectionSchema>

export const ConnectionMethodSchema = z
  .enum(['http', 'thrift'])
  .meta({ description: 'An enumeration.' })

export type ConnectionMethod = z.infer<typeof ConnectionMethodSchema>

export const ApacheSparkConnectionSchema = z.object({
  host: z.string(),
  cluster: z.string(),
  method: ConnectionMethodSchema.default('http').exactOptional(),
  connect_timeout: z.int().default(10).exactOptional(),
  connect_retries: z.int().default(0).exactOptional(),
  organization: z.string().default('').exactOptional(),
  user: z.string().default('').exactOptional(),
  auth: z.string().default('').exactOptional(),
  kerberos_service_name: z.string().default('').exactOptional(),
  port: z.int().min(1).max(65535).default(443).exactOptional(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Deprecated, use connection_details.adapter_version' })
    .exactOptional(),
})

export type ApacheSparkConnection = z.infer<typeof ApacheSparkConnectionSchema>

export const AthenaConnectionSchema = z.object({
  region_name: z.string(),
  database: z.string(),
  work_group: z.string().exactOptional(),
  spark_work_group: z.string().exactOptional(),
  s3_staging_dir: z.string(),
  s3_data_dir: z.string().exactOptional(),
  s3_data_naming: z.string().exactOptional(),
  s3_tmp_table_dir: z.string().exactOptional(),
  poll_interval: z.int().exactOptional(),
  num_retries: z.int().exactOptional(),
  num_boto3_retries: z.int().exactOptional(),
  num_iceberg_retries: z.int().exactOptional(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Deprecated, use connection_details.adapter_version' })
    .exactOptional(),
})

export type AthenaConnection = z.infer<typeof AthenaConnectionSchema>

export const SchemasAdaptersSalesforceConnectionSchemaAuthTypeSchema = z
  .literal('jwt_bearer')
  .meta({ description: 'An enumeration.' })

export type SchemasAdaptersSalesforceConnectionSchemaAuthType = z.infer<
  typeof SchemasAdaptersSalesforceConnectionSchemaAuthTypeSchema
>

export const SalesforceConnectionSchema = z.object({
  login_url: z.string().min(1).max(255),
  database: z.string().min(1).max(255).default('default').exactOptional(),
  data_transform_run_timeout: z.int().default(180000).exactOptional(),
  auth_type:
    SchemasAdaptersSalesforceConnectionSchemaAuthTypeSchema.default('jwt_bearer').exactOptional(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Deprecated, use connection_details.adapter_version' })
    .exactOptional(),
})

export type SalesforceConnection = z.infer<typeof SalesforceConnectionSchema>

export const TeradataConnectionSchema = z.object({
  port: z.string().exactOptional(),
  tmode: z.literal('ANSI').default('ANSI').exactOptional(),
  host: z.string(),
  retries: z.int().exactOptional(),
  request_timeout: z.int().exactOptional(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Deprecated, use connection_details.adapter_version' })
    .exactOptional(),
})

export type TeradataConnection = z.infer<typeof TeradataConnectionSchema>

export const AccountConnectionCreateBodyRequestSchema = z
  .strictObject({
    account_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The account the connection is associated with' }),
    name: z.string().meta({ description: 'The name of the connection' }),
    adapter_version: DbtAdapterVersionSchema.meta({
      description:
        'Identifies the warehouse and version of its adapter. Please note that Clickhouse is in private beta; to request access, contact your account representative.',
    }),
    private_link_endpoint_id: z.string().exactOptional(),
    is_ssh_tunnel_enabled: z.boolean().default(false).exactOptional(),
    oauth_configuration_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    config: z
      .union([
        SnowflakeConnectionSchema,
        PostgresConnectionSchema,
        RedshiftConnectionSchema,
        BigqueryConnectionSchema,
        BigqueryConnectionV1Schema,
        ClickHouseConnectionSchema,
        DatabricksConnectionSchema,
        DatabricksSparkConnectionSchema,
        TrinoConnectionSchema,
        FabricConnectionSchema,
        SynapseConnectionSchema,
        ApacheSparkConnectionSchema,
        AthenaConnectionSchema,
        SalesforceConnectionSchema,
        TeradataConnectionSchema,
      ])
      .meta({ description: 'The adapter-specific configuration for the connection' }),
  })
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type AccountConnectionCreateBodyRequest = z.infer<
  typeof AccountConnectionCreateBodyRequestSchema
>

export const AccountConnectionDetailSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The account the connection is associated with' }),
  name: z.string().meta({ description: 'The name of the connection' }),
  adapter_version: DbtAdapterVersionSchema.meta({
    description: 'Identifies the warehouse and version of its adapter',
  }),
  private_link_endpoint_id: z.string().exactOptional(),
  is_ssh_tunnel_enabled: z.boolean().default(false).exactOptional(),
  oauth_redirect_uri: z
    .string()
    .meta({
      description:
        'If OAuth is enabled for this connection, this field is used internally by dbt Cloud',
    }),
  oauth_configuration_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  is_configured_for_native_oauth: z.boolean().exactOptional(),
  platform_metadata_credentials_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  analytics_credentials_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  config: z
    .union([
      SnowflakeConnectionSchema,
      PostgresConnectionSchema,
      RedshiftConnectionSchema,
      BigqueryConnectionSchema,
      BigqueryConnectionV1Schema,
      ClickHouseConnectionSchema,
      DatabricksConnectionSchema,
      DatabricksSparkConnectionSchema,
      TrinoConnectionSchema,
      FabricConnectionSchema,
      SynapseConnectionSchema,
      ApacheSparkConnectionSchema,
      AthenaConnectionSchema,
      SalesforceConnectionSchema,
      TeradataConnectionSchema,
    ])
    .meta({ description: 'The adapter-specific configuration for the connection' }),
})

export type AccountConnectionDetail = z.infer<typeof AccountConnectionDetailSchema>

export const StatusSchema = z.object({
  code: z.int().exactOptional(),
  is_success: z.boolean().exactOptional(),
  user_message: z.string().exactOptional(),
  developer_message: z.string().default('').exactOptional(),
})

export type Status = z.infer<typeof StatusSchema>

export const AccountConnectionDetailResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: AccountConnectionDetailSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type AccountConnectionDetailResponse = z.infer<typeof AccountConnectionDetailResponseSchema>

export const AccountConnectionListSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The account the connection is associated with' }),
  name: z.string().meta({ description: 'The name of the connection' }),
  adapter_version: DbtAdapterVersionSchema.meta({
    description: 'Identifies the warehouse and version of its adapter',
  }),
  private_link_endpoint_id: z.string().exactOptional(),
  is_ssh_tunnel_enabled: z.boolean().default(false).exactOptional(),
  oauth_configuration_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The OAuth Configuration associated with this connection. When set,developer credentials leveraging OAuth may be created.',
    })
    .exactOptional(),
  environment__count: z
    .int()
    .meta({ description: 'The number of environments using this connection' }),
  platform_metadata_credentials_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  analytics_credentials_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  config: z
    .union([
      SnowflakeConnectionSchema,
      PostgresConnectionSchema,
      RedshiftConnectionSchema,
      BigqueryConnectionSchema,
      BigqueryConnectionV1Schema,
      ClickHouseConnectionSchema,
      DatabricksConnectionSchema,
      DatabricksSparkConnectionSchema,
      TrinoConnectionSchema,
      FabricConnectionSchema,
      SynapseConnectionSchema,
      ApacheSparkConnectionSchema,
      AthenaConnectionSchema,
      SalesforceConnectionSchema,
      TeradataConnectionSchema,
    ])
    .meta({
      description:
        'This field will always be null in list responses. To retrieve connection configuration details, use the Retrieve Account Connection endpoint instead.',
    })
    .exactOptional(),
})

export type AccountConnectionList = z.infer<typeof AccountConnectionListSchema>

export const AccountConnectionListResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: AccountConnectionListSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type AccountConnectionListResponse = z.infer<typeof AccountConnectionListResponseSchema>

export const OptionalSnowflakeConnectionSchema = z.object({
  account: z.string().exactOptional(),
  database: z.string().exactOptional(),
  warehouse: z.string().exactOptional(),
  client_session_keep_alive: z.boolean().exactOptional(),
  role: z.string().exactOptional(),
  allow_sso: z.boolean().exactOptional(),
  oauth_client_id: z.string().meta({ writeOnly: true }).exactOptional(),
  oauth_client_secret: z.string().meta({ writeOnly: true }).exactOptional(),
})

export type OptionalSnowflakeConnection = z.infer<typeof OptionalSnowflakeConnectionSchema>

export const OptionalPostgresConnectionSchema = z.object({
  hostname: z.string().exactOptional(),
  dbname: z.string().exactOptional(),
  port: z.int().exactOptional(),
  retries: z.int().exactOptional(),
})

export type OptionalPostgresConnection = z.infer<typeof OptionalPostgresConnectionSchema>

export const OptionalRedshiftConnectionSchema = z.object({
  hostname: z.string().exactOptional(),
  dbname: z.string().exactOptional(),
  port: z.int().exactOptional(),
  retries: z.int().exactOptional(),
})

export type OptionalRedshiftConnection = z.infer<typeof OptionalRedshiftConnectionSchema>

export const OptionalBigqueryConnectionSchema = z.object({
  project_id: z.string().exactOptional(),
  timeout_seconds: z.int().exactOptional(),
  private_key_id: z.string().exactOptional(),
  private_key: z.string().meta({ writeOnly: true }).exactOptional(),
  client_email: z.string().exactOptional(),
  client_id: z.string().exactOptional(),
  auth_uri: z.string().exactOptional(),
  token_uri: z.string().exactOptional(),
  auth_provider_x509_cert_url: z.string().exactOptional(),
  client_x509_cert_url: z.string().exactOptional(),
  priority: SchemasAdaptersBigqueryV0ConnectionSchemaPrioritySchema.exactOptional(),
  scopes: z.array(z.string()).exactOptional(),
  location: z.string().exactOptional(),
  maximum_bytes_billed: z.int().exactOptional(),
  execution_project: z.string().exactOptional(),
  impersonate_service_account: z.string().exactOptional(),
  retries: z.int().exactOptional(),
  job_retry_deadline_seconds: z.int().exactOptional(),
  job_creation_timeout_seconds: z.int().exactOptional(),
  application_id: z.string().meta({ writeOnly: true }).exactOptional(),
  application_secret: z.string().meta({ writeOnly: true }).exactOptional(),
  gcs_bucket: z.string().exactOptional(),
  dataproc_region: z.string().exactOptional(),
  dataproc_cluster_name: z.string().exactOptional(),
  api_endpoint: z.string().exactOptional(),
})

export type OptionalBigqueryConnection = z.infer<typeof OptionalBigqueryConnectionSchema>

export const OptionalBigqueryConnectionV1Schema = z.object({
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
  job_execution_timeout_seconds: z.int().exactOptional(),
  priority: SchemasAdaptersBigqueryV1ConnectionSchemaPrioritySchema.exactOptional(),
  scopes: z.array(z.string()).exactOptional(),
  location: z.string().exactOptional(),
  maximum_bytes_billed: z.int().exactOptional(),
  execution_project: z.string().exactOptional(),
  impersonate_service_account: z.string().exactOptional(),
  retries: z.int().exactOptional(),
  job_retry_deadline_seconds: z.int().exactOptional(),
  job_creation_timeout_seconds: z.int().exactOptional(),
  application_id: z.string().meta({ writeOnly: true }).exactOptional(),
  application_secret: z.string().meta({ writeOnly: true }).exactOptional(),
  gcs_bucket: z.string().exactOptional(),
  dataproc_region: z.string().exactOptional(),
  dataproc_cluster_name: z.string().exactOptional(),
  api_endpoint: z.string().exactOptional(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type OptionalBigqueryConnectionV1 = z.infer<typeof OptionalBigqueryConnectionV1Schema>

export const OptionalClickHouseConnectionSchema = z.object({
  host: z.string().exactOptional(),
  port: z.int().exactOptional(),
  database: z.string().exactOptional(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type OptionalClickHouseConnection = z.infer<typeof OptionalClickHouseConnectionSchema>

export const OptionalDatabricksConnectionSchema = z.object({
  host: z.string().exactOptional(),
  http_path: z.string().exactOptional(),
  catalog: z.string().exactOptional(),
  client_id: z.string().meta({ writeOnly: true }).exactOptional(),
  client_secret: z.string().meta({ writeOnly: true }).exactOptional(),
  scopes: z.array(z.string()).exactOptional(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type OptionalDatabricksConnection = z.infer<typeof OptionalDatabricksConnectionSchema>

export const OptionalDatabricksSparkConnectionSchema = z.object({
  host: z.string().exactOptional(),
  method: MethodSchema.exactOptional(),
  port: z.int().exactOptional(),
  cluster: z.string().exactOptional(),
  endpoint: z.string().exactOptional(),
  driver: z.string().exactOptional(),
  organization: z.string().exactOptional(),
  user: z.string().exactOptional(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type OptionalDatabricksSparkConnection = z.infer<
  typeof OptionalDatabricksSparkConnectionSchema
>

export const OptionalTrinoConnectionSchema = z.object({
  host: z.string().exactOptional(),
  method: z.string().exactOptional(),
  port: z.int().exactOptional(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type OptionalTrinoConnection = z.infer<typeof OptionalTrinoConnectionSchema>

export const OptionalFabricConnectionSchema = z.object({
  server: z.string().exactOptional(),
  database: z.string().exactOptional(),
  driver: z.string().exactOptional(),
  port: z.int().exactOptional(),
  retries: z.int().exactOptional(),
  login_timeout: z.int().exactOptional(),
  query_timeout: z.int().exactOptional(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type OptionalFabricConnection = z.infer<typeof OptionalFabricConnectionSchema>

export const OptionalSynapseConnectionSchema = z.object({
  host: z.string().exactOptional(),
  database: z.string().exactOptional(),
  driver: z.string().exactOptional(),
  port: z.int().exactOptional(),
  retries: z.int().exactOptional(),
  login_timeout: z.int().exactOptional(),
  query_timeout: z.int().exactOptional(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type OptionalSynapseConnection = z.infer<typeof OptionalSynapseConnectionSchema>

export const OptionalApacheSparkConnectionSchema = z.object({
  host: z.string().exactOptional(),
  cluster: z.string().exactOptional(),
  method: ConnectionMethodSchema.exactOptional(),
  connect_timeout: z.int().exactOptional(),
  connect_retries: z.int().exactOptional(),
  organization: z.string().exactOptional(),
  user: z.string().exactOptional(),
  auth: z.string().exactOptional(),
  kerberos_service_name: z.string().exactOptional(),
  port: z.int().exactOptional(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type OptionalApacheSparkConnection = z.infer<typeof OptionalApacheSparkConnectionSchema>

export const OptionalAthenaConnectionSchema = z.object({
  region_name: z.string().exactOptional(),
  database: z.string().exactOptional(),
  work_group: z.string().exactOptional(),
  spark_work_group: z.string().exactOptional(),
  s3_staging_dir: z.string().exactOptional(),
  s3_data_dir: z.string().exactOptional(),
  s3_data_naming: z.string().exactOptional(),
  s3_tmp_table_dir: z.string().exactOptional(),
  poll_interval: z.int().exactOptional(),
  num_retries: z.int().exactOptional(),
  num_boto3_retries: z.int().exactOptional(),
  num_iceberg_retries: z.int().exactOptional(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type OptionalAthenaConnection = z.infer<typeof OptionalAthenaConnectionSchema>

export const OptionalSalesforceConnectionSchema = z.object({
  login_url: z.string().exactOptional(),
  database: z.string().exactOptional(),
  data_transform_run_timeout: z.int().exactOptional(),
  auth_type: SchemasAdaptersSalesforceConnectionSchemaAuthTypeSchema.exactOptional(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type OptionalSalesforceConnection = z.infer<typeof OptionalSalesforceConnectionSchema>

export const OptionalTeradataConnectionSchema = z.object({
  port: z.string().exactOptional(),
  tmode: z.string().exactOptional(),
  host: z.string().exactOptional(),
  retries: z.int().exactOptional(),
  request_timeout: z.int().exactOptional(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type OptionalTeradataConnection = z.infer<typeof OptionalTeradataConnectionSchema>

export const AccountConnectionUpdateBodyRequestSchema = z
  .strictObject({
    account_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The account the connection is associated with' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the connection' }).exactOptional(),
    private_link_endpoint_id: z.string().exactOptional(),
    is_ssh_tunnel_enabled: z.boolean().default(false).exactOptional(),
    oauth_configuration_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    config: z
      .union([
        OptionalSnowflakeConnectionSchema,
        OptionalPostgresConnectionSchema,
        OptionalRedshiftConnectionSchema,
        OptionalBigqueryConnectionSchema,
        OptionalBigqueryConnectionV1Schema,
        OptionalClickHouseConnectionSchema,
        OptionalDatabricksConnectionSchema,
        OptionalDatabricksSparkConnectionSchema,
        OptionalTrinoConnectionSchema,
        OptionalFabricConnectionSchema,
        OptionalSynapseConnectionSchema,
        OptionalApacheSparkConnectionSchema,
        OptionalAthenaConnectionSchema,
        OptionalSalesforceConnectionSchema,
        OptionalTeradataConnectionSchema,
      ])
      .meta({ description: 'The adapter-specific configuration for the connection' })
      .exactOptional(),
  })
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type AccountConnectionUpdateBodyRequest = z.infer<
  typeof AccountConnectionUpdateBodyRequestSchema
>

export const PlanEnumSchema = z
  .enum([
    'bc_2027',
    'cancelled',
    'cancelled_2022',
    'cancelled_2025',
    'developer',
    'developer_2022',
    'enterprise',
    'enterprise_2025',
    'enterprise_plus_2025',
    'free',
    'starter_2025',
    'team',
    'team_2022',
    'team_annual',
    'trial',
    'trial_2022',
    'trial_2025',
    'usage_2026',
    'usage_managed_2026',
  ])
  .meta({
    description:
      '* `bc_2027` - BC_2027\n* `cancelled` - CANCELLED\n* `cancelled_2022` - CANCELLED_2022\n* `cancelled_2025` - CANCELLED_2025\n* `developer` - DEVELOPER\n* `developer_2022` - DEVELOPER_2022\n* `enterprise` - ENTERPRISE\n* `enterprise_2025` - ENTERPRISE_2025\n* `enterprise_plus_2025` - ENTERPRISE_PLUS_2025\n* `free` - FREE\n* `starter_2025` - STARTER_2025\n* `team` - TEAM\n* `team_2022` - TEAM_2022\n* `team_annual` - TEAM_ANNUAL\n* `trial` - TRIAL\n* `trial_2022` - TRIAL_2022\n* `trial_2025` - TRIAL_2025\n* `usage_2026` - USAGE_2026\n* `usage_managed_2026` - USAGE_MANAGED_2026',
  })

export type PlanEnum = z.infer<typeof PlanEnumSchema>

export const LockCauseEnumSchema = z
  .enum([
    'trial_expired',
    'cancelled',
    'unpaid',
    'provisioned_team_annual',
    'other',
    'migrated',
    'workshop',
    'frozen',
  ])
  .meta({
    description:
      '* `trial_expired` - TRIAL_EXPIRED\n* `cancelled` - CANCELLED\n* `unpaid` - UNPAID\n* `provisioned_team_annual` - PROVISIONED_TEAM_ANNUAL\n* `other` - OTHER\n* `migrated` - MIGRATED\n* `workshop` - WORKSHOP\n* `frozen` - FROZEN',
  })

export type LockCauseEnum = z.infer<typeof LockCauseEnumSchema>

export const DefaultLicenseTypeEnumSchema = z
  .enum(['developer', 'read_only', 'analyst', 'it'])
  .meta({
    description:
      '* `developer` - DEVELOPER\n* `read_only` - READ_ONLY\n* `analyst` - ANALYST\n* `it` - IT',
  })

export type DefaultLicenseTypeEnum = z.infer<typeof DefaultLicenseTypeEnumSchema>

export const GroupSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  name: z.string(),
  state: z
    .int()
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
  assign_by_default: z.boolean(),
  sso_mapping_groups: z.array(z.string()).exactOptional(),
})

export type Group = z.infer<typeof GroupSchema>

export const AccountResponseSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ readOnly: true }),
  name: z.string().meta({ description: 'The name of the account' }).exactOptional(),
  plan: PlanEnumSchema.meta({
    description:
      'The active plan type for the account\n\n* `bc_2027` - BC_2027\n* `cancelled` - CANCELLED\n* `cancelled_2022` - CANCELLED_2022\n* `cancelled_2025` - CANCELLED_2025\n* `developer` - DEVELOPER\n* `developer_2022` - DEVELOPER_2022\n* `enterprise` - ENTERPRISE\n* `enterprise_2025` - ENTERPRISE_2025\n* `enterprise_plus_2025` - ENTERPRISE_PLUS_2025\n* `free` - FREE\n* `starter_2025` - STARTER_2025\n* `team` - TEAM\n* `team_2022` - TEAM_2022\n* `team_annual` - TEAM_ANNUAL\n* `trial` - TRIAL\n* `trial_2022` - TRIAL_2022\n* `trial_2025` - TRIAL_2025\n* `usage_2026` - USAGE_2026\n* `usage_managed_2026` - USAGE_MANAGED_2026',
    readOnly: true,
  }),
  run_slots: z
    .int()
    .default(1)
    .meta({ description: 'The total number of run slots the account may use', readOnly: true }),
  developer_seats: z
    .int()
    .default(0)
    .meta({
      description: 'The total number of developer seats the account may use',
      readOnly: true,
    }),
  it_seats: z
    .int()
    .default(0)
    .meta({ description: 'The total number of IT seats the account may use', readOnly: true }),
  explorer_seats: z
    .int()
    .default(0)
    .meta({
      description: 'The total number of explorer seats the account may use',
      readOnly: true,
    }),
  analyst_seats: z
    .int()
    .default(0)
    .meta({
      description: 'The total number of pre-purchased analyst seats for the account',
      readOnly: true,
    }),
  read_only_seats: z
    .int()
    .default(0)
    .meta({
      description: 'The total number of Read Only seats the account may use',
      readOnly: true,
    }),
  locked: z
    .boolean()
    .default(false)
    .meta({ description: 'Whether the account is currently locked', readOnly: true }),
  lock_reason: z.string().meta({ description: 'Why the account is locked', readOnly: true }),
  lock_cause: LockCauseEnumSchema.meta({
    description:
      'Why the account is locked\n\n* `trial_expired` - TRIAL_EXPIRED\n* `cancelled` - CANCELLED\n* `unpaid` - UNPAID\n* `provisioned_team_annual` - PROVISIONED_TEAM_ANNUAL\n* `other` - OTHER\n* `migrated` - MIGRATED\n* `workshop` - WORKSHOP\n* `frozen` - FROZEN',
    readOnly: true,
  }),
  unlocked_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  pending_cancel: z
    .boolean()
    .default(false)
    .meta({ description: 'Whether the account is pending cancellation', readOnly: true }),
  billing_email_address: z
    .string()
    .meta({ description: 'The email address to send billing notifications to', readOnly: true }),
  pod_memory_request_mebibytes: z
    .int()
    .default(600)
    .meta({ description: 'The amount of memory (in MiB) to request for run pods', readOnly: true }),
  develop_pod_memory_request_mebibytes: z
    .int()
    .default(0)
    .meta({
      description: 'The amount of memory (in MiB) to request for develop pods',
      readOnly: true,
    }),
  run_duration_limit_seconds: z
    .int()
    .default(86400)
    .meta({
      description:
        'The maximum duration that a run may is permitted to execute for before it is terminated',
      readOnly: true,
    }),
  queue_limit: z
    .int()
    .default(50)
    .meta({ description: 'The maximum number of runs that may be queued at once', readOnly: true }),
  enterprise_login_slug: z
    .string()
    .meta({ description: 'The enterprise login URL, if available', readOnly: true }),
  business_critical: z
    .boolean()
    .default(false)
    .meta({ description: 'Whether this account is on a Business Critical plan', readOnly: true }),
  default_license_type: DefaultLicenseTypeEnumSchema.default('read_only')
    .meta({
      description:
        "The license type assigned to new users provisioned onto this account when no other license type is determined (e.g. no SSO group mapping, SCIM payload, or existing invite). Analyst and IT can only be set when the account's plan includes that license type.\n\n* `developer` - DEVELOPER\n* `read_only` - READ_ONLY\n* `analyst` - ANALYST\n* `it` - IT",
    })
    .exactOptional(),
  starter_repo_url: z
    .string()
    .meta({
      description: 'If defined, the URL used to initialize new dbt projects',
      readOnly: true,
    }),
  git_auth_level: z.string().meta({ readOnly: true }),
  identifier: z
    .string()
    .meta({ description: 'A globally unique (cross-cell) identifier', readOnly: true }),
  trial_end_date: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  static_subdomain: z.string().meta({ readOnly: true }),
  vanity_subdomain: z.string().meta({ readOnly: true }),
  run_locked_until: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  state: z
    .int()
    .default(1)
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    })
    .exactOptional(),
  docs_job_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: '(Deprecated)' })
    .exactOptional(),
  freshness_job_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: '(Deprecated)' })
    .exactOptional(),
  copilot_locked_until: z.iso
    .datetime({ offset: true })
    .meta({ description: 'When copilot will be enabled again for the account', readOnly: true }),
  agent_credit_locked: z
    .boolean()
    .default(false)
    .meta({
      description:
        "True when the account's agent-credit balance is depleted and dbt-owned-key agent calls should be refused. Cleared on successful top-up.",
      readOnly: true,
    }),
  account_migration_events: z.array(z.any()).meta({ description: '(Deprecated)', readOnly: true }),
  groups: z
    .array(GroupSchema)
    .default([])
    .meta({ description: 'The user groups in the account', readOnly: true }),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
})

export type AccountResponse = z.infer<typeof AccountResponseSchema>

export const CustomPaginationSchema = z.object({
  count: z.int().meta({ description: 'Number of items in the current page' }),
  total_count: z.int().meta({ description: 'Total number of items' }),
})

export type CustomPagination = z.infer<typeof CustomPaginationSchema>

export const ExtraSchema = z.object({
  filters: z.record(z.string(), z.any()).meta({ description: 'Filters applied to the request' }),
  order_by: z.string().meta({ description: 'Ordering applied to the request' }),
  pagination: CustomPaginationSchema,
})

export type Extra = z.infer<typeof ExtraSchema>

export const ResponseStatusSchema = z.object({
  code: z.int().default(200).meta({ description: 'HTTP status code' }).exactOptional(),
  is_success: z.boolean().meta({ description: 'Whether the request was successful or not' }),
  user_message: z.string().meta({ description: 'End-user friendly success or error message' }),
  developer_message: z
    .string()
    .meta({ description: 'Developer friendly success or error message' }),
})

export type ResponseStatus = z.infer<typeof ResponseStatusSchema>

export const AccountListEnvelopedSchema = z.object({
  data: z.array(AccountResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type AccountListEnveloped = z.infer<typeof AccountListEnvelopedSchema>

export const UserSchema = z.object({ first_name: z.string(), last_name: z.string() })

export type User = z.infer<typeof UserSchema>

export const Type34eEnumSchema = z
  .union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
  .meta({
    description: '* `1` - CLOUD_CLI\n* `2` - GENERAL\n* `3` - NATIVE_APP_USER_LINK\n* `4` - SCIM',
  })

export type Type34eEnum = z.infer<typeof Type34eEnumSchema>

export const PermissionSetEnumSchema = z
  .enum([
    'account_admin',
    'account_viewer',
    'admin',
    'analyst',
    'analyst_read',
    'billing_admin',
    'cost_insights_admin',
    'cost_insights_viewer',
    'cost_management_admin',
    'cost_management_viewer',
    'database_admin',
    'developer',
    'fusion_admin',
    'git_admin',
    'job_admin',
    'job_creator',
    'job_runner',
    'job_viewer',
    'manage_marketplace_apps',
    'member',
    'metadata_only',
    'notification_manager',
    'owner',
    'project_creator',
    'readonly',
    'scim_only',
    'security_admin',
    'semantic_layer_only',
    'stakeholder',
    'team_admin',
    'webhooks_only',
  ])
  .meta({
    description:
      '* `account_admin` - ACCOUNT_ADMIN\n* `account_viewer` - ACCOUNT_VIEWER\n* `admin` - ADMIN\n* `analyst` - ANALYST\n* `analyst_read` - ANALYST_READ\n* `billing_admin` - BILLING_ADMIN\n* `cost_insights_admin` - COST_INSIGHTS_ADMIN\n* `cost_insights_viewer` - COST_INSIGHTS_VIEWER\n* `cost_management_admin` - COST_MANAGEMENT_ADMIN\n* `cost_management_viewer` - COST_MANAGEMENT_VIEWER\n* `database_admin` - DATABASE_ADMIN\n* `developer` - DEVELOPER\n* `fusion_admin` - V2_MIGRATION_ADMIN\n* `git_admin` - GIT_ADMIN\n* `job_admin` - JOB_ADMIN\n* `job_creator` - JOB_CREATOR\n* `job_runner` - JOB_RUNNER\n* `job_viewer` - JOB_VIEWER\n* `manage_marketplace_apps` - MANAGE_MARKETPLACE_APPS\n* `member` - MEMBER\n* `metadata_only` - METADATA_ONLY\n* `notification_manager` - NOTIFICATION_MANAGER\n* `owner` - OWNER\n* `project_creator` - PROJECT_CREATOR\n* `readonly` - READONLY\n* `scim_only` - SCIM_ONLY\n* `security_admin` - SECURITY_ADMIN\n* `semantic_layer_only` - SEMANTIC_LAYER_ONLY\n* `stakeholder` - STAKEHOLDER\n* `team_admin` - TEAM_ADMIN\n* `webhooks_only` - WEBHOOKS_ONLY',
  })

export type PermissionSetEnum = z.infer<typeof PermissionSetEnumSchema>

export const ServiceTokenPermissionSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  service_token_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  all_projects: z.boolean(),
  permission_set: PermissionSetEnumSchema,
  state: z
    .int()
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
  writable_environment_categories: z
    .array(z.string())
    .meta({
      description:
        'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
    }),
})

export type ServiceTokenPermission = z.infer<typeof ServiceTokenPermissionSchema>

export const AccountScopedPATResponseSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ readOnly: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  uid: z.string().exactOptional(),
  name: z.string().exactOptional(),
  token: z.string().exactOptional(),
  state: z
    .int()
    .default(1)
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    })
    .exactOptional(),
  token_string: z.string().meta({ readOnly: true }),
  last_used: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  last_identify: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  user_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  user: UserSchema.exactOptional(),
  type: Type34eEnumSchema.exactOptional(),
  expires_at: z.iso.datetime({ offset: true }).exactOptional(),
  metadata_only: z.boolean().default(false).exactOptional(),
  webhooks_only: z.boolean().default(false).exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  service_token_permissions: z
    .array(ServiceTokenPermissionSchema)
    .default([])
    .meta({ readOnly: true }),
})

export type AccountScopedPATResponse = z.infer<typeof AccountScopedPATResponseSchema>

export const AccountScopedPATResponseEnvelopedSchema = z.object({
  data: AccountScopedPATResponseSchema,
  status: ResponseStatusSchema,
})

export type AccountScopedPATResponseEnveloped = z.infer<
  typeof AccountScopedPATResponseEnvelopedSchema
>

export const AccountScopedPATRotateRequestRequestSchema = z.object({
  expires_at: z.iso.datetime({ offset: true }).exactOptional(),
})

export type AccountScopedPATRotateRequestRequest = z.infer<
  typeof AccountScopedPATRotateRequestRequestSchema
>

export const LicenseTypeSchema = z
  .enum(['developer', 'read_only', 'analyst', 'it'])
  .meta({ description: 'An enumeration.' })

export type LicenseType = z.infer<typeof LicenseTypeSchema>

export const AccountUserLicenseSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  license_type: LicenseTypeSchema,
})

export type AccountUserLicense = z.infer<typeof AccountUserLicenseSchema>

export const AccountUserSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  email: z.string().meta({ description: 'The email address of the user' }),
  first_name: z.string().meta({ description: 'The first name of the user' }),
  last_name: z.string().meta({ description: 'The last name of the user' }),
  fullname: z.string().meta({ description: 'The full name of the user' }),
  email_verified: z.boolean().meta({ description: 'Whether the user has verified their email' }),
  license: AccountUserLicenseSchema.meta({
    description: 'The license assigned to the user for the account',
  }),
  is_active: z
    .boolean()
    .default(false)
    .meta({ description: 'A boolean indicating if this user is active' })
    .exactOptional(),
  is_staff: z.boolean().default(false).exactOptional(),
  scim_managed: z
    .boolean()
    .meta({ description: 'Whether the user is managed via SCIM' })
    .exactOptional(),
})

export type AccountUser = z.infer<typeof AccountUserSchema>

export const ConnectionTypeEnumSchema = z
  .enum(['postgres', 'redshift', 'snowflake', 'bigquery', 'adapter'])
  .meta({
    description:
      '* `postgres` - postgres\n* `redshift` - redshift\n* `snowflake` - snowflake\n* `bigquery` - bigquery\n* `adapter` - adapter',
  })

export type ConnectionTypeEnum = z.infer<typeof ConnectionTypeEnumSchema>

export const AdapterPrivateLinkPropertiesSchema = z.object({
  endpoint_type: ConnectionTypeEnumSchema.meta({
    description:
      'The type of private link endpoint eligible. Typically ["adapter"]\n\n* `postgres` - postgres\n* `redshift` - redshift\n* `snowflake` - snowflake\n* `bigquery` - bigquery\n* `adapter` - adapter',
  }),
  hostname_field: z
    .string()
    .default('host')
    .meta({ description: 'The field in the connection schema that contains the hostname' })
    .exactOptional(),
  strip_suffix: z
    .string()
    .meta({
      description:
        'Suffix to be stripped from the private link endpoint to obtain the hostname for the connection',
    }),
})

export type AdapterPrivateLinkProperties = z.infer<typeof AdapterPrivateLinkPropertiesSchema>

export const AdapterMetadataSchema = z.object({
  title: z.string().meta({ description: 'Brief human-facing name for the adapter' }),
  docs_link: z.string().meta({ description: 'Link to the dbt core docs for this adapter' }),
  image_link: z.string(),
  private_link: AdapterPrivateLinkPropertiesSchema.meta({
    description: 'Private link properties of the adapter; None means PrivateLink is unsupported',
  }).exactOptional(),
})

export type AdapterMetadata = z.infer<typeof AdapterMetadataSchema>

export const FieldGroupSchema = z.object({ name: z.string(), members: z.array(z.string()) })

export type FieldGroup = z.infer<typeof FieldGroupSchema>

export const SchemaSchema = z.object({
  field_order: z
    .array(z.string())
    .meta({ description: 'The field order for display in the UI' })
    .exactOptional(),
  field_groups: z
    .array(FieldGroupSchema)
    .meta({ description: 'Specification of how certain fields should be grouped' })
    .exactOptional(),
})

export type Schema = z.infer<typeof SchemaSchema>

export const AdapterSchema = z.object({
  metadata: AdapterMetadataSchema.meta({ description: 'High level information about the adapter' }),
  connection: SchemaSchema.meta({
    description: 'The set of connection-level fields for this adapter',
  }).exactOptional(),
  credential: SchemaSchema.meta({
    description: 'The set of credential-level fields for this adapter',
  }).exactOptional(),
  platform_metadata_credentials: SchemaSchema.meta({
    description: 'The set of platform metadata credential-level fields for this adapter',
  }).exactOptional(),
  analytics_credentials: SchemaSchema.meta({
    description: 'The set of analytics credentials fields for this adapter',
  }).exactOptional(),
  semantic_layer_credentials: SchemaSchema.meta({
    description: 'The set of semantic layer credential-level fields for this adapter',
  }).exactOptional(),
  cost_insights_config: SchemaSchema.meta({
    description: 'The set of cost insights configuration fields for this adapter',
  }).exactOptional(),
})

export type Adapter = z.infer<typeof AdapterSchema>

export const AdapterConfigSchemaSchema = z.object({})

export type AdapterConfigSchema = z.infer<typeof AdapterConfigSchemaSchema>

export const AdapterSchemaResponseSchema = z.object({ adapter: AdapterSchema.exactOptional() })

export type AdapterSchemaResponse = z.infer<typeof AdapterSchemaResponseSchema>

export const AdapterSchemaResponseEnvelopedSchema = z.object({
  data: AdapterSchemaResponseSchema,
  status: ResponseStatusSchema,
})

export type AdapterSchemaResponseEnveloped = z.infer<typeof AdapterSchemaResponseEnvelopedSchema>

export const AdapterVersionEnumSchema = z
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
  .meta({
    description:
      '* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
  })

export type AdapterVersionEnum = z.infer<typeof AdapterVersionEnumSchema>

export const All597EnumSchema = z.literal(false)

export type All597Enum = z.infer<typeof All597EnumSchema>

export const All61dEnumSchema = z.literal(true)

export type All61dEnum = z.infer<typeof All61dEnumSchema>

export const SelectionEnumSchema = z.literal('all')

export type SelectionEnum = z.infer<typeof SelectionEnumSchema>

export const StatusEnumSchema = z.enum(['complete', 'partial'])

export type StatusEnum = z.infer<typeof StatusEnumSchema>

export const StopReasonEnumSchema = z.literal('request_limit')

export type StopReasonEnum = z.infer<typeof StopReasonEnumSchema>

export const AllEnvironmentOverridesResourceSchema = z.object({
  selection: SelectionEnumSchema,
  status: StatusEnumSchema,
  processed_environment_count: z.int(),
  changed_environment_count: z.int(),
  unchanged_environment_count: z.int(),
  skipped_environment_count: z.int(),
  remaining_environment_count: z
    .int()
    .meta({
      description: "Matching environments still after this request's slice when it committed.",
    }),
  stop_reason: StopReasonEnumSchema.nullable().meta({
    description: 'request_limit when more environments remain; null when complete.',
  }),
  next_cursor: z
    .string()
    .nullable()
    .meta({ description: 'Resume with the identical all-mode selection and action.' }),
})

export type AllEnvironmentOverridesResource = z.infer<typeof AllEnvironmentOverridesResourceSchema>

export const AnalyticsCredentialsDeleteSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The id of the deleted credentials' }),
})

export type AnalyticsCredentialsDelete = z.infer<typeof AnalyticsCredentialsDeleteSchema>

export const AnalyticsCredentialsDeleteResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: AnalyticsCredentialsDeleteSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type AnalyticsCredentialsDeleteResponse = z.infer<
  typeof AnalyticsCredentialsDeleteResponseSchema
>

export const AnalyticsCredentialsDetailSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID for the credential' }),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the associated account' }),
  connection_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The Connection ID' }),
  adapter_version: z.string().meta({ description: 'The adapter version' }),
  config: AdapterConfigSchemaSchema.meta({
    description: 'The adapter-specific configuration for the credentials',
  }),
})

export type AnalyticsCredentialsDetail = z.infer<typeof AnalyticsCredentialsDetailSchema>

export const AnalyticsCredentialsDetailResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: AnalyticsCredentialsDetailSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type AnalyticsCredentialsDetailResponse = z.infer<
  typeof AnalyticsCredentialsDetailResponseSchema
>

export const AnalyticsCredentialsListSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID for the credential' }),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the associated account' }),
  connection_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The Connection ID' }),
  adapter_version: z.string().meta({ description: 'The adapter version' }),
})

export type AnalyticsCredentialsList = z.infer<typeof AnalyticsCredentialsListSchema>

export const V3RequestParamsSchema = z
  .object({})
  .meta({
    description:
      'Base class for all URL request parameters.\nIt is expected that each endpoint extends this class to define its own parameters format',
  })

export type V3RequestParams = z.infer<typeof V3RequestParamsSchema>

export const V3ResponsePaginationSchema = z.object({ count: z.int(), total_count: z.int() })

export type V3ResponsePagination = z.infer<typeof V3ResponsePaginationSchema>

export const V3ResponseExtraDataSchema = z.object({
  filters: V3RequestParamsSchema.exactOptional(),
  order_by: z.union([z.string(), z.array(z.string())]).exactOptional(),
  pagination: V3ResponsePaginationSchema,
})

export type V3ResponseExtraData = z.infer<typeof V3ResponseExtraDataSchema>

export const AnalyticsCredentialsListResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: z.array(AnalyticsCredentialsListSchema),
  extra: V3ResponseExtraDataSchema,
  error_code: z.int().exactOptional(),
})

export type AnalyticsCredentialsListResponse = z.infer<
  typeof AnalyticsCredentialsListResponseSchema
>

export const AssignGroupsRequestRequestSchema = z.object({
  user_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  desired_group_ids: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .exactOptional(),
  add_group_ids: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .exactOptional(),
  remove_group_ids: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .exactOptional(),
})

export type AssignGroupsRequestRequest = z.infer<typeof AssignGroupsRequestRequestSchema>

export const AuditLogBulkExportDownloadResponseSchema = z.object({
  download_url: z.string().exactOptional(),
})

export type AuditLogBulkExportDownloadResponse = z.infer<
  typeof AuditLogBulkExportDownloadResponseSchema
>

export const AuditLogBulkExportDownloadResponseEnvelopedSchema = z.object({
  data: AuditLogBulkExportDownloadResponseSchema,
  status: ResponseStatusSchema,
})

export type AuditLogBulkExportDownloadResponseEnveloped = z.infer<
  typeof AuditLogBulkExportDownloadResponseEnvelopedSchema
>

export const AuditLogBulkExportStatusResponseSchema = z.object({
  is_running: z.boolean().exactOptional(),
})

export type AuditLogBulkExportStatusResponse = z.infer<
  typeof AuditLogBulkExportStatusResponseSchema
>

export const AuditLogBulkExportStatusResponseEnvelopedSchema = z.object({
  data: AuditLogBulkExportStatusResponseSchema,
  status: ResponseStatusSchema,
})

export type AuditLogBulkExportStatusResponseEnveloped = z.infer<
  typeof AuditLogBulkExportStatusResponseEnvelopedSchema
>

export const AuditLogStartBulkExportResponseSchema = z.object({
  job_id: z.string().exactOptional(),
})

export type AuditLogStartBulkExportResponse = z.infer<typeof AuditLogStartBulkExportResponseSchema>

export const AuditLogStartBulkExportResponseEnvelopedSchema = z.object({
  data: AuditLogStartBulkExportResponseSchema,
  status: ResponseStatusSchema,
})

export type AuditLogStartBulkExportResponseEnveloped = z.infer<
  typeof AuditLogStartBulkExportResponseEnvelopedSchema
>

export const AvailabilityEnumSchema = z.enum(['available', 'empty', 'unavailable'])

export type AvailabilityEnum = z.infer<typeof AvailabilityEnumSchema>

export const BaseConnectionV3Schema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The account the connection is associated with' }),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The project the connection is associated with' }),
  name: z.string().meta({ description: 'The name of the connection' }),
  type: ConnectionTypeEnumSchema,
  adapter_version: AdapterVersionEnumSchema.exactOptional(),
  created_by_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  created_by_service_token_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  state: z
    .int()
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
  private_link_endpoint_id: z.string().exactOptional(),
  oauth_configuration_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The OAuth Configuration associated with this connection. When set,developer credentials leveraging OAuth may be created.',
    })
    .exactOptional(),
})

export type BaseConnectionV3 = z.infer<typeof BaseConnectionV3Schema>

export const BaseConnectionV3ResponseSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ readOnly: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The account the connection is associated with' })
    .exactOptional(),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The project the connection is associated with' })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the connection' }).exactOptional(),
  type: ConnectionTypeEnumSchema.exactOptional(),
  adapter_version: AdapterVersionEnumSchema.exactOptional(),
  created_by_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  created_by_service_token_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  state: z
    .int()
    .default(1)
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    })
    .exactOptional(),
  private_link_endpoint_id: z.string().exactOptional(),
  oauth_redirect_uri: z
    .string()
    .meta({
      description:
        'If OAuth is enabled for this connection, this field is used internally by dbt Cloud',
      readOnly: true,
    }),
  oauth_configuration_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The OAuth Configuration associated with this connection. When set,developer credentials leveraging OAuth may be created.',
    })
    .exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
})

export type BaseConnectionV3Response = z.infer<typeof BaseConnectionV3ResponseSchema>

export const BaseConnectionV3EnvelopedSchema = z.object({
  data: BaseConnectionV3ResponseSchema,
  status: ResponseStatusSchema,
})

export type BaseConnectionV3Enveloped = z.infer<typeof BaseConnectionV3EnvelopedSchema>

export const BaseConnectionV3ListEnvelopedSchema = z.object({
  data: z.array(BaseConnectionV3ResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type BaseConnectionV3ListEnveloped = z.infer<typeof BaseConnectionV3ListEnvelopedSchema>

export const BaseConnectionV3RequestSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The account the connection is associated with' }),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The project the connection is associated with' }),
  name: z.string().min(1).meta({ description: 'The name of the connection' }),
  type: ConnectionTypeEnumSchema,
  adapter_version: AdapterVersionEnumSchema.exactOptional(),
  created_by_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  created_by_service_token_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  state: z
    .int()
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
  private_link_endpoint_id: z.string().min(1).exactOptional(),
  oauth_configuration_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The OAuth Configuration associated with this connection. When set,developer credentials leveraging OAuth may be created.',
    })
    .exactOptional(),
})

export type BaseConnectionV3Request = z.infer<typeof BaseConnectionV3RequestSchema>

export const BasisEnumSchema = z.literal('effective')

export type BasisEnum = z.infer<typeof BasisEnumSchema>

export const BigqueryCredentialsSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  type: ConnectionTypeEnumSchema,
  state: z
    .int()
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
  threads: z.int(),
  schema: z.string(),
  target_name: z.string(),
  _refresh_token: z.string().exactOptional(),
  adapter_version: AdapterVersionEnumSchema.meta({
    description:
      'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
  }).exactOptional(),
})

export type BigqueryCredentials = z.infer<typeof BigqueryCredentialsSchema>

export const BigqueryCredentialsRequestSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  type: ConnectionTypeEnumSchema,
  state: z
    .int()
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
  threads: z.int(),
  schema: z.string().min(1),
  target_name: z.string().min(1),
  _refresh_token: z.string().min(1).exactOptional(),
  adapter_version: AdapterVersionEnumSchema.meta({
    description:
      'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
  }).exactOptional(),
})

export type BigqueryCredentialsRequest = z.infer<typeof BigqueryCredentialsRequestSchema>

export const BlockedReasonEnumSchema = z.enum(['not_legacy', 'no_develop_access', 'unavailable'])

export type BlockedReasonEnum = z.infer<typeof BlockedReasonEnumSchema>

export const BulkPutErrorResponseSchema = z.object({ reason: z.string().exactOptional() })

export type BulkPutErrorResponse = z.infer<typeof BulkPutErrorResponseSchema>

export const BulkPutErrorResponseEnvelopedSchema = z.object({
  data: BulkPutErrorResponseSchema,
  status: ResponseStatusSchema,
})

export type BulkPutErrorResponseEnveloped = z.infer<typeof BulkPutErrorResponseEnvelopedSchema>

export const BulkPutSuccessResponseSchema = z.object({
  message: z.string().exactOptional(),
  new_var_ids: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .exactOptional(),
  deleted_var_ids: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .exactOptional(),
  failures: z
    .any()
    .meta({ description: 'Map of environment name to failure reason.' })
    .exactOptional(),
})

export type BulkPutSuccessResponse = z.infer<typeof BulkPutSuccessResponseSchema>

export const BulkPutSuccessResponseEnvelopedSchema = z.object({
  data: BulkPutSuccessResponseSchema,
  status: ResponseStatusSchema,
})

export type BulkPutSuccessResponseEnveloped = z.infer<typeof BulkPutSuccessResponseEnvelopedSchema>

export const CohortEnumSchema = z.literal('baseline_legacy')

export type CohortEnum = z.infer<typeof CohortEnumSchema>

export const ComplianceCountsResourceSchema = z.object({
  total: z.int(),
  compliant: z.int(),
  non_compliant: z.int(),
})

export type ComplianceCountsResource = z.infer<typeof ComplianceCountsResourceSchema>

export const ScopeEnumSchema = z.enum(['account', 'project'])

export type ScopeEnum = z.infer<typeof ScopeEnumSchema>

export const ComplianceSummaryResourceSchema = z.object({
  basis: BasisEnumSchema.meta({
    description: 'Compliance uses effective execution versions after overrides.',
  }),
  scope: ScopeEnumSchema.meta({
    description: 'Scope of readable resources included in these counts.',
  }),
  projects: ComplianceCountsResourceSchema,
  environments: ComplianceCountsResourceSchema,
  jobs: ComplianceCountsResourceSchema,
})

export type ComplianceSummaryResource = z.infer<typeof ComplianceSummaryResourceSchema>

export const ServiceTokenTypeSchema = z
  .union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
  .meta({ description: 'An enumeration.' })

export type ServiceTokenType = z.infer<typeof ServiceTokenTypeSchema>

export const CreateAccountScopedPATSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The account the service token is associated with' }),
  user_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  type: ServiceTokenTypeSchema.exactOptional(),
  uid: z.string().meta({ description: 'The unique identifier for the service token' }),
  name: z.string().meta({ description: 'The name of the service token' }),
  state: z
    .int()
    .meta({
      description:
        'The liveness state of the service token. A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    }),
  token: z.string().meta({ description: 'The hashed token secret' }).exactOptional(),
  token_string: z
    .string()
    .meta({ description: 'The full token string used to authenticate clients' }),
  expires_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'When the token stops authenticating. Null means it never expires.' })
    .exactOptional(),
  last_used: z.iso.datetime({ offset: true }).meta({ description: 'Deprecated.' }).exactOptional(),
  last_identify: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Deprecated.' })
    .exactOptional(),
  user: z.object({}).meta({ description: 'Deprecated.' }).exactOptional(),
  service_token_permissions: z
    .array(z.object({}))
    .meta({ description: 'Deprecated.' })
    .exactOptional(),
  semantic_layer_credentials: z
    .array(z.object({}))
    .meta({ description: 'Deprecated.' })
    .exactOptional(),
  metadata_only: z.boolean().default(false).meta({ description: 'Deprecated.' }).exactOptional(),
  webhooks_only: z.boolean().default(false).meta({ description: 'Deprecated.' }).exactOptional(),
})

export type CreateAccountScopedPAT = z.infer<typeof CreateAccountScopedPATSchema>

export const CreateAccountScopedPATBodyTypeEnumSchema = z.union([z.literal(1), z.literal(2)])

export type CreateAccountScopedPATBodyTypeEnum = z.infer<
  typeof CreateAccountScopedPATBodyTypeEnumSchema
>

export const CreateAccountScopedPATBodyRequestSchema = z
  .object({
    name: z.string().min(1),
    type: CreateAccountScopedPATBodyTypeEnumSchema.exactOptional(),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the token stops authenticating, ISO 8601 with a timezone offset. Omit for no expiry.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request body for creating an account-scoped personal access token.' })

export type CreateAccountScopedPATBodyRequest = z.infer<
  typeof CreateAccountScopedPATBodyRequestSchema
>

export const CreateAnalyticsCredentialBodyRequestSchema = z
  .strictObject({
    connection_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The Connection ID' }),
    config: z
      .object({})
      .meta({ description: 'The adapter-specific configuration for the credentials' })
      .exactOptional(),
    account_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Read-only, ignored.' })
      .exactOptional(),
  })
  .meta({ description: 'Analytics credentials for a connection.' })

export type CreateAnalyticsCredentialBodyRequest = z.infer<
  typeof CreateAnalyticsCredentialBodyRequestSchema
>

export const CreateEnvironmentVariableValuesBodySchema = z
  .looseObject({
    new_name: z.string().meta({ description: 'Name of the variable to create.' }),
    project: z.string().meta({ description: 'The project-wide default value.' }).exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['new_name', 'project'].includes(key) ||
        z
          .string()
          .nullable()
          .meta({
            description:
              'Value keyed by either an existing env var ID (to update) or an environment name (to create a new override). Set a value to empty string or null to delete that variable override.',
          })
          .safeParse(value).success,
    ),
  )
  .meta({ description: 'A new variable, keyed by `new_name`, and its value per environment name.' })

export type CreateEnvironmentVariableValuesBody = z.infer<
  typeof CreateEnvironmentVariableValuesBodySchema
>

export const CreateEnvironmentVariablesBulkBodyRequestSchema = z
  .strictObject({
    env_var: z.union([
      z.array(CreateEnvironmentVariableValuesBodySchema),
      CreateEnvironmentVariableValuesBodySchema,
    ]),
  })
  .meta({ description: 'One variable, or a list of variables, to create.' })

export type CreateEnvironmentVariablesBulkBodyRequest = z.infer<
  typeof CreateEnvironmentVariablesBulkBodyRequestSchema
>

export const CreateGroupBodyRequestSchema = z
  .strictObject({
    name: z.string(),
    account_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Defaults to the account in the path.' })
      .exactOptional(),
    state: z
      .int()
      .default(1)
      .meta({ description: '1 is active, 2 deletes the group.' })
      .exactOptional(),
    assign_by_default: z.boolean().default(false).exactOptional(),
    sso_mapping_groups: z.array(z.string()).exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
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
      .array(z.object({}))
      .meta({ description: 'Read-only, ignored.' })
      .exactOptional(),
    member_count: z.int().meta({ description: 'Read-only, ignored.' }).exactOptional(),
    scim_managed: z.boolean().meta({ description: 'Read-only, ignored.' }).exactOptional(),
  })
  .meta({ description: 'A permission group.' })

export type CreateGroupBodyRequest = z.infer<typeof CreateGroupBodyRequestSchema>

export const IPRestrictionTypeSchema = z
  .union([z.literal(1), z.literal(2)])
  .meta({ description: 'An enumeration.' })

export type IPRestrictionType = z.infer<typeof IPRestrictionTypeSchema>

export const IPRestrictionCidrBodySchema = z
  .strictObject({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    cidr: z.string(),
    enabled: z.boolean().default(true).exactOptional(),
    state: z.int().meta({ description: '1 keeps the range, 2 deletes it.' }).exactOptional(),
    ip_restriction_rule_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Read-only, ignored.' })
      .exactOptional(),
    cidr_ipv6: z.string().meta({ description: 'Read-only, ignored.' }).exactOptional(),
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
  })

export type IPRestrictionCidrBody = z.infer<typeof IPRestrictionCidrBodySchema>

export const CreateIPRestrictionBodyRequestSchema = z
  .strictObject({
    name: z.string().min(1),
    type: IPRestrictionTypeSchema.meta({ description: '1 allows the ranges, 2 denies them.' }),
    description: z.string().exactOptional(),
    rule_set_enabled: z.boolean().exactOptional(),
    cidrs: z.array(IPRestrictionCidrBodySchema).default([]).exactOptional(),
    account_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Read-only, ignored.' })
      .exactOptional(),
    ip_restriction_rule_set_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Read-only, ignored.' })
      .exactOptional(),
    state: z.int().meta({ description: 'Read-only, ignored.' }).exactOptional(),
    created_by_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Read-only, ignored.' })
      .exactOptional(),
    enabled_for_service_tokens: z
      .boolean()
      .meta({ description: 'Read-only, ignored.' })
      .exactOptional(),
  })
  .meta({ description: 'An IP restriction rule and its CIDR ranges.' })

export type CreateIPRestrictionBodyRequest = z.infer<typeof CreateIPRestrictionBodyRequestSchema>

export const CreateManagedRepositoryRequestRequestSchema = z.object({ name: z.string().min(1) })

export type CreateManagedRepositoryRequestRequest = z.infer<
  typeof CreateManagedRepositoryRequestRequestSchema
>

export const GroupMemberComponentSchema = z.object({
  value: z.string().meta({ description: 'The ID of the member' }),
  display: z.string().meta({ description: 'The display name of the member' }),
})

export type GroupMemberComponent = z.infer<typeof GroupMemberComponentSchema>

export const CreateOrReplaceGroupSCIMRequestRequestSchema = z
  .object({
    schemas: z.array(z.string()).meta({ description: 'The SCIM schema of the request' }),
    externalId: z
      .string()
      .meta({ description: 'The external ID of the group', examples: ['12uhdfs0'] })
      .exactOptional(),
    displayName: z.string().meta({ description: 'The display name of the group' }),
    members: z
      .array(GroupMemberComponentSchema)
      .meta({ description: 'The members of the group' })
      .exactOptional(),
  })
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type CreateOrReplaceGroupSCIMRequestRequest = z.infer<
  typeof CreateOrReplaceGroupSCIMRequestRequestSchema
>

export const CreateProfileBodyRequestSchema = z
  .strictObject({
    key: z
      .string()
      .meta({
        description:
          'Unique name for the profile. The profile key must be unique per project and can only contain letters, numbers, dashes, and underscores. It must begin with a letter and end with a letter or number. It cannot contain consecutive dashes or underscores.',
      }),
    connection_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the connection' }),
    credentials_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the credentials' }),
    extended_attributes_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the extended attributes' })
      .exactOptional(),
    account_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Read-only, ignored.' })
      .exactOptional(),
    project_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Read-only, ignored.' })
      .exactOptional(),
  })
  .meta({ description: 'A profile: a connection, credentials and optional extended attributes.' })

export type CreateProfileBodyRequest = z.infer<typeof CreateProfileBodyRequestSchema>

export const CreateSCIMConfigurationRequestRequestSchema = z
  .strictObject({
    enabled: z.boolean(),
    manual_updates_allowed: z.boolean(),
    scim_controlled_license_type: z.boolean().exactOptional(),
  })
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type CreateSCIMConfigurationRequestRequest = z.infer<
  typeof CreateSCIMConfigurationRequestRequestSchema
>

export const CreateSCIMTokenSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  name: z.string(),
  created_at: z.iso.datetime({ offset: true }),
  last_used: z.iso.datetime({ offset: true }).exactOptional(),
  token_string: z.string(),
})

export type CreateSCIMToken = z.infer<typeof CreateSCIMTokenSchema>

export const CreateSCIMTokenRequestRequestSchema = z
  .strictObject({ name: z.string() })
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type CreateSCIMTokenRequestRequest = z.infer<typeof CreateSCIMTokenRequestRequestSchema>

export const PredefinedPermissionSetSchema = z
  .enum([
    'account_admin',
    'account_viewer',
    'admin',
    'analyst',
    'analyst_read',
    'billing_admin',
    'cost_insights_admin',
    'cost_insights_viewer',
    'cost_management_admin',
    'cost_management_viewer',
    'database_admin',
    'developer',
    'fusion_admin',
    'git_admin',
    'job_admin',
    'job_creator',
    'job_runner',
    'job_viewer',
    'manage_marketplace_apps',
    'member',
    'metadata_only',
    'notification_manager',
    'owner',
    'project_creator',
    'readonly',
    'scim_only',
    'security_admin',
    'semantic_layer_only',
    'stakeholder',
    'team_admin',
    'webhooks_only',
  ])
  .meta({ description: 'An enumeration.' })

export type PredefinedPermissionSet = z.infer<typeof PredefinedPermissionSetSchema>

export const ServiceTokenPermissionGrantSchema = z.object({
  permission_set: PredefinedPermissionSetSchema,
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The project to which the permissions are scoped. If none, then the permissions apply to all projects.',
    })
    .exactOptional(),
  writable_environment_categories: z
    .array(z.string())
    .meta({
      description:
        'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
    })
    .exactOptional(),
})

export type ServiceTokenPermissionGrant = z.infer<typeof ServiceTokenPermissionGrantSchema>

export const CreateServiceTokenSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The account the service token is associated with' }),
  uid: z.string().meta({ description: 'The unique identifier for the service token' }),
  name: z.string().meta({ description: 'The name of the service token' }),
  state: z
    .int()
    .meta({
      description:
        'The liveness state of the service token. A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    }),
  permission_grants: z
    .array(ServiceTokenPermissionGrantSchema)
    .meta({ description: 'The permissions to be assigned to the service token' })
    .exactOptional(),
  last_used: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The time the service token was last used' })
    .exactOptional(),
  expires_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'When the token stops authenticating. Null means it never expires.' })
    .exactOptional(),
  semantic_layer_credentials: z.array(z.object({})).exactOptional(),
  metadata_only: z
    .boolean()
    .default(false)
    .meta({ description: 'Deprecated. Use the metadata_only permission set instead.' })
    .exactOptional(),
  webhooks_only: z.boolean().default(false).exactOptional(),
  service_principal_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The service principal the token acts as, if any.' })
    .exactOptional(),
  is_expired: z.boolean().default(false).exactOptional(),
  token: z.string().meta({ description: 'The hashed token secret' }).exactOptional(),
  token_string: z
    .string()
    .meta({ description: 'The full token string used to authenticate clients' }),
  last_identify: z.iso.datetime({ offset: true }).exactOptional(),
  user_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  user: z.object({}).exactOptional(),
  type: ServiceTokenTypeSchema.exactOptional(),
  service_token_permissions: z.array(z.object({})).exactOptional(),
})

export type CreateServiceToken = z.infer<typeof CreateServiceTokenSchema>

export const CreateServiceTokenRequestRequestSchema = z
  .object({
    name: z.string().meta({ description: 'The name of the service token' }),
    permission_grants: z
      .array(ServiceTokenPermissionGrantSchema)
      .meta({ description: 'Permissions to assign to the service token' })
      .exactOptional(),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the token stops authenticating. Omit for no expiry. Must be in the future, no more than 365 days out, with a timezone offset.',
      })
      .exactOptional(),
    service_principal_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Issues the token on this service principal, which holds its permissions. Takes no permission grants.',
      })
      .exactOptional(),
    metadata_only: z
      .boolean()
      .default(false)
      .meta({ description: 'Deprecated. Use the metadata_only permission set instead.' })
      .exactOptional(),
    webhooks_only: z.boolean().default(false).exactOptional(),
  })
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type CreateServiceTokenRequestRequest = z.infer<
  typeof CreateServiceTokenRequestRequestSchema
>

export const SubscriptionSchema = z.object({
  id: z.string().exactOptional(),
  name: z.string().meta({ description: 'Webhook name' }),
  description: z.string().meta({ description: 'Webhook description' }).exactOptional(),
  event_types: z
    .array(z.any())
    .meta({ description: 'Event types that trigger this webhook. Must not be empty.' }),
  job_ids: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .meta({
      description: 'Job IDs that trigger this webhook. Leave empty to trigger for all jobs.',
    })
    .exactOptional(),
  client_url: z.string().meta({ description: 'Endpoint where events are sent' }),
  active: z.boolean().meta({ description: 'Whether or not this Webhook is currently active' }),
  http_status_code: z
    .string()
    .meta({
      description:
        'The latest HTTP status code received from the client URL. 0 indicates that the webhook has not been dispatched.',
    })
    .exactOptional(),
  dispatched_at: z
    .string()
    .meta({ description: 'Timestamp of when the webhook was last dispatched.' })
    .exactOptional(),
  deactivate_reason: z.string().meta({ description: 'Reason for deactivation' }).exactOptional(),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  account_identifier: z.string().exactOptional(),
})

export type Subscription = z.infer<typeof SubscriptionSchema>

export const WebhookResponseStatusSchema = z.object({ code: z.int() })

export type WebhookResponseStatus = z.infer<typeof WebhookResponseStatusSchema>

export const CreateSubscriptionResponseEnvelopeSchema = z.object({
  data: SubscriptionSchema,
  status: WebhookResponseStatusSchema,
})

export type CreateSubscriptionResponseEnvelope = z.infer<
  typeof CreateSubscriptionResponseEnvelopeSchema
>

export const UserNameComponentSchema = z
  .object({
    givenName: z
      .string()
      .default('')
      .meta({ description: 'The given name of the user' })
      .exactOptional(),
    familyName: z
      .string()
      .default('')
      .meta({ description: 'The family name of the user' })
      .exactOptional(),
  })
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type UserNameComponent = z.infer<typeof UserNameComponentSchema>

export const UserEmailComponentSchema = z
  .object({
    value: z
      .string()
      .default('')
      .meta({ description: 'The email address of the user' })
      .exactOptional(),
    primary: z
      .boolean()
      .default(false)
      .meta({ description: 'Whether the email address is the primary email address of the user' })
      .exactOptional(),
    type: z
      .string()
      .default('work')
      .meta({ description: 'The type of the email address' })
      .exactOptional(),
  })
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type UserEmailComponent = z.infer<typeof UserEmailComponentSchema>

export const CustomAttributesComponentSchema = z
  .object({
    licenseType: LicenseTypeSchema.meta({
      description: 'The license type of the user',
      examples: ['developer'],
    }),
  })
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type CustomAttributesComponent = z.infer<typeof CustomAttributesComponentSchema>

export const CreateUserSCIMRequestRequestSchema = z
  .object({
    schemas: z
      .array(z.string())
      .meta({ description: 'The user schemas supported by the SCIM provider' }),
    externalId: z
      .string()
      .meta({ description: "The external ID of the user (user's scim id)", examples: ['12uhdfs0'] })
      .exactOptional(),
    userName: z
      .string()
      .meta({ description: 'The username for the user which is their email address' }),
    active: z.boolean().meta({ description: 'Whether the user is active' }),
    name: UserNameComponentSchema.meta({
      description: "The user's name components",
      examples: [{ givenName: 'John', familyName: 'Smith' }],
    }),
    emails: z
      .array(UserEmailComponentSchema)
      .meta({
        description: "The user's email addresses",
        examples: [[{ value: 'john.smith@example.com', primary: true }]],
      }),
    'urn:ietf:params:scim:schemas:extension:dbtLabs:2.0:User': CustomAttributesComponentSchema.meta(
      {
        description:
          "Custom attributes for the user. This is where licenseType will be stored. When omitted, the account's default license type is used.",
        examples: [{ licenseType: 'developer' }],
      },
    ).exactOptional(),
  })
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type CreateUserSCIMRequestRequest = z.infer<typeof CreateUserSCIMRequestRequestSchema>

export const PostgresCredentialsRequestSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  type: ConnectionTypeEnumSchema,
  state: z
    .int()
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
  threads: z.int(),
  username: z.string().min(1),
  default_schema: z.string().min(1),
  target_name: z.string().min(1),
  password: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
  adapter_version: AdapterVersionEnumSchema.meta({
    description:
      'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
  }).exactOptional(),
})

export type PostgresCredentialsRequest = z.infer<typeof PostgresCredentialsRequestSchema>

export const RedshiftCredentialsAuthTypeEnumSchema = z
  .enum(['password', 'external_oauth'])
  .meta({ description: '* `password` - PASSWORD\n* `external_oauth` - OAUTH' })

export type RedshiftCredentialsAuthTypeEnum = z.infer<typeof RedshiftCredentialsAuthTypeEnumSchema>

export const RedshiftCredentialsRequestSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  type: ConnectionTypeEnumSchema,
  state: z
    .int()
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
  threads: z.int(),
  auth_type: RedshiftCredentialsAuthTypeEnumSchema,
  username: z.string().min(1).default('').exactOptional(),
  default_schema: z.string().min(1),
  target_name: z.string().min(1),
  password: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
  adapter_version: AdapterVersionEnumSchema.meta({
    description:
      'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
  }).exactOptional(),
})

export type RedshiftCredentialsRequest = z.infer<typeof RedshiftCredentialsRequestSchema>

export const SnowflakeCredentialsAuthTypeEnumSchema = z
  .enum(['password', 'keypair', 'sso', 'external_oauth'])
  .meta({
    description:
      '* `password` - PASSWORD\n* `keypair` - KEYPAIR\n* `sso` - SSO\n* `external_oauth` - EXTERNAL_OAUTH',
  })

export type SnowflakeCredentialsAuthTypeEnum = z.infer<
  typeof SnowflakeCredentialsAuthTypeEnumSchema
>

export const SnowflakeCredentialsRequestSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  type: ConnectionTypeEnumSchema,
  state: z
    .int()
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
  threads: z.int(),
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
})

export type SnowflakeCredentialsRequest = z.infer<typeof SnowflakeCredentialsRequestSchema>

export const EncryptedJSONValueRequestSchema = z.object({
  _ciphertext: z.string().min(1).default('NOT_SET').exactOptional(),
})

export type EncryptedJSONValueRequest = z.infer<typeof EncryptedJSONValueRequestSchema>

export const DbtAdapterCredentialsRequestSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  type: ConnectionTypeEnumSchema,
  state: z
    .int()
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
  threads: z.int(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  credential_details: EncryptedJSONValueRequestSchema.meta({ writeOnly: true }).exactOptional(),
  target_name: z.string().min(1),
  adapter_version: AdapterVersionEnumSchema.meta({
    description:
      'The version of the adapter used to create this connection. Can use instead of adapter_id. Please note that Clickhouse is in private beta; to request access, contact your account representative.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
  }).exactOptional(),
})

export type DbtAdapterCredentialsRequest = z.infer<typeof DbtAdapterCredentialsRequestSchema>

export const CredentialsRequestRequestSchema = z.xor([
  z.intersection(PostgresCredentialsRequestSchema, z.object({ type: z.literal('postgres') })),
  z.intersection(RedshiftCredentialsRequestSchema, z.object({ type: z.literal('redshift') })),
  z.intersection(SnowflakeCredentialsRequestSchema, z.object({ type: z.literal('snowflake') })),
  z.intersection(BigqueryCredentialsRequestSchema, z.object({ type: z.literal('bigquery') })),
  z.intersection(DbtAdapterCredentialsRequestSchema, z.object({ type: z.literal('adapter') })),
])

export type CredentialsRequestRequest = z.infer<typeof CredentialsRequestRequestSchema>

export const PostgresCredentialsSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  type: ConnectionTypeEnumSchema,
  state: z
    .int()
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
  threads: z.int(),
  username: z.string(),
  default_schema: z.string(),
  target_name: z.string(),
  adapter_version: AdapterVersionEnumSchema.meta({
    description:
      'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
  }).exactOptional(),
})

export type PostgresCredentials = z.infer<typeof PostgresCredentialsSchema>

export const RedshiftCredentialsSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  type: ConnectionTypeEnumSchema,
  state: z
    .int()
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
  threads: z.int(),
  auth_type: RedshiftCredentialsAuthTypeEnumSchema,
  username: z.string().default('').exactOptional(),
  default_schema: z.string(),
  target_name: z.string(),
  adapter_version: AdapterVersionEnumSchema.meta({
    description:
      'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
  }).exactOptional(),
})

export type RedshiftCredentials = z.infer<typeof RedshiftCredentialsSchema>

export const SnowflakeCredentialsSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  type: ConnectionTypeEnumSchema,
  state: z
    .int()
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
  threads: z.int(),
  auth_type: SnowflakeCredentialsAuthTypeEnumSchema,
  schema: z.string(),
  user: z.string().exactOptional(),
  target_name: z.string(),
  role: z.string().exactOptional(),
  database: z.string().exactOptional(),
  warehouse: z.string().exactOptional(),
  _refresh_token: z.string().exactOptional(),
  adapter_version: AdapterVersionEnumSchema.meta({
    description:
      'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
  }).exactOptional(),
})

export type SnowflakeCredentials = z.infer<typeof SnowflakeCredentialsSchema>

export const DbtAdapterCredentialsSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  type: ConnectionTypeEnumSchema,
  state: z
    .int()
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
  threads: z.int(),
  adapter_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  target_name: z.string(),
  adapter_version: AdapterVersionEnumSchema.meta({
    description:
      'The version of the adapter used to create this connection. Can use instead of adapter_id. Please note that Clickhouse is in private beta; to request access, contact your account representative.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
  }).exactOptional(),
})

export type DbtAdapterCredentials = z.infer<typeof DbtAdapterCredentialsSchema>

export const CredentialsResponseSchema = z.xor([
  z.intersection(PostgresCredentialsSchema, z.object({ type: z.literal('postgres') })),
  z.intersection(RedshiftCredentialsSchema, z.object({ type: z.literal('redshift') })),
  z.intersection(SnowflakeCredentialsSchema, z.object({ type: z.literal('snowflake') })),
  z.intersection(BigqueryCredentialsSchema, z.object({ type: z.literal('bigquery') })),
  z.intersection(DbtAdapterCredentialsSchema, z.object({ type: z.literal('adapter') })),
])

export type CredentialsResponse = z.infer<typeof CredentialsResponseSchema>

export const CredentialsResponseEnvelopedSchema = z.object({
  data: CredentialsResponseSchema,
  status: ResponseStatusSchema,
})

export type CredentialsResponseEnveloped = z.infer<typeof CredentialsResponseEnvelopedSchema>

export const CredentialsResponseListSchema = z.xor([
  z.intersection(PostgresCredentialsSchema, z.object({ type: z.literal('postgres') })),
  z.intersection(RedshiftCredentialsSchema, z.object({ type: z.literal('redshift') })),
  z.intersection(SnowflakeCredentialsSchema, z.object({ type: z.literal('snowflake') })),
  z.intersection(BigqueryCredentialsSchema, z.object({ type: z.literal('bigquery') })),
  z.intersection(DbtAdapterCredentialsSchema, z.object({ type: z.literal('adapter') })),
])

export type CredentialsResponseList = z.infer<typeof CredentialsResponseListSchema>

export const CredentialsResponseListEnvelopedSchema = z.object({
  data: z.array(CredentialsResponseListSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type CredentialsResponseListEnveloped = z.infer<
  typeof CredentialsResponseListEnvelopedSchema
>

export const ResponseDataSchema = z.object({
  message: z.string(),
  new_var_ids: z.array(
    z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  ),
  failures: z
    .any()
    .meta({
      description:
        'This field will detail specific failures within a single environment variable you are attempting to create.',
    })
    .exactOptional(),
})

export type ResponseData = z.infer<typeof ResponseDataSchema>

export const CustomEnvironmentVariableBulkResponseSchema = z.object({
  status: z.string().exactOptional(),
  status_code: z.int().exactOptional(),
  key_name: z.string().exactOptional(),
  data: ResponseDataSchema.exactOptional(),
})

export type CustomEnvironmentVariableBulkResponse = z.infer<
  typeof CustomEnvironmentVariableBulkResponseSchema
>

export const CustomEnvironmentVariableBulkResponseFailResponseSchema = z.object({
  status: z.string().exactOptional(),
  status_code: z.int().exactOptional(),
  key_name: z.string().exactOptional(),
  reason: z.string().exactOptional(),
})

export type CustomEnvironmentVariableBulkResponseFailResponse = z.infer<
  typeof CustomEnvironmentVariableBulkResponseFailResponseSchema
>

export const CustomEnvironmentVariableBulkResponseFailListEnvelopedSchema = z.object({
  data: z.array(CustomEnvironmentVariableBulkResponseFailResponseSchema),
  status: ResponseStatusSchema,
})

export type CustomEnvironmentVariableBulkResponseFailListEnveloped = z.infer<
  typeof CustomEnvironmentVariableBulkResponseFailListEnvelopedSchema
>

export const CustomEnvironmentVariableBulkResponseListEnvelopedSchema = z.object({
  data: z.array(CustomEnvironmentVariableBulkResponseSchema),
  status: ResponseStatusSchema,
})

export type CustomEnvironmentVariableBulkResponseListEnveloped = z.infer<
  typeof CustomEnvironmentVariableBulkResponseListEnvelopedSchema
>

export const CustomEnvironmentVariableTypeEnumSchema = z
  .enum(['project', 'environment', 'job', 'user'])
  .meta({
    description:
      '* `project` - project\n* `environment` - environment\n* `job` - job\n* `user` - user',
  })

export type CustomEnvironmentVariableTypeEnum = z.infer<
  typeof CustomEnvironmentVariableTypeEnumSchema
>

export const Type76eEnumSchema = z
  .enum(['development', 'deployment'])
  .meta({ description: '* `development` - DEVELOPMENT\n* `deployment` - DEPLOYMENT' })

export type Type76eEnum = z.infer<typeof Type76eEnumSchema>

export const DeploymentTypeEnumSchema = z
  .enum(['production', 'staging'])
  .meta({ description: '* `production` - production\n* `staging` - staging' })

export type DeploymentTypeEnum = z.infer<typeof DeploymentTypeEnumSchema>

export const EnvironmentV3Schema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The account the environment is associated with' }),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The project the environment is associated with' }),
  credentials_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The id of the associated credentials. Null for development environments. Must be included when updating a deployment environment or the value will be reset to null.',
    })
    .exactOptional(),
  connection_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The id of the associated connection. Must be included when updating an environment or the value will be reset to null.',
    })
    .exactOptional(),
  extended_attributes_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the environment' }),
  dbt_version: z
    .string()
    .meta({ description: 'The default dbt Version to use for this environment' }),
  type: Type76eEnumSchema,
  use_custom_branch: z.boolean(),
  custom_branch: z.string().exactOptional(),
  supports_docs: z.boolean(),
  deployment_type: DeploymentTypeEnumSchema.exactOptional(),
  enable_model_query_history: z.boolean().default(false).exactOptional(),
  enable_dbt_state: z.boolean().default(false).exactOptional(),
  enable_dbt_state_model_lock: z.boolean(),
  state: z
    .int()
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
  primary_profile_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The id of the primary profile for this environment' })
    .exactOptional(),
})

export type EnvironmentV3 = z.infer<typeof EnvironmentV3Schema>

export const CustomEnvironmentVariableResponseSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ readOnly: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  name: z.string().exactOptional(),
  type: CustomEnvironmentVariableTypeEnumSchema.exactOptional(),
  user_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  environment_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  job_definition_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  display_value: z.string().exactOptional(),
  state: z
    .int()
    .default(1)
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    })
    .exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  environment: EnvironmentV3Schema.meta({ readOnly: true }),
})

export type CustomEnvironmentVariableResponse = z.infer<
  typeof CustomEnvironmentVariableResponseSchema
>

export const CustomEnvironmentVariableEnvelopedSchema = z.object({
  data: CustomEnvironmentVariableResponseSchema,
  status: ResponseStatusSchema,
})

export type CustomEnvironmentVariableEnveloped = z.infer<
  typeof CustomEnvironmentVariableEnvelopedSchema
>

export const CustomEnvironmentVariableRequestSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  name: z.string().min(1),
  type: CustomEnvironmentVariableTypeEnumSchema,
  user_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  environment_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  job_definition_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  raw_value: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
  display_value: z.string().min(1).exactOptional(),
  state: z
    .int()
    .default(1)
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    })
    .exactOptional(),
})

export type CustomEnvironmentVariableRequest = z.infer<
  typeof CustomEnvironmentVariableRequestSchema
>

export const DbtAdapterResponseSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ readOnly: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  created_by_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  created_by_service_token_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  adapter_version: AdapterVersionEnumSchema.exactOptional(),
  metadata_json: z.any().exactOptional(),
  state: z
    .int()
    .default(1)
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    })
    .exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
})

export type DbtAdapterResponse = z.infer<typeof DbtAdapterResponseSchema>

export const DbtAdapterEnvelopedSchema = z.object({
  data: DbtAdapterResponseSchema,
  status: ResponseStatusSchema,
})

export type DbtAdapterEnveloped = z.infer<typeof DbtAdapterEnvelopedSchema>

export const DbtAdapterRequestSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  created_by_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  created_by_service_token_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  adapter_version: AdapterVersionEnumSchema,
  metadata_json: z.any(),
  state: z
    .int()
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
})

export type DbtAdapterRequest = z.infer<typeof DbtAdapterRequestSchema>

export const DeleteSubscriptionResponseDataSchema = z.object({ id: z.string() })

export type DeleteSubscriptionResponseData = z.infer<typeof DeleteSubscriptionResponseDataSchema>

export const DeleteSubscriptionResponseStatusSchema = z.object({
  code: z.int(),
  is_success: z.boolean(),
})

export type DeleteSubscriptionResponseStatus = z.infer<
  typeof DeleteSubscriptionResponseStatusSchema
>

export const DeleteSubscriptionResponseEnvelopeSchema = z.object({
  data: DeleteSubscriptionResponseDataSchema,
  status: DeleteSubscriptionResponseStatusSchema,
})

export type DeleteSubscriptionResponseEnvelope = z.infer<
  typeof DeleteSubscriptionResponseEnvelopeSchema
>

export const DeployKeySchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  public_key: z.string(),
  state: z
    .int()
    .default(1)
    .meta({ description: '(Deprecated)', examples: [1] })
    .exactOptional(),
})

export type DeployKey = z.infer<typeof DeployKeySchema>

export const DetailAccountUserResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: AccountUserSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type DetailAccountUserResponse = z.infer<typeof DetailAccountUserResponseSchema>

export const DetailCreateAccountScopedPATResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: CreateAccountScopedPATSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type DetailCreateAccountScopedPATResponse = z.infer<
  typeof DetailCreateAccountScopedPATResponseSchema
>

export const DetailCreateSCIMTokenResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: CreateSCIMTokenSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type DetailCreateSCIMTokenResponse = z.infer<typeof DetailCreateSCIMTokenResponseSchema>

export const DetailCreateServiceTokenResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: CreateServiceTokenSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type DetailCreateServiceTokenResponse = z.infer<
  typeof DetailCreateServiceTokenResponseSchema
>

export const FavoriteAssetSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The project ID the favorited asset is associated with. Can be null for data warehouse assets.',
    })
    .exactOptional(),
  environment_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The environment ID the favorited asset is associated with' })
    .exactOptional(),
  asset_id: z.string().meta({ description: 'The asset ID of the favorited asset' }),
  name: z.string().meta({ description: 'The name of the favorited asset' }),
  platform: z.string().meta({ description: 'The platform of the favorited asset' }),
  asset_type: z
    .string()
    .meta({ description: 'The resource type of the favorited asset' })
    .exactOptional(),
})

export type FavoriteAsset = z.infer<typeof FavoriteAssetSchema>

export const DetailFavoriteAssetResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: FavoriteAssetSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type DetailFavoriteAssetResponse = z.infer<typeof DetailFavoriteAssetResponseSchema>

export const GithubApplicationSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  app_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  github_base_url: z.string(),
  github_api_url: z.string(),
  install_url: z.string().exactOptional(),
  client_id: z.string(),
  oauth_redirect_uri: z.string(),
  private_link_endpoint_id: z.string().exactOptional(),
})

export type GithubApplication = z.infer<typeof GithubApplicationSchema>

export const DetailGithubApplicationResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: GithubApplicationSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type DetailGithubApplicationResponse = z.infer<typeof DetailGithubApplicationResponseSchema>

export const MetaComponentSchema = z
  .object({
    resourceType: z.string().meta({ description: 'The resource type of the metadata' }),
    location: z.string().meta({ description: 'The location of the resource' }),
    created: z
      .string()
      .meta({ description: 'The date and time the resource was created' })
      .exactOptional(),
    lastModified: z
      .string()
      .meta({ description: 'The date and time the resource was last modified' })
      .exactOptional(),
  })
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type MetaComponent = z.infer<typeof MetaComponentSchema>

export const GroupSCIMSchema = z.object({
  id: z.string().meta({ description: 'The ID of the group' }),
  externalId: z.string().meta({ description: 'The external ID of the group' }).exactOptional(),
  displayName: z.string().meta({ description: 'The display name of the group' }),
  members: z
    .array(GroupMemberComponentSchema)
    .meta({ description: 'The members of the group' })
    .exactOptional(),
  meta: MetaComponentSchema.meta({ description: 'The metadata of the group' }),
  schemas: z
    .array(z.any())
    .default(['urn:ietf:params:scim:schemas:core:2.0:Group'])
    .exactOptional(),
})

export type GroupSCIM = z.infer<typeof GroupSCIMSchema>

export const DetailGroupSCIMResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: GroupSCIMSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type DetailGroupSCIMResponse = z.infer<typeof DetailGroupSCIMResponseSchema>

export const LineageIntegrationSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: "The integration's ID" }),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The account the integration is associated with' }),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The project the integration is associated with' }),
  name: z.string().meta({ description: 'The name of the integration' }),
})

export type LineageIntegration = z.infer<typeof LineageIntegrationSchema>

export const DetailLineageIntegrationResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: LineageIntegrationSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type DetailLineageIntegrationResponse = z.infer<
  typeof DetailLineageIntegrationResponseSchema
>

export const SCIMConfigSchema = z.object({
  enabled: z.boolean(),
  manual_updates_allowed: z.boolean(),
  scim_controlled_license_type: z.boolean(),
})

export type SCIMConfig = z.infer<typeof SCIMConfigSchema>

export const DetailSCIMConfigResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: SCIMConfigSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type DetailSCIMConfigResponse = z.infer<typeof DetailSCIMConfigResponseSchema>

export const SCIMListSchema = z.object({
  schemas: z
    .array(z.string())
    .default(['urn:ietf:params:scim:api:messages:2.0:ListResponse'])
    .meta({ description: 'The SCIM schema of the response' })
    .exactOptional(),
  totalResults: z.int().meta({ description: 'The total number of results' }),
  startIndex: z.int().meta({ description: 'The start index of the results' }),
  itemsPerPage: z.int().meta({ description: 'The number of results per page' }),
  Resources: z.array(z.any()).meta({ description: 'The list of resources' }),
})

export type SCIMList = z.infer<typeof SCIMListSchema>

export const DetailSCIMListResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: SCIMListSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type DetailSCIMListResponse = z.infer<typeof DetailSCIMListResponseSchema>

export const SCIMSchemaExtensionSchema = z.object({
  schema: z
    .string()
    .meta({ description: 'The URI of an extension schema supported by the resource type' }),
  required: z
    .boolean()
    .meta({ description: 'Whether the extension schema is required for the resource type' }),
})

export type SCIMSchemaExtension = z.infer<typeof SCIMSchemaExtensionSchema>

export const SCIMResourceTypeSchema = z.object({
  schemas: z
    .array(z.string())
    .default(['urn:ietf:params:scim:schemas:core:2.0:ResourceType'])
    .meta({ description: 'The SCIM schema of the resource type' })
    .exactOptional(),
  id: z.string().meta({ description: 'The ID of the resource type' }),
  name: z.string().meta({ description: 'The name of the resource type' }),
  endpoint: z.string().meta({ description: 'The endpoint to access the resource type' }),
  description: z.string().meta({ description: 'The description of the resource type' }),
  schema: z.string().meta({ description: 'The schema of the resource type' }),
  schemaExtensions: z
    .array(SCIMSchemaExtensionSchema)
    .meta({ description: 'The extension schemas supported by the resource type' })
    .exactOptional(),
  meta: MetaComponentSchema.meta({ description: 'The metadata of the resource type' }),
})

export type SCIMResourceType = z.infer<typeof SCIMResourceTypeSchema>

export const DetailSCIMResourceTypeResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: SCIMResourceTypeSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type DetailSCIMResourceTypeResponse = z.infer<typeof DetailSCIMResourceTypeResponseSchema>

export const SCIMTokenSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  name: z.string(),
  created_at: z.iso.datetime({ offset: true }),
  last_used: z.iso.datetime({ offset: true }).exactOptional(),
})

export type SCIMToken = z.infer<typeof SCIMTokenSchema>

export const DetailSCIMTokenResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: SCIMTokenSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type DetailSCIMTokenResponse = z.infer<typeof DetailSCIMTokenResponseSchema>

export const ServiceTokenSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The account the service token is associated with' }),
  uid: z.string().meta({ description: 'The unique identifier for the service token' }),
  name: z.string().meta({ description: 'The name of the service token' }),
  state: z
    .int()
    .meta({
      description:
        'The liveness state of the service token. A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    }),
  permission_grants: z
    .array(ServiceTokenPermissionGrantSchema)
    .meta({ description: 'The permissions to be assigned to the service token' })
    .exactOptional(),
  last_used: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The time the service token was last used' })
    .exactOptional(),
  expires_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'When the token stops authenticating. Null means it never expires.' })
    .exactOptional(),
  semantic_layer_credentials: z
    .array(z.object({}))
    .meta({ description: 'The semantic layer credentials associated with the service token' })
    .exactOptional(),
  metadata_only: z
    .boolean()
    .default(false)
    .meta({ description: 'Deprecated. Use the metadata_only permission set instead.' })
    .exactOptional(),
  webhooks_only: z.boolean().default(false).exactOptional(),
  service_principal_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The service principal the token acts as, if any.' })
    .exactOptional(),
  is_expired: z.boolean().default(false).exactOptional(),
})

export type ServiceToken = z.infer<typeof ServiceTokenSchema>

export const DetailServiceTokenResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: ServiceTokenSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type DetailServiceTokenResponse = z.infer<typeof DetailServiceTokenResponseSchema>

export const UserGroupComponentSchema = z.object({
  id: z.string().meta({ description: 'The ID of the group' }),
  externalId: z.string().meta({ description: 'The external ID of the group' }).exactOptional(),
  displayName: z.string().meta({ description: 'The display name of the group' }),
  members: z
    .array(GroupMemberComponentSchema)
    .meta({ description: 'The members of the group' })
    .exactOptional(),
  meta: MetaComponentSchema.meta({ description: 'The metadata of the group' }),
  schemas: z
    .array(z.any())
    .default(['urn:ietf:params:scim:schemas:core:2.0:Group'])
    .exactOptional(),
  value: z.string().meta({ description: 'The ID of the group' }),
  display: z.string().meta({ description: 'The display name of the group' }),
})

export type UserGroupComponent = z.infer<typeof UserGroupComponentSchema>

export const UserSCIMSchema = z.object({
  id: z.string().meta({ description: 'The unique identifier for the user' }),
  externalId: z
    .string()
    .meta({ description: "The external ID of the user (user's scim id)", examples: ['12uhdfs0'] })
    .exactOptional(),
  userName: z
    .string()
    .meta({ description: 'The username for the user which is their email address' }),
  active: z.boolean().meta({ description: 'Whether the user is active' }),
  schemas: z
    .array(z.string())
    .default([
      'urn:ietf:params:scim:schemas:core:2.0:User',
      'urn:ietf:params:scim:schemas:extension:dbtLabs:2.0:User',
    ])
    .meta({ description: 'The schemas supported by the SCIM provider' })
    .exactOptional(),
  name: UserNameComponentSchema.meta({
    description: "The user's name components",
    examples: [{ givenName: 'John', familyName: 'Smith' }],
  }),
  emails: z
    .array(UserEmailComponentSchema)
    .meta({
      description: "The user's email addresses",
      examples: [[{ value: 'john.smith@example.com', primary: 'True' }]],
    }),
  groups: z
    .array(UserGroupComponentSchema)
    .meta({
      description: 'The groups the user belongs to',
      examples: [[{ value: '1234', externalId: 'group-1234', display: 'Example Group' }]],
    })
    .exactOptional(),
  meta: MetaComponentSchema.meta({
    description: 'The metadata for the user',
    examples: [
      {
        resourceType: 'User',
        created: '2024-01-01T00:00:00+00:00',
        lastModified: '2024-01-01T00:00:00+00:00',
        location: '/scim/v2/Users/1111',
      },
    ],
  }),
  'urn:ietf:params:scim:schemas:extension:dbtLabs:2.0:User': CustomAttributesComponentSchema.meta({
    description: 'Custom attributes for the user. This is where licenseType will be stored',
    examples: [{ licenseType: 'developer' }],
  }).exactOptional(),
})

export type UserSCIM = z.infer<typeof UserSCIMSchema>

export const DetailUserSCIMResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: UserSCIMSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type DetailUserSCIMResponse = z.infer<typeof DetailUserSCIMResponseSchema>

export const ViewEnumSchema = z.enum(['all', 'enabled'])

export type ViewEnum = z.infer<typeof ViewEnumSchema>

export const DisableEnvironmentOverridesBodyRequestSchema = z
  .xor([
    z.any().refine((val) => !z.union([z.any(), z.any(), z.any(), z.any()]).safeParse(val).success),
    z.any(),
  ])
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type DisableEnvironmentOverridesBodyRequest = z.infer<
  typeof DisableEnvironmentOverridesBodyRequestSchema
>

export const TargetDbtVersionEnumSchema = z.literal('latest')

export type TargetDbtVersionEnum = z.infer<typeof TargetDbtVersionEnumSchema>

export const EnableEnvironmentOverridesBodyRequestSchema = z
  .xor([
    z.any().refine((val) => !z.union([z.any(), z.any(), z.any(), z.any()]).safeParse(val).success),
    z.any(),
  ])
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type EnableEnvironmentOverridesBodyRequest = z.infer<
  typeof EnableEnvironmentOverridesBodyRequestSchema
>

export const EnableIPRestrictionsBodyRequestSchema = z
  .strictObject({
    enabled: z.boolean(),
    account_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Read-only, ignored.' })
      .exactOptional(),
    state: z.int().meta({ description: 'Read-only, ignored.' }).exactOptional(),
  })
  .meta({ description: 'Turns IP restrictions on or off for the account.' })

export type EnableIPRestrictionsBodyRequest = z.infer<typeof EnableIPRestrictionsBodyRequestSchema>

export const EncryptedJSONValueSchema = z.object({
  _ciphertext: z.string().default('NOT_SET').exactOptional(),
})

export type EncryptedJSONValue = z.infer<typeof EncryptedJSONValueSchema>

export const EntraExtraDataSchema = z.object({ application_id_uri: z.string() })

export type EntraExtraData = z.infer<typeof EntraExtraDataSchema>

export const EntraExtraDataRequestSchema = z.object({ application_id_uri: z.string().min(1) })

export type EntraExtraDataRequest = z.infer<typeof EntraExtraDataRequestSchema>

export const EnvVarValueSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    value: z.string().exactOptional(),
  })
  .meta({
    description: 'A single environment variable override: its database ID and display value.',
  })

export type EnvVarValue = z.infer<typeof EnvVarValueSchema>

export const EnvVarEnvironmentDataSchema = z.object({
  environments: z
    .array(z.string())
    .meta({
      description: "Ordered list of environment names (includes 'project' as the first entry).",
    }),
  variables: z
    .record(z.string(), z.record(z.string(), EnvVarValueSchema))
    .meta({
      description:
        "Dict keyed by variable name. Each value is a dict keyed by environment name (or 'project') mapping to {id, value} pairs.",
    }),
})

export type EnvVarEnvironmentData = z.infer<typeof EnvVarEnvironmentDataSchema>

export const EnvVarEnvironmentResponseSchema = z
  .object({
    status: StatusSchema.exactOptional(),
    data: EnvVarEnvironmentDataSchema,
    extra: z.object({}).exactOptional(),
    error_code: z.int().exactOptional(),
  })
  .meta({ description: 'Response envelope for the environment/ environment-variable endpoint.' })

export type EnvVarEnvironmentResponse = z.infer<typeof EnvVarEnvironmentResponseSchema>

export const EnvVarJobScopeMapSchema = z
  .object({
    project: EnvVarValueSchema.exactOptional(),
    environment: EnvVarValueSchema.exactOptional(),
    job: EnvVarValueSchema.exactOptional(),
  })
  .meta({
    description:
      'Overrides for a single variable on the job/ endpoint.\n\nEach scope is optional because a variable may only be set at some levels.',
  })

export type EnvVarJobScopeMap = z.infer<typeof EnvVarJobScopeMapSchema>

export const EnvVarJobResponseSchema = z
  .object({
    status: StatusSchema.exactOptional(),
    data: z.record(z.string(), EnvVarJobScopeMapSchema),
    extra: z.object({}).exactOptional(),
    error_code: z.int().exactOptional(),
  })
  .meta({
    description:
      'Response envelope for the job/ environment-variable endpoint.\n\n``data`` is a dict keyed by variable name, where each value is a dict keyed by\nscope (``project``, ``environment``, ``job``) mapping to ``{id, value}`` pairs.',
  })

export type EnvVarJobResponse = z.infer<typeof EnvVarJobResponseSchema>

export const EnvVarUserScopeMapSchema = z
  .object({
    project: EnvVarValueSchema.exactOptional(),
    environment: EnvVarValueSchema.exactOptional(),
    user: EnvVarValueSchema.exactOptional(),
  })
  .meta({
    description:
      'Overrides for a single variable on the user/ endpoint.\n\nEach scope is optional because a variable may only be set at some levels.',
  })

export type EnvVarUserScopeMap = z.infer<typeof EnvVarUserScopeMapSchema>

export const EnvVarUserResponseSchema = z
  .object({
    status: StatusSchema.exactOptional(),
    data: z.record(z.string(), EnvVarUserScopeMapSchema),
    extra: z.object({}).exactOptional(),
    error_code: z.int().exactOptional(),
  })
  .meta({
    description:
      'Response envelope for the user/ environment-variable endpoint.\n\n``data`` is a dict keyed by variable name, where each value is a dict keyed by\nscope (``project``, ``environment``, ``user``) mapping to ``{id, value}`` pairs.',
  })

export type EnvVarUserResponse = z.infer<typeof EnvVarUserResponseSchema>

export const EnvironmentOverrideResultResourceSchema = z.object({
  migration_target: z
    .string()
    .nullable()
    .meta({ description: 'Current override target; null when disabled.' })
    .exactOptional(),
  migration_enabled: z.boolean().meta({ description: 'Whether an override target is set.' }),
  migration_change_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({
      description:
        'ID of the current upgrade or revert. Trial results only count runs attributed to this change. Null when the environment has never been upgraded.',
    })
    .exactOptional(),
  migration_changed_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'When the current change was made; null when the environment has never been upgraded.',
    })
    .exactOptional(),
  environment_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  changed: z.boolean(),
})

export type EnvironmentOverrideResultResource = z.infer<
  typeof EnvironmentOverrideResultResourceSchema
>

export const EnvironmentOverridesResourceSchema = z.object({
  results: z.array(EnvironmentOverrideResultResourceSchema),
  changed_environment_count: z.int(),
})

export type EnvironmentOverridesResource = z.infer<typeof EnvironmentOverridesResourceSchema>

export const EnvironmentOverridesResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: z.union([EnvironmentOverridesResourceSchema, AllEnvironmentOverridesResourceSchema]),
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type EnvironmentOverridesResponse = z.infer<typeof EnvironmentOverridesResponseSchema>

export const Type24eEnumSchema = z
  .union([z.literal(0), z.literal(1)])
  .meta({ description: '* `0` - DEFAULT\n* `1` - HYBRID' })

export type Type24eEnum = z.infer<typeof Type24eEnumSchema>

export const ProjectSchema = z.object({
  name: z.string().meta({ description: 'The name of the project' }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The account the project is associated with' }),
  description: z.string().meta({ description: 'The description of the project' }).exactOptional(),
  connection_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The active connection' })
    .exactOptional(),
  repository_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The active repository' })
    .exactOptional(),
  semantic_layer_config_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The active semantic layer configuration' })
    .exactOptional(),
  state: z
    .int()
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
  dbt_project_subdirectory: z
    .string()
    .meta({ description: 'The path in the associated repository where a dbt project can be found' })
    .exactOptional(),
  docs_job_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The job used for docs generation' })
    .exactOptional(),
  freshness_job_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The job used for source freshness generation' })
    .exactOptional(),
  type: Type24eEnumSchema.meta({
    description: 'The type of the project\n\n* `0` - DEFAULT\n* `1` - HYBRID',
  }),
})

export type Project = z.infer<typeof ProjectSchema>

export const EnvironmentV3ResponseSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ readOnly: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The account the environment is associated with' })
    .exactOptional(),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The project the environment is associated with' })
    .exactOptional(),
  credentials_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The id of the associated credentials. Null for development environments. Must be included when updating a deployment environment or the value will be reset to null.',
    })
    .exactOptional(),
  connection_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The id of the associated connection. Must be included when updating an environment or the value will be reset to null.',
    })
    .exactOptional(),
  extended_attributes_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  name: z
    .string()
    .default('New Environment')
    .meta({ description: 'The name of the environment' })
    .exactOptional(),
  dbt_version: z
    .string()
    .default('latest')
    .meta({ description: 'The default dbt Version to use for this environment' })
    .exactOptional(),
  raw_dbt_version: z.string().meta({ readOnly: true }),
  type: Type76eEnumSchema.default('deployment').exactOptional(),
  use_custom_branch: z.boolean().default(false).exactOptional(),
  custom_branch: z.string().exactOptional(),
  supports_docs: z.boolean().default(false).exactOptional(),
  deployment_type: DeploymentTypeEnumSchema.exactOptional(),
  is_deferrable: z.boolean().meta({ readOnly: true }),
  enable_model_query_history: z.boolean().default(false).exactOptional(),
  enable_dbt_state: z.boolean().default(false).exactOptional(),
  enable_dbt_state_model_lock: z.boolean().default(true).exactOptional(),
  state: z
    .int()
    .default(1)
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    })
    .exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  project: ProjectSchema.meta({ readOnly: true }),
  primary_profile_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The id of the primary profile for this environment' })
    .exactOptional(),
  credentials: PostgresCredentialsSchema.meta({ readOnly: true }),
  fusion_readiness: z.any().meta({ readOnly: true }),
})

export type EnvironmentV3Response = z.infer<typeof EnvironmentV3ResponseSchema>

export const EnvironmentV3EnvelopedSchema = z.object({
  data: EnvironmentV3ResponseSchema,
  status: ResponseStatusSchema,
})

export type EnvironmentV3Enveloped = z.infer<typeof EnvironmentV3EnvelopedSchema>

export const EnvironmentV3ListEnvelopedSchema = z.object({
  data: z.array(EnvironmentV3ResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type EnvironmentV3ListEnveloped = z.infer<typeof EnvironmentV3ListEnvelopedSchema>

export const EnvironmentV3RequestSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The account the environment is associated with' }),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The project the environment is associated with' }),
  credentials_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The id of the associated credentials. Null for development environments. Must be included when updating a deployment environment or the value will be reset to null.',
    })
    .exactOptional(),
  connection_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The id of the associated connection. Must be included when updating an environment or the value will be reset to null.',
    })
    .exactOptional(),
  extended_attributes_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  name: z.string().min(1).meta({ description: 'The name of the environment' }),
  dbt_version: z
    .string()
    .min(1)
    .meta({ description: 'The default dbt Version to use for this environment' }),
  type: Type76eEnumSchema,
  use_custom_branch: z.boolean(),
  custom_branch: z.string().min(1).exactOptional(),
  supports_docs: z.boolean(),
  deployment_type: DeploymentTypeEnumSchema.exactOptional(),
  enable_model_query_history: z.boolean().default(false).exactOptional(),
  enable_dbt_state: z.boolean().default(false).exactOptional(),
  enable_dbt_state_model_lock: z.boolean(),
  state: z
    .int()
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
  primary_profile_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The id of the primary profile for this environment' })
    .exactOptional(),
})

export type EnvironmentV3Request = z.infer<typeof EnvironmentV3RequestSchema>

export const EventSchema = z.object({
  id: z.string(),
  subscription_id: z.string(),
  account_identifier: z.string(),
  job_id: z.string(),
  trigger_event_type: z.string(),
  payload: z.string(),
  http_status_code: z.string(),
  account_id: z.string(),
})

export type Event = z.infer<typeof EventSchema>

export const EventResponseEnvelopeSchema = z.object({
  data: EventSchema,
  status: WebhookResponseStatusSchema,
})

export type EventResponseEnvelope = z.infer<typeof EventResponseEnvelopeSchema>

export const ExtendedAttributesSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the extended attributes record' }),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the parent account' }),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the parent project' }),
  extended_attributes: z
    .object({})
    .meta({ description: 'The key-value pairs stored as extended attributes' }),
  state: z
    .int()
    .default(1)
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    })
    .exactOptional(),
})

export type ExtendedAttributes = z.infer<typeof ExtendedAttributesSchema>

export const ExtendedAttributesCreateBodyRequestSchema = z
  .object({
    extended_attributes: z
      .object({})
      .meta({
        description:
          'The key-value pairs to be stored as extended attributes. dbt guarantees to support extended attributes up to 4096 bytes in serialized JSON form.',
      }),
  })
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type ExtendedAttributesCreateBodyRequest = z.infer<
  typeof ExtendedAttributesCreateBodyRequestSchema
>

export const ExtendedAttributesResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: ExtendedAttributesSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type ExtendedAttributesResponse = z.infer<typeof ExtendedAttributesResponseSchema>

export const ExtendedAttributesUpdateBodyRequestSchema = z
  .object({
    extended_attributes: z
      .object({})
      .meta({
        description:
          'The key-value pairs to be stored as extended attributes. dbt guarantees to support extended attributes up to 4096 bytes in serialized JSON form.',
      }),
    state: z.int().exactOptional(),
  })
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type ExtendedAttributesUpdateBodyRequest = z.infer<
  typeof ExtendedAttributesUpdateBodyRequestSchema
>

export const FiltersSchema = z.object({ offset: z.int(), limit: z.int() })

export type Filters = z.infer<typeof FiltersSchema>

export const GetLineageIntegrationWatchSelectionResponseSchema = z.object({
  added: z.int().meta({ description: 'Number of collections additionally being watched' }),
  removed: z.int().meta({ description: 'Number of collections no longer being watched' }),
})

export type GetLineageIntegrationWatchSelectionResponse = z.infer<
  typeof GetLineageIntegrationWatchSelectionResponseSchema
>

export const ReceiptSchema = z.object({
  id: z.string(),
  event_id: z.string(),
  subscription_id: z.string(),
  dispatched_at: z.string(),
  http_status_code: z.string(),
  error_info: z.string(),
  request_body: z.string(),
  request_headers: z.string(),
  response_body: z.string(),
})

export type Receipt = z.infer<typeof ReceiptSchema>

export const GetWebhooksReceiptResponseEnvelopeSchema = z.object({
  data: ReceiptSchema,
  status: WebhookResponseStatusSchema,
})

export type GetWebhooksReceiptResponseEnvelope = z.infer<
  typeof GetWebhooksReceiptResponseEnvelopeSchema
>

export const GitCloneStrategyEnumSchema = z
  .enum(['azure_active_directory_app', 'deploy_key', 'deploy_token', 'github_app', 'git_token'])
  .meta({
    description:
      '* `azure_active_directory_app` - azure_active_directory_app\n* `deploy_key` - deploy_key\n* `deploy_token` - deploy_token\n* `github_app` - github_app\n* `git_token` - git_token',
  })

export type GitCloneStrategyEnum = z.infer<typeof GitCloneStrategyEnumSchema>

export const GroupPermissionSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  group_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  all_projects: z.boolean(),
  permission_set: PermissionSetEnumSchema,
  permission_level: z.int().exactOptional(),
  state: z
    .int()
    .default(1)
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    })
    .exactOptional(),
  writable_environment_categories: z
    .array(z.string())
    .meta({
      description:
        'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
    }),
})

export type GroupPermission = z.infer<typeof GroupPermissionSchema>

export const GroupResponseSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ readOnly: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  name: z.string().exactOptional(),
  state: z
    .int()
    .default(1)
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    })
    .exactOptional(),
  assign_by_default: z.boolean().default(false).exactOptional(),
  sso_mapping_groups: z.array(z.string()).exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  group_permissions: z.array(GroupPermissionSchema).default([]).meta({ readOnly: true }),
  member_count: z.int().meta({ readOnly: true }),
  scim_managed: z.boolean().meta({ readOnly: true }),
})

export type GroupResponse = z.infer<typeof GroupResponseSchema>

export const GroupEnvelopedSchema = z.object({
  data: GroupResponseSchema,
  status: ResponseStatusSchema,
})

export type GroupEnveloped = z.infer<typeof GroupEnvelopedSchema>

export const GroupListEnvelopedSchema = z.object({
  data: z.array(GroupResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type GroupListEnveloped = z.infer<typeof GroupListEnvelopedSchema>

export const GroupPermissionResponseSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ readOnly: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  group_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  all_projects: z.boolean().exactOptional(),
  permission_set: PermissionSetEnumSchema.exactOptional(),
  permission_level: z.int().exactOptional(),
  state: z
    .int()
    .default(1)
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    })
    .exactOptional(),
  writable_environment_categories: z
    .array(z.string())
    .default([])
    .meta({
      description:
        'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
    })
    .exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
})

export type GroupPermissionResponse = z.infer<typeof GroupPermissionResponseSchema>

export const GroupPermissionListEnvelopedSchema = z.object({
  data: z.array(GroupPermissionResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type GroupPermissionListEnveloped = z.infer<typeof GroupPermissionListEnvelopedSchema>

export const GroupPermissionRequestSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  group_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  all_projects: z.boolean(),
  permission_set: PermissionSetEnumSchema,
  permission_level: z.int().exactOptional(),
  state: z
    .int()
    .default(1)
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    })
    .exactOptional(),
  writable_environment_categories: z
    .array(z.string().min(1))
    .meta({
      description:
        'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
    }),
})

export type GroupPermissionRequest = z.infer<typeof GroupPermissionRequestSchema>

export const GroupPermissionListRequestSchema = z.object({
  '': z.array(GroupPermissionRequestSchema),
})

export type GroupPermissionListRequest = z.infer<typeof GroupPermissionListRequestSchema>

export const GroupRequestSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  name: z.string().min(1),
  state: z
    .int()
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
  assign_by_default: z.boolean(),
  sso_mapping_groups: z.array(z.string().min(1)).exactOptional(),
})

export type GroupRequest = z.infer<typeof GroupRequestSchema>

export const HumanReadableDateStrategyTypeEnumSchema = z
  .enum(['every_day', 'days_of_week', 'custom_cron', 'interval_cron'])
  .meta({
    description:
      '* `every_day` - every_day\n* `days_of_week` - days_of_week\n* `custom_cron` - custom_cron\n* `interval_cron` - interval_cron',
  })

export type HumanReadableDateStrategyTypeEnum = z.infer<
  typeof HumanReadableDateStrategyTypeEnumSchema
>

export const HumanReadableTimeStrategTypeEnumSchema = z
  .enum(['every_hour', 'at_exact_hours'])
  .meta({ description: '* `every_hour` - every_hour\n* `at_exact_hours` - at_exact_hours' })

export type HumanReadableTimeStrategTypeEnum = z.infer<
  typeof HumanReadableTimeStrategTypeEnumSchema
>

export const IPRestrictionCidrSchema = z.object({
  state: z
    .int()
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
  ip_restriction_rule_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  enabled: z.boolean(),
  cidr: z.string(),
  cidr_ipv6: z.string().exactOptional(),
})

export type IPRestrictionCidr = z.infer<typeof IPRestrictionCidrSchema>

export const IPRestrictionRuleSchema = z.object({
  name: z.string(),
  type: z.int(),
  state: z
    .int()
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
  ip_restriction_rule_set_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  rule_set_enabled: z.boolean(),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  cidrs: z.array(IPRestrictionCidrSchema).exactOptional(),
  created_by_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  created_by_service_token_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  description: z.string().exactOptional(),
})

export type IPRestrictionRule = z.infer<typeof IPRestrictionRuleSchema>

export const IPRestrictionRuleResponseSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ readOnly: true }),
  name: z.string().exactOptional(),
  type: z.int().exactOptional(),
  state: z
    .int()
    .default(1)
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    })
    .exactOptional(),
  ip_restriction_rule_set_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  rule_set_enabled: z.boolean().exactOptional(),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  cidrs: z.array(IPRestrictionCidrSchema).exactOptional(),
  created_by_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  created_by_service_token_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  enabled_for_service_tokens: z.boolean().meta({ readOnly: true }),
  description: z.string().exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
})

export type IPRestrictionRuleResponse = z.infer<typeof IPRestrictionRuleResponseSchema>

export const IPRestrictionRuleEnvelopedSchema = z.object({
  data: IPRestrictionRuleResponseSchema,
  status: ResponseStatusSchema,
})

export type IPRestrictionRuleEnveloped = z.infer<typeof IPRestrictionRuleEnvelopedSchema>

export const IPRestrictionRuleListEnvelopedSchema = z.object({
  data: z.array(IPRestrictionRuleResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type IPRestrictionRuleListEnveloped = z.infer<typeof IPRestrictionRuleListEnvelopedSchema>

export const IPRestrictionRuleSetResponseSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ readOnly: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  enabled: z.boolean().exactOptional(),
  state: z
    .int()
    .default(1)
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    })
    .exactOptional(),
  enabled_for_service_tokens: z.boolean().meta({ readOnly: true }),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
})

export type IPRestrictionRuleSetResponse = z.infer<typeof IPRestrictionRuleSetResponseSchema>

export const IPRestrictionRuleSetEnvelopedSchema = z.object({
  data: IPRestrictionRuleSetResponseSchema,
  status: ResponseStatusSchema,
})

export type IPRestrictionRuleSetEnveloped = z.infer<typeof IPRestrictionRuleSetEnvelopedSchema>

export const IPRestrictionSetValidateSchema = z.object({ is_valid_for_admin: z.boolean() })

export type IPRestrictionSetValidate = z.infer<typeof IPRestrictionSetValidateSchema>

export const TargetCapabilityResourceSchema = z.object({
  target: z
    .string()
    .meta({ description: 'Supported migration target. Currently only latest is offered.' }),
  display_name: z.string(),
  can_enable: z.boolean(),
  blocked_reason: z
    .string()
    .nullable()
    .meta({
      description: 'Why enabling is blocked: insufficient_permissions or no_legacy_workloads.',
    })
    .exactOptional(),
})

export type TargetCapabilityResource = z.infer<typeof TargetCapabilityResourceSchema>

export const UnavailableReasonEnumSchema = z.enum(['runs_read_denied', 'no_change'])

export type UnavailableReasonEnum = z.infer<typeof UnavailableReasonEnumSchema>

export const NullEnumSchema = z.literal(null)

export type NullEnum = z.infer<typeof NullEnumSchema>

export const MigrationRunCountsResourceSchema = z
  .object({
    succeeded: z.int(),
    failed: z.int(),
    queued: z.int(),
    starting: z.int(),
    running: z.int(),
    cancelled: z.int(),
    unknown: z.int(),
    no_qualifying_run: z.int(),
  })
  .nullable()

export type MigrationRunCountsResource = z.infer<typeof MigrationRunCountsResourceSchema>

export const MigrationRunSummaryResourceSchema = z
  .object({
    cohort: CohortEnumSchema,
    job_count: z.int(),
    change_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({
        description: 'Migration change whose attributed runs are counted; null when there is none.',
      })
      .exactOptional(),
    window_started_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'When that change was made. Display only: runs are selected by change, not by time.',
      })
      .exactOptional(),
    availability: AvailabilityEnumSchema,
    unavailable_reason: z
      .xor([UnavailableReasonEnumSchema, NullEnumSchema])
      .nullable()
      .meta({ description: 'no_change when the environment has never been upgraded.' })
      .exactOptional(),
    counts: MigrationRunCountsResourceSchema.nullable().exactOptional(),
  })
  .nullable()

export type MigrationRunSummaryResource = z.infer<typeof MigrationRunSummaryResourceSchema>

export const InventoryEnvironmentSchema = z.object({
  migration_target: z
    .string()
    .nullable()
    .meta({ description: 'Current override target; null when disabled.' })
    .exactOptional(),
  migration_enabled: z.boolean().meta({ description: 'Whether an override target is set.' }),
  migration_change_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({
      description:
        'ID of the current upgrade or revert. Trial results only count runs attributed to this change. Null when the environment has never been upgraded.',
    })
    .exactOptional(),
  migration_changed_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'When the current change was made; null when the environment has never been upgraded.',
    })
    .exactOptional(),
  environment_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  environment_name: z.string(),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  project_name: z.string(),
  environment_type: z.string(),
  deployment_type: z.string().exactOptional(),
  configured_dbt_version: z.string().exactOptional(),
  baseline_dbt_version: z
    .string()
    .meta({ description: 'Resolved version before applying the migration override.' }),
  effective_dbt_version: z
    .string()
    .meta({ description: 'Resolved version after applying a supported migration override.' }),
  is_legacy: z.boolean(),
  job_count: z.int(),
  legacy_job_count: z.int(),
  effective_legacy_job_count: z.int(),
  overridden_job_count: z.int(),
  can_enable: z
    .boolean()
    .meta({ description: 'Whether this actor may enable or replace the override.' }),
  can_disable: z.boolean().meta({ description: 'Whether this actor may disable the override.' }),
  enable_blocked_reason: z
    .string()
    .nullable()
    .meta({
      description:
        'insufficient_permissions or no_legacy_workloads; null when enabling is allowed.',
    })
    .exactOptional(),
  disable_blocked_reason: z
    .string()
    .nullable()
    .meta({
      description: 'insufficient_permissions when the actor cannot disable; null otherwise.',
    })
    .exactOptional(),
  can_read_runs: z
    .boolean()
    .default(false)
    .meta({ description: 'Omitted when include_run_summary is false.' })
    .exactOptional(),
  last_run_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'Creation time of the most recent readable run across all current inventory jobs. Omitted when include_run_summary is false.',
    })
    .exactOptional(),
  resolved_execution_version: z
    .string()
    .nullable()
    .meta({ description: 'Execution version; currently always equal to effective_dbt_version.' })
    .exactOptional(),
  execution_blocked_reason: z
    .string()
    .nullable()
    .meta({ description: 'Currently always null.' })
    .exactOptional(),
  target_capabilities: z.array(TargetCapabilityResourceSchema),
  migration_run_summary: MigrationRunSummaryResourceSchema.nullable().meta({
    description:
      "Outcomes of each baseline legacy job's newest run attributed to the current migration change; null unless include_run_summary is true.",
  }),
})

export type InventoryEnvironment = z.infer<typeof InventoryEnvironmentSchema>

export const OverrideActionCountsResourceSchema = z.object({
  eligible_environment_count: z.int(),
  legacy_job_count: z.int(),
  excluded_environment_count: z.int(),
})

export type OverrideActionCountsResource = z.infer<typeof OverrideActionCountsResourceSchema>

export const OverrideActionPreviewsResourceSchema = z
  .object({
    enable_latest: OverrideActionCountsResourceSchema,
    disable: OverrideActionCountsResourceSchema,
  })
  .nullable()

export type OverrideActionPreviewsResource = z.infer<typeof OverrideActionPreviewsResourceSchema>

export const InventorySummaryResourceSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  compliance: ComplianceSummaryResourceSchema,
  environment_count: z
    .int()
    .meta({ description: 'Environment count in the selected worklist, before pagination.' }),
  supported_targets: z
    .array(z.string())
    .meta({ description: 'Targets offered for new overrides; currently only latest.' }),
  actions: OverrideActionPreviewsResourceSchema.nullable()
    .meta({ description: 'Action preview when include_action_counts=true; null otherwise.' })
    .exactOptional(),
})

export type InventorySummaryResource = z.infer<typeof InventorySummaryResourceSchema>

export const InventoryEnvironmentExtraDataSchema = z.object({
  filters: V3RequestParamsSchema.exactOptional(),
  order_by: z.union([z.string(), z.array(z.string())]).exactOptional(),
  pagination: V3ResponsePaginationSchema,
  migration_summary: InventorySummaryResourceSchema.nullable()
    .meta({ description: 'Scoped inventory summary when include_summary=true; null otherwise.' })
    .exactOptional(),
})

export type InventoryEnvironmentExtraData = z.infer<typeof InventoryEnvironmentExtraDataSchema>

export const InventoryEnvironmentResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: z.array(InventoryEnvironmentSchema),
  extra: InventoryEnvironmentExtraDataSchema,
  error_code: z.int().exactOptional(),
})

export type InventoryEnvironmentResponse = z.infer<typeof InventoryEnvironmentResponseSchema>

export const VersionGroupEnumSchema = z.enum(['compliant', 'legacy'])

export type VersionGroupEnum = z.infer<typeof VersionGroupEnumSchema>

export const LatestJobRunResourceSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    status: z.int(),
    status_humanized: z.string(),
    status_message: z.string().nullable(),
  })
  .nullable()

export type LatestJobRunResource = z.infer<typeof LatestJobRunResourceSchema>

export const LastJobRunResourceSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    status: z.int(),
    status_humanized: z.string(),
    status_message: z.string().nullable(),
    created_at: z.iso.datetime({ offset: true }),
    dbt_version: z
      .string()
      .nullable()
      .meta({
        description:
          'Version saved on this run; null when execution has not started or the version is unknown.',
      }),
  })
  .nullable()

export type LastJobRunResource = z.infer<typeof LastJobRunResourceSchema>

export const InventoryJobResourceSchema = z.object({
  migration_target: z.string().nullable(),
  migration_enabled: z.boolean().meta({ description: 'Whether an override target is set.' }),
  migration_change_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable(),
  migration_changed_at: z.iso.datetime({ offset: true }).nullable(),
  job_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  job_name: z.string(),
  environment_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  configured_dbt_version: z.string().nullable(),
  baseline_dbt_version: z.string(),
  effective_dbt_version: z.string(),
  version_source: z.string(),
  is_legacy: z.boolean(),
  is_effectively_legacy: z.boolean(),
  is_overridden: z.boolean(),
  is_deactivated: z.boolean(),
  version_group: VersionGroupEnumSchema,
  can_read_runs: z.boolean(),
  latest_run: LatestJobRunResourceSchema.nullable().meta({
    description: 'Newest run attributed to the current migration change; null when there is none.',
  }),
  last_run: LastJobRunResourceSchema.nullable().meta({
    description:
      'Most recently finished run of any kind, including explicit-version runs and runs before the trial.',
  }),
  resolved_execution_version: z.string().nullable(),
  execution_blocked_reason: z.string().nullable(),
})

export type InventoryJobResource = z.infer<typeof InventoryJobResourceSchema>

export const InventoryJobPaginationResourceSchema = z.object({
  count: z.int(),
  total_count: z.int(),
  limit: z.int(),
  offset: z.int(),
})

export type InventoryJobPaginationResource = z.infer<typeof InventoryJobPaginationResourceSchema>

export const InventoryJobGroupPageResourceSchema = z.object({
  jobs: z.array(InventoryJobResourceSchema),
  pagination: InventoryJobPaginationResourceSchema,
})

export type InventoryJobGroupPageResource = z.infer<typeof InventoryJobGroupPageResourceSchema>

export const InventoryJobGroupsSchema = z.object({
  environment_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  compliant: InventoryJobGroupPageResourceSchema,
  legacy: InventoryJobGroupPageResourceSchema,
})

export type InventoryJobGroups = z.infer<typeof InventoryJobGroupsSchema>

export const InventoryJobGroupsResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: InventoryJobGroupsSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type InventoryJobGroupsResponse = z.infer<typeof InventoryJobGroupsResponseSchema>

export const InventorySummarySchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  compliance: ComplianceSummaryResourceSchema,
  environment_count: z
    .int()
    .meta({ description: 'Environment count in the selected worklist, before pagination.' }),
  supported_targets: z
    .array(z.string())
    .meta({ description: 'Targets offered for new overrides; currently only latest.' }),
  actions: OverrideActionPreviewsResourceSchema.nullable()
    .meta({ description: 'Action preview when include_action_counts=true; null otherwise.' })
    .exactOptional(),
})

export type InventorySummary = z.infer<typeof InventorySummarySchema>

export const InventorySummaryResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: InventorySummarySchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type InventorySummaryResponse = z.infer<typeof InventorySummaryResponseSchema>

export const LicenseTypeEnumSchema = z
  .enum(['developer', 'read_only', 'analyst', 'it'])
  .meta({
    description:
      '* `developer` - DEVELOPER\n* `read_only` - READ_ONLY\n* `analyst` - ANALYST\n* `it` - IT',
  })

export type LicenseTypeEnum = z.infer<typeof LicenseTypeEnumSchema>

export const InviteUsersRequestRequestSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  email_addresses: z.array(z.string().min(1)),
  license_type: LicenseTypeEnumSchema,
  group_ids: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .exactOptional(),
})

export type InviteUsersRequestRequest = z.infer<typeof InviteUsersRequestRequestSchema>

export const InviteUsersResponseSchema = z.object({ sent: z.array(z.string()).exactOptional() })

export type InviteUsersResponse = z.infer<typeof InviteUsersResponseSchema>

export const InviteUsersResponseEnvelopedSchema = z.object({
  data: InviteUsersResponseSchema,
  status: ResponseStatusSchema,
})

export type InviteUsersResponseEnveloped = z.infer<typeof InviteUsersResponseEnvelopedSchema>

export const JobDefinitionExecutionSchema = z.object({ timeout_seconds: z.int() })

export type JobDefinitionExecution = z.infer<typeof JobDefinitionExecutionSchema>

export const JobDefinitionScheduleSchema = z.object({
  cron: z.string().meta({ description: 'Cron syntax schedule for the job string' }),
  date: HumanReadableDateStrategyTypeEnumSchema,
  time: HumanReadableTimeStrategTypeEnumSchema,
})

export type JobDefinitionSchedule = z.infer<typeof JobDefinitionScheduleSchema>

export const JobDefinitionSettingsSchema = z.object({
  threads: z
    .int()
    .meta({ description: 'The maximum number of models to run in parallel in a single dbt run' }),
  target_name: z
    .string()
    .meta({
      description:
        'Informational field that can be consumed in dbt project code with `{{ target.name }}`',
    }),
})

export type JobDefinitionSettings = z.infer<typeof JobDefinitionSettingsSchema>

export const JobDefinitionTriggersSchema = z.object({
  github_webhook: z.boolean(),
  schedule: z.boolean(),
  git_provider_webhook: z.boolean().exactOptional(),
  on_merge: z.boolean().exactOptional(),
  custom_branch_only: z.boolean().meta({ description: '(Deprecated)' }).exactOptional(),
})

export type JobDefinitionTriggers = z.infer<typeof JobDefinitionTriggersSchema>

export const JobTypeEnumSchema = z
  .enum(['ci', 'scheduled', 'other', 'merge', 'exposure_sync', 'adaptive', 'hybrid'])
  .meta({
    description:
      '* `ci` - ci\n* `scheduled` - scheduled\n* `other` - other\n* `merge` - merge\n* `exposure_sync` - exposure_sync\n* `adaptive` - adaptive\n* `hybrid` - hybrid',
  })

export type JobTypeEnum = z.infer<typeof JobTypeEnumSchema>

export const JobDefinitionV2Schema = z.object({
  environment_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  name: z.string().meta({ description: 'The name of the job' }),
  description: z.string().exactOptional(),
  generate_docs: z
    .boolean()
    .meta({
      description: 'When true, `dbt docs generate` will be run at the end of all runs for this Job',
    }),
  run_generate_sources: z.boolean(),
  state: z
    .int()
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
  dbt_version: z
    .string()
    .meta({ description: "When set, overrides the dbt_version specified in the Job's Environment" })
    .exactOptional(),
  triggers: JobDefinitionTriggersSchema.exactOptional(),
  settings: JobDefinitionSettingsSchema,
  execution: JobDefinitionExecutionSchema,
  schedule: JobDefinitionScheduleSchema.exactOptional(),
  execute_steps: z
    .array(z.string())
    .meta({ description: 'A list of dbt commands to run' })
    .exactOptional(),
  job_type: JobTypeEnumSchema.exactOptional(),
  triggers_on_draft_pr: z.boolean().default(false).exactOptional(),
  run_compare_changes: z.boolean().default(false).exactOptional(),
  compare_changes_flags: z
    .string()
    .default('--select state:modified')
    .meta({ description: 'dbt syntax flags to be used for compare changes' })
    .exactOptional(),
  run_lint: z.boolean().default(false).exactOptional(),
  errors_on_lint_failure: z.boolean().default(true).exactOptional(),
  deferring_environment_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  deferring_job_definition_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  cost_optimization_features: z
    .array(z.string())
    .meta({
      description:
        'List of cost optimization features to enable for this job.\n            <br/><br/>\n            <b>Valid values:</b>\n            <ul>\n              <li>"state_aware_orchestration" - Enable orchestration that adapts to state changes (Private beta, requires fusion)</li>\n              <li>"efficient_testing" - Aggregate generic tests into a single query and reuse redundant tests (Private beta, requires fusion)</li>\n              <li>"dbt_state" - Enable orchestration that adapts to state changes (does not require fusion)</li>\n              <li>"inherit_environment" - Inherit this job\'s dbt State setting from its environment. Must be sent on its own; it cannot be combined with any other value.</li>\n            </ul>\n            <b>Example:</b> ["dbt_state"]\n            ',
    })
    .exactOptional(),
})

export type JobDefinitionV2 = z.infer<typeof JobDefinitionV2Schema>

export const JobTimezonesSchema = z.object({
  timezones: z
    .array(z.string())
    .meta({
      description: 'Sorted IANA timezone names a job schedule may use, including UTC.',
      readOnly: true,
    })
    .exactOptional(),
})

export type JobTimezones = z.infer<typeof JobTimezonesSchema>

export const JobTimezonesResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: JobTimezonesSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type JobTimezonesResponse = z.infer<typeof JobTimezonesResponseSchema>

export const LicenseMapResponseSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ readOnly: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  license_type: LicenseTypeEnumSchema.exactOptional(),
  state: z
    .int()
    .default(1)
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    })
    .exactOptional(),
  sso_license_mapping_groups: z.array(z.string()).exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
})

export type LicenseMapResponse = z.infer<typeof LicenseMapResponseSchema>

export const LicenseMapEnvelopedSchema = z.object({
  data: LicenseMapResponseSchema,
  status: ResponseStatusSchema,
})

export type LicenseMapEnveloped = z.infer<typeof LicenseMapEnvelopedSchema>

export const LicenseMapListEnvelopedSchema = z.object({
  data: z.array(LicenseMapResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type LicenseMapListEnveloped = z.infer<typeof LicenseMapListEnvelopedSchema>

export const LicenseMapRequestSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  license_type: LicenseTypeEnumSchema,
  state: z
    .int()
    .default(1)
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    })
    .exactOptional(),
  sso_license_mapping_groups: z.array(z.string().min(1)).exactOptional(),
})

export type LicenseMapRequest = z.infer<typeof LicenseMapRequestSchema>

export const WatchSelectionTypeSchema = z
  .enum(['folder', 'dashboard'])
  .meta({ description: 'An enumeration.' })

export type WatchSelectionType = z.infer<typeof WatchSelectionTypeSchema>

export const WatchSelectionItemSchema = z.object({
  identifier: z.string(),
  name: z.string(),
  type: WatchSelectionTypeSchema,
  watching: z.boolean().exactOptional(),
})

export type WatchSelectionItem = z.infer<typeof WatchSelectionItemSchema>

export const LineageIntegrationCollectionSchema = z.object({
  collections: z.array(WatchSelectionItemSchema).meta({ description: 'List of collections' }),
})

export type LineageIntegrationCollection = z.infer<typeof LineageIntegrationCollectionSchema>

export const LineageIntegrationConfigSchemaSchema = z.object({})

export type LineageIntegrationConfigSchema = z.infer<typeof LineageIntegrationConfigSchemaSchema>

export const LineageIntegrationTypeSchema = z
  .enum(['tableau', 'powerbi'])
  .meta({ description: 'An enumeration.' })

export type LineageIntegrationType = z.infer<typeof LineageIntegrationTypeSchema>

export const ListGithubApplicationResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: z.array(GithubApplicationSchema),
  extra: V3ResponseExtraDataSchema,
  error_code: z.int().exactOptional(),
})

export type ListGithubApplicationResponse = z.infer<typeof ListGithubApplicationResponseSchema>

export const ListGroupSCIMResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: z.array(GroupSCIMSchema),
  extra: V3ResponseExtraDataSchema,
  error_code: z.int().exactOptional(),
})

export type ListGroupSCIMResponse = z.infer<typeof ListGroupSCIMResponseSchema>

export const ListLineageIntegrationCollectionResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: z.array(LineageIntegrationCollectionSchema),
  extra: V3ResponseExtraDataSchema,
  error_code: z.int().exactOptional(),
})

export type ListLineageIntegrationCollectionResponse = z.infer<
  typeof ListLineageIntegrationCollectionResponseSchema
>

export const ListLineageIntegrationResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: z.array(LineageIntegrationSchema),
  extra: V3ResponseExtraDataSchema,
  error_code: z.int().exactOptional(),
})

export type ListLineageIntegrationResponse = z.infer<typeof ListLineageIntegrationResponseSchema>

export const ListSCIMTokenResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: z.array(SCIMTokenSchema),
  extra: V3ResponseExtraDataSchema,
  error_code: z.int().exactOptional(),
})

export type ListSCIMTokenResponse = z.infer<typeof ListSCIMTokenResponseSchema>

export const ListServiceTokenResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: z.array(ServiceTokenSchema),
  extra: V3ResponseExtraDataSchema,
  error_code: z.int().exactOptional(),
})

export type ListServiceTokenResponse = z.infer<typeof ListServiceTokenResponseSchema>

export const ListUserSCIMResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: z.array(UserSCIMSchema),
  extra: V3ResponseExtraDataSchema,
  error_code: z.int().exactOptional(),
})

export type ListUserSCIMResponse = z.infer<typeof ListUserSCIMResponseSchema>

export const ListWebhooksReceiptsResponseEnvelopeSchema = z.object({
  data: z.array(ReceiptSchema),
  status: WebhookResponseStatusSchema,
})

export type ListWebhooksReceiptsResponseEnvelope = z.infer<
  typeof ListWebhooksReceiptsResponseEnvelopeSchema
>

export const MantleStatusResourceSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  is_legacy: z
    .boolean()
    .meta({ description: 'Whether any environment or job resolves to a pre-1.8 dbt Core version' }),
  oldest_legacy_version: z
    .string()
    .nullable()
    .meta({ description: 'Oldest legacy version as "major.minor"' }),
  legacy_job_count: z
    .int()
    .meta({ description: 'Jobs with an effective legacy version, pinned or inherited' }),
  target_dbt_version: z
    .string()
    .meta({ description: 'Migration target release track, currently "latest"' }),
})

export type MantleStatusResource = z.infer<typeof MantleStatusResourceSchema>

export const MantleEligibilitySchema = z.object({
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  eligible: z.boolean(),
  blocked_reason: BlockedReasonEnumSchema.nullable(),
  status: MantleStatusResourceSchema.nullable(),
})

export type MantleEligibility = z.infer<typeof MantleEligibilitySchema>

export const MantleEligibilityResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: z.array(MantleEligibilitySchema),
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type MantleEligibilityResponse = z.infer<typeof MantleEligibilityResponseSchema>

export const NotFoundStatusSchema = z.object({
  code: z.int().default(404).exactOptional(),
  is_success: z.boolean().meta({ description: 'Whether the request was successful or not' }),
  user_message: z.string().meta({ description: 'End-user friendly success or error message' }),
  developer_message: z
    .string()
    .meta({ description: 'Developer friendly success or error message' }),
})

export type NotFoundStatus = z.infer<typeof NotFoundStatusSchema>

export const NotFoundSchema = z.object({
  data: z.record(z.string(), z.any()).nullable().exactOptional(),
  status: NotFoundStatusSchema,
})

export type NotFound = z.infer<typeof NotFoundSchema>

export const OAuthConfigurationResponseSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ readOnly: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  type: z.string().exactOptional(),
  name: z.string().exactOptional(),
  extra_data: EntraExtraDataSchema.exactOptional(),
  client_id: z.string().exactOptional(),
  authorize_url: z.string().exactOptional(),
  token_url: z.string().exactOptional(),
  redirect_uri: z.string().exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
})

export type OAuthConfigurationResponse = z.infer<typeof OAuthConfigurationResponseSchema>

export const OAuthConfigurationEnvelopedSchema = z.object({
  data: OAuthConfigurationResponseSchema,
  status: ResponseStatusSchema,
})

export type OAuthConfigurationEnveloped = z.infer<typeof OAuthConfigurationEnvelopedSchema>

export const OAuthConfigurationListEnvelopedSchema = z.object({
  data: z.array(OAuthConfigurationResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type OAuthConfigurationListEnveloped = z.infer<typeof OAuthConfigurationListEnvelopedSchema>

export const OAuthConfigurationRequestSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  type: z.string().min(1),
  name: z.string().min(1).exactOptional(),
  extra_data: EntraExtraDataRequestSchema.exactOptional(),
  client_id: z.string().min(1).exactOptional(),
  client_secret: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
  authorize_url: z.string().min(1).exactOptional(),
  token_url: z.string().min(1).exactOptional(),
  redirect_uri: z.string().min(1).exactOptional(),
})

export type OAuthConfigurationRequest = z.infer<typeof OAuthConfigurationRequestSchema>

export const OptionalLineageIntegrationConfigSchemaSchema = z.object({})

export type OptionalLineageIntegrationConfigSchema = z.infer<
  typeof OptionalLineageIntegrationConfigSchemaSchema
>

export const PaginationSchema = z.object({ total_count: z.int(), count: z.int() })

export type Pagination = z.infer<typeof PaginationSchema>

export const PaginationExtraSchema = z.object({
  pagination: PaginationSchema,
  filters: FiltersSchema,
})

export type PaginationExtra = z.infer<typeof PaginationExtraSchema>

export const PaginatedWebhooksEventsSchema = z.object({
  data: z.array(EventSchema),
  status: WebhookResponseStatusSchema,
  extra: PaginationExtraSchema,
})

export type PaginatedWebhooksEvents = z.infer<typeof PaginatedWebhooksEventsSchema>

export const PaginatedWebhooksSubscriptionsSchema = z.object({
  data: z.array(SubscriptionSchema),
  status: WebhookResponseStatusSchema,
  extra: PaginationExtraSchema,
})

export type PaginatedWebhooksSubscriptions = z.infer<typeof PaginatedWebhooksSubscriptionsSchema>

export const PatchGithubApplicationRequestRequestSchema = z
  .strictObject({
    app_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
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
  })

export type PatchGithubApplicationRequestRequest = z.infer<
  typeof PatchGithubApplicationRequestRequestSchema
>

export const PatchOpSchema = z
  .enum(['add', 'remove', 'replace'])
  .meta({ description: 'An enumeration.' })

export type PatchOp = z.infer<typeof PatchOpSchema>

export const PatchOperationSchema = z.object({
  op: PatchOpSchema.meta({ description: 'The operation type' }),
  path: z
    .string()
    .meta({ description: 'The target [sub]attribute of the operation' })
    .exactOptional(),
  value: z.any().meta({ description: 'The value used by the operation' }).exactOptional(),
})

export type PatchOperation = z.infer<typeof PatchOperationSchema>

export const PatchGroupSCIMRequestRequestSchema = z
  .object({
    Operations: z.array(PatchOperationSchema).meta({ description: 'The operations to perform' }),
    schemas: z
      .array(z.any())
      .default(['urn:ietf:params:scim:api:messages:2.0:PatchOp'])
      .exactOptional(),
  })
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type PatchGroupSCIMRequestRequest = z.infer<typeof PatchGroupSCIMRequestRequestSchema>

export const PatchLineageIntegrationRequestSchema = z
  .strictObject({
    name: LineageIntegrationTypeSchema.meta({
      description: 'The name of the integration',
    }).exactOptional(),
    account_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The account the integration is associated with' })
      .exactOptional(),
    project_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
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
  })

export type PatchLineageIntegrationRequest = z.infer<typeof PatchLineageIntegrationRequestSchema>

export const PostGithubApplicationRequestRequestSchema = z
  .strictObject({
    github_base_url: z.string(),
    app_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    client_id: z.string(),
    private_key: z.string().meta({ writeOnly: true }),
    client_secret: z.string().meta({ writeOnly: true }),
    install_url: z.string().exactOptional(),
    private_link_endpoint_id: z.string().exactOptional(),
  })
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type PostGithubApplicationRequestRequest = z.infer<
  typeof PostGithubApplicationRequestRequestSchema
>

export const PostLineageIntegrationRequestSchema = z
  .strictObject({
    name: LineageIntegrationTypeSchema.meta({ description: 'The name of the integration' }),
    account_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The account the integration is associated with' }),
    project_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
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
  })

export type PostLineageIntegrationRequest = z.infer<typeof PostLineageIntegrationRequestSchema>

export const PostLineageIntegrationWatchSelectionRequestSchema = z
  .strictObject({
    to_add: z
      .array(WatchSelectionItemSchema)
      .meta({ description: 'Collections to start watching' })
      .exactOptional(),
    to_remove: z
      .array(z.string())
      .meta({ description: 'Identifiers of collections to stop watching' })
      .exactOptional(),
  })
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type PostLineageIntegrationWatchSelectionRequest = z.infer<
  typeof PostLineageIntegrationWatchSelectionRequestSchema
>

export const PrivateEndpointDetailSchema = z.object({
  id: z.string().meta({ description: 'The unique identifier of the Private Endpoint.' }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the account' }),
  state: z.int().meta({ description: 'The soft-deletion state of the private endpoint record' }),
  name: z.string().meta({ description: 'The name of the Private Endpoint.' }).exactOptional(),
  type: z.string().meta({ description: 'The type of the Private Endpoint.' }).exactOptional(),
  private_link_endpoint: z
    .string()
    .meta({ description: 'The PrivateLink endpoint (DNS entry that lives in the dbt Cloud VPC.' })
    .exactOptional(),
  cidr_range: z
    .string()
    .meta({ description: 'The CIDR range associated with the Private Endpoint.' })
    .exactOptional(),
  egress_cidr: z
    .string()
    .meta({
      description:
        'Egress CIDR block associated with the Private Endpoint. Used by the customer to allowlist this PLE in their warehouse.',
    })
    .exactOptional(),
  endpoint_identifier: z
    .string()
    .meta({ description: "The cloud provider's PrivateLink endpoint ID." })
    .exactOptional(),
  endpoint_state: z
    .string()
    .meta({ description: 'The current state of the Private Endpoint.' })
    .exactOptional(),
  connectivity_status: z
    .string()
    .meta({ description: 'The connectivity status of the Private Endpoint.' })
    .exactOptional(),
  connection_count: z
    .int()
    .default(0)
    .meta({ description: 'The number of active connections using this Private Endpoint.' })
    .exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The timestamp when the Private Endpoint was created.' }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The timestamp when the Private Endpoint was last updated.' }),
  port: z
    .int()
    .meta({ description: 'The network port associated with the Private Endpoint.' })
    .exactOptional(),
  provisioning_status: z
    .string()
    .meta({ description: 'Current provisioning status of the Private Endpoint, when known.' })
    .exactOptional(),
  provisioning_status_message: z
    .string()
    .meta({
      description:
        'Customer-facing message describing the current provisioning status, when one is available.',
    })
    .exactOptional(),
})

export type PrivateEndpointDetail = z.infer<typeof PrivateEndpointDetailSchema>

export const PrivateEndpointDetailResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: PrivateEndpointDetailSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type PrivateEndpointDetailResponse = z.infer<typeof PrivateEndpointDetailResponseSchema>

export const PrivateEndpointListSchema = z.object({
  id: z.string().meta({ description: 'The unique identifier of the Private Endpoint.' }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the account' }),
  state: z.int().meta({ description: 'The soft-deletion state of the private endpoint record' }),
  name: z.string().meta({ description: 'The name of the Private Endpoint.' }).exactOptional(),
  type: z.string().meta({ description: 'The type of the Private Endpoint.' }).exactOptional(),
  private_link_endpoint: z
    .string()
    .meta({ description: 'The PrivateLink endpoint (DNS entry that lives in the dbt Cloud VPC.' })
    .exactOptional(),
  cidr_range: z
    .string()
    .meta({ description: 'The CIDR range associated with the Private Endpoint.' })
    .exactOptional(),
  egress_cidr: z
    .string()
    .meta({
      description:
        'Egress CIDR block associated with the Private Endpoint. Used by the customer to allowlist this PLE in their warehouse.',
    })
    .exactOptional(),
  endpoint_identifier: z
    .string()
    .meta({ description: "The cloud provider's PrivateLink endpoint ID." })
    .exactOptional(),
  endpoint_state: z
    .string()
    .meta({ description: 'The current state of the Private Endpoint.' })
    .exactOptional(),
  connectivity_status: z
    .string()
    .meta({ description: 'The connectivity status of the Private Endpoint.' })
    .exactOptional(),
  connection_count: z
    .int()
    .default(0)
    .meta({ description: 'The number of active connections using this Private Endpoint.' })
    .exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The timestamp when the Private Endpoint was created.' }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The timestamp when the Private Endpoint was last updated.' }),
})

export type PrivateEndpointList = z.infer<typeof PrivateEndpointListSchema>

export const PrivateEndpointListResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: z.array(PrivateEndpointListSchema),
  extra: V3ResponseExtraDataSchema,
  error_code: z.int().exactOptional(),
})

export type PrivateEndpointListResponse = z.infer<typeof PrivateEndpointListResponseSchema>

export const ProfileEnvironmentBindingSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the environment binding' }),
  name: z.string().meta({ description: 'The name of the environment binding' }),
  type: z.string().meta({ description: 'The type of the environment binding' }),
  deployment_type: z
    .string()
    .meta({ description: 'The deployment type of the environment binding' }),
})

export type ProfileEnvironmentBinding = z.infer<typeof ProfileEnvironmentBindingSchema>

export const ProfileDetailSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the profile' }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the account' }),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the project' }),
  key: z
    .string()
    .meta({
      description:
        'Unique name for the profile. The profile key must be unique per project and can only contain letters, numbers, dashes, and underscores. It must begin with a letter and end with a letter or number. It cannot contain consecutive dashes or underscores.',
    }),
  connection_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The ID of the connection. Null for profiles that have not been assigned a connection.',
    })
    .exactOptional(),
  credentials_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The ID of the credentials. Null for profiles that have not been assigned credentials.',
    })
    .exactOptional(),
  extended_attributes_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the extended attributes' })
    .exactOptional(),
  primary_bindings: z
    .array(ProfileEnvironmentBindingSchema)
    .meta({ description: 'The primary bindings for the profile' }),
  catalog_bindings: z
    .array(ProfileEnvironmentBindingSchema)
    .default([])
    .meta({ description: 'The catalog bindings for the profile (deprecated)' })
    .exactOptional(),
})

export type ProfileDetail = z.infer<typeof ProfileDetailSchema>

export const ProfileDetailResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: ProfileDetailSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type ProfileDetailResponse = z.infer<typeof ProfileDetailResponseSchema>

export const ProfileListSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the profile' }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the account' }),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the project' }),
  key: z
    .string()
    .meta({
      description:
        'Unique name for the profile. The profile key must be unique per project and can only contain letters, numbers, dashes, and underscores. It must begin with a letter and end with a letter or number. It cannot contain consecutive dashes or underscores.',
    }),
  connection_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The ID of the connection. Null for profiles that have not been assigned a connection.',
    })
    .exactOptional(),
  credentials_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The ID of the credentials. Null for profiles that have not been assigned credentials.',
    })
    .exactOptional(),
  extended_attributes_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the extended attributes' })
    .exactOptional(),
  primary_bindings: z
    .array(ProfileEnvironmentBindingSchema)
    .meta({ description: 'The primary bindings for the profile' }),
  catalog_bindings: z
    .array(ProfileEnvironmentBindingSchema)
    .default([])
    .meta({ description: 'The catalog bindings for the profile (deprecated)' })
    .exactOptional(),
})

export type ProfileList = z.infer<typeof ProfileListSchema>

export const ProfileListResponseSchema = z.object({
  status: StatusSchema.exactOptional(),
  data: ProfileListSchema,
  extra: z.object({}).exactOptional(),
  error_code: z.int().exactOptional(),
})

export type ProfileListResponse = z.infer<typeof ProfileListResponseSchema>

export const RemoteBackendEnumSchema = z
  .enum(['ado', 'github', 'managed', 'gitlab', 'manual_config'])
  .meta({
    description:
      '* `ado` - ado\n* `github` - github\n* `managed` - managed\n* `gitlab` - gitlab\n* `manual_config` - manual_config',
  })

export type RemoteBackendEnum = z.infer<typeof RemoteBackendEnumSchema>

export const RepositoryV3Schema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The account the repo is associated with' }),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The project the repo is associated with' })
    .exactOptional(),
  full_name: z
    .string()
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
  deploy_key_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  repository_credentials_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  github_installation_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  github_webhook_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  state: z
    .int()
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
  private_link_endpoint_id: z.string().exactOptional(),
  git_provider_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type RepositoryV3 = z.infer<typeof RepositoryV3Schema>

export const ProjectResponseSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ readOnly: true }),
  name: z.string().meta({ description: 'The name of the project' }).exactOptional(),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The account the project is associated with' })
    .exactOptional(),
  description: z.string().meta({ description: 'The description of the project' }).exactOptional(),
  connection_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The active connection' })
    .exactOptional(),
  repository_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The active repository' })
    .exactOptional(),
  semantic_layer_config_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The active semantic layer configuration' })
    .exactOptional(),
  state: z
    .int()
    .default(1)
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    })
    .exactOptional(),
  dbt_project_subdirectory: z
    .string()
    .meta({ description: 'The path in the associated repository where a dbt project can be found' })
    .exactOptional(),
  docs_job_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The job used for docs generation' })
    .exactOptional(),
  freshness_job_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The job used for source freshness generation' })
    .exactOptional(),
  type: Type24eEnumSchema.default(0)
    .meta({ description: 'The type of the project\n\n* `0` - DEFAULT\n* `1` - HYBRID' })
    .exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  connection: BaseConnectionV3Schema.meta({ readOnly: true }),
  environments: z.array(EnvironmentV3Schema).meta({ readOnly: true }),
  repository: RepositoryV3Schema.meta({ readOnly: true }),
  group_permissions: z.array(GroupPermissionSchema).meta({ readOnly: true }),
  docs_job: JobDefinitionV2Schema.meta({ readOnly: true }),
  freshness_job: JobDefinitionV2Schema.meta({ readOnly: true }),
  fusion_readiness: z.any().meta({ readOnly: true }),
  default_version: z
    .string()
    .meta({
      description:
        'The default dbt version for new environments in this project. Only populated when the project is fetched directly; null when the project is included as a nested object on another resource.',
      readOnly: true,
    }),
})

export type ProjectResponse = z.infer<typeof ProjectResponseSchema>

export const ProjectEnvelopedSchema = z.object({
  data: ProjectResponseSchema,
  status: ResponseStatusSchema,
})

export type ProjectEnveloped = z.infer<typeof ProjectEnvelopedSchema>

export const ProjectListEnvelopedSchema = z.object({
  data: z.array(ProjectResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type ProjectListEnveloped = z.infer<typeof ProjectListEnvelopedSchema>

export const ProjectRequestSchema = z.object({
  name: z.string().min(1).meta({ description: 'The name of the project' }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The account the project is associated with' }),
  description: z
    .string()
    .min(1)
    .meta({ description: 'The description of the project' })
    .exactOptional(),
  connection_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The active connection' })
    .exactOptional(),
  repository_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The active repository' })
    .exactOptional(),
  semantic_layer_config_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The active semantic layer configuration' })
    .exactOptional(),
  state: z
    .int()
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
  dbt_project_subdirectory: z
    .string()
    .min(1)
    .meta({ description: 'The path in the associated repository where a dbt project can be found' })
    .exactOptional(),
  docs_job_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The job used for docs generation' })
    .exactOptional(),
  freshness_job_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The job used for source freshness generation' })
    .exactOptional(),
  type: Type24eEnumSchema.meta({
    description: 'The type of the project\n\n* `0` - DEFAULT\n* `1` - HYBRID',
  }),
})

export type ProjectRequest = z.infer<typeof ProjectRequestSchema>

export const PublicAuditLogResponseSchema = z.object({
  id: z.string().exactOptional(),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  source: z.string().exactOptional(),
  service: z.string().exactOptional(),
  actor: z.any().exactOptional(),
  event_type: z.string().exactOptional(),
  event_label: z.string().exactOptional(),
  event_context: z.any().exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
})

export type PublicAuditLogResponse = z.infer<typeof PublicAuditLogResponseSchema>

export const PublicAuditLogListEnvelopedSchema = z.object({
  data: z.array(PublicAuditLogResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type PublicAuditLogListEnveloped = z.infer<typeof PublicAuditLogListEnvelopedSchema>

export const ReplaceUserSCIMRequestRequestSchema = z
  .object({
    schemas: z
      .array(z.string())
      .meta({ description: 'The user schemas supported by the SCIM provider' }),
    externalId: z
      .string()
      .meta({ description: "The external ID of the user (user's scim id)", examples: ['12uhdfs0'] })
      .exactOptional(),
    userName: z
      .string()
      .meta({ description: 'The username for the user which is their email address' }),
    active: z.boolean().meta({ description: 'Whether the user is active' }),
    name: UserNameComponentSchema.meta({
      description: "The user's name components",
      examples: [{ givenName: 'John', familyName: 'Smith' }],
    }),
    emails: z
      .array(UserEmailComponentSchema)
      .meta({
        description: "The user's email addresses",
        examples: [[{ value: 'john.smith@example.com', primary: true }]],
      }),
    'urn:ietf:params:scim:schemas:extension:dbtLabs:2.0:User': CustomAttributesComponentSchema.meta(
      {
        description: 'Custom attributes for the user. This is where licenseType will be stored',
        examples: [{ licenseType: 'developer' }],
      },
    ).exactOptional(),
  })
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type ReplaceUserSCIMRequestRequest = z.infer<typeof ReplaceUserSCIMRequestRequestSchema>

export const RepositoryGitlabSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  repository_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  gitlab_project_id: z.int(),
  state: z
    .int()
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
  project_access_token_id: z.int().exactOptional(),
  expires_at: z.iso.datetime({ offset: true }).exactOptional(),
})

export type RepositoryGitlab = z.infer<typeof RepositoryGitlabSchema>

export const RepositoryV3ResponseSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ readOnly: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The account the repo is associated with' })
    .exactOptional(),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The project the repo is associated with' })
    .exactOptional(),
  full_name: z
    .string()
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
  deploy_key_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  repository_credentials_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  github_installation_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  github_webhook_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  state: z
    .int()
    .default(1)
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    })
    .exactOptional(),
  private_link_endpoint_id: z.string().exactOptional(),
  git_provider_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  github_repo: z.string().meta({ readOnly: true }),
  name: z.string().meta({ readOnly: true }),
  web_url: z.string().meta({ readOnly: true }),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  deploy_key: DeployKeySchema.meta({ readOnly: true }),
  git_provider: z.any().meta({ readOnly: true }),
  gitlab: RepositoryGitlabSchema.meta({ readOnly: true }),
  is_private_link_enabled: z
    .boolean()
    .default(false)
    .meta({
      description: 'Whether the repository is using a private link endpoint',
      readOnly: true,
    }),
})

export type RepositoryV3Response = z.infer<typeof RepositoryV3ResponseSchema>

export const RepositoryV3EnvelopedSchema = z.object({
  data: RepositoryV3ResponseSchema,
  status: ResponseStatusSchema,
})

export type RepositoryV3Enveloped = z.infer<typeof RepositoryV3EnvelopedSchema>

export const RepositoryV3ListEnvelopedSchema = z.object({
  data: z.array(RepositoryV3ResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type RepositoryV3ListEnveloped = z.infer<typeof RepositoryV3ListEnvelopedSchema>

export const RepositoryV3RequestSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The account the repo is associated with' }),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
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
  deploy_key_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  repository_credentials_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  github_installation_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  github_webhook_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  state: z
    .int()
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
  private_link_endpoint_id: z.string().min(1).exactOptional(),
  git_provider_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type RepositoryV3Request = z.infer<typeof RepositoryV3RequestSchema>

export const SchemaTypeEnumSchema = z
  .literal('semantic_layer_credentials')
  .meta({ description: '* `semantic_layer_credentials` - semantic_layer_credentials' })

export type SchemaTypeEnum = z.infer<typeof SchemaTypeEnumSchema>

export const ServiceTokenLiteSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  uid: z.string(),
  name: z.string(),
})

export type ServiceTokenLite = z.infer<typeof ServiceTokenLiteSchema>

export const SemanticLayerCredentialsResponseSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ readOnly: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The account the credentials are associated with' })
    .exactOptional(),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The project the credentials are associated with' })
    .exactOptional(),
  adapter_version: AdapterVersionEnumSchema.meta({
    description:
      "The adapter version. Should match the associated project's adapter version.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0",
  }).exactOptional(),
  schema_type: SchemaTypeEnumSchema.default('semantic_layer_credentials')
    .meta({
      description:
        "The adapter schema type. Always is 'semantic_layer_credentials'\n\n* `semantic_layer_credentials` - semantic_layer_credentials",
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The user-facing name to identify these credentials.' })
    .exactOptional(),
  values: z
    .any()
    .meta({
      description:
        'Key/val pairs of creds values. When returned via API, encrypted values will be excluded.',
    })
    .exactOptional(),
  state: z
    .int()
    .default(1)
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    })
    .exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  service_tokens: z.array(ServiceTokenLiteSchema).meta({ readOnly: true }),
})

export type SemanticLayerCredentialsResponse = z.infer<
  typeof SemanticLayerCredentialsResponseSchema
>

export const SemanticLayerCredentialsListEnvelopedSchema = z.object({
  data: z.array(SemanticLayerCredentialsResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type SemanticLayerCredentialsListEnveloped = z.infer<
  typeof SemanticLayerCredentialsListEnvelopedSchema
>

export const ServiceTokenResponseSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ readOnly: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  uid: z.string().exactOptional(),
  name: z.string().exactOptional(),
  token: z.string().exactOptional(),
  state: z
    .int()
    .default(1)
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    })
    .exactOptional(),
  token_string: z.string().meta({ readOnly: true }),
  last_used: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  last_identify: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  user_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  user: UserSchema.exactOptional(),
  type: Type34eEnumSchema.exactOptional(),
  expires_at: z.iso.datetime({ offset: true }).exactOptional(),
  metadata_only: z.boolean().default(false).exactOptional(),
  webhooks_only: z.boolean().default(false).exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  service_token_permissions: z
    .array(ServiceTokenPermissionSchema)
    .default([])
    .meta({ readOnly: true }),
})

export type ServiceTokenResponse = z.infer<typeof ServiceTokenResponseSchema>

export const ServiceTokenListEnvelopedSchema = z.object({
  data: z.array(ServiceTokenResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type ServiceTokenListEnveloped = z.infer<typeof ServiceTokenListEnvelopedSchema>

export const ServiceTokenPermissionResponseSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ readOnly: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  service_token_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  all_projects: z.boolean().exactOptional(),
  permission_set: PermissionSetEnumSchema.exactOptional(),
  state: z
    .int()
    .default(1)
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    })
    .exactOptional(),
  writable_environment_categories: z
    .array(z.string())
    .default([])
    .meta({
      description:
        'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
    })
    .exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
})

export type ServiceTokenPermissionResponse = z.infer<typeof ServiceTokenPermissionResponseSchema>

export const ServiceTokenPermissionListEnvelopedSchema = z.object({
  data: z.array(ServiceTokenPermissionResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type ServiceTokenPermissionListEnveloped = z.infer<
  typeof ServiceTokenPermissionListEnvelopedSchema
>

export const SubscriptionRequestSchema = z.object({
  id: z.string().min(1).exactOptional(),
  name: z.string().min(1).meta({ description: 'Webhook name' }),
  description: z.string().min(1).meta({ description: 'Webhook description' }).exactOptional(),
  event_types: z
    .array(z.any())
    .meta({ description: 'Event types that trigger this webhook. Must not be empty.' }),
  job_ids: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .meta({
      description: 'Job IDs that trigger this webhook. Leave empty to trigger for all jobs.',
    })
    .exactOptional(),
  client_url: z.string().min(1).meta({ description: 'Endpoint where events are sent' }),
  active: z.boolean().meta({ description: 'Whether or not this Webhook is currently active' }),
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
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  account_identifier: z.string().min(1).exactOptional(),
})

export type SubscriptionRequest = z.infer<typeof SubscriptionRequestSchema>

export const SubscriptionResponseEnvelopeSchema = z.object({
  data: SubscriptionSchema,
  status: WebhookResponseStatusSchema,
})

export type SubscriptionResponseEnvelope = z.infer<typeof SubscriptionResponseEnvelopeSchema>

export const TestSubscriptionResponseDataSchema = z.object({ event_id: z.string() })

export type TestSubscriptionResponseData = z.infer<typeof TestSubscriptionResponseDataSchema>

export const TestSubscriptionResponseEnvelopeSchema = z.object({
  data: TestSubscriptionResponseDataSchema,
  status: WebhookResponseStatusSchema,
})

export type TestSubscriptionResponseEnvelope = z.infer<
  typeof TestSubscriptionResponseEnvelopeSchema
>

export const UpdateAnalyticsCredentialBodyRequestSchema = z
  .strictObject({
    config: z
      .object({})
      .meta({ description: 'The adapter-specific configuration for the credentials' })
      .exactOptional(),
    account_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Read-only, ignored.' })
      .exactOptional(),
  })
  .meta({ description: 'New values for analytics credentials.' })

export type UpdateAnalyticsCredentialBodyRequest = z.infer<
  typeof UpdateAnalyticsCredentialBodyRequestSchema
>

export const UpdateEnvironmentVariableValuesBodySchema = z
  .looseObject({
    name: z.string().meta({ description: 'Current name of the environment variable.' }),
    new_name: z
      .string()
      .meta({
        description: "New name for the environment variable. Requires 'name' to also be set.",
      })
      .exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['name', 'new_name'].includes(key) ||
        z
          .string()
          .nullable()
          .meta({
            description:
              'Value keyed by either an existing env var ID (to update) or an environment name (to create a new override). Set a value to empty string or null to delete that variable override.',
          })
          .safeParse(value).success,
    ),
  )
  .meta({ description: 'A variable, keyed by its current `name`, and its new name and values.' })

export type UpdateEnvironmentVariableValuesBody = z.infer<
  typeof UpdateEnvironmentVariableValuesBodySchema
>

export const UpdateEnvironmentVariablesBulkBodyRequestSchema = z
  .strictObject({ env_vars: UpdateEnvironmentVariableValuesBodySchema })
  .meta({ description: 'The environment variable to update.' })

export type UpdateEnvironmentVariablesBulkBodyRequest = z.infer<
  typeof UpdateEnvironmentVariablesBulkBodyRequestSchema
>

export const UpdateIPRestrictionBodyRequestSchema = z
  .strictObject({
    name: z.string().min(1),
    type: IPRestrictionTypeSchema.meta({ description: '1 allows the ranges, 2 denies them.' }),
    description: z.string().exactOptional(),
    rule_set_enabled: z.boolean().exactOptional(),
    cidrs: z.array(IPRestrictionCidrBodySchema).default([]).exactOptional(),
    account_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Read-only, ignored.' })
      .exactOptional(),
    ip_restriction_rule_set_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Read-only, ignored.' })
      .exactOptional(),
    state: z.int().meta({ description: 'Read-only, ignored.' }).exactOptional(),
    created_by_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Read-only, ignored.' })
      .exactOptional(),
    enabled_for_service_tokens: z
      .boolean()
      .meta({ description: 'Read-only, ignored.' })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Read-only, ignored.' })
      .exactOptional(),
  })
  .meta({ description: 'New values for an IP restriction rule and its CIDR ranges.' })

export type UpdateIPRestrictionBodyRequest = z.infer<typeof UpdateIPRestrictionBodyRequestSchema>

export const UpdateProfileBodyRequestSchema = z
  .strictObject({
    key: z
      .string()
      .meta({
        description:
          'Unique name for the profile. The profile key must be unique per project and can only contain letters, numbers, dashes, and underscores. It must begin with a letter and end with a letter or number. It cannot contain consecutive dashes or underscores.',
      })
      .exactOptional(),
    connection_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          "The ID of the connection. Null is only accepted for a profile that has no connection; a profile's connection cannot be removed once set.",
      })
      .exactOptional(),
    credentials_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The ID of the credentials. Null is only accepted for a profile that has no credentials; credentials cannot be removed once set.',
      })
      .exactOptional(),
    extended_attributes_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the extended attributes. Set to null to unset.' })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Read-only, ignored.' })
      .exactOptional(),
    account_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Read-only, ignored.' })
      .exactOptional(),
    project_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Read-only, ignored.' })
      .exactOptional(),
  })
  .meta({ description: 'New values for a profile.' })

export type UpdateProfileBodyRequest = z.infer<typeof UpdateProfileBodyRequestSchema>

export const UpdateServiceTokenRequestRequestSchema = z
  .object({ name: z.string().meta({ description: 'The name of the service token' }) })
  .meta({ description: 'Request body for updating a service token name.' })

export type UpdateServiceTokenRequestRequest = z.infer<
  typeof UpdateServiceTokenRequestRequestSchema
>

export const UpdateSubscriptionResponseEnvelopeSchema = z.object({
  data: SubscriptionSchema,
  status: WebhookResponseStatusSchema,
})

export type UpdateSubscriptionResponseEnvelope = z.infer<
  typeof UpdateSubscriptionResponseEnvelopeSchema
>

export const UserValueComponentSchema = z
  .object({ active: z.boolean().meta({ description: 'The active status of the user' }) })
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type UserValueComponent = z.infer<typeof UserValueComponentSchema>

export const UserOperationComponentSchema = z
  .object({
    op: PatchOpSchema.meta({ description: 'The operation to perform on the user' }),
    value: z
      .union([UserValueComponentSchema, z.string()])
      .meta({ description: 'The value to perform the operation on' }),
    path: z
      .string()
      .meta({ description: 'The path to the value to perform the operation on' })
      .exactOptional(),
  })
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type UserOperationComponent = z.infer<typeof UserOperationComponentSchema>

export const UpdateUserSCIMRequestRequestSchema = z
  .object({
    schemas: z
      .array(z.string())
      .meta({ description: 'The user schemas supported by the SCIM provider' }),
    Operations: z
      .array(UserOperationComponentSchema)
      .meta({ description: 'The operations to perform on the user' }),
  })
  .meta({
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  })

export type UpdateUserSCIMRequestRequest = z.infer<typeof UpdateUserSCIMRequestRequestSchema>

export const UserCredentialsResponseSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ readOnly: true }),
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The account the user credentials are associated with' })
    .exactOptional(),
  user_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The user the user credentials are associated with' })
    .exactOptional(),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The project the user credentials are associated with' })
    .exactOptional(),
  credentials_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The credentials the user is associated with' })
    .exactOptional(),
  state: z
    .int()
    .default(1)
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    })
    .exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  credentials: PostgresCredentialsSchema.meta({ readOnly: true }),
  project: ProjectSchema.meta({ readOnly: true }),
})

export type UserCredentialsResponse = z.infer<typeof UserCredentialsResponseSchema>

export const UserCredentialsEnvelopedSchema = z.object({
  data: UserCredentialsResponseSchema,
  status: ResponseStatusSchema,
})

export type UserCredentialsEnveloped = z.infer<typeof UserCredentialsEnvelopedSchema>

export const UserCredentialsListEnvelopedSchema = z.object({
  data: z.array(UserCredentialsResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type UserCredentialsListEnveloped = z.infer<typeof UserCredentialsListEnvelopedSchema>

export const UserCredentialsRequestSchema = z.object({
  account_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The account the user credentials are associated with' }),
  user_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The user the user credentials are associated with' }),
  project_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The project the user credentials are associated with' }),
  credentials_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The credentials the user is associated with' }),
  state: z
    .int()
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
})

export type UserCredentialsRequest = z.infer<typeof UserCredentialsRequestSchema>

export const UserLicenseSchema = z.object({
  license_type: z
    .string()
    .meta({ description: 'The type of license, e.g. `developer` or `read_only`' }),
  state: z
    .int()
    .meta({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
})

export type UserLicense = z.infer<typeof UserLicenseSchema>

export const UserResponseSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ readOnly: true }),
  first_name: z.string().exactOptional(),
  last_name: z.string().exactOptional(),
  email: z.string().meta({ readOnly: true }),
  apitoken_last_used: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  azure_active_directory_connected: z.boolean().default(false).meta({ readOnly: true }),
  azure_active_directory_token_retrieval_failure: z.boolean().meta({ readOnly: true }),
  azure_active_directory_username: z.string().meta({ readOnly: true }),
  email_connected: z.boolean().default(false).meta({ readOnly: true }),
  email_verified: z.boolean().default(false).meta({ readOnly: true }),
  enterprise_connected: z.boolean().default(false).meta({ readOnly: true }),
  enterprise_authentication_method: z.string().meta({ readOnly: true }),
  github_connected: z.boolean().default(false).meta({ readOnly: true }),
  github_username: z.string().meta({ readOnly: true }),
  gitlab_connected: z.boolean().default(false).meta({ readOnly: true }),
  gitlab_username: z.string().meta({ readOnly: true }),
  is_active: z.boolean().default(false).meta({ readOnly: true }),
  is_staff: z.boolean().default(false).meta({ readOnly: true }),
  last_login: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  show_existing_user_email_verification: z.boolean().meta({ readOnly: true }),
  sso_only_user: z.boolean().meta({ readOnly: true }),
  github_token_retrieval_failure: z.boolean().meta({ readOnly: true }),
  gitlab_token_retrieval_failure: z.boolean().meta({ readOnly: true }),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  permissions: z.array(UserLicenseSchema).meta({ readOnly: true }),
  auth_provider_infos: z.any().meta({ readOnly: true }),
  licenses: z.any().meta({ readOnly: true }),
})

export type UserResponse = z.infer<typeof UserResponseSchema>

export const UserListEnvelopedSchema = z.object({
  data: z.array(UserResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type UserListEnveloped = z.infer<typeof UserListEnvelopedSchema>

export const SchemasAdaptersLakeComputeConnectionSchemaAuthTypeSchema = z
  .literal('token')
  .meta({ description: 'An enumeration.' })

export type SchemasAdaptersLakeComputeConnectionSchemaAuthType = z.infer<
  typeof SchemasAdaptersLakeComputeConnectionSchemaAuthTypeSchema
>

export const BearerAuthenticationSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'Bearer',
}

export const getApiV3AccountsIndexHandler = defineHandler({
  query: z.object({ include_related: z.string().exactOptional() }),
  response: AccountListEnvelopedSchema,
})

export const getApiV3AccountsAccountIdAnalyticsCredentialsIndexHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    adapter_version: z.string().exactOptional(),
    connection_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    include_related: z.string().exactOptional(),
  }),
  response: AnalyticsCredentialsListResponseSchema,
})

export const postApiV3AccountsAccountIdAnalyticsCredentialsIndexHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  form: z
    .strictObject({
      connection_id: z.coerce.bigint().pipe(z.int64()).meta({ description: 'The Connection ID' }),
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
  json: CreateAnalyticsCredentialBodyRequestSchema,
  response: AnalyticsCredentialsDetailResponseSchema,
})

export const getApiV3AccountsAccountIdAnalyticsCredentialsIdIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({ include_related: z.string().exactOptional() }),
  response: AnalyticsCredentialsDetailResponseSchema,
})

export const deleteApiV3AccountsAccountIdAnalyticsCredentialsIdIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
  }),
  response: AnalyticsCredentialsDeleteResponseSchema,
})

export const patchApiV3AccountsAccountIdAnalyticsCredentialsIdIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
  }),
  form: z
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
  json: UpdateAnalyticsCredentialBodyRequestSchema,
  response: AnalyticsCredentialsDetailResponseSchema,
})

export const postApiV3AccountsAccountIdAssignGroupsIndexHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  form: z.object({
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
  json: AssignGroupsRequestRequestSchema,
  response: GroupListEnvelopedSchema,
})

export const getApiV3AccountsAccountIdAuditLogsIndexHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ include_related: z.string().exactOptional() }),
  response: PublicAuditLogListEnvelopedSchema,
})

export const getApiV3AccountsAccountIdAuditLogsDownloadIndexHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ include_related: z.string().exactOptional() }),
})

export const getApiV3AccountsAccountIdAuditLogsExportIndexHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ include_related: z.string().exactOptional() }),
  response: AuditLogBulkExportStatusResponseEnvelopedSchema,
})

export const postApiV3AccountsAccountIdAuditLogsExportIndexHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  response: AuditLogStartBulkExportResponseEnvelopedSchema,
})

export const getApiV3AccountsAccountIdAuditLogsExportJobIdentifierDownloadIndexHandler =
  defineHandler({
    param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()), job_identifier: z.string() }),
    query: z.object({ include_related: z.string().exactOptional() }),
    response: AuditLogBulkExportDownloadResponseEnvelopedSchema,
  })

export const getApiV3AccountsAccountIdConnectionsIndexHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    name__icontains: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    private_endpoint_id: z.string().exactOptional(),
  }),
  response: AccountConnectionListResponseSchema,
})

export const postApiV3AccountsAccountIdConnectionsIndexHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  form: z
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
              DeploymentEnvironmentAuthTypeSchema.default('service-account-json').exactOptional(),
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
  json: AccountConnectionCreateBodyRequestSchema,
  response: AccountConnectionDetailResponseSchema,
})

export const getApiV3AccountsAccountIdConnectionsIdIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({ include_related: z.string().exactOptional() }),
  response: AccountConnectionDetailResponseSchema,
})

export const deleteApiV3AccountsAccountIdConnectionsIdIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const patchApiV3AccountsAccountIdConnectionsIdIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
  }),
  form: z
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
  json: AccountConnectionUpdateBodyRequestSchema,
  response: AccountConnectionDetailResponseSchema,
})

export const deleteApiV3AccountsAccountIdEnvironmentsEnvironmentIdSaoCacheIndexHandler =
  defineHandler({
    param: z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      environment_id: z.coerce.bigint().pipe(z.int64()),
    }),
  })

export const getApiV3AccountsAccountIdFavoriteAssetsIndexHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    environment_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    include_related: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    project_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    user_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
  response: DetailFavoriteAssetResponseSchema,
})

export const getApiV3AccountsAccountIdGithubApplicationsIndexHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    app_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    github_base_url: z.string().exactOptional(),
    include_related: z.string().exactOptional(),
    install_url: z.string().exactOptional(),
  }),
  response: ListGithubApplicationResponseSchema,
})

export const postApiV3AccountsAccountIdGithubApplicationsIndexHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  form: z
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
  json: PostGithubApplicationRequestRequestSchema,
  response: DetailGithubApplicationResponseSchema,
})

export const getApiV3AccountsAccountIdGithubApplicationsIdIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({ include_related: z.string().exactOptional() }),
  response: DetailGithubApplicationResponseSchema,
})

export const deleteApiV3AccountsAccountIdGithubApplicationsIdIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const patchApiV3AccountsAccountIdGithubApplicationsIdIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
  }),
  form: z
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
  json: PatchGithubApplicationRequestRequestSchema,
  response: DetailGithubApplicationResponseSchema,
})

export const postApiV3AccountsAccountIdGroupPermissionsGroupIdIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    group_id: z.coerce.bigint().pipe(z.int64()),
  }),
  form: z.object({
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
  json: GroupPermissionListRequestSchema,
  response: GroupPermissionListEnvelopedSchema,
})

export const getApiV3AccountsAccountIdGroupsIndexHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    include_related: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    name: z.string().exactOptional(),
    name__icontains: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        z.enum(['active', 'deleted', 'all']),
      ])
      .default('active')
      .exactOptional(),
  }),
  response: GroupListEnvelopedSchema,
})

export const postApiV3AccountsAccountIdGroupsIndexHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  form: z
    .strictObject({
      name: z.string(),
      account_id: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ description: 'Defaults to the account in the path.' })
        .exactOptional(),
      state: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Read-only, ignored.' })
        .exactOptional(),
      scim_managed: z.stringbool().meta({ description: 'Read-only, ignored.' }).exactOptional(),
    })
    .meta({ description: 'A permission group.' }),
  json: CreateGroupBodyRequestSchema,
  response: GroupEnvelopedSchema,
})

export const getApiV3AccountsAccountIdGroupsIdIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({ include_related: z.string().exactOptional() }),
  response: GroupEnvelopedSchema,
})

export const postApiV3AccountsAccountIdGroupsIdIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
  }),
  form: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    name: z.string().min(1),
    state: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  json: GroupRequestSchema,
  response: GroupEnvelopedSchema,
})

export const postApiV3AccountsAccountIdInvitesIndexHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  form: z.object({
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
  json: InviteUsersRequestRequestSchema,
  response: InviteUsersResponseEnvelopedSchema,
})

export const getApiV3AccountsAccountIdIpRestrictionsIndexHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ include_related: z.string().exactOptional() }),
  response: IPRestrictionRuleListEnvelopedSchema,
})

export const postApiV3AccountsAccountIdIpRestrictionsIndexHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  form: z
    .strictObject({
      name: z.string().min(1),
      type: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({ description: '1 keeps the range, 2 deletes it.' })
                  .exactOptional(),
                ip_restriction_rule_id: z.coerce
                  .bigint()
                  .pipe(z.int64())
                  .meta({ description: 'Read-only, ignored.' })
                  .exactOptional(),
                cidr_ipv6: z.string().meta({ description: 'Read-only, ignored.' }).exactOptional(),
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  json: CreateIPRestrictionBodyRequestSchema,
  response: IPRestrictionRuleEnvelopedSchema,
})

export const postApiV3AccountsAccountIdIpRestrictionsSetIndexHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  form: z
    .strictObject({
      enabled: z.stringbool(),
      account_id: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ description: 'Read-only, ignored.' })
        .exactOptional(),
      state: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Read-only, ignored.' })
        .exactOptional(),
    })
    .meta({ description: 'Turns IP restrictions on or off for the account.' }),
  json: EnableIPRestrictionsBodyRequestSchema,
  response: IPRestrictionRuleSetEnvelopedSchema,
})

export const getApiV3AccountsAccountIdIpRestrictionsSetIdValidateIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({ include_related: z.string().exactOptional() }),
  response: IPRestrictionSetValidateSchema,
})

export const getApiV3AccountsAccountIdIpRestrictionsSetIdValidateRuleIdHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
    rule_id: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({ include_related: z.string().exactOptional() }),
  response: IPRestrictionSetValidateSchema,
})

export const getApiV3AccountsAccountIdIpRestrictionsIdHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({ include_related: z.string().exactOptional() }),
  response: IPRestrictionRuleEnvelopedSchema,
})

export const putApiV3AccountsAccountIdIpRestrictionsIdHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
  }),
  form: z
    .strictObject({
      name: z.string().min(1),
      type: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({ description: '1 keeps the range, 2 deletes it.' })
                  .exactOptional(),
                ip_restriction_rule_id: z.coerce
                  .bigint()
                  .pipe(z.int64())
                  .meta({ description: 'Read-only, ignored.' })
                  .exactOptional(),
                cidr_ipv6: z.string().meta({ description: 'Read-only, ignored.' }).exactOptional(),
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  json: UpdateIPRestrictionBodyRequestSchema,
  response: IPRestrictionRuleSchema,
})

export const deleteApiV3AccountsAccountIdIpRestrictionsIdHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const getApiV3AccountsAccountIdJobsTimezonesIndexHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ include_related: z.string().exactOptional() }),
  response: JobTimezonesResponseSchema,
})

export const getApiV3AccountsAccountIdLicenseMapsIndexHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    include_related: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    order_by: z.string().default('id').exactOptional(),
    pk: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    state: z
      .union([
        z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        z.enum(['active', 'deleted', 'all']),
      ])
      .default('active')
      .exactOptional(),
  }),
  response: LicenseMapListEnvelopedSchema,
})

export const postApiV3AccountsAccountIdLicenseMapsIndexHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  form: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    license_type: LicenseTypeEnumSchema,
    state: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  json: LicenseMapRequestSchema,
  response: LicenseMapEnvelopedSchema,
})

export const getApiV3AccountsAccountIdLicenseMapsIdIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({ include_related: z.string().exactOptional() }),
  response: LicenseMapEnvelopedSchema,
})

export const postApiV3AccountsAccountIdLicenseMapsIdIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
  }),
  form: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    license_type: LicenseTypeEnumSchema,
    state: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  json: LicenseMapRequestSchema,
  response: LicenseMapEnvelopedSchema,
})

export const deleteApiV3AccountsAccountIdLicenseMapsIdIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const getApiV3AccountsAccountIdMantleMigrationStatusIndexHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    project_ids: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(z.coerce.bigint().pipe(z.int64().min(1n)))
        .min(1)
        .max(100)
        .refine((val) => new Set(val).size === val.length),
    ),
  }),
  response: MantleEligibilityResponseSchema,
})

export const postApiV3AccountsAccountIdMigrationInventoryEnvironmentOverridesDisableIndexHandler =
  defineHandler({
    param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
    form: z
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
    json: DisableEnvironmentOverridesBodyRequestSchema,
    response: EnvironmentOverridesResponseSchema,
  })

export const postApiV3AccountsAccountIdMigrationInventoryEnvironmentOverridesEnableIndexHandler =
  defineHandler({
    param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
    form: z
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
    json: EnableEnvironmentOverridesBodyRequestSchema,
    response: EnvironmentOverridesResponseSchema,
  })

export const getApiV3AccountsAccountIdMigrationInventoryEnvironmentsIndexHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    include_run_summary: z.stringbool().exactOptional(),
    include_summary: z.stringbool().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    project_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    view: z.enum(['all', 'enabled']).exactOptional(),
  }),
  response: InventoryEnvironmentResponseSchema,
})

export const getApiV3AccountsAccountIdMigrationInventoryEnvironmentsEnvironmentIdJobGroupsIndexHandler =
  defineHandler({
    param: z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      environment_id: z.coerce.bigint().pipe(z.int64()),
    }),
    query: z.object({
      compliant_limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      compliant_offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      include_related: z.string().exactOptional(),
      legacy_limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      legacy_offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
    response: InventoryJobGroupsResponseSchema,
  })

export const getApiV3AccountsAccountIdMigrationInventorySummaryIndexHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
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
  response: InventorySummaryResponseSchema,
})

export const getApiV3AccountsAccountIdOauthConfigurationsIndexHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    client_id: z.string().exactOptional(),
    include_related: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    order_by: z.string().default('id').exactOptional(),
    pk: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    state: z
      .union([
        z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        z.enum(['active', 'deleted', 'all']),
      ])
      .default('active')
      .exactOptional(),
    type: z.string().exactOptional(),
  }),
  response: OAuthConfigurationListEnvelopedSchema,
})

export const postApiV3AccountsAccountIdOauthConfigurationsIndexHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  form: z.object({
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
  json: OAuthConfigurationRequestSchema,
  response: OAuthConfigurationEnvelopedSchema,
})

export const getApiV3AccountsAccountIdOauthConfigurationsIdIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({ include_related: z.string().exactOptional() }),
  response: OAuthConfigurationEnvelopedSchema,
})

export const postApiV3AccountsAccountIdOauthConfigurationsIdIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
  }),
  form: z.object({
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
  json: OAuthConfigurationRequestSchema,
  response: OAuthConfigurationEnvelopedSchema,
})

export const deleteApiV3AccountsAccountIdOauthConfigurationsIdIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const getApiV3AccountsAccountIdPrivateEndpointsIndexHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    include_related: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    search: z.string().exactOptional(),
    type: z.string().exactOptional(),
  }),
  response: PrivateEndpointListResponseSchema,
})

export const postApiV3AccountsAccountIdPrivateEndpointsIndexHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuidIndexHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()), pl_endpoint_ksuid: z.string() }),
  query: z.object({ include_related: z.string().exactOptional() }),
  response: PrivateEndpointDetailResponseSchema,
})

export const deleteApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuidIndexHandler =
  defineHandler({
    param: z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      pl_endpoint_ksuid: z.string(),
    }),
  })

export const patchApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuidIndexHandler = defineHandler(
  {
    param: z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      pl_endpoint_ksuid: z.string(),
    }),
  },
)

export const getApiV3AccountsAccountIdProjectsIndexHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    include_related: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    name__icontains: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        z.enum(['active', 'deleted', 'all']),
      ])
      .default('active')
      .exactOptional(),
  }),
  response: ProjectListEnvelopedSchema,
})

export const postApiV3AccountsAccountIdProjectsIndexHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  form: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(0), z.literal(1)]),
      )
      .meta({ description: '* `0` - DEFAULT\n* `1` - HYBRID' })
      .meta({ description: 'The type of the project\n\n* `0` - DEFAULT\n* `1` - HYBRID' }),
  }),
  json: ProjectRequestSchema,
  response: ProjectEnvelopedSchema,
})

export const getApiV3AccountsAccountIdProjectsIdIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({ include_related: z.string().exactOptional() }),
  response: ProjectEnvelopedSchema,
})

export const postApiV3AccountsAccountIdProjectsIdIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
  }),
  form: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(0), z.literal(1)]),
      )
      .meta({ description: '* `0` - DEFAULT\n* `1` - HYBRID' })
      .meta({ description: 'The type of the project\n\n* `0` - DEFAULT\n* `1` - HYBRID' }),
  }),
  json: ProjectRequestSchema,
  response: ProjectEnvelopedSchema,
})

export const deleteApiV3AccountsAccountIdProjectsIdIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const postApiV3AccountsAccountIdProjectsProjectIdAdaptersIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    project_id: z.coerce.bigint().pipe(z.int64()),
  }),
  form: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    project_id: z.coerce.bigint().pipe(z.int64()),
    created_by_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    created_by_service_token_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    adapter_version: AdapterVersionEnumSchema,
    metadata_json: z.any(),
    state: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        examples: [1],
      }),
  }),
  json: DbtAdapterRequestSchema,
  response: DbtAdapterEnvelopedSchema,
})

export const getApiV3AccountsAccountIdProjectsProjectIdAdaptersIdIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
    project_id: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({ include_related: z.string().exactOptional() }),
  response: DbtAdapterEnvelopedSchema,
})

export const postApiV3AccountsAccountIdProjectsProjectIdAdaptersIdIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
    project_id: z.coerce.bigint().pipe(z.int64()),
  }),
  form: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    project_id: z.coerce.bigint().pipe(z.int64()),
    created_by_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    created_by_service_token_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    adapter_version: AdapterVersionEnumSchema,
    metadata_json: z.any(),
    state: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        examples: [1],
      }),
  }),
  json: DbtAdapterRequestSchema,
  response: DbtAdapterEnvelopedSchema,
})

export const deleteApiV3AccountsAccountIdProjectsProjectIdAdaptersIdIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
    project_id: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const getApiV3AccountsAccountIdProjectsProjectIdConnectionsIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    project_id: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    order_by: z.string().default('id').exactOptional(),
    pk: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    state: z
      .union([
        z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        z.enum(['active', 'deleted', 'all']),
      ])
      .default('active')
      .exactOptional(),
  }),
  response: BaseConnectionV3ListEnvelopedSchema,
})

export const postApiV3AccountsAccountIdProjectsProjectIdConnectionsIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    project_id: z.coerce.bigint().pipe(z.int64()),
  }),
  form: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  json: BaseConnectionV3RequestSchema,
  response: BaseConnectionV3EnvelopedSchema,
})

export const getApiV3AccountsAccountIdProjectsProjectIdConnectionsIdIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
    project_id: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({ include_related: z.string().exactOptional() }),
  response: BaseConnectionV3EnvelopedSchema,
})

export const postApiV3AccountsAccountIdProjectsProjectIdConnectionsIdIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
    project_id: z.coerce.bigint().pipe(z.int64()),
  }),
  form: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  json: BaseConnectionV3RequestSchema,
  response: BaseConnectionV3EnvelopedSchema,
})

export const deleteApiV3AccountsAccountIdProjectsProjectIdConnectionsIdIndexHandler = defineHandler(
  {
    param: z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
    }),
  },
)

export const getApiV3AccountsAccountIdProjectsProjectIdCredentialsIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    project_id: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({ include_related: z.string().exactOptional() }),
  response: CredentialsResponseListEnvelopedSchema,
})

export const postApiV3AccountsAccountIdProjectsProjectIdCredentialsIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    project_id: z.coerce.bigint().pipe(z.int64()),
  }),
  form: z.discriminatedUnion('type', [
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      type: ConnectionTypeEnumSchema,
      state: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({
          description:
            'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
          examples: [1],
        }),
      threads: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({
          description:
            'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
          examples: [1],
        }),
      threads: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({
          description:
            'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
          examples: [1],
        }),
      threads: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({
          description:
            'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
          examples: [1],
        }),
      threads: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({
          description:
            'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
          examples: [1],
        }),
      threads: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      adapter_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      credential_details: EncryptedJSONValueRequestSchema.meta({ writeOnly: true }).exactOptional(),
      target_name: z.string().min(1),
      adapter_version: AdapterVersionEnumSchema.meta({
        description:
          'The version of the adapter used to create this connection. Can use instead of adapter_id. Please note that Clickhouse is in private beta; to request access, contact your account representative.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
      }).exactOptional(),
    }),
  ]),
  json: CredentialsRequestRequestSchema,
  response: CredentialsResponseEnvelopedSchema,
})

export const getApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
    project_id: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({ include_related: z.string().exactOptional() }),
  response: CredentialsResponseEnvelopedSchema,
})

export const postApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
    project_id: z.coerce.bigint().pipe(z.int64()),
  }),
  form: z.discriminatedUnion('type', [
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      type: ConnectionTypeEnumSchema,
      state: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({
          description:
            'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
          examples: [1],
        }),
      threads: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({
          description:
            'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
          examples: [1],
        }),
      threads: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({
          description:
            'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
          examples: [1],
        }),
      threads: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({
          description:
            'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
          examples: [1],
        }),
      threads: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({
          description:
            'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
          examples: [1],
        }),
      threads: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      adapter_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      credential_details: EncryptedJSONValueRequestSchema.meta({ writeOnly: true }).exactOptional(),
      target_name: z.string().min(1),
      adapter_version: AdapterVersionEnumSchema.meta({
        description:
          'The version of the adapter used to create this connection. Can use instead of adapter_id. Please note that Clickhouse is in private beta; to request access, contact your account representative.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
      }).exactOptional(),
    }),
  ]),
  json: CredentialsRequestRequestSchema,
  response: CredentialsResponseEnvelopedSchema,
})

export const deleteApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndexHandler = defineHandler(
  {
    param: z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
    }),
  },
)

export const patchApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
    project_id: z.coerce.bigint().pipe(z.int64()),
  }),
  form: z.discriminatedUnion('type', [
    z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      type: ConnectionTypeEnumSchema,
      state: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({
          description:
            'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
          examples: [1],
        }),
      threads: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({
          description:
            'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
          examples: [1],
        }),
      threads: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({
          description:
            'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
          examples: [1],
        }),
      threads: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({
          description:
            'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
          examples: [1],
        }),
      threads: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({
          description:
            'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
          examples: [1],
        }),
      threads: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      adapter_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      credential_details: EncryptedJSONValueRequestSchema.meta({ writeOnly: true }).exactOptional(),
      target_name: z.string().min(1),
      adapter_version: AdapterVersionEnumSchema.meta({
        description:
          'The version of the adapter used to create this connection. Can use instead of adapter_id. Please note that Clickhouse is in private beta; to request access, contact your account representative.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
      }).exactOptional(),
    }),
  ]),
  json: CredentialsRequestRequestSchema,
  response: CredentialsResponseEnvelopedSchema,
})

export const postApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesIndexHandler =
  defineHandler({
    param: z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
    }),
    form: z.object({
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    json: CustomEnvironmentVariableRequestSchema,
    response: CustomEnvironmentVariableEnvelopedSchema,
  })

export const postApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesIdIndexHandler =
  defineHandler({
    param: z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
    }),
    form: z.object({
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    json: CustomEnvironmentVariableRequestSchema,
    response: CustomEnvironmentVariableEnvelopedSchema,
  })

export const deleteApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesIdIndexHandler =
  defineHandler({
    param: z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
    }),
  })

export const putApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesBulkIndexHandler =
  defineHandler({
    param: z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
    }),
    form: UpdateEnvironmentVariablesBulkBodyRequestSchema,
    json: UpdateEnvironmentVariablesBulkBodyRequestSchema,
    response: BulkPutSuccessResponseEnvelopedSchema,
  })

export const postApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesBulkIndexHandler =
  defineHandler({
    param: z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
    }),
    form: z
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
    json: CreateEnvironmentVariablesBulkBodyRequestSchema,
    response: CustomEnvironmentVariableBulkResponseListEnvelopedSchema,
  })

export const deleteApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesBulkIndexHandler =
  defineHandler({
    param: z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
    }),
  })

export const getApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesEnvironmentIndexHandler =
  defineHandler({
    param: z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
    }),
    query: z.object({ include_related: z.string().exactOptional() }),
    response: EnvVarEnvironmentResponseSchema,
  })

export const getApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesJobIndexHandler =
  defineHandler({
    param: z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
    }),
    query: z.object({
      include_related: z.string().exactOptional(),
      job_definition_id: z.coerce.bigint().pipe(z.int64()),
    }),
    response: EnvVarJobResponseSchema,
  })

export const getApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesUserIndexHandler =
  defineHandler({
    param: z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
    }),
    query: z.object({
      include_related: z.string().exactOptional(),
      user_id: z.coerce.bigint().pipe(z.int64()),
    }),
    response: EnvVarUserResponseSchema,
  })

export const getApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    project_id: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    name: z.string().exactOptional(),
    name__icontains: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        z.enum(['active', 'deleted', 'all']),
      ])
      .default('active')
      .exactOptional(),
    type: z.string().exactOptional(),
  }),
  response: EnvironmentV3ListEnvelopedSchema,
})

export const postApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    project_id: z.coerce.bigint().pipe(z.int64()),
  }),
  form: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  json: EnvironmentV3RequestSchema,
  response: EnvironmentV3EnvelopedSchema,
})

export const getApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIdIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
    project_id: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({ include_related: z.string().exactOptional() }),
  response: EnvironmentV3EnvelopedSchema,
})

export const postApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIdIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
    project_id: z.coerce.bigint().pipe(z.int64()),
  }),
  form: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  json: EnvironmentV3RequestSchema,
  response: EnvironmentV3EnvelopedSchema,
})

export const deleteApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIdIndexHandler =
  defineHandler({
    param: z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
    }),
  })

export const postApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIndexHandler =
  defineHandler({
    param: z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
    }),
    form: ExtendedAttributesCreateBodyRequestSchema,
    json: ExtendedAttributesCreateBodyRequestSchema,
    response: ExtendedAttributesResponseSchema,
  })

export const getApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIdIndexHandler =
  defineHandler({
    param: z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
    }),
    query: z.object({ include_related: z.string().exactOptional() }),
    response: ExtendedAttributesResponseSchema,
  })

export const deleteApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIdIndexHandler =
  defineHandler({
    param: z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
    }),
  })

export const patchApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIdIndexHandler =
  defineHandler({
    param: z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
    }),
    form: z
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
    json: ExtendedAttributesUpdateBodyRequestSchema,
    response: ExtendedAttributesResponseSchema,
  })

export const getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIndexHandler =
  defineHandler({
    param: z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
    }),
    query: z.object({ include_related: z.string().exactOptional() }),
    response: ListLineageIntegrationResponseSchema,
  })

export const postApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIndexHandler =
  defineHandler({
    param: z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
    }),
    form: z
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
    json: PostLineageIntegrationRequestSchema,
    response: DetailLineageIntegrationResponseSchema,
  })

export const getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdIndexHandler =
  defineHandler({
    param: z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
    }),
    query: z.object({ include_related: z.string().exactOptional() }),
    response: DetailLineageIntegrationResponseSchema,
  })

export const deleteApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdIndexHandler =
  defineHandler({
    param: z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
    }),
  })

export const patchApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdIndexHandler =
  defineHandler({
    param: z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
    }),
    form: z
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
    json: PatchLineageIntegrationRequestSchema,
    response: DetailLineageIntegrationResponseSchema,
  })

export const getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdCollectionsIndexHandler =
  defineHandler({
    param: z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
    }),
    query: z.object({
      collection_id: z.string().exactOptional(),
      include_related: z.string().exactOptional(),
    }),
    response: ListLineageIntegrationCollectionResponseSchema,
  })

export const getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdCollectionsCollectionIdIndexHandler =
  defineHandler({
    param: z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      collection_id: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
    }),
    query: z.object({ include_related: z.string().exactOptional() }),
    response: ListLineageIntegrationCollectionResponseSchema,
  })

export const postApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdSelectionsHandler =
  defineHandler({
    param: z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
    }),
    form: z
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
    json: PostLineageIntegrationWatchSelectionRequestSchema,
    response: GetLineageIntegrationWatchSelectionResponseSchema,
  })

export const postApiV3AccountsAccountIdProjectsProjectIdManagedRepositoriesIndexHandler =
  defineHandler({
    param: z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
    }),
    form: CreateManagedRepositoryRequestRequestSchema,
    json: CreateManagedRepositoryRequestRequestSchema,
    response: RepositoryV3EnvelopedSchema,
  })

export const getApiV3AccountsAccountIdProjectsProjectIdManagedRepositoriesRepositoryIdDownloadIndexHandler =
  defineHandler({
    param: z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
      repository_id: z.coerce.bigint().pipe(z.int64()),
    }),
    query: z.object({ include_related: z.string().exactOptional() }),
  })

export const getApiV3AccountsAccountIdProjectsProjectIdProfilesIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    project_id: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({
    connection_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    include_related: z.string().exactOptional(),
    key: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    profile_ids: z.any().exactOptional(),
  }),
  response: ProfileListResponseSchema,
})

export const postApiV3AccountsAccountIdProjectsProjectIdProfilesIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    project_id: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  form: z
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
  json: CreateProfileBodyRequestSchema,
  response: ProfileDetailResponseSchema,
})

export const getApiV3AccountsAccountIdProjectsProjectIdProfilesIdIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
    project_id: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({ include_related: z.string().exactOptional() }),
  response: ProfileDetailResponseSchema,
})

export const deleteApiV3AccountsAccountIdProjectsProjectIdProfilesIdIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
    project_id: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const patchApiV3AccountsAccountIdProjectsProjectIdProfilesIdIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
    project_id: z.coerce.bigint().pipe(z.int64()),
  }),
  form: z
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
  json: UpdateProfileBodyRequestSchema,
  response: ProfileDetailResponseSchema,
})

export const getApiV3AccountsAccountIdProjectsProjectIdRepositoriesIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    project_id: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({
    include_related: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        z.enum(['active', 'deleted', 'all']),
      ])
      .default('active')
      .exactOptional(),
  }),
  response: RepositoryV3ListEnvelopedSchema,
})

export const postApiV3AccountsAccountIdProjectsProjectIdRepositoriesIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    project_id: z.coerce.bigint().pipe(z.int64()),
  }),
  form: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  json: RepositoryV3RequestSchema,
  response: RepositoryV3EnvelopedSchema,
})

export const getApiV3AccountsAccountIdProjectsProjectIdRepositoriesIdIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
    project_id: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({ include_related: z.string().exactOptional() }),
  response: RepositoryV3EnvelopedSchema,
})

export const postApiV3AccountsAccountIdProjectsProjectIdRepositoriesIdIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
    project_id: z.coerce.bigint().pipe(z.int64()),
  }),
  form: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  json: RepositoryV3RequestSchema,
  response: RepositoryV3EnvelopedSchema,
})

export const deleteApiV3AccountsAccountIdProjectsProjectIdRepositoriesIdIndexHandler =
  defineHandler({
    param: z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      project_id: z.coerce.bigint().pipe(z.int64()),
    }),
  })

export const getApiV3AccountsAccountIdScimConfigIndexHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ include_related: z.string().exactOptional() }),
  response: DetailSCIMConfigResponseSchema,
})

export const postApiV3AccountsAccountIdScimConfigIndexHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  form: z
    .strictObject({
      enabled: z.stringbool(),
      manual_updates_allowed: z.stringbool(),
      scim_controlled_license_type: z.stringbool().exactOptional(),
    })
    .meta({
      description:
        'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
    }),
  json: CreateSCIMConfigurationRequestRequestSchema,
  response: DetailSCIMConfigResponseSchema,
})

export const getApiV3AccountsAccountIdScimConfigTokensIndexHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ include_related: z.string().exactOptional() }),
  response: ListSCIMTokenResponseSchema,
})

export const postApiV3AccountsAccountIdScimConfigTokensIndexHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  form: CreateSCIMTokenRequestRequestSchema,
  json: CreateSCIMTokenRequestRequestSchema,
  response: DetailCreateSCIMTokenResponseSchema,
})

export const getApiV3AccountsAccountIdScimConfigTokensIdIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({ include_related: z.string().exactOptional() }),
  response: DetailSCIMTokenResponseSchema,
})

export const deleteApiV3AccountsAccountIdScimConfigTokensIdIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const getApiV3AccountsAccountIdScimV2GroupsHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ include_related: z.string().exactOptional() }),
  response: ListGroupSCIMResponseSchema,
})

export const postApiV3AccountsAccountIdScimV2GroupsHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  json: CreateOrReplaceGroupSCIMRequestRequestSchema,
  response: DetailGroupSCIMResponseSchema,
})

export const getApiV3AccountsAccountIdScimV2GroupsGroupIdHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()), group_id: z.string() }),
  query: z.object({ include_related: z.string().exactOptional() }),
  response: DetailGroupSCIMResponseSchema,
})

export const putApiV3AccountsAccountIdScimV2GroupsGroupIdHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()), group_id: z.string() }),
  json: CreateOrReplaceGroupSCIMRequestRequestSchema,
  response: DetailGroupSCIMResponseSchema,
})

export const deleteApiV3AccountsAccountIdScimV2GroupsGroupIdHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()), group_id: z.string() }),
})

export const patchApiV3AccountsAccountIdScimV2GroupsGroupIdHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()), group_id: z.string() }),
  json: PatchGroupSCIMRequestRequestSchema,
  response: DetailGroupSCIMResponseSchema,
})

export const getApiV3AccountsAccountIdScimV2ResourceTypesHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ include_related: z.string().exactOptional() }),
  response: DetailSCIMListResponseSchema,
})

export const getApiV3AccountsAccountIdScimV2ResourceTypesResourceTypeHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()), resource_type: z.string() }),
  query: z.object({ include_related: z.string().exactOptional() }),
  response: DetailSCIMResourceTypeResponseSchema,
})

export const getApiV3AccountsAccountIdScimV2SchemasHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ include_related: z.string().exactOptional() }),
  response: DetailSCIMListResponseSchema,
})

export const getApiV3AccountsAccountIdScimV2SchemasSchemaUriHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()), schema_uri: z.string() }),
  query: z.object({ include_related: z.string().exactOptional() }),
  response: DetailSCIMResourceTypeResponseSchema,
})

export const getApiV3AccountsAccountIdScimV2ServiceProviderConfigHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ include_related: z.string().exactOptional() }),
})

export const getApiV3AccountsAccountIdScimV2UsersHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ include_related: z.string().exactOptional() }),
  response: ListUserSCIMResponseSchema,
})

export const postApiV3AccountsAccountIdScimV2UsersHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  json: CreateUserSCIMRequestRequestSchema,
  response: DetailUserSCIMResponseSchema,
})

export const getApiV3AccountsAccountIdScimV2UsersUserIdHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()), user_id: z.string() }),
  query: z.object({ include_related: z.string().exactOptional() }),
  response: DetailUserSCIMResponseSchema,
})

export const putApiV3AccountsAccountIdScimV2UsersUserIdHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()), user_id: z.string() }),
  json: ReplaceUserSCIMRequestRequestSchema,
  response: DetailUserSCIMResponseSchema,
})

export const deleteApiV3AccountsAccountIdScimV2UsersUserIdHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()), user_id: z.string() }),
})

export const patchApiV3AccountsAccountIdScimV2UsersUserIdHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()), user_id: z.string() }),
  json: UpdateUserSCIMRequestRequestSchema,
  response: DetailUserSCIMResponseSchema,
})

export const getApiV3AccountsAccountIdSemanticLayerCredentialsIndexHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    include_related: z.string().exactOptional(),
    order_by: z.string().default('id').exactOptional(),
    pk: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    project_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    state: z
      .union([
        z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        z.enum(['active', 'deleted', 'all']),
      ])
      .default('active')
      .exactOptional(),
  }),
  response: SemanticLayerCredentialsListEnvelopedSchema,
})

export const getApiV3AccountsAccountIdServiceTokensIndexHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    include_related: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: ListServiceTokenResponseSchema,
})

export const postApiV3AccountsAccountIdServiceTokensIndexHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  form: z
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
  json: CreateServiceTokenRequestRequestSchema,
  response: DetailCreateServiceTokenResponseSchema,
})

export const getApiV3AccountsAccountIdServiceTokensIdIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({ include_related: z.string().exactOptional() }),
  response: DetailServiceTokenResponseSchema,
})

export const putApiV3AccountsAccountIdServiceTokensIdIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
  }),
  form: UpdateServiceTokenRequestRequestSchema,
  json: UpdateServiceTokenRequestRequestSchema,
  response: DetailServiceTokenResponseSchema,
})

export const deleteApiV3AccountsAccountIdServiceTokensIdIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const getApiV3AccountsAccountIdServiceTokensServiceTokenIdPermissionsIndexHandler =
  defineHandler({
    param: z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      service_token_id: z.coerce.bigint().pipe(z.int64()),
    }),
    query: z.object({ include_related: z.string().exactOptional() }),
    response: ServiceTokenPermissionListEnvelopedSchema,
  })

export const getApiV3AccountsAccountIdUsersIndexHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    group_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    include_related: z.string().exactOptional(),
    license_type: z.enum(['analyst', 'developer', 'it', 'read_only']).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: UserListEnvelopedSchema,
})

export const getApiV3AccountsAccountIdUsersIdIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({ include_related: z.string().exactOptional() }),
  response: DetailAccountUserResponseSchema,
})

export const getApiV3AccountsAccountIdUsersUserIdAccountApikeysIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    user_id: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({ include_related: z.string().exactOptional() }),
  response: ServiceTokenListEnvelopedSchema,
})

export const postApiV3AccountsAccountIdUsersUserIdAccountApikeysIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    user_id: z.coerce.bigint().pipe(z.int64()),
  }),
  form: z
    .object({
      name: z.string().min(1),
      type: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    .meta({ description: 'Request body for creating an account-scoped personal access token.' }),
  json: CreateAccountScopedPATBodyRequestSchema,
  response: DetailCreateAccountScopedPATResponseSchema,
})

export const getApiV3AccountsAccountIdUsersUserIdAccountApikeysIdIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
    user_id: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({ include_related: z.string().exactOptional() }),
  response: AccountScopedPATResponseEnvelopedSchema,
})

export const postApiV3AccountsAccountIdUsersUserIdAccountApikeysIdIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
    user_id: z.coerce.bigint().pipe(z.int64()),
  }),
  form: AccountScopedPATRotateRequestRequestSchema,
  json: AccountScopedPATRotateRequestRequestSchema,
  response: DetailCreateAccountScopedPATResponseSchema,
})

export const deleteApiV3AccountsAccountIdUsersUserIdAccountApikeysIdIndexHandler = defineHandler({
  param: z.object({
    account_id: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
    user_id: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const getApiV3AccountsAccountIdWebhooksEventEventIdHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()), event_id: z.string() }),
  query: z.object({ include_related: z.string().exactOptional() }),
  response: EventResponseEnvelopeSchema,
})

export const getApiV3AccountsAccountIdWebhooksEventEventIdReceiptsHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()), event_id: z.string() }),
  query: z.object({ include_related: z.string().exactOptional() }),
  response: ListWebhooksReceiptsResponseEnvelopeSchema,
})

export const getApiV3AccountsAccountIdWebhooksReceiptReceiptIdHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()), receipt_id: z.string() }),
  query: z.object({ include_related: z.string().exactOptional() }),
  response: GetWebhooksReceiptResponseEnvelopeSchema,
})

export const getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()), subscription_id: z.string() }),
  query: z.object({ include_related: z.string().exactOptional() }),
  response: SubscriptionResponseEnvelopeSchema,
})

export const putApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()), subscription_id: z.string() }),
  form: z.object({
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
    active: z.stringbool().meta({ description: 'Whether or not this Webhook is currently active' }),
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
  json: SubscriptionRequestSchema,
  response: UpdateSubscriptionResponseEnvelopeSchema,
})

export const deleteApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()), subscription_id: z.string() }),
  response: DeleteSubscriptionResponseEnvelopeSchema,
})

export const getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdEventEventIdReceiptHandler =
  defineHandler({
    param: z.object({
      account_id: z.coerce.bigint().pipe(z.int64()),
      event_id: z.string(),
      subscription_id: z.string(),
    }),
    query: z.object({ include_related: z.string().exactOptional() }),
    response: ListWebhooksReceiptsResponseEnvelopeSchema,
  })

export const getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdEventsHandler =
  defineHandler({
    param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()), subscription_id: z.string() }),
    query: z.object({ include_related: z.string().exactOptional() }),
    response: PaginatedWebhooksEventsSchema,
  })

export const getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdTestHandler = defineHandler(
  {
    param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()), subscription_id: z.string() }),
    query: z.object({ include_related: z.string().exactOptional() }),
    response: TestSubscriptionResponseEnvelopeSchema,
  },
)

export const getApiV3AccountsAccountIdWebhooksSubscriptionsHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    include_related: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: PaginatedWebhooksSubscriptionsSchema,
})

export const postApiV3AccountsAccountIdWebhooksSubscriptionsHandler = defineHandler({
  param: z.object({ account_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  form: z.object({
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
    active: z.stringbool().meta({ description: 'Whether or not this Webhook is currently active' }),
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
  json: SubscriptionRequestSchema,
  response: CreateSubscriptionResponseEnvelopeSchema,
})

export const getApiV3AdapterSchemaIndexHandler = defineHandler({
  query: z.object({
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
  response: AdapterSchemaResponseEnvelopedSchema,
})

export const getApiV3UsersUserIdCredentialsIndexHandler = defineHandler({
  param: z.object({ user_id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ include_related: z.string().exactOptional() }),
  response: UserCredentialsListEnvelopedSchema,
})

export const postApiV3UsersUserIdCredentialsIndexHandler = defineHandler({
  param: z.object({ user_id: z.coerce.bigint().pipe(z.int64()) }),
  form: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        examples: [1],
      }),
  }),
  json: UserCredentialsRequestSchema,
  response: UserCredentialsEnvelopedSchema,
})

export const getApiV3UsersUserIdCredentialsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.coerce.bigint().pipe(z.int64()),
    user_id: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({ include_related: z.string().exactOptional() }),
  response: UserCredentialsListEnvelopedSchema,
})

export const postApiV3UsersUserIdCredentialsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.coerce.bigint().pipe(z.int64()),
    user_id: z.coerce.bigint().pipe(z.int64()),
  }),
  form: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        examples: [1],
      }),
  }),
  json: UserCredentialsRequestSchema,
  response: UserCredentialsEnvelopedSchema,
})

export const deleteApiV3UsersUserIdCredentialsIdIndexHandler = defineHandler({
  param: z.object({
    id: z.coerce.bigint().pipe(z.int64()),
    user_id: z.coerce.bigint().pipe(z.int64()),
  }),
})
