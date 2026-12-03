import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const DbtAdapterVersionSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('An enumeration.'),
)

export type DbtAdapterVersion = v.InferOutput<typeof DbtAdapterVersionSchema>

export const SnowflakeConnectionSchema = v.object({
  account: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  database: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  warehouse: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  client_session_keep_alive: v.optional(v.boolean(), false),
  role: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
  allow_sso: v.optional(v.boolean(), false),
  oauth_client_id: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
  oauth_client_secret: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
})

export type SnowflakeConnection = v.InferOutput<typeof SnowflakeConnectionSchema>

export const PostgresConnectionSchema = v.object({
  hostname: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  dbname: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(63)),
  port: v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(65535)), 5432),
  retries: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10))),
})

export type PostgresConnection = v.InferOutput<typeof PostgresConnectionSchema>

export const RedshiftConnectionSchema = v.object({
  hostname: v.string(),
  dbname: v.string(),
  port: v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(65535)), 5439),
  retries: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10))),
})

export type RedshiftConnection = v.InferOutput<typeof RedshiftConnectionSchema>

export const SchemasAdaptersBigqueryV0ConnectionSchemaPrioritySchema = v.pipe(
  v.picklist(['interactive', 'batch']),
  v.description('An enumeration.'),
)

export type SchemasAdaptersBigqueryV0ConnectionSchemaPriority = v.InferOutput<
  typeof SchemasAdaptersBigqueryV0ConnectionSchemaPrioritySchema
>

export const BigqueryConnectionSchema = v.object({
  project_id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  timeout_seconds: v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(86400)),
  private_key_id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  private_key: v.pipe(v.string(), v.metadata({ writeOnly: true })),
  client_email: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  client_id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  auth_uri: v.string(),
  token_uri: v.string(),
  auth_provider_x509_cert_url: v.string(),
  client_x509_cert_url: v.string(),
  priority: v.optional(SchemasAdaptersBigqueryV0ConnectionSchemaPrioritySchema),
  scopes: v.optional(v.array(v.string())),
  location: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
  maximum_bytes_billed: v.optional(v.pipe(v.number(), v.integer())),
  execution_project: v.optional(v.string()),
  impersonate_service_account: v.optional(v.string()),
  retries: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(60)), 1),
  job_retry_deadline_seconds: v.optional(v.pipe(v.number(), v.integer())),
  job_creation_timeout_seconds: v.optional(v.pipe(v.number(), v.integer())),
  application_id: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
  application_secret: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
  gcs_bucket: v.optional(v.string()),
  dataproc_region: v.optional(v.string()),
  dataproc_cluster_name: v.optional(v.string()),
  api_endpoint: v.optional(v.string()),
})

export type BigqueryConnection = v.InferOutput<typeof BigqueryConnectionSchema>

export const DeploymentEnvironmentAuthTypeSchema = v.pipe(
  v.picklist(['service-account-json', 'external-oauth-wif']),
  v.description('An enumeration.'),
)

export type DeploymentEnvironmentAuthType = v.InferOutput<
  typeof DeploymentEnvironmentAuthTypeSchema
>

export const SchemasAdaptersBigqueryV1ConnectionSchemaPrioritySchema = v.pipe(
  v.picklist(['interactive', 'batch']),
  v.description('An enumeration.'),
)

export type SchemasAdaptersBigqueryV1ConnectionSchemaPriority = v.InferOutput<
  typeof SchemasAdaptersBigqueryV1ConnectionSchemaPrioritySchema
>

export const BigqueryConnectionV1Schema = v.object({
  deployment_env_auth_type: v.optional(DeploymentEnvironmentAuthTypeSchema, 'service-account-json'),
  project_id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  private_key_id: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
  private_key: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
  client_email: v.optional(v.pipe(v.string(), v.maxCodePoints(1024))),
  client_id: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
  auth_uri: v.optional(v.string()),
  token_uri: v.optional(v.string()),
  auth_provider_x509_cert_url: v.optional(v.string()),
  client_x509_cert_url: v.optional(v.string()),
  job_execution_timeout_seconds: v.optional(
    v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(86400)),
  ),
  priority: v.optional(SchemasAdaptersBigqueryV1ConnectionSchemaPrioritySchema),
  scopes: v.optional(v.array(v.string())),
  location: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
  maximum_bytes_billed: v.optional(v.pipe(v.number(), v.integer())),
  execution_project: v.optional(v.string()),
  impersonate_service_account: v.optional(v.string()),
  retries: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(60))),
  job_retry_deadline_seconds: v.optional(v.pipe(v.number(), v.integer())),
  job_creation_timeout_seconds: v.optional(v.pipe(v.number(), v.integer())),
  application_id: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
  application_secret: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
  gcs_bucket: v.optional(v.string()),
  dataproc_region: v.optional(v.string()),
  dataproc_cluster_name: v.optional(v.string()),
  api_endpoint: v.optional(v.string()),
  adapter_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Deprecated, use credentials.adapter_version'),
    ),
  ),
})

export type BigqueryConnectionV1 = v.InferOutput<typeof BigqueryConnectionV1Schema>

export const ClickHouseConnectionSchema = v.object({
  host: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  port: v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(65535)), 8443),
  database: v.optional(v.pipe(v.string(), v.maxCodePoints(255)), ''),
  adapter_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Deprecated, use credentials.adapter_version'),
    ),
  ),
})

export type ClickHouseConnection = v.InferOutput<typeof ClickHouseConnectionSchema>

export const DatabricksConnectionSchema = v.object({
  host: v.pipe(v.string(), v.regex(/.*databricks.*/)),
  http_path: v.pipe(v.string(), v.regex(/^(\/sql\/|sql\/)/)),
  catalog: v.optional(v.string(), ''),
  client_id: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
  client_secret: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
  scopes: v.optional(v.array(v.string())),
  adapter_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Deprecated, use connection_details.adapter_version'),
    ),
  ),
})

export type DatabricksConnection = v.InferOutput<typeof DatabricksConnectionSchema>

export const MethodSchema = v.pipe(v.literal('odbc'), v.description('An enumeration.'))

export type Method = v.InferOutput<typeof MethodSchema>

export const DatabricksSparkConnectionSchema = v.object({
  host: v.string(),
  method: v.optional(MethodSchema, 'odbc'),
  port: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)), 443),
  cluster: v.optional(v.string(), ''),
  endpoint: v.optional(v.string(), ''),
  driver: v.optional(v.string(), '/opt/simba/spark/lib/64/libsparkodbc_sb64.so'),
  organization: v.optional(v.string(), ''),
  user: v.optional(v.string(), ''),
  adapter_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Deprecated, use connection_details.adapter_version'),
    ),
  ),
})

export type DatabricksSparkConnection = v.InferOutput<typeof DatabricksSparkConnectionSchema>

export const TrinoConnectionSchema = v.object({
  host: v.string(),
  method: v.optional(v.string(), 'ldap'),
  port: v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(65535)), 443),
  adapter_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Deprecated, use connection_details.adapter_version'),
    ),
  ),
})

export type TrinoConnection = v.InferOutput<typeof TrinoConnectionSchema>

export const FabricConnectionSchema = v.object({
  server: v.string(),
  database: v.string(),
  driver: v.optional(v.string(), 'ODBC Driver 18 for SQL Server'),
  port: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)), 1433),
  retries: v.optional(v.pipe(v.number(), v.integer()), 1),
  login_timeout: v.optional(v.pipe(v.number(), v.integer()), 0),
  query_timeout: v.optional(v.pipe(v.number(), v.integer()), 0),
  adapter_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Deprecated, use connection_details.adapter_version'),
    ),
  ),
})

export type FabricConnection = v.InferOutput<typeof FabricConnectionSchema>

export const SynapseConnectionSchema = v.object({
  host: v.string(),
  database: v.string(),
  driver: v.optional(v.string(), 'ODBC Driver 18 for SQL Server'),
  port: v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(65535)), 1433),
  retries: v.optional(v.pipe(v.number(), v.integer()), 1),
  login_timeout: v.optional(v.pipe(v.number(), v.integer()), 0),
  query_timeout: v.optional(v.pipe(v.number(), v.integer()), 0),
  adapter_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Deprecated, use connection_details.adapter_version'),
    ),
  ),
})

export type SynapseConnection = v.InferOutput<typeof SynapseConnectionSchema>

export const ConnectionMethodSchema = v.pipe(
  v.picklist(['http', 'thrift']),
  v.description('An enumeration.'),
)

export type ConnectionMethod = v.InferOutput<typeof ConnectionMethodSchema>

export const ApacheSparkConnectionSchema = v.object({
  host: v.string(),
  cluster: v.string(),
  method: v.optional(ConnectionMethodSchema, 'http'),
  connect_timeout: v.optional(v.pipe(v.number(), v.integer()), 10),
  connect_retries: v.optional(v.pipe(v.number(), v.integer()), 0),
  organization: v.optional(v.string(), ''),
  user: v.optional(v.string(), ''),
  auth: v.optional(v.string(), ''),
  kerberos_service_name: v.optional(v.string(), ''),
  port: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)), 443),
  adapter_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Deprecated, use connection_details.adapter_version'),
    ),
  ),
})

export type ApacheSparkConnection = v.InferOutput<typeof ApacheSparkConnectionSchema>

export const AthenaConnectionSchema = v.object({
  region_name: v.string(),
  database: v.string(),
  work_group: v.optional(v.string()),
  spark_work_group: v.optional(v.string()),
  s3_staging_dir: v.string(),
  s3_data_dir: v.optional(v.string()),
  s3_data_naming: v.optional(v.string()),
  s3_tmp_table_dir: v.optional(v.string()),
  poll_interval: v.optional(v.pipe(v.number(), v.integer())),
  num_retries: v.optional(v.pipe(v.number(), v.integer())),
  num_boto3_retries: v.optional(v.pipe(v.number(), v.integer())),
  num_iceberg_retries: v.optional(v.pipe(v.number(), v.integer())),
  adapter_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Deprecated, use connection_details.adapter_version'),
    ),
  ),
})

export type AthenaConnection = v.InferOutput<typeof AthenaConnectionSchema>

export const SchemasAdaptersSalesforceConnectionSchemaAuthTypeSchema = v.pipe(
  v.literal('jwt_bearer'),
  v.description('An enumeration.'),
)

export type SchemasAdaptersSalesforceConnectionSchemaAuthType = v.InferOutput<
  typeof SchemasAdaptersSalesforceConnectionSchemaAuthTypeSchema
>

export const SalesforceConnectionSchema = v.object({
  login_url: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  database: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)), 'default'),
  data_transform_run_timeout: v.optional(v.pipe(v.number(), v.integer()), 180000),
  auth_type: v.optional(SchemasAdaptersSalesforceConnectionSchemaAuthTypeSchema, 'jwt_bearer'),
  adapter_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Deprecated, use connection_details.adapter_version'),
    ),
  ),
})

export type SalesforceConnection = v.InferOutput<typeof SalesforceConnectionSchema>

export const TeradataConnectionSchema = v.object({
  port: v.optional(v.string()),
  tmode: v.optional(v.literal('ANSI'), 'ANSI'),
  host: v.string(),
  retries: v.optional(v.pipe(v.number(), v.integer())),
  request_timeout: v.optional(v.pipe(v.number(), v.integer())),
  adapter_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Deprecated, use connection_details.adapter_version'),
    ),
  ),
})

export type TeradataConnection = v.InferOutput<typeof TeradataConnectionSchema>

export const AccountConnectionCreateBodyRequestSchema = v.pipe(
  v.strictObject({
    account_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The account the connection is associated with'),
    ),
    name: v.pipe(v.string(), v.description('The name of the connection')),
    adapter_version: v.pipe(
      DbtAdapterVersionSchema,
      v.description(
        'Identifies the warehouse and version of its adapter. Please note that Clickhouse is in private beta; to request access, contact your account representative.',
      ),
    ),
    private_link_endpoint_id: v.optional(v.string()),
    is_ssh_tunnel_enabled: v.optional(v.boolean(), false),
    oauth_configuration_id: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    config: v.pipe(
      v.union([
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
      ]),
      v.description('The adapter-specific configuration for the connection'),
    ),
  }),
  v.description(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  ),
)

export type AccountConnectionCreateBodyRequest = v.InferOutput<
  typeof AccountConnectionCreateBodyRequestSchema
>

export const AccountConnectionDetailSchema = v.object({
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  account_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The account the connection is associated with'),
  ),
  name: v.pipe(v.string(), v.description('The name of the connection')),
  adapter_version: v.pipe(
    DbtAdapterVersionSchema,
    v.description('Identifies the warehouse and version of its adapter'),
  ),
  private_link_endpoint_id: v.optional(v.string()),
  is_ssh_tunnel_enabled: v.optional(v.boolean(), false),
  oauth_redirect_uri: v.pipe(
    v.string(),
    v.description(
      'If OAuth is enabled for this connection, this field is used internally by dbt Cloud',
    ),
  ),
  oauth_configuration_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  is_configured_for_native_oauth: v.optional(v.boolean()),
  platform_metadata_credentials_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  analytics_credentials_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  config: v.pipe(
    v.union([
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
    ]),
    v.description('The adapter-specific configuration for the connection'),
  ),
})

export type AccountConnectionDetail = v.InferOutput<typeof AccountConnectionDetailSchema>

export const StatusSchema = v.object({
  code: v.optional(v.pipe(v.number(), v.integer())),
  is_success: v.optional(v.boolean()),
  user_message: v.optional(v.string()),
  developer_message: v.optional(v.string(), ''),
})

export type Status = v.InferOutput<typeof StatusSchema>

export const AccountConnectionDetailResponseSchema = v.object({
  status: v.optional(StatusSchema),
  data: AccountConnectionDetailSchema,
  extra: v.optional(v.object({})),
  error_code: v.optional(v.pipe(v.number(), v.integer())),
})

export type AccountConnectionDetailResponse = v.InferOutput<
  typeof AccountConnectionDetailResponseSchema
>

export const AccountConnectionListSchema = v.object({
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  account_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The account the connection is associated with'),
  ),
  name: v.pipe(v.string(), v.description('The name of the connection')),
  adapter_version: v.pipe(
    DbtAdapterVersionSchema,
    v.description('Identifies the warehouse and version of its adapter'),
  ),
  private_link_endpoint_id: v.optional(v.string()),
  is_ssh_tunnel_enabled: v.optional(v.boolean(), false),
  oauth_configuration_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The OAuth Configuration associated with this connection. When set,developer credentials leveraging OAuth may be created.',
      ),
    ),
  ),
  environment__count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The number of environments using this connection'),
  ),
  platform_metadata_credentials_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  analytics_credentials_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  config: v.optional(
    v.pipe(
      v.union([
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
      ]),
      v.description(
        'This field will always be null in list responses. To retrieve connection configuration details, use the Retrieve Account Connection endpoint instead.',
      ),
    ),
  ),
})

export type AccountConnectionList = v.InferOutput<typeof AccountConnectionListSchema>

export const AccountConnectionListResponseSchema = v.object({
  status: v.optional(StatusSchema),
  data: AccountConnectionListSchema,
  extra: v.optional(v.object({})),
  error_code: v.optional(v.pipe(v.number(), v.integer())),
})

export type AccountConnectionListResponse = v.InferOutput<
  typeof AccountConnectionListResponseSchema
>

export const OptionalSnowflakeConnectionSchema = v.partial(
  v.object({
    account: v.string(),
    database: v.string(),
    warehouse: v.string(),
    client_session_keep_alive: v.boolean(),
    role: v.string(),
    allow_sso: v.boolean(),
    oauth_client_id: v.pipe(v.string(), v.metadata({ writeOnly: true })),
    oauth_client_secret: v.pipe(v.string(), v.metadata({ writeOnly: true })),
  }),
)

export type OptionalSnowflakeConnection = v.InferOutput<typeof OptionalSnowflakeConnectionSchema>

export const OptionalPostgresConnectionSchema = v.partial(
  v.object({
    hostname: v.string(),
    dbname: v.string(),
    port: v.pipe(v.number(), v.integer()),
    retries: v.pipe(v.number(), v.integer()),
  }),
)

export type OptionalPostgresConnection = v.InferOutput<typeof OptionalPostgresConnectionSchema>

export const OptionalRedshiftConnectionSchema = v.partial(
  v.object({
    hostname: v.string(),
    dbname: v.string(),
    port: v.pipe(v.number(), v.integer()),
    retries: v.pipe(v.number(), v.integer()),
  }),
)

export type OptionalRedshiftConnection = v.InferOutput<typeof OptionalRedshiftConnectionSchema>

export const OptionalBigqueryConnectionSchema = v.partial(
  v.object({
    project_id: v.string(),
    timeout_seconds: v.pipe(v.number(), v.integer()),
    private_key_id: v.string(),
    private_key: v.pipe(v.string(), v.metadata({ writeOnly: true })),
    client_email: v.string(),
    client_id: v.string(),
    auth_uri: v.string(),
    token_uri: v.string(),
    auth_provider_x509_cert_url: v.string(),
    client_x509_cert_url: v.string(),
    priority: SchemasAdaptersBigqueryV0ConnectionSchemaPrioritySchema,
    scopes: v.array(v.string()),
    location: v.string(),
    maximum_bytes_billed: v.pipe(v.number(), v.integer()),
    execution_project: v.string(),
    impersonate_service_account: v.string(),
    retries: v.pipe(v.number(), v.integer()),
    job_retry_deadline_seconds: v.pipe(v.number(), v.integer()),
    job_creation_timeout_seconds: v.pipe(v.number(), v.integer()),
    application_id: v.pipe(v.string(), v.metadata({ writeOnly: true })),
    application_secret: v.pipe(v.string(), v.metadata({ writeOnly: true })),
    gcs_bucket: v.string(),
    dataproc_region: v.string(),
    dataproc_cluster_name: v.string(),
    api_endpoint: v.string(),
  }),
)

export type OptionalBigqueryConnection = v.InferOutput<typeof OptionalBigqueryConnectionSchema>

export const OptionalBigqueryConnectionV1Schema = v.partial(
  v.object({
    deployment_env_auth_type: DeploymentEnvironmentAuthTypeSchema,
    project_id: v.string(),
    private_key_id: v.string(),
    private_key: v.pipe(v.string(), v.metadata({ writeOnly: true })),
    client_email: v.string(),
    client_id: v.string(),
    auth_uri: v.string(),
    token_uri: v.string(),
    auth_provider_x509_cert_url: v.string(),
    client_x509_cert_url: v.string(),
    job_execution_timeout_seconds: v.pipe(v.number(), v.integer()),
    priority: SchemasAdaptersBigqueryV1ConnectionSchemaPrioritySchema,
    scopes: v.array(v.string()),
    location: v.string(),
    maximum_bytes_billed: v.pipe(v.number(), v.integer()),
    execution_project: v.string(),
    impersonate_service_account: v.string(),
    retries: v.pipe(v.number(), v.integer()),
    job_retry_deadline_seconds: v.pipe(v.number(), v.integer()),
    job_creation_timeout_seconds: v.pipe(v.number(), v.integer()),
    application_id: v.pipe(v.string(), v.metadata({ writeOnly: true })),
    application_secret: v.pipe(v.string(), v.metadata({ writeOnly: true })),
    gcs_bucket: v.string(),
    dataproc_region: v.string(),
    dataproc_cluster_name: v.string(),
    api_endpoint: v.string(),
    adapter_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type OptionalBigqueryConnectionV1 = v.InferOutput<typeof OptionalBigqueryConnectionV1Schema>

export const OptionalClickHouseConnectionSchema = v.partial(
  v.object({
    host: v.string(),
    port: v.pipe(v.number(), v.integer()),
    database: v.string(),
    adapter_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type OptionalClickHouseConnection = v.InferOutput<typeof OptionalClickHouseConnectionSchema>

export const OptionalDatabricksConnectionSchema = v.partial(
  v.object({
    host: v.string(),
    http_path: v.string(),
    catalog: v.string(),
    client_id: v.pipe(v.string(), v.metadata({ writeOnly: true })),
    client_secret: v.pipe(v.string(), v.metadata({ writeOnly: true })),
    scopes: v.array(v.string()),
    adapter_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type OptionalDatabricksConnection = v.InferOutput<typeof OptionalDatabricksConnectionSchema>

export const OptionalDatabricksSparkConnectionSchema = v.partial(
  v.object({
    host: v.string(),
    method: MethodSchema,
    port: v.pipe(v.number(), v.integer()),
    cluster: v.string(),
    endpoint: v.string(),
    driver: v.string(),
    organization: v.string(),
    user: v.string(),
    adapter_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type OptionalDatabricksSparkConnection = v.InferOutput<
  typeof OptionalDatabricksSparkConnectionSchema
>

export const OptionalTrinoConnectionSchema = v.partial(
  v.object({
    host: v.string(),
    method: v.string(),
    port: v.pipe(v.number(), v.integer()),
    adapter_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type OptionalTrinoConnection = v.InferOutput<typeof OptionalTrinoConnectionSchema>

export const OptionalFabricConnectionSchema = v.partial(
  v.object({
    server: v.string(),
    database: v.string(),
    driver: v.string(),
    port: v.pipe(v.number(), v.integer()),
    retries: v.pipe(v.number(), v.integer()),
    login_timeout: v.pipe(v.number(), v.integer()),
    query_timeout: v.pipe(v.number(), v.integer()),
    adapter_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type OptionalFabricConnection = v.InferOutput<typeof OptionalFabricConnectionSchema>

export const OptionalSynapseConnectionSchema = v.partial(
  v.object({
    host: v.string(),
    database: v.string(),
    driver: v.string(),
    port: v.pipe(v.number(), v.integer()),
    retries: v.pipe(v.number(), v.integer()),
    login_timeout: v.pipe(v.number(), v.integer()),
    query_timeout: v.pipe(v.number(), v.integer()),
    adapter_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type OptionalSynapseConnection = v.InferOutput<typeof OptionalSynapseConnectionSchema>

export const OptionalApacheSparkConnectionSchema = v.partial(
  v.object({
    host: v.string(),
    cluster: v.string(),
    method: ConnectionMethodSchema,
    connect_timeout: v.pipe(v.number(), v.integer()),
    connect_retries: v.pipe(v.number(), v.integer()),
    organization: v.string(),
    user: v.string(),
    auth: v.string(),
    kerberos_service_name: v.string(),
    port: v.pipe(v.number(), v.integer()),
    adapter_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type OptionalApacheSparkConnection = v.InferOutput<
  typeof OptionalApacheSparkConnectionSchema
>

export const OptionalAthenaConnectionSchema = v.partial(
  v.object({
    region_name: v.string(),
    database: v.string(),
    work_group: v.string(),
    spark_work_group: v.string(),
    s3_staging_dir: v.string(),
    s3_data_dir: v.string(),
    s3_data_naming: v.string(),
    s3_tmp_table_dir: v.string(),
    poll_interval: v.pipe(v.number(), v.integer()),
    num_retries: v.pipe(v.number(), v.integer()),
    num_boto3_retries: v.pipe(v.number(), v.integer()),
    num_iceberg_retries: v.pipe(v.number(), v.integer()),
    adapter_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type OptionalAthenaConnection = v.InferOutput<typeof OptionalAthenaConnectionSchema>

export const OptionalSalesforceConnectionSchema = v.partial(
  v.object({
    login_url: v.string(),
    database: v.string(),
    data_transform_run_timeout: v.pipe(v.number(), v.integer()),
    auth_type: SchemasAdaptersSalesforceConnectionSchemaAuthTypeSchema,
    adapter_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type OptionalSalesforceConnection = v.InferOutput<typeof OptionalSalesforceConnectionSchema>

export const OptionalTeradataConnectionSchema = v.partial(
  v.object({
    port: v.string(),
    tmode: v.string(),
    host: v.string(),
    retries: v.pipe(v.number(), v.integer()),
    request_timeout: v.pipe(v.number(), v.integer()),
    adapter_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type OptionalTeradataConnection = v.InferOutput<typeof OptionalTeradataConnectionSchema>

export const AccountConnectionUpdateBodyRequestSchema = v.pipe(
  v.strictObject({
    account_id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The account the connection is associated with'),
      ),
    ),
    name: v.optional(v.pipe(v.string(), v.description('The name of the connection'))),
    private_link_endpoint_id: v.optional(v.string()),
    is_ssh_tunnel_enabled: v.optional(v.boolean(), false),
    oauth_configuration_id: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    config: v.optional(
      v.pipe(
        v.union([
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
        ]),
        v.description('The adapter-specific configuration for the connection'),
      ),
    ),
  }),
  v.description(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  ),
)

export type AccountConnectionUpdateBodyRequest = v.InferOutput<
  typeof AccountConnectionUpdateBodyRequestSchema
>

export const PlanEnumSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    '* `bc_2027` - BC_2027\n* `cancelled` - CANCELLED\n* `cancelled_2022` - CANCELLED_2022\n* `cancelled_2025` - CANCELLED_2025\n* `developer` - DEVELOPER\n* `developer_2022` - DEVELOPER_2022\n* `enterprise` - ENTERPRISE\n* `enterprise_2025` - ENTERPRISE_2025\n* `enterprise_plus_2025` - ENTERPRISE_PLUS_2025\n* `free` - FREE\n* `starter_2025` - STARTER_2025\n* `team` - TEAM\n* `team_2022` - TEAM_2022\n* `team_annual` - TEAM_ANNUAL\n* `trial` - TRIAL\n* `trial_2022` - TRIAL_2022\n* `trial_2025` - TRIAL_2025\n* `usage_2026` - USAGE_2026\n* `usage_managed_2026` - USAGE_MANAGED_2026',
  ),
)

export type PlanEnum = v.InferOutput<typeof PlanEnumSchema>

export const LockCauseEnumSchema = v.pipe(
  v.picklist([
    'trial_expired',
    'cancelled',
    'unpaid',
    'provisioned_team_annual',
    'other',
    'migrated',
    'workshop',
    'frozen',
  ]),
  v.description(
    '* `trial_expired` - TRIAL_EXPIRED\n* `cancelled` - CANCELLED\n* `unpaid` - UNPAID\n* `provisioned_team_annual` - PROVISIONED_TEAM_ANNUAL\n* `other` - OTHER\n* `migrated` - MIGRATED\n* `workshop` - WORKSHOP\n* `frozen` - FROZEN',
  ),
)

export type LockCauseEnum = v.InferOutput<typeof LockCauseEnumSchema>

export const DefaultLicenseTypeEnumSchema = v.pipe(
  v.picklist(['developer', 'read_only', 'analyst', 'it']),
  v.description(
    '* `developer` - DEVELOPER\n* `read_only` - READ_ONLY\n* `analyst` - ANALYST\n* `it` - IT',
  ),
)

export type DefaultLicenseTypeEnum = v.InferOutput<typeof DefaultLicenseTypeEnumSchema>

export const GroupSchema = v.object({
  account_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  name: v.string(),
  state: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
  assign_by_default: v.boolean(),
  sso_mapping_groups: v.optional(v.array(v.string())),
})

export type Group = v.InferOutput<typeof GroupSchema>

export const AccountResponseSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.metadata({ readOnly: true }),
  ),
  name: v.optional(v.pipe(v.string(), v.description('The name of the account'))),
  plan: v.pipe(
    PlanEnumSchema,
    v.description(
      'The active plan type for the account\n\n* `bc_2027` - BC_2027\n* `cancelled` - CANCELLED\n* `cancelled_2022` - CANCELLED_2022\n* `cancelled_2025` - CANCELLED_2025\n* `developer` - DEVELOPER\n* `developer_2022` - DEVELOPER_2022\n* `enterprise` - ENTERPRISE\n* `enterprise_2025` - ENTERPRISE_2025\n* `enterprise_plus_2025` - ENTERPRISE_PLUS_2025\n* `free` - FREE\n* `starter_2025` - STARTER_2025\n* `team` - TEAM\n* `team_2022` - TEAM_2022\n* `team_annual` - TEAM_ANNUAL\n* `trial` - TRIAL\n* `trial_2022` - TRIAL_2022\n* `trial_2025` - TRIAL_2025\n* `usage_2026` - USAGE_2026\n* `usage_managed_2026` - USAGE_MANAGED_2026',
    ),
    v.metadata({ readOnly: true }),
  ),
  run_slots: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 1),
    v.description('The total number of run slots the account may use'),
    v.metadata({ readOnly: true }),
  ),
  developer_seats: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 0),
    v.description('The total number of developer seats the account may use'),
    v.metadata({ readOnly: true }),
  ),
  it_seats: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 0),
    v.description('The total number of IT seats the account may use'),
    v.metadata({ readOnly: true }),
  ),
  explorer_seats: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 0),
    v.description('The total number of explorer seats the account may use'),
    v.metadata({ readOnly: true }),
  ),
  analyst_seats: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 0),
    v.description('The total number of pre-purchased analyst seats for the account'),
    v.metadata({ readOnly: true }),
  ),
  read_only_seats: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 0),
    v.description('The total number of Read Only seats the account may use'),
    v.metadata({ readOnly: true }),
  ),
  locked: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Whether the account is currently locked'),
    v.metadata({ readOnly: true }),
  ),
  lock_reason: v.pipe(
    v.string(),
    v.description('Why the account is locked'),
    v.metadata({ readOnly: true }),
  ),
  lock_cause: v.pipe(
    LockCauseEnumSchema,
    v.description(
      'Why the account is locked\n\n* `trial_expired` - TRIAL_EXPIRED\n* `cancelled` - CANCELLED\n* `unpaid` - UNPAID\n* `provisioned_team_annual` - PROVISIONED_TEAM_ANNUAL\n* `other` - OTHER\n* `migrated` - MIGRATED\n* `workshop` - WORKSHOP\n* `frozen` - FROZEN',
    ),
    v.metadata({ readOnly: true }),
  ),
  unlocked_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
  pending_cancel: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Whether the account is pending cancellation'),
    v.metadata({ readOnly: true }),
  ),
  billing_email_address: v.pipe(
    v.string(),
    v.description('The email address to send billing notifications to'),
    v.metadata({ readOnly: true }),
  ),
  pod_memory_request_mebibytes: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 600),
    v.description('The amount of memory (in MiB) to request for run pods'),
    v.metadata({ readOnly: true }),
  ),
  develop_pod_memory_request_mebibytes: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 0),
    v.description('The amount of memory (in MiB) to request for develop pods'),
    v.metadata({ readOnly: true }),
  ),
  run_duration_limit_seconds: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 86400),
    v.description(
      'The maximum duration that a run may is permitted to execute for before it is terminated',
    ),
    v.metadata({ readOnly: true }),
  ),
  queue_limit: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 50),
    v.description('The maximum number of runs that may be queued at once'),
    v.metadata({ readOnly: true }),
  ),
  enterprise_login_slug: v.pipe(
    v.string(),
    v.description('The enterprise login URL, if available'),
    v.metadata({ readOnly: true }),
  ),
  business_critical: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Whether this account is on a Business Critical plan'),
    v.metadata({ readOnly: true }),
  ),
  default_license_type: v.pipe(
    v.optional(DefaultLicenseTypeEnumSchema, 'read_only'),
    v.description(
      "The license type assigned to new users provisioned onto this account when no other license type is determined (e.g. no SSO group mapping, SCIM payload, or existing invite). Analyst and IT can only be set when the account's plan includes that license type.\n\n* `developer` - DEVELOPER\n* `read_only` - READ_ONLY\n* `analyst` - ANALYST\n* `it` - IT",
    ),
  ),
  starter_repo_url: v.pipe(
    v.string(),
    v.description('If defined, the URL used to initialize new dbt projects'),
    v.metadata({ readOnly: true }),
  ),
  git_auth_level: v.pipe(v.string(), v.metadata({ readOnly: true })),
  identifier: v.pipe(
    v.string(),
    v.description('A globally unique (cross-cell) identifier'),
    v.metadata({ readOnly: true }),
  ),
  trial_end_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
  static_subdomain: v.pipe(v.string(), v.metadata({ readOnly: true })),
  vanity_subdomain: v.pipe(v.string(), v.metadata({ readOnly: true })),
  run_locked_until: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
  state: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 1),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
  docs_job_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('(Deprecated)'),
    ),
  ),
  freshness_job_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('(Deprecated)'),
    ),
  ),
  copilot_locked_until: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('When copilot will be enabled again for the account'),
    v.metadata({ readOnly: true }),
  ),
  agent_credit_locked: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      "True when the account's agent-credit balance is depleted and dbt-owned-key agent calls should be refused. Cleared on successful top-up.",
    ),
    v.metadata({ readOnly: true }),
  ),
  account_migration_events: v.pipe(
    v.array(v.any()),
    v.description('(Deprecated)'),
    v.metadata({ readOnly: true }),
  ),
  groups: v.pipe(
    v.optional(v.array(GroupSchema), []),
    v.description('The user groups in the account'),
    v.metadata({ readOnly: true }),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type AccountResponse = v.InferOutput<typeof AccountResponseSchema>

export const CustomPaginationSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of items in the current page'),
  ),
  total_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total number of items')),
})

export type CustomPagination = v.InferOutput<typeof CustomPaginationSchema>

export const ExtraSchema = v.object({
  filters: v.pipe(v.record(v.string(), v.any()), v.description('Filters applied to the request')),
  order_by: v.pipe(v.string(), v.description('Ordering applied to the request')),
  pagination: CustomPaginationSchema,
})

export type Extra = v.InferOutput<typeof ExtraSchema>

export const ResponseStatusSchema = v.object({
  code: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 200), v.description('HTTP status code')),
  is_success: v.pipe(v.boolean(), v.description('Whether the request was successful or not')),
  user_message: v.pipe(v.string(), v.description('End-user friendly success or error message')),
  developer_message: v.pipe(
    v.string(),
    v.description('Developer friendly success or error message'),
  ),
})

export type ResponseStatus = v.InferOutput<typeof ResponseStatusSchema>

export const AccountListEnvelopedSchema = v.object({
  data: v.array(AccountResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type AccountListEnveloped = v.InferOutput<typeof AccountListEnvelopedSchema>

export const UserSchema = v.object({ first_name: v.string(), last_name: v.string() })

export type User = v.InferOutput<typeof UserSchema>

export const Type34eEnumSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  v.description('* `1` - CLOUD_CLI\n* `2` - GENERAL\n* `3` - NATIVE_APP_USER_LINK\n* `4` - SCIM'),
)

export type Type34eEnum = v.InferOutput<typeof Type34eEnumSchema>

export const PermissionSetEnumSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    '* `account_admin` - ACCOUNT_ADMIN\n* `account_viewer` - ACCOUNT_VIEWER\n* `admin` - ADMIN\n* `analyst` - ANALYST\n* `analyst_read` - ANALYST_READ\n* `billing_admin` - BILLING_ADMIN\n* `cost_insights_admin` - COST_INSIGHTS_ADMIN\n* `cost_insights_viewer` - COST_INSIGHTS_VIEWER\n* `cost_management_admin` - COST_MANAGEMENT_ADMIN\n* `cost_management_viewer` - COST_MANAGEMENT_VIEWER\n* `database_admin` - DATABASE_ADMIN\n* `developer` - DEVELOPER\n* `fusion_admin` - V2_MIGRATION_ADMIN\n* `git_admin` - GIT_ADMIN\n* `job_admin` - JOB_ADMIN\n* `job_creator` - JOB_CREATOR\n* `job_runner` - JOB_RUNNER\n* `job_viewer` - JOB_VIEWER\n* `manage_marketplace_apps` - MANAGE_MARKETPLACE_APPS\n* `member` - MEMBER\n* `metadata_only` - METADATA_ONLY\n* `notification_manager` - NOTIFICATION_MANAGER\n* `owner` - OWNER\n* `project_creator` - PROJECT_CREATOR\n* `readonly` - READONLY\n* `scim_only` - SCIM_ONLY\n* `security_admin` - SECURITY_ADMIN\n* `semantic_layer_only` - SEMANTIC_LAYER_ONLY\n* `stakeholder` - STAKEHOLDER\n* `team_admin` - TEAM_ADMIN\n* `webhooks_only` - WEBHOOKS_ONLY',
  ),
)

export type PermissionSetEnum = v.InferOutput<typeof PermissionSetEnumSchema>

export const ServiceTokenPermissionSchema = v.object({
  account_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  service_token_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  project_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  all_projects: v.boolean(),
  permission_set: PermissionSetEnumSchema,
  state: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
  writable_environment_categories: v.pipe(
    v.array(v.string()),
    v.description(
      'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
    ),
  ),
})

export type ServiceTokenPermission = v.InferOutput<typeof ServiceTokenPermissionSchema>

export const AccountScopedPATResponseSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.metadata({ readOnly: true }),
  ),
  account_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  uid: v.optional(v.string()),
  name: v.optional(v.string()),
  token: v.optional(v.string()),
  state: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 1),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
  token_string: v.pipe(v.string(), v.metadata({ readOnly: true })),
  last_used: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
  last_identify: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
  user_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  user: v.optional(UserSchema),
  type: v.optional(Type34eEnumSchema),
  expires_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  metadata_only: v.optional(v.boolean(), false),
  webhooks_only: v.optional(v.boolean(), false),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
  service_token_permissions: v.pipe(
    v.optional(v.array(ServiceTokenPermissionSchema), []),
    v.metadata({ readOnly: true }),
  ),
})

export type AccountScopedPATResponse = v.InferOutput<typeof AccountScopedPATResponseSchema>

export const AccountScopedPATResponseEnvelopedSchema = v.object({
  data: AccountScopedPATResponseSchema,
  status: ResponseStatusSchema,
})

export type AccountScopedPATResponseEnveloped = v.InferOutput<
  typeof AccountScopedPATResponseEnvelopedSchema
>

export const AccountScopedPATRotateRequestRequestSchema = v.partial(
  v.object({
    expires_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type AccountScopedPATRotateRequestRequest = v.InferOutput<
  typeof AccountScopedPATRotateRequestRequestSchema
>

export const LicenseTypeSchema = v.pipe(
  v.picklist(['developer', 'read_only', 'analyst', 'it']),
  v.description('An enumeration.'),
)

export type LicenseType = v.InferOutput<typeof LicenseTypeSchema>

export const AccountUserLicenseSchema = v.object({
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  license_type: LicenseTypeSchema,
})

export type AccountUserLicense = v.InferOutput<typeof AccountUserLicenseSchema>

export const AccountUserSchema = v.object({
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  email: v.pipe(v.string(), v.description('The email address of the user')),
  first_name: v.pipe(v.string(), v.description('The first name of the user')),
  last_name: v.pipe(v.string(), v.description('The last name of the user')),
  fullname: v.pipe(v.string(), v.description('The full name of the user')),
  email_verified: v.pipe(v.boolean(), v.description('Whether the user has verified their email')),
  license: v.pipe(
    AccountUserLicenseSchema,
    v.description('The license assigned to the user for the account'),
  ),
  is_active: v.pipe(
    v.optional(v.boolean(), false),
    v.description('A boolean indicating if this user is active'),
  ),
  is_staff: v.optional(v.boolean(), false),
  scim_managed: v.optional(
    v.pipe(v.boolean(), v.description('Whether the user is managed via SCIM')),
  ),
})

export type AccountUser = v.InferOutput<typeof AccountUserSchema>

export const ConnectionTypeEnumSchema = v.pipe(
  v.picklist(['postgres', 'redshift', 'snowflake', 'bigquery', 'adapter']),
  v.description(
    '* `postgres` - postgres\n* `redshift` - redshift\n* `snowflake` - snowflake\n* `bigquery` - bigquery\n* `adapter` - adapter',
  ),
)

export type ConnectionTypeEnum = v.InferOutput<typeof ConnectionTypeEnumSchema>

export const AdapterPrivateLinkPropertiesSchema = v.object({
  endpoint_type: v.pipe(
    ConnectionTypeEnumSchema,
    v.description(
      'The type of private link endpoint eligible. Typically ["adapter"]\n\n* `postgres` - postgres\n* `redshift` - redshift\n* `snowflake` - snowflake\n* `bigquery` - bigquery\n* `adapter` - adapter',
    ),
  ),
  hostname_field: v.pipe(
    v.optional(v.string(), 'host'),
    v.description('The field in the connection schema that contains the hostname'),
  ),
  strip_suffix: v.pipe(
    v.string(),
    v.description(
      'Suffix to be stripped from the private link endpoint to obtain the hostname for the connection',
    ),
  ),
})

export type AdapterPrivateLinkProperties = v.InferOutput<typeof AdapterPrivateLinkPropertiesSchema>

export const AdapterMetadataSchema = v.object({
  title: v.pipe(v.string(), v.description('Brief human-facing name for the adapter')),
  docs_link: v.pipe(v.string(), v.description('Link to the dbt core docs for this adapter')),
  image_link: v.string(),
  private_link: v.optional(
    v.pipe(
      AdapterPrivateLinkPropertiesSchema,
      v.description(
        'Private link properties of the adapter; None means PrivateLink is unsupported',
      ),
    ),
  ),
})

export type AdapterMetadata = v.InferOutput<typeof AdapterMetadataSchema>

export const FieldGroupSchema = v.object({ name: v.string(), members: v.array(v.string()) })

export type FieldGroup = v.InferOutput<typeof FieldGroupSchema>

export const SchemaSchema = v.partial(
  v.object({
    field_order: v.pipe(
      v.array(v.string()),
      v.description('The field order for display in the UI'),
    ),
    field_groups: v.pipe(
      v.array(FieldGroupSchema),
      v.description('Specification of how certain fields should be grouped'),
    ),
  }),
)

export type Schema = v.InferOutput<typeof SchemaSchema>

export const AdapterSchema = v.object({
  metadata: v.pipe(
    AdapterMetadataSchema,
    v.description('High level information about the adapter'),
  ),
  connection: v.optional(
    v.pipe(SchemaSchema, v.description('The set of connection-level fields for this adapter')),
  ),
  credential: v.optional(
    v.pipe(SchemaSchema, v.description('The set of credential-level fields for this adapter')),
  ),
  platform_metadata_credentials: v.optional(
    v.pipe(
      SchemaSchema,
      v.description('The set of platform metadata credential-level fields for this adapter'),
    ),
  ),
  analytics_credentials: v.optional(
    v.pipe(SchemaSchema, v.description('The set of analytics credentials fields for this adapter')),
  ),
  semantic_layer_credentials: v.optional(
    v.pipe(
      SchemaSchema,
      v.description('The set of semantic layer credential-level fields for this adapter'),
    ),
  ),
  cost_insights_config: v.optional(
    v.pipe(
      SchemaSchema,
      v.description('The set of cost insights configuration fields for this adapter'),
    ),
  ),
})

export type Adapter = v.InferOutput<typeof AdapterSchema>

export const AdapterConfigSchemaSchema = v.partial(v.object({}))

export type AdapterConfigSchema = v.InferOutput<typeof AdapterConfigSchemaSchema>

export const AdapterSchemaResponseSchema = v.partial(v.object({ adapter: AdapterSchema }))

export type AdapterSchemaResponse = v.InferOutput<typeof AdapterSchemaResponseSchema>

export const AdapterSchemaResponseEnvelopedSchema = v.object({
  data: AdapterSchemaResponseSchema,
  status: ResponseStatusSchema,
})

export type AdapterSchemaResponseEnveloped = v.InferOutput<
  typeof AdapterSchemaResponseEnvelopedSchema
>

export const AdapterVersionEnumSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    '* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
  ),
)

export type AdapterVersionEnum = v.InferOutput<typeof AdapterVersionEnumSchema>

export const All597EnumSchema = v.literal(false)

export type All597Enum = v.InferOutput<typeof All597EnumSchema>

export const All61dEnumSchema = v.literal(true)

export type All61dEnum = v.InferOutput<typeof All61dEnumSchema>

export const SelectionEnumSchema = v.literal('all')

export type SelectionEnum = v.InferOutput<typeof SelectionEnumSchema>

export const StatusEnumSchema = v.picklist(['complete', 'partial'])

export type StatusEnum = v.InferOutput<typeof StatusEnumSchema>

export const StopReasonEnumSchema = v.literal('request_limit')

export type StopReasonEnum = v.InferOutput<typeof StopReasonEnumSchema>

export const AllEnvironmentOverridesResourceSchema = v.object({
  selection: SelectionEnumSchema,
  status: StatusEnumSchema,
  processed_environment_count: v.pipe(v.number(), v.integer()),
  changed_environment_count: v.pipe(v.number(), v.integer()),
  unchanged_environment_count: v.pipe(v.number(), v.integer()),
  skipped_environment_count: v.pipe(v.number(), v.integer()),
  remaining_environment_count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description("Matching environments still after this request's slice when it committed."),
  ),
  stop_reason: v.pipe(
    v.nullable(StopReasonEnumSchema),
    v.description('request_limit when more environments remain; null when complete.'),
  ),
  next_cursor: v.pipe(
    v.nullable(v.string()),
    v.description('Resume with the identical all-mode selection and action.'),
  ),
})

export type AllEnvironmentOverridesResource = v.InferOutput<
  typeof AllEnvironmentOverridesResourceSchema
>

export const AnalyticsCredentialsDeleteSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The id of the deleted credentials'),
  ),
})

export type AnalyticsCredentialsDelete = v.InferOutput<typeof AnalyticsCredentialsDeleteSchema>

export const AnalyticsCredentialsDeleteResponseSchema = v.object({
  status: v.optional(StatusSchema),
  data: AnalyticsCredentialsDeleteSchema,
  extra: v.optional(v.object({})),
  error_code: v.optional(v.pipe(v.number(), v.integer())),
})

export type AnalyticsCredentialsDeleteResponse = v.InferOutput<
  typeof AnalyticsCredentialsDeleteResponseSchema
>

export const AnalyticsCredentialsDetailSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The ID for the credential'),
  ),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  account_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The ID of the associated account'),
  ),
  connection_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The Connection ID'),
  ),
  adapter_version: v.pipe(v.string(), v.description('The adapter version')),
  config: v.pipe(
    AdapterConfigSchemaSchema,
    v.description('The adapter-specific configuration for the credentials'),
  ),
})

export type AnalyticsCredentialsDetail = v.InferOutput<typeof AnalyticsCredentialsDetailSchema>

export const AnalyticsCredentialsDetailResponseSchema = v.object({
  status: v.optional(StatusSchema),
  data: AnalyticsCredentialsDetailSchema,
  extra: v.optional(v.object({})),
  error_code: v.optional(v.pipe(v.number(), v.integer())),
})

export type AnalyticsCredentialsDetailResponse = v.InferOutput<
  typeof AnalyticsCredentialsDetailResponseSchema
>

export const AnalyticsCredentialsListSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The ID for the credential'),
  ),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  account_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The ID of the associated account'),
  ),
  connection_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The Connection ID'),
  ),
  adapter_version: v.pipe(v.string(), v.description('The adapter version')),
})

export type AnalyticsCredentialsList = v.InferOutput<typeof AnalyticsCredentialsListSchema>

export const V3RequestParamsSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Base class for all URL request parameters.\nIt is expected that each endpoint extends this class to define its own parameters format',
  ),
)

export type V3RequestParams = v.InferOutput<typeof V3RequestParamsSchema>

export const V3ResponsePaginationSchema = v.object({
  count: v.pipe(v.number(), v.integer()),
  total_count: v.pipe(v.number(), v.integer()),
})

export type V3ResponsePagination = v.InferOutput<typeof V3ResponsePaginationSchema>

export const V3ResponseExtraDataSchema = v.object({
  filters: v.optional(V3RequestParamsSchema),
  order_by: v.optional(v.union([v.string(), v.array(v.string())])),
  pagination: V3ResponsePaginationSchema,
})

export type V3ResponseExtraData = v.InferOutput<typeof V3ResponseExtraDataSchema>

export const AnalyticsCredentialsListResponseSchema = v.object({
  status: v.optional(StatusSchema),
  data: v.array(AnalyticsCredentialsListSchema),
  extra: V3ResponseExtraDataSchema,
  error_code: v.optional(v.pipe(v.number(), v.integer())),
})

export type AnalyticsCredentialsListResponse = v.InferOutput<
  typeof AnalyticsCredentialsListResponseSchema
>

export const AssignGroupsRequestRequestSchema = v.object({
  user_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  desired_group_ids: v.optional(
    v.array(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  ),
  add_group_ids: v.optional(
    v.array(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  ),
  remove_group_ids: v.optional(
    v.array(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  ),
})

export type AssignGroupsRequestRequest = v.InferOutput<typeof AssignGroupsRequestRequestSchema>

export const AuditLogBulkExportDownloadResponseSchema = v.partial(
  v.object({ download_url: v.string() }),
)

export type AuditLogBulkExportDownloadResponse = v.InferOutput<
  typeof AuditLogBulkExportDownloadResponseSchema
>

export const AuditLogBulkExportDownloadResponseEnvelopedSchema = v.object({
  data: AuditLogBulkExportDownloadResponseSchema,
  status: ResponseStatusSchema,
})

export type AuditLogBulkExportDownloadResponseEnveloped = v.InferOutput<
  typeof AuditLogBulkExportDownloadResponseEnvelopedSchema
>

export const AuditLogBulkExportStatusResponseSchema = v.partial(
  v.object({ is_running: v.boolean() }),
)

export type AuditLogBulkExportStatusResponse = v.InferOutput<
  typeof AuditLogBulkExportStatusResponseSchema
>

export const AuditLogBulkExportStatusResponseEnvelopedSchema = v.object({
  data: AuditLogBulkExportStatusResponseSchema,
  status: ResponseStatusSchema,
})

export type AuditLogBulkExportStatusResponseEnveloped = v.InferOutput<
  typeof AuditLogBulkExportStatusResponseEnvelopedSchema
>

export const AuditLogStartBulkExportResponseSchema = v.partial(v.object({ job_id: v.string() }))

export type AuditLogStartBulkExportResponse = v.InferOutput<
  typeof AuditLogStartBulkExportResponseSchema
>

export const AuditLogStartBulkExportResponseEnvelopedSchema = v.object({
  data: AuditLogStartBulkExportResponseSchema,
  status: ResponseStatusSchema,
})

export type AuditLogStartBulkExportResponseEnveloped = v.InferOutput<
  typeof AuditLogStartBulkExportResponseEnvelopedSchema
>

export const AvailabilityEnumSchema = v.picklist(['available', 'empty', 'unavailable'])

export type AvailabilityEnum = v.InferOutput<typeof AvailabilityEnumSchema>

export const BaseConnectionV3Schema = v.object({
  account_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The account the connection is associated with'),
  ),
  project_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The project the connection is associated with'),
  ),
  name: v.pipe(v.string(), v.description('The name of the connection')),
  type: ConnectionTypeEnumSchema,
  adapter_version: v.optional(AdapterVersionEnumSchema),
  created_by_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  created_by_service_token_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  state: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
  private_link_endpoint_id: v.optional(v.string()),
  oauth_configuration_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The OAuth Configuration associated with this connection. When set,developer credentials leveraging OAuth may be created.',
      ),
    ),
  ),
})

export type BaseConnectionV3 = v.InferOutput<typeof BaseConnectionV3Schema>

export const BaseConnectionV3ResponseSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.metadata({ readOnly: true }),
  ),
  account_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The account the connection is associated with'),
    ),
  ),
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The project the connection is associated with'),
    ),
  ),
  name: v.optional(v.pipe(v.string(), v.description('The name of the connection'))),
  type: v.optional(ConnectionTypeEnumSchema),
  adapter_version: v.optional(AdapterVersionEnumSchema),
  created_by_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  created_by_service_token_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  state: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 1),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
  private_link_endpoint_id: v.optional(v.string()),
  oauth_redirect_uri: v.pipe(
    v.string(),
    v.description(
      'If OAuth is enabled for this connection, this field is used internally by dbt Cloud',
    ),
    v.metadata({ readOnly: true }),
  ),
  oauth_configuration_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The OAuth Configuration associated with this connection. When set,developer credentials leveraging OAuth may be created.',
      ),
    ),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type BaseConnectionV3Response = v.InferOutput<typeof BaseConnectionV3ResponseSchema>

export const BaseConnectionV3EnvelopedSchema = v.object({
  data: BaseConnectionV3ResponseSchema,
  status: ResponseStatusSchema,
})

export type BaseConnectionV3Enveloped = v.InferOutput<typeof BaseConnectionV3EnvelopedSchema>

export const BaseConnectionV3ListEnvelopedSchema = v.object({
  data: v.array(BaseConnectionV3ResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type BaseConnectionV3ListEnveloped = v.InferOutput<
  typeof BaseConnectionV3ListEnvelopedSchema
>

export const BaseConnectionV3RequestSchema = v.object({
  account_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The account the connection is associated with'),
  ),
  project_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The project the connection is associated with'),
  ),
  name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('The name of the connection')),
  type: ConnectionTypeEnumSchema,
  adapter_version: v.optional(AdapterVersionEnumSchema),
  created_by_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  created_by_service_token_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  state: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
  private_link_endpoint_id: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  oauth_configuration_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The OAuth Configuration associated with this connection. When set,developer credentials leveraging OAuth may be created.',
      ),
    ),
  ),
})

export type BaseConnectionV3Request = v.InferOutput<typeof BaseConnectionV3RequestSchema>

export const BasisEnumSchema = v.literal('effective')

export type BasisEnum = v.InferOutput<typeof BasisEnumSchema>

export const BigqueryCredentialsSchema = v.object({
  account_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  project_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  type: ConnectionTypeEnumSchema,
  state: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
  threads: v.pipe(v.number(), v.integer()),
  schema: v.string(),
  target_name: v.string(),
  _refresh_token: v.optional(v.string()),
  adapter_version: v.optional(
    v.pipe(
      AdapterVersionEnumSchema,
      v.description(
        'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
      ),
    ),
  ),
})

export type BigqueryCredentials = v.InferOutput<typeof BigqueryCredentialsSchema>

export const BigqueryCredentialsRequestSchema = v.object({
  account_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  project_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  type: ConnectionTypeEnumSchema,
  state: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
  threads: v.pipe(v.number(), v.integer()),
  schema: v.pipe(v.string(), v.minCodePoints(1)),
  target_name: v.pipe(v.string(), v.minCodePoints(1)),
  _refresh_token: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  adapter_version: v.optional(
    v.pipe(
      AdapterVersionEnumSchema,
      v.description(
        'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
      ),
    ),
  ),
})

export type BigqueryCredentialsRequest = v.InferOutput<typeof BigqueryCredentialsRequestSchema>

export const BlockedReasonEnumSchema = v.picklist([
  'not_legacy',
  'no_develop_access',
  'unavailable',
])

export type BlockedReasonEnum = v.InferOutput<typeof BlockedReasonEnumSchema>

export const BulkPutErrorResponseSchema = v.partial(v.object({ reason: v.string() }))

export type BulkPutErrorResponse = v.InferOutput<typeof BulkPutErrorResponseSchema>

export const BulkPutErrorResponseEnvelopedSchema = v.object({
  data: BulkPutErrorResponseSchema,
  status: ResponseStatusSchema,
})

export type BulkPutErrorResponseEnveloped = v.InferOutput<
  typeof BulkPutErrorResponseEnvelopedSchema
>

export const BulkPutSuccessResponseSchema = v.partial(
  v.object({
    message: v.string(),
    new_var_ids: v.array(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    deleted_var_ids: v.array(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    failures: v.pipe(v.any(), v.description('Map of environment name to failure reason.')),
  }),
)

export type BulkPutSuccessResponse = v.InferOutput<typeof BulkPutSuccessResponseSchema>

export const BulkPutSuccessResponseEnvelopedSchema = v.object({
  data: BulkPutSuccessResponseSchema,
  status: ResponseStatusSchema,
})

export type BulkPutSuccessResponseEnveloped = v.InferOutput<
  typeof BulkPutSuccessResponseEnvelopedSchema
>

export const CohortEnumSchema = v.literal('baseline_legacy')

export type CohortEnum = v.InferOutput<typeof CohortEnumSchema>

export const ComplianceCountsResourceSchema = v.object({
  total: v.pipe(v.number(), v.integer()),
  compliant: v.pipe(v.number(), v.integer()),
  non_compliant: v.pipe(v.number(), v.integer()),
})

export type ComplianceCountsResource = v.InferOutput<typeof ComplianceCountsResourceSchema>

export const ScopeEnumSchema = v.picklist(['account', 'project'])

export type ScopeEnum = v.InferOutput<typeof ScopeEnumSchema>

export const ComplianceSummaryResourceSchema = v.object({
  basis: v.pipe(
    BasisEnumSchema,
    v.description('Compliance uses effective execution versions after overrides.'),
  ),
  scope: v.pipe(
    ScopeEnumSchema,
    v.description('Scope of readable resources included in these counts.'),
  ),
  projects: ComplianceCountsResourceSchema,
  environments: ComplianceCountsResourceSchema,
  jobs: ComplianceCountsResourceSchema,
})

export type ComplianceSummaryResource = v.InferOutput<typeof ComplianceSummaryResourceSchema>

export const ServiceTokenTypeSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
  v.description('An enumeration.'),
)

export type ServiceTokenType = v.InferOutput<typeof ServiceTokenTypeSchema>

export const CreateAccountScopedPATSchema = v.object({
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  account_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The account the service token is associated with'),
  ),
  user_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  type: v.optional(ServiceTokenTypeSchema),
  uid: v.pipe(v.string(), v.description('The unique identifier for the service token')),
  name: v.pipe(v.string(), v.description('The name of the service token')),
  state: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The liveness state of the service token. A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
  ),
  token: v.optional(v.pipe(v.string(), v.description('The hashed token secret'))),
  token_string: v.pipe(
    v.string(),
    v.description('The full token string used to authenticate clients'),
  ),
  expires_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the token stops authenticating. Null means it never expires.'),
    ),
  ),
  last_used: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Deprecated.'),
    ),
  ),
  last_identify: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Deprecated.'),
    ),
  ),
  user: v.optional(v.pipe(v.object({}), v.description('Deprecated.'))),
  service_token_permissions: v.optional(
    v.pipe(v.array(v.object({})), v.description('Deprecated.')),
  ),
  semantic_layer_credentials: v.optional(
    v.pipe(v.array(v.object({})), v.description('Deprecated.')),
  ),
  metadata_only: v.pipe(v.optional(v.boolean(), false), v.description('Deprecated.')),
  webhooks_only: v.pipe(v.optional(v.boolean(), false), v.description('Deprecated.')),
})

export type CreateAccountScopedPAT = v.InferOutput<typeof CreateAccountScopedPATSchema>

export const CreateAccountScopedPATBodyTypeEnumSchema = v.union([v.literal(1), v.literal(2)])

export type CreateAccountScopedPATBodyTypeEnum = v.InferOutput<
  typeof CreateAccountScopedPATBodyTypeEnumSchema
>

export const CreateAccountScopedPATBodyRequestSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.minCodePoints(1)),
    type: v.optional(CreateAccountScopedPATBodyTypeEnumSchema),
    expires_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'When the token stops authenticating, ISO 8601 with a timezone offset. Omit for no expiry.',
        ),
      ),
    ),
  }),
  v.description('Request body for creating an account-scoped personal access token.'),
)

export type CreateAccountScopedPATBodyRequest = v.InferOutput<
  typeof CreateAccountScopedPATBodyRequestSchema
>

export const CreateAnalyticsCredentialBodyRequestSchema = v.pipe(
  v.strictObject({
    connection_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The Connection ID'),
    ),
    config: v.optional(
      v.pipe(v.object({}), v.description('The adapter-specific configuration for the credentials')),
    ),
    account_id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Read-only, ignored.'),
      ),
    ),
  }),
  v.description('Analytics credentials for a connection.'),
)

export type CreateAnalyticsCredentialBodyRequest = v.InferOutput<
  typeof CreateAnalyticsCredentialBodyRequestSchema
>

export const CreateEnvironmentVariableValuesBodySchema = v.pipe(
  v.pipe(
    v.looseObject({
      new_name: v.pipe(v.string(), v.description('Name of the variable to create.')),
      project: v.optional(v.pipe(v.string(), v.description('The project-wide default value.'))),
    }),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['new_name', 'project'].includes(key) ||
          v.safeParse(
            v.pipe(
              v.nullable(v.string()),
              v.description(
                'Value keyed by either an existing env var ID (to update) or an environment name (to create a new override). Set a value to empty string or null to delete that variable override.',
              ),
            ),
            value,
          ).success,
      ),
    ),
  ),
  v.description('A new variable, keyed by `new_name`, and its value per environment name.'),
)

export type CreateEnvironmentVariableValuesBody = v.InferOutput<
  typeof CreateEnvironmentVariableValuesBodySchema
>

export const CreateEnvironmentVariablesBulkBodyRequestSchema = v.pipe(
  v.strictObject({
    env_var: v.union([
      v.array(CreateEnvironmentVariableValuesBodySchema),
      CreateEnvironmentVariableValuesBodySchema,
    ]),
  }),
  v.description('One variable, or a list of variables, to create.'),
)

export type CreateEnvironmentVariablesBulkBodyRequest = v.InferOutput<
  typeof CreateEnvironmentVariablesBulkBodyRequestSchema
>

export const CreateGroupBodyRequestSchema = v.pipe(
  v.strictObject({
    name: v.string(),
    account_id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Defaults to the account in the path.'),
      ),
    ),
    state: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 1),
      v.description('1 is active, 2 deletes the group.'),
    ),
    assign_by_default: v.optional(v.boolean(), false),
    sso_mapping_groups: v.optional(v.array(v.string())),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Read-only, ignored.'),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Read-only, ignored.'),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Read-only, ignored.'),
      ),
    ),
    group_permissions: v.optional(
      v.pipe(v.array(v.object({})), v.description('Read-only, ignored.')),
    ),
    member_count: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Read-only, ignored.')),
    ),
    scim_managed: v.optional(v.pipe(v.boolean(), v.description('Read-only, ignored.'))),
  }),
  v.description('A permission group.'),
)

export type CreateGroupBodyRequest = v.InferOutput<typeof CreateGroupBodyRequestSchema>

export const IPRestrictionTypeSchema = v.pipe(
  v.union([v.literal(1), v.literal(2)]),
  v.description('An enumeration.'),
)

export type IPRestrictionType = v.InferOutput<typeof IPRestrictionTypeSchema>

export const IPRestrictionCidrBodySchema = v.pipe(
  v.strictObject({
    id: v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    cidr: v.string(),
    enabled: v.optional(v.boolean(), true),
    state: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('1 keeps the range, 2 deletes it.')),
    ),
    ip_restriction_rule_id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Read-only, ignored.'),
      ),
    ),
    cidr_ipv6: v.optional(v.pipe(v.string(), v.description('Read-only, ignored.'))),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Read-only, ignored.'),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Read-only, ignored.'),
      ),
    ),
  }),
  v.description(
    'A CIDR range in an IP restriction rule. Include `id` to update an existing range.',
  ),
)

export type IPRestrictionCidrBody = v.InferOutput<typeof IPRestrictionCidrBodySchema>

export const CreateIPRestrictionBodyRequestSchema = v.pipe(
  v.strictObject({
    name: v.pipe(v.string(), v.minCodePoints(1)),
    type: v.pipe(IPRestrictionTypeSchema, v.description('1 allows the ranges, 2 denies them.')),
    description: v.optional(v.string()),
    rule_set_enabled: v.optional(v.boolean()),
    cidrs: v.optional(v.array(IPRestrictionCidrBodySchema), []),
    account_id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Read-only, ignored.'),
      ),
    ),
    ip_restriction_rule_set_id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Read-only, ignored.'),
      ),
    ),
    state: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Read-only, ignored.')),
    ),
    created_by_id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Read-only, ignored.'),
      ),
    ),
    enabled_for_service_tokens: v.optional(
      v.pipe(v.boolean(), v.description('Read-only, ignored.')),
    ),
  }),
  v.description('An IP restriction rule and its CIDR ranges.'),
)

export type CreateIPRestrictionBodyRequest = v.InferOutput<
  typeof CreateIPRestrictionBodyRequestSchema
>

export const CreateManagedRepositoryRequestRequestSchema = v.object({
  name: v.pipe(v.string(), v.minCodePoints(1)),
})

export type CreateManagedRepositoryRequestRequest = v.InferOutput<
  typeof CreateManagedRepositoryRequestRequestSchema
>

export const GroupMemberComponentSchema = v.object({
  value: v.pipe(v.string(), v.description('The ID of the member')),
  display: v.pipe(v.string(), v.description('The display name of the member')),
})

export type GroupMemberComponent = v.InferOutput<typeof GroupMemberComponentSchema>

export const CreateOrReplaceGroupSCIMRequestRequestSchema = v.pipe(
  v.object({
    schemas: v.pipe(v.array(v.string()), v.description('The SCIM schema of the request')),
    externalId: v.optional(
      v.pipe(
        v.string(),
        v.description('The external ID of the group'),
        v.metadata({ examples: ['12uhdfs0'] }),
      ),
    ),
    displayName: v.pipe(v.string(), v.description('The display name of the group')),
    members: v.optional(
      v.pipe(v.array(GroupMemberComponentSchema), v.description('The members of the group')),
    ),
  }),
  v.description(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  ),
)

export type CreateOrReplaceGroupSCIMRequestRequest = v.InferOutput<
  typeof CreateOrReplaceGroupSCIMRequestRequestSchema
>

export const CreateProfileBodyRequestSchema = v.pipe(
  v.strictObject({
    key: v.pipe(
      v.string(),
      v.description(
        'Unique name for the profile. The profile key must be unique per project and can only contain letters, numbers, dashes, and underscores. It must begin with a letter and end with a letter or number. It cannot contain consecutive dashes or underscores.',
      ),
    ),
    connection_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The ID of the connection'),
    ),
    credentials_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The ID of the credentials'),
    ),
    extended_attributes_id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ID of the extended attributes'),
      ),
    ),
    account_id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Read-only, ignored.'),
      ),
    ),
    project_id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Read-only, ignored.'),
      ),
    ),
  }),
  v.description('A profile: a connection, credentials and optional extended attributes.'),
)

export type CreateProfileBodyRequest = v.InferOutput<typeof CreateProfileBodyRequestSchema>

export const CreateSCIMConfigurationRequestRequestSchema = v.pipe(
  v.strictObject({
    enabled: v.boolean(),
    manual_updates_allowed: v.boolean(),
    scim_controlled_license_type: v.optional(v.boolean()),
  }),
  v.description(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  ),
)

export type CreateSCIMConfigurationRequestRequest = v.InferOutput<
  typeof CreateSCIMConfigurationRequestRequestSchema
>

export const CreateSCIMTokenSchema = v.object({
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  name: v.string(),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  last_used: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  token_string: v.string(),
})

export type CreateSCIMToken = v.InferOutput<typeof CreateSCIMTokenSchema>

export const CreateSCIMTokenRequestRequestSchema = v.pipe(
  v.strictObject({ name: v.string() }),
  v.description(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  ),
)

export type CreateSCIMTokenRequestRequest = v.InferOutput<
  typeof CreateSCIMTokenRequestRequestSchema
>

export const PredefinedPermissionSetSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('An enumeration.'),
)

export type PredefinedPermissionSet = v.InferOutput<typeof PredefinedPermissionSetSchema>

export const ServiceTokenPermissionGrantSchema = v.object({
  permission_set: PredefinedPermissionSetSchema,
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The project to which the permissions are scoped. If none, then the permissions apply to all projects.',
      ),
    ),
  ),
  writable_environment_categories: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
      ),
    ),
  ),
})

export type ServiceTokenPermissionGrant = v.InferOutput<typeof ServiceTokenPermissionGrantSchema>

export const CreateServiceTokenSchema = v.object({
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  account_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The account the service token is associated with'),
  ),
  uid: v.pipe(v.string(), v.description('The unique identifier for the service token')),
  name: v.pipe(v.string(), v.description('The name of the service token')),
  state: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The liveness state of the service token. A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
  ),
  permission_grants: v.optional(
    v.pipe(
      v.array(ServiceTokenPermissionGrantSchema),
      v.description('The permissions to be assigned to the service token'),
    ),
  ),
  last_used: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time the service token was last used'),
    ),
  ),
  expires_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the token stops authenticating. Null means it never expires.'),
    ),
  ),
  semantic_layer_credentials: v.optional(v.array(v.object({}))),
  metadata_only: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Deprecated. Use the metadata_only permission set instead.'),
  ),
  webhooks_only: v.optional(v.boolean(), false),
  service_principal_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The service principal the token acts as, if any.'),
    ),
  ),
  is_expired: v.optional(v.boolean(), false),
  token: v.optional(v.pipe(v.string(), v.description('The hashed token secret'))),
  token_string: v.pipe(
    v.string(),
    v.description('The full token string used to authenticate clients'),
  ),
  last_identify: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  user_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  user: v.optional(v.object({})),
  type: v.optional(ServiceTokenTypeSchema),
  service_token_permissions: v.optional(v.array(v.object({}))),
})

export type CreateServiceToken = v.InferOutput<typeof CreateServiceTokenSchema>

export const CreateServiceTokenRequestRequestSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('The name of the service token')),
    permission_grants: v.optional(
      v.pipe(
        v.array(ServiceTokenPermissionGrantSchema),
        v.description('Permissions to assign to the service token'),
      ),
    ),
    expires_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'When the token stops authenticating. Omit for no expiry. Must be in the future, no more than 365 days out, with a timezone offset.',
        ),
      ),
    ),
    service_principal_id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Issues the token on this service principal, which holds its permissions. Takes no permission grants.',
        ),
      ),
    ),
    metadata_only: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Deprecated. Use the metadata_only permission set instead.'),
    ),
    webhooks_only: v.optional(v.boolean(), false),
  }),
  v.description(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  ),
)

export type CreateServiceTokenRequestRequest = v.InferOutput<
  typeof CreateServiceTokenRequestRequestSchema
>

export const SubscriptionSchema = v.object({
  id: v.optional(v.string()),
  name: v.pipe(v.string(), v.description('Webhook name')),
  description: v.optional(v.pipe(v.string(), v.description('Webhook description'))),
  event_types: v.pipe(
    v.array(v.any()),
    v.description('Event types that trigger this webhook. Must not be empty.'),
  ),
  job_ids: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('Job IDs that trigger this webhook. Leave empty to trigger for all jobs.'),
    ),
  ),
  client_url: v.pipe(v.string(), v.description('Endpoint where events are sent')),
  active: v.pipe(v.boolean(), v.description('Whether or not this Webhook is currently active')),
  http_status_code: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The latest HTTP status code received from the client URL. 0 indicates that the webhook has not been dispatched.',
      ),
    ),
  ),
  dispatched_at: v.optional(
    v.pipe(v.string(), v.description('Timestamp of when the webhook was last dispatched.')),
  ),
  deactivate_reason: v.optional(v.pipe(v.string(), v.description('Reason for deactivation'))),
  account_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  account_identifier: v.optional(v.string()),
})

export type Subscription = v.InferOutput<typeof SubscriptionSchema>

export const WebhookResponseStatusSchema = v.object({ code: v.pipe(v.number(), v.integer()) })

export type WebhookResponseStatus = v.InferOutput<typeof WebhookResponseStatusSchema>

export const CreateSubscriptionResponseEnvelopeSchema = v.object({
  data: SubscriptionSchema,
  status: WebhookResponseStatusSchema,
})

export type CreateSubscriptionResponseEnvelope = v.InferOutput<
  typeof CreateSubscriptionResponseEnvelopeSchema
>

export const UserNameComponentSchema = v.pipe(
  v.object({
    givenName: v.pipe(v.optional(v.string(), ''), v.description('The given name of the user')),
    familyName: v.pipe(v.optional(v.string(), ''), v.description('The family name of the user')),
  }),
  v.description(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  ),
)

export type UserNameComponent = v.InferOutput<typeof UserNameComponentSchema>

export const UserEmailComponentSchema = v.pipe(
  v.object({
    value: v.pipe(v.optional(v.string(), ''), v.description('The email address of the user')),
    primary: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether the email address is the primary email address of the user'),
    ),
    type: v.pipe(v.optional(v.string(), 'work'), v.description('The type of the email address')),
  }),
  v.description(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  ),
)

export type UserEmailComponent = v.InferOutput<typeof UserEmailComponentSchema>

export const CustomAttributesComponentSchema = v.pipe(
  v.object({
    licenseType: v.pipe(
      LicenseTypeSchema,
      v.description('The license type of the user'),
      v.metadata({ examples: ['developer'] }),
    ),
  }),
  v.description(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  ),
)

export type CustomAttributesComponent = v.InferOutput<typeof CustomAttributesComponentSchema>

export const CreateUserSCIMRequestRequestSchema = v.pipe(
  v.object({
    schemas: v.pipe(
      v.array(v.string()),
      v.description('The user schemas supported by the SCIM provider'),
    ),
    externalId: v.optional(
      v.pipe(
        v.string(),
        v.description("The external ID of the user (user's scim id)"),
        v.metadata({ examples: ['12uhdfs0'] }),
      ),
    ),
    userName: v.pipe(
      v.string(),
      v.description('The username for the user which is their email address'),
    ),
    active: v.pipe(v.boolean(), v.description('Whether the user is active')),
    name: v.pipe(
      UserNameComponentSchema,
      v.description("The user's name components"),
      v.metadata({ examples: [{ givenName: 'John', familyName: 'Smith' }] }),
    ),
    emails: v.pipe(
      v.array(UserEmailComponentSchema),
      v.description("The user's email addresses"),
      v.metadata({ examples: [[{ value: 'john.smith@example.com', primary: true }]] }),
    ),
    'urn:ietf:params:scim:schemas:extension:dbtLabs:2.0:User': v.optional(
      v.pipe(
        CustomAttributesComponentSchema,
        v.description(
          "Custom attributes for the user. This is where licenseType will be stored. When omitted, the account's default license type is used.",
        ),
        v.metadata({ examples: [{ licenseType: 'developer' }] }),
      ),
    ),
  }),
  v.description(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  ),
)

export type CreateUserSCIMRequestRequest = v.InferOutput<typeof CreateUserSCIMRequestRequestSchema>

export const PostgresCredentialsRequestSchema = v.object({
  account_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  project_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  type: ConnectionTypeEnumSchema,
  state: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
  threads: v.pipe(v.number(), v.integer()),
  username: v.pipe(v.string(), v.minCodePoints(1)),
  default_schema: v.pipe(v.string(), v.minCodePoints(1)),
  target_name: v.pipe(v.string(), v.minCodePoints(1)),
  password: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ writeOnly: true })),
  ),
  adapter_version: v.optional(
    v.pipe(
      AdapterVersionEnumSchema,
      v.description(
        'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
      ),
    ),
  ),
})

export type PostgresCredentialsRequest = v.InferOutput<typeof PostgresCredentialsRequestSchema>

export const RedshiftCredentialsAuthTypeEnumSchema = v.pipe(
  v.picklist(['password', 'external_oauth']),
  v.description('* `password` - PASSWORD\n* `external_oauth` - OAUTH'),
)

export type RedshiftCredentialsAuthTypeEnum = v.InferOutput<
  typeof RedshiftCredentialsAuthTypeEnumSchema
>

export const RedshiftCredentialsRequestSchema = v.object({
  account_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  project_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  type: ConnectionTypeEnumSchema,
  state: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
  threads: v.pipe(v.number(), v.integer()),
  auth_type: RedshiftCredentialsAuthTypeEnumSchema,
  username: v.optional(v.pipe(v.string(), v.minCodePoints(1)), ''),
  default_schema: v.pipe(v.string(), v.minCodePoints(1)),
  target_name: v.pipe(v.string(), v.minCodePoints(1)),
  password: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ writeOnly: true })),
  ),
  adapter_version: v.optional(
    v.pipe(
      AdapterVersionEnumSchema,
      v.description(
        'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
      ),
    ),
  ),
})

export type RedshiftCredentialsRequest = v.InferOutput<typeof RedshiftCredentialsRequestSchema>

export const SnowflakeCredentialsAuthTypeEnumSchema = v.pipe(
  v.picklist(['password', 'keypair', 'sso', 'external_oauth']),
  v.description(
    '* `password` - PASSWORD\n* `keypair` - KEYPAIR\n* `sso` - SSO\n* `external_oauth` - EXTERNAL_OAUTH',
  ),
)

export type SnowflakeCredentialsAuthTypeEnum = v.InferOutput<
  typeof SnowflakeCredentialsAuthTypeEnumSchema
>

export const SnowflakeCredentialsRequestSchema = v.object({
  account_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  project_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  type: ConnectionTypeEnumSchema,
  state: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
  threads: v.pipe(v.number(), v.integer()),
  auth_type: SnowflakeCredentialsAuthTypeEnumSchema,
  schema: v.pipe(v.string(), v.minCodePoints(1)),
  user: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  target_name: v.pipe(v.string(), v.minCodePoints(1)),
  role: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  database: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  warehouse: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  _refresh_token: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  password: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ writeOnly: true })),
  ),
  private_key: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ writeOnly: true })),
  ),
  private_key_passphrase: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ writeOnly: true })),
  ),
  adapter_version: v.optional(
    v.pipe(
      AdapterVersionEnumSchema,
      v.description(
        'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
      ),
    ),
  ),
})

export type SnowflakeCredentialsRequest = v.InferOutput<typeof SnowflakeCredentialsRequestSchema>

export const EncryptedJSONValueRequestSchema = v.object({
  _ciphertext: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'NOT_SET'),
})

export type EncryptedJSONValueRequest = v.InferOutput<typeof EncryptedJSONValueRequestSchema>

export const DbtAdapterCredentialsRequestSchema = v.object({
  account_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  project_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  type: ConnectionTypeEnumSchema,
  state: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
  threads: v.pipe(v.number(), v.integer()),
  adapter_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  credential_details: v.optional(
    v.pipe(EncryptedJSONValueRequestSchema, v.metadata({ writeOnly: true })),
  ),
  target_name: v.pipe(v.string(), v.minCodePoints(1)),
  adapter_version: v.optional(
    v.pipe(
      AdapterVersionEnumSchema,
      v.description(
        'The version of the adapter used to create this connection. Can use instead of adapter_id. Please note that Clickhouse is in private beta; to request access, contact your account representative.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
      ),
    ),
  ),
})

export type DbtAdapterCredentialsRequest = v.InferOutput<typeof DbtAdapterCredentialsRequestSchema>

export const CredentialsRequestRequestSchema = v.union([
  v.intersect([PostgresCredentialsRequestSchema, v.object({ type: v.literal('postgres') })]),
  v.intersect([RedshiftCredentialsRequestSchema, v.object({ type: v.literal('redshift') })]),
  v.intersect([SnowflakeCredentialsRequestSchema, v.object({ type: v.literal('snowflake') })]),
  v.intersect([BigqueryCredentialsRequestSchema, v.object({ type: v.literal('bigquery') })]),
  v.intersect([DbtAdapterCredentialsRequestSchema, v.object({ type: v.literal('adapter') })]),
])

export type CredentialsRequestRequest = v.InferOutput<typeof CredentialsRequestRequestSchema>

export const PostgresCredentialsSchema = v.object({
  account_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  project_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  type: ConnectionTypeEnumSchema,
  state: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
  threads: v.pipe(v.number(), v.integer()),
  username: v.string(),
  default_schema: v.string(),
  target_name: v.string(),
  adapter_version: v.optional(
    v.pipe(
      AdapterVersionEnumSchema,
      v.description(
        'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
      ),
    ),
  ),
})

export type PostgresCredentials = v.InferOutput<typeof PostgresCredentialsSchema>

export const RedshiftCredentialsSchema = v.object({
  account_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  project_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  type: ConnectionTypeEnumSchema,
  state: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
  threads: v.pipe(v.number(), v.integer()),
  auth_type: RedshiftCredentialsAuthTypeEnumSchema,
  username: v.optional(v.string(), ''),
  default_schema: v.string(),
  target_name: v.string(),
  adapter_version: v.optional(
    v.pipe(
      AdapterVersionEnumSchema,
      v.description(
        'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
      ),
    ),
  ),
})

export type RedshiftCredentials = v.InferOutput<typeof RedshiftCredentialsSchema>

export const SnowflakeCredentialsSchema = v.object({
  account_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  project_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  type: ConnectionTypeEnumSchema,
  state: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
  threads: v.pipe(v.number(), v.integer()),
  auth_type: SnowflakeCredentialsAuthTypeEnumSchema,
  schema: v.string(),
  user: v.optional(v.string()),
  target_name: v.string(),
  role: v.optional(v.string()),
  database: v.optional(v.string()),
  warehouse: v.optional(v.string()),
  _refresh_token: v.optional(v.string()),
  adapter_version: v.optional(
    v.pipe(
      AdapterVersionEnumSchema,
      v.description(
        'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
      ),
    ),
  ),
})

export type SnowflakeCredentials = v.InferOutput<typeof SnowflakeCredentialsSchema>

export const DbtAdapterCredentialsSchema = v.object({
  account_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  project_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  type: ConnectionTypeEnumSchema,
  state: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
  threads: v.pipe(v.number(), v.integer()),
  adapter_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  target_name: v.string(),
  adapter_version: v.optional(
    v.pipe(
      AdapterVersionEnumSchema,
      v.description(
        'The version of the adapter used to create this connection. Can use instead of adapter_id. Please note that Clickhouse is in private beta; to request access, contact your account representative.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
      ),
    ),
  ),
})

export type DbtAdapterCredentials = v.InferOutput<typeof DbtAdapterCredentialsSchema>

export const CredentialsResponseSchema = v.union([
  v.intersect([PostgresCredentialsSchema, v.object({ type: v.literal('postgres') })]),
  v.intersect([RedshiftCredentialsSchema, v.object({ type: v.literal('redshift') })]),
  v.intersect([SnowflakeCredentialsSchema, v.object({ type: v.literal('snowflake') })]),
  v.intersect([BigqueryCredentialsSchema, v.object({ type: v.literal('bigquery') })]),
  v.intersect([DbtAdapterCredentialsSchema, v.object({ type: v.literal('adapter') })]),
])

export type CredentialsResponse = v.InferOutput<typeof CredentialsResponseSchema>

export const CredentialsResponseEnvelopedSchema = v.object({
  data: CredentialsResponseSchema,
  status: ResponseStatusSchema,
})

export type CredentialsResponseEnveloped = v.InferOutput<typeof CredentialsResponseEnvelopedSchema>

export const CredentialsResponseListSchema = v.union([
  v.intersect([PostgresCredentialsSchema, v.object({ type: v.literal('postgres') })]),
  v.intersect([RedshiftCredentialsSchema, v.object({ type: v.literal('redshift') })]),
  v.intersect([SnowflakeCredentialsSchema, v.object({ type: v.literal('snowflake') })]),
  v.intersect([BigqueryCredentialsSchema, v.object({ type: v.literal('bigquery') })]),
  v.intersect([DbtAdapterCredentialsSchema, v.object({ type: v.literal('adapter') })]),
])

export type CredentialsResponseList = v.InferOutput<typeof CredentialsResponseListSchema>

export const CredentialsResponseListEnvelopedSchema = v.object({
  data: v.array(CredentialsResponseListSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type CredentialsResponseListEnveloped = v.InferOutput<
  typeof CredentialsResponseListEnvelopedSchema
>

export const ResponseDataSchema = v.object({
  message: v.string(),
  new_var_ids: v.array(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  failures: v.optional(
    v.pipe(
      v.any(),
      v.description(
        'This field will detail specific failures within a single environment variable you are attempting to create.',
      ),
    ),
  ),
})

export type ResponseData = v.InferOutput<typeof ResponseDataSchema>

export const CustomEnvironmentVariableBulkResponseSchema = v.partial(
  v.object({
    status: v.string(),
    status_code: v.pipe(v.number(), v.integer()),
    key_name: v.string(),
    data: ResponseDataSchema,
  }),
)

export type CustomEnvironmentVariableBulkResponse = v.InferOutput<
  typeof CustomEnvironmentVariableBulkResponseSchema
>

export const CustomEnvironmentVariableBulkResponseFailResponseSchema = v.partial(
  v.object({
    status: v.string(),
    status_code: v.pipe(v.number(), v.integer()),
    key_name: v.string(),
    reason: v.string(),
  }),
)

export type CustomEnvironmentVariableBulkResponseFailResponse = v.InferOutput<
  typeof CustomEnvironmentVariableBulkResponseFailResponseSchema
>

export const CustomEnvironmentVariableBulkResponseFailListEnvelopedSchema = v.object({
  data: v.array(CustomEnvironmentVariableBulkResponseFailResponseSchema),
  status: ResponseStatusSchema,
})

export type CustomEnvironmentVariableBulkResponseFailListEnveloped = v.InferOutput<
  typeof CustomEnvironmentVariableBulkResponseFailListEnvelopedSchema
>

export const CustomEnvironmentVariableBulkResponseListEnvelopedSchema = v.object({
  data: v.array(CustomEnvironmentVariableBulkResponseSchema),
  status: ResponseStatusSchema,
})

export type CustomEnvironmentVariableBulkResponseListEnveloped = v.InferOutput<
  typeof CustomEnvironmentVariableBulkResponseListEnvelopedSchema
>

export const CustomEnvironmentVariableTypeEnumSchema = v.pipe(
  v.picklist(['project', 'environment', 'job', 'user']),
  v.description(
    '* `project` - project\n* `environment` - environment\n* `job` - job\n* `user` - user',
  ),
)

export type CustomEnvironmentVariableTypeEnum = v.InferOutput<
  typeof CustomEnvironmentVariableTypeEnumSchema
>

export const Type76eEnumSchema = v.pipe(
  v.picklist(['development', 'deployment']),
  v.description('* `development` - DEVELOPMENT\n* `deployment` - DEPLOYMENT'),
)

export type Type76eEnum = v.InferOutput<typeof Type76eEnumSchema>

export const DeploymentTypeEnumSchema = v.pipe(
  v.picklist(['production', 'staging']),
  v.description('* `production` - production\n* `staging` - staging'),
)

export type DeploymentTypeEnum = v.InferOutput<typeof DeploymentTypeEnumSchema>

export const EnvironmentV3Schema = v.object({
  account_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The account the environment is associated with'),
  ),
  project_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The project the environment is associated with'),
  ),
  credentials_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The id of the associated credentials. Null for development environments. Must be included when updating a deployment environment or the value will be reset to null.',
      ),
    ),
  ),
  connection_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The id of the associated connection. Must be included when updating an environment or the value will be reset to null.',
      ),
    ),
  ),
  extended_attributes_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  name: v.pipe(v.string(), v.description('The name of the environment')),
  dbt_version: v.pipe(
    v.string(),
    v.description('The default dbt Version to use for this environment'),
  ),
  type: Type76eEnumSchema,
  use_custom_branch: v.boolean(),
  custom_branch: v.optional(v.string()),
  supports_docs: v.boolean(),
  deployment_type: v.optional(DeploymentTypeEnumSchema),
  enable_model_query_history: v.optional(v.boolean(), false),
  enable_dbt_state: v.optional(v.boolean(), false),
  enable_dbt_state_model_lock: v.boolean(),
  state: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
  primary_profile_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The id of the primary profile for this environment'),
    ),
  ),
})

export type EnvironmentV3 = v.InferOutput<typeof EnvironmentV3Schema>

export const CustomEnvironmentVariableResponseSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.metadata({ readOnly: true }),
  ),
  account_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  project_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  name: v.optional(v.string()),
  type: v.optional(CustomEnvironmentVariableTypeEnumSchema),
  user_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  environment_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  job_definition_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  display_value: v.optional(v.string()),
  state: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 1),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
  environment: v.pipe(EnvironmentV3Schema, v.metadata({ readOnly: true })),
})

export type CustomEnvironmentVariableResponse = v.InferOutput<
  typeof CustomEnvironmentVariableResponseSchema
>

export const CustomEnvironmentVariableEnvelopedSchema = v.object({
  data: CustomEnvironmentVariableResponseSchema,
  status: ResponseStatusSchema,
})

export type CustomEnvironmentVariableEnveloped = v.InferOutput<
  typeof CustomEnvironmentVariableEnvelopedSchema
>

export const CustomEnvironmentVariableRequestSchema = v.object({
  account_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  project_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1)),
  type: CustomEnvironmentVariableTypeEnumSchema,
  user_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  environment_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  job_definition_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  raw_value: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ writeOnly: true })),
  ),
  display_value: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  state: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 1),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
})

export type CustomEnvironmentVariableRequest = v.InferOutput<
  typeof CustomEnvironmentVariableRequestSchema
>

export const DbtAdapterResponseSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.metadata({ readOnly: true }),
  ),
  account_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  project_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  created_by_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  created_by_service_token_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  adapter_version: v.optional(AdapterVersionEnumSchema),
  metadata_json: v.optional(v.any()),
  state: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 1),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type DbtAdapterResponse = v.InferOutput<typeof DbtAdapterResponseSchema>

export const DbtAdapterEnvelopedSchema = v.object({
  data: DbtAdapterResponseSchema,
  status: ResponseStatusSchema,
})

export type DbtAdapterEnveloped = v.InferOutput<typeof DbtAdapterEnvelopedSchema>

export const DbtAdapterRequestSchema = v.object({
  account_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  project_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  created_by_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  created_by_service_token_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  adapter_version: AdapterVersionEnumSchema,
  metadata_json: v.any(),
  state: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
})

export type DbtAdapterRequest = v.InferOutput<typeof DbtAdapterRequestSchema>

export const DeleteSubscriptionResponseDataSchema = v.object({ id: v.string() })

export type DeleteSubscriptionResponseData = v.InferOutput<
  typeof DeleteSubscriptionResponseDataSchema
>

export const DeleteSubscriptionResponseStatusSchema = v.object({
  code: v.pipe(v.number(), v.integer()),
  is_success: v.boolean(),
})

export type DeleteSubscriptionResponseStatus = v.InferOutput<
  typeof DeleteSubscriptionResponseStatusSchema
>

export const DeleteSubscriptionResponseEnvelopeSchema = v.object({
  data: DeleteSubscriptionResponseDataSchema,
  status: DeleteSubscriptionResponseStatusSchema,
})

export type DeleteSubscriptionResponseEnvelope = v.InferOutput<
  typeof DeleteSubscriptionResponseEnvelopeSchema
>

export const DeployKeySchema = v.object({
  account_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  public_key: v.string(),
  state: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 1),
    v.description('(Deprecated)'),
    v.metadata({ examples: [1] }),
  ),
})

export type DeployKey = v.InferOutput<typeof DeployKeySchema>

export const DetailAccountUserResponseSchema = v.object({
  status: v.optional(StatusSchema),
  data: AccountUserSchema,
  extra: v.optional(v.object({})),
  error_code: v.optional(v.pipe(v.number(), v.integer())),
})

export type DetailAccountUserResponse = v.InferOutput<typeof DetailAccountUserResponseSchema>

export const DetailCreateAccountScopedPATResponseSchema = v.object({
  status: v.optional(StatusSchema),
  data: CreateAccountScopedPATSchema,
  extra: v.optional(v.object({})),
  error_code: v.optional(v.pipe(v.number(), v.integer())),
})

export type DetailCreateAccountScopedPATResponse = v.InferOutput<
  typeof DetailCreateAccountScopedPATResponseSchema
>

export const DetailCreateSCIMTokenResponseSchema = v.object({
  status: v.optional(StatusSchema),
  data: CreateSCIMTokenSchema,
  extra: v.optional(v.object({})),
  error_code: v.optional(v.pipe(v.number(), v.integer())),
})

export type DetailCreateSCIMTokenResponse = v.InferOutput<
  typeof DetailCreateSCIMTokenResponseSchema
>

export const DetailCreateServiceTokenResponseSchema = v.object({
  status: v.optional(StatusSchema),
  data: CreateServiceTokenSchema,
  extra: v.optional(v.object({})),
  error_code: v.optional(v.pipe(v.number(), v.integer())),
})

export type DetailCreateServiceTokenResponse = v.InferOutput<
  typeof DetailCreateServiceTokenResponseSchema
>

export const FavoriteAssetSchema = v.object({
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The project ID the favorited asset is associated with. Can be null for data warehouse assets.',
      ),
    ),
  ),
  environment_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The environment ID the favorited asset is associated with'),
    ),
  ),
  asset_id: v.pipe(v.string(), v.description('The asset ID of the favorited asset')),
  name: v.pipe(v.string(), v.description('The name of the favorited asset')),
  platform: v.pipe(v.string(), v.description('The platform of the favorited asset')),
  asset_type: v.optional(
    v.pipe(v.string(), v.description('The resource type of the favorited asset')),
  ),
})

export type FavoriteAsset = v.InferOutput<typeof FavoriteAssetSchema>

export const DetailFavoriteAssetResponseSchema = v.object({
  status: v.optional(StatusSchema),
  data: FavoriteAssetSchema,
  extra: v.optional(v.object({})),
  error_code: v.optional(v.pipe(v.number(), v.integer())),
})

export type DetailFavoriteAssetResponse = v.InferOutput<typeof DetailFavoriteAssetResponseSchema>

export const GithubApplicationSchema = v.object({
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  account_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  app_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  github_base_url: v.string(),
  github_api_url: v.string(),
  install_url: v.optional(v.string()),
  client_id: v.string(),
  oauth_redirect_uri: v.string(),
  private_link_endpoint_id: v.optional(v.string()),
})

export type GithubApplication = v.InferOutput<typeof GithubApplicationSchema>

export const DetailGithubApplicationResponseSchema = v.object({
  status: v.optional(StatusSchema),
  data: GithubApplicationSchema,
  extra: v.optional(v.object({})),
  error_code: v.optional(v.pipe(v.number(), v.integer())),
})

export type DetailGithubApplicationResponse = v.InferOutput<
  typeof DetailGithubApplicationResponseSchema
>

export const MetaComponentSchema = v.pipe(
  v.object({
    resourceType: v.pipe(v.string(), v.description('The resource type of the metadata')),
    location: v.pipe(v.string(), v.description('The location of the resource')),
    created: v.optional(
      v.pipe(v.string(), v.description('The date and time the resource was created')),
    ),
    lastModified: v.optional(
      v.pipe(v.string(), v.description('The date and time the resource was last modified')),
    ),
  }),
  v.description(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  ),
)

export type MetaComponent = v.InferOutput<typeof MetaComponentSchema>

export const GroupSCIMSchema = v.object({
  id: v.pipe(v.string(), v.description('The ID of the group')),
  externalId: v.optional(v.pipe(v.string(), v.description('The external ID of the group'))),
  displayName: v.pipe(v.string(), v.description('The display name of the group')),
  members: v.optional(
    v.pipe(v.array(GroupMemberComponentSchema), v.description('The members of the group')),
  ),
  meta: v.pipe(MetaComponentSchema, v.description('The metadata of the group')),
  schemas: v.optional(v.array(v.any()), ['urn:ietf:params:scim:schemas:core:2.0:Group']),
})

export type GroupSCIM = v.InferOutput<typeof GroupSCIMSchema>

export const DetailGroupSCIMResponseSchema = v.object({
  status: v.optional(StatusSchema),
  data: GroupSCIMSchema,
  extra: v.optional(v.object({})),
  error_code: v.optional(v.pipe(v.number(), v.integer())),
})

export type DetailGroupSCIMResponse = v.InferOutput<typeof DetailGroupSCIMResponseSchema>

export const LineageIntegrationSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description("The integration's ID"),
  ),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  account_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The account the integration is associated with'),
  ),
  project_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The project the integration is associated with'),
  ),
  name: v.pipe(v.string(), v.description('The name of the integration')),
})

export type LineageIntegration = v.InferOutput<typeof LineageIntegrationSchema>

export const DetailLineageIntegrationResponseSchema = v.object({
  status: v.optional(StatusSchema),
  data: LineageIntegrationSchema,
  extra: v.optional(v.object({})),
  error_code: v.optional(v.pipe(v.number(), v.integer())),
})

export type DetailLineageIntegrationResponse = v.InferOutput<
  typeof DetailLineageIntegrationResponseSchema
>

export const SCIMConfigSchema = v.object({
  enabled: v.boolean(),
  manual_updates_allowed: v.boolean(),
  scim_controlled_license_type: v.boolean(),
})

export type SCIMConfig = v.InferOutput<typeof SCIMConfigSchema>

export const DetailSCIMConfigResponseSchema = v.object({
  status: v.optional(StatusSchema),
  data: SCIMConfigSchema,
  extra: v.optional(v.object({})),
  error_code: v.optional(v.pipe(v.number(), v.integer())),
})

export type DetailSCIMConfigResponse = v.InferOutput<typeof DetailSCIMConfigResponseSchema>

export const SCIMListSchema = v.object({
  schemas: v.pipe(
    v.optional(v.array(v.string()), ['urn:ietf:params:scim:api:messages:2.0:ListResponse']),
    v.description('The SCIM schema of the response'),
  ),
  totalResults: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of results'),
  ),
  startIndex: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The start index of the results'),
  ),
  itemsPerPage: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The number of results per page'),
  ),
  Resources: v.pipe(v.array(v.any()), v.description('The list of resources')),
})

export type SCIMList = v.InferOutput<typeof SCIMListSchema>

export const DetailSCIMListResponseSchema = v.object({
  status: v.optional(StatusSchema),
  data: SCIMListSchema,
  extra: v.optional(v.object({})),
  error_code: v.optional(v.pipe(v.number(), v.integer())),
})

export type DetailSCIMListResponse = v.InferOutput<typeof DetailSCIMListResponseSchema>

export const SCIMSchemaExtensionSchema = v.object({
  schema: v.pipe(
    v.string(),
    v.description('The URI of an extension schema supported by the resource type'),
  ),
  required: v.pipe(
    v.boolean(),
    v.description('Whether the extension schema is required for the resource type'),
  ),
})

export type SCIMSchemaExtension = v.InferOutput<typeof SCIMSchemaExtensionSchema>

export const SCIMResourceTypeSchema = v.object({
  schemas: v.pipe(
    v.optional(v.array(v.string()), ['urn:ietf:params:scim:schemas:core:2.0:ResourceType']),
    v.description('The SCIM schema of the resource type'),
  ),
  id: v.pipe(v.string(), v.description('The ID of the resource type')),
  name: v.pipe(v.string(), v.description('The name of the resource type')),
  endpoint: v.pipe(v.string(), v.description('The endpoint to access the resource type')),
  description: v.pipe(v.string(), v.description('The description of the resource type')),
  schema: v.pipe(v.string(), v.description('The schema of the resource type')),
  schemaExtensions: v.optional(
    v.pipe(
      v.array(SCIMSchemaExtensionSchema),
      v.description('The extension schemas supported by the resource type'),
    ),
  ),
  meta: v.pipe(MetaComponentSchema, v.description('The metadata of the resource type')),
})

export type SCIMResourceType = v.InferOutput<typeof SCIMResourceTypeSchema>

export const DetailSCIMResourceTypeResponseSchema = v.object({
  status: v.optional(StatusSchema),
  data: SCIMResourceTypeSchema,
  extra: v.optional(v.object({})),
  error_code: v.optional(v.pipe(v.number(), v.integer())),
})

export type DetailSCIMResourceTypeResponse = v.InferOutput<
  typeof DetailSCIMResourceTypeResponseSchema
>

export const SCIMTokenSchema = v.object({
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  name: v.string(),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  last_used: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type SCIMToken = v.InferOutput<typeof SCIMTokenSchema>

export const DetailSCIMTokenResponseSchema = v.object({
  status: v.optional(StatusSchema),
  data: SCIMTokenSchema,
  extra: v.optional(v.object({})),
  error_code: v.optional(v.pipe(v.number(), v.integer())),
})

export type DetailSCIMTokenResponse = v.InferOutput<typeof DetailSCIMTokenResponseSchema>

export const ServiceTokenSchema = v.object({
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  account_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The account the service token is associated with'),
  ),
  uid: v.pipe(v.string(), v.description('The unique identifier for the service token')),
  name: v.pipe(v.string(), v.description('The name of the service token')),
  state: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The liveness state of the service token. A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
  ),
  permission_grants: v.optional(
    v.pipe(
      v.array(ServiceTokenPermissionGrantSchema),
      v.description('The permissions to be assigned to the service token'),
    ),
  ),
  last_used: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time the service token was last used'),
    ),
  ),
  expires_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the token stops authenticating. Null means it never expires.'),
    ),
  ),
  semantic_layer_credentials: v.optional(
    v.pipe(
      v.array(v.object({})),
      v.description('The semantic layer credentials associated with the service token'),
    ),
  ),
  metadata_only: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Deprecated. Use the metadata_only permission set instead.'),
  ),
  webhooks_only: v.optional(v.boolean(), false),
  service_principal_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The service principal the token acts as, if any.'),
    ),
  ),
  is_expired: v.optional(v.boolean(), false),
})

export type ServiceToken = v.InferOutput<typeof ServiceTokenSchema>

export const DetailServiceTokenResponseSchema = v.object({
  status: v.optional(StatusSchema),
  data: ServiceTokenSchema,
  extra: v.optional(v.object({})),
  error_code: v.optional(v.pipe(v.number(), v.integer())),
})

export type DetailServiceTokenResponse = v.InferOutput<typeof DetailServiceTokenResponseSchema>

export const UserGroupComponentSchema = v.object({
  id: v.pipe(v.string(), v.description('The ID of the group')),
  externalId: v.optional(v.pipe(v.string(), v.description('The external ID of the group'))),
  displayName: v.pipe(v.string(), v.description('The display name of the group')),
  members: v.optional(
    v.pipe(v.array(GroupMemberComponentSchema), v.description('The members of the group')),
  ),
  meta: v.pipe(MetaComponentSchema, v.description('The metadata of the group')),
  schemas: v.optional(v.array(v.any()), ['urn:ietf:params:scim:schemas:core:2.0:Group']),
  value: v.pipe(v.string(), v.description('The ID of the group')),
  display: v.pipe(v.string(), v.description('The display name of the group')),
})

export type UserGroupComponent = v.InferOutput<typeof UserGroupComponentSchema>

export const UserSCIMSchema = v.object({
  id: v.pipe(v.string(), v.description('The unique identifier for the user')),
  externalId: v.optional(
    v.pipe(
      v.string(),
      v.description("The external ID of the user (user's scim id)"),
      v.metadata({ examples: ['12uhdfs0'] }),
    ),
  ),
  userName: v.pipe(
    v.string(),
    v.description('The username for the user which is their email address'),
  ),
  active: v.pipe(v.boolean(), v.description('Whether the user is active')),
  schemas: v.pipe(
    v.optional(v.array(v.string()), [
      'urn:ietf:params:scim:schemas:core:2.0:User',
      'urn:ietf:params:scim:schemas:extension:dbtLabs:2.0:User',
    ]),
    v.description('The schemas supported by the SCIM provider'),
  ),
  name: v.pipe(
    UserNameComponentSchema,
    v.description("The user's name components"),
    v.metadata({ examples: [{ givenName: 'John', familyName: 'Smith' }] }),
  ),
  emails: v.pipe(
    v.array(UserEmailComponentSchema),
    v.description("The user's email addresses"),
    v.metadata({ examples: [[{ value: 'john.smith@example.com', primary: 'True' }]] }),
  ),
  groups: v.optional(
    v.pipe(
      v.array(UserGroupComponentSchema),
      v.description('The groups the user belongs to'),
      v.metadata({
        examples: [[{ value: '1234', externalId: 'group-1234', display: 'Example Group' }]],
      }),
    ),
  ),
  meta: v.pipe(
    MetaComponentSchema,
    v.description('The metadata for the user'),
    v.metadata({
      examples: [
        {
          resourceType: 'User',
          created: '2024-01-01T00:00:00+00:00',
          lastModified: '2024-01-01T00:00:00+00:00',
          location: '/scim/v2/Users/1111',
        },
      ],
    }),
  ),
  'urn:ietf:params:scim:schemas:extension:dbtLabs:2.0:User': v.optional(
    v.pipe(
      CustomAttributesComponentSchema,
      v.description('Custom attributes for the user. This is where licenseType will be stored'),
      v.metadata({ examples: [{ licenseType: 'developer' }] }),
    ),
  ),
})

export type UserSCIM = v.InferOutput<typeof UserSCIMSchema>

export const DetailUserSCIMResponseSchema = v.object({
  status: v.optional(StatusSchema),
  data: UserSCIMSchema,
  extra: v.optional(v.object({})),
  error_code: v.optional(v.pipe(v.number(), v.integer())),
})

export type DetailUserSCIMResponse = v.InferOutput<typeof DetailUserSCIMResponseSchema>

export const ViewEnumSchema = v.picklist(['all', 'enabled'])

export type ViewEnum = v.InferOutput<typeof ViewEnumSchema>

export const DisableEnvironmentOverridesBodyRequestSchema = v.pipe(
  v.union([
    v.custom<unknown>(
      (input) => !v.safeParse(v.union([v.any(), v.any(), v.any(), v.any()]), input).success,
    ),
    v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
  ]),
  v.description(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  ),
)

export type DisableEnvironmentOverridesBodyRequest = v.InferOutput<
  typeof DisableEnvironmentOverridesBodyRequestSchema
>

export const TargetDbtVersionEnumSchema = v.literal('latest')

export type TargetDbtVersionEnum = v.InferOutput<typeof TargetDbtVersionEnumSchema>

export const EnableEnvironmentOverridesBodyRequestSchema = v.pipe(
  v.union([
    v.custom<unknown>(
      (input) => !v.safeParse(v.union([v.any(), v.any(), v.any(), v.any()]), input).success,
    ),
    v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
  ]),
  v.description(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  ),
)

export type EnableEnvironmentOverridesBodyRequest = v.InferOutput<
  typeof EnableEnvironmentOverridesBodyRequestSchema
>

export const EnableIPRestrictionsBodyRequestSchema = v.pipe(
  v.strictObject({
    enabled: v.boolean(),
    account_id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Read-only, ignored.'),
      ),
    ),
    state: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Read-only, ignored.')),
    ),
  }),
  v.description('Turns IP restrictions on or off for the account.'),
)

export type EnableIPRestrictionsBodyRequest = v.InferOutput<
  typeof EnableIPRestrictionsBodyRequestSchema
>

export const EncryptedJSONValueSchema = v.object({ _ciphertext: v.optional(v.string(), 'NOT_SET') })

export type EncryptedJSONValue = v.InferOutput<typeof EncryptedJSONValueSchema>

export const EntraExtraDataSchema = v.object({ application_id_uri: v.string() })

export type EntraExtraData = v.InferOutput<typeof EntraExtraDataSchema>

export const EntraExtraDataRequestSchema = v.object({
  application_id_uri: v.pipe(v.string(), v.minCodePoints(1)),
})

export type EntraExtraDataRequest = v.InferOutput<typeof EntraExtraDataRequestSchema>

export const EnvVarValueSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    value: v.optional(v.string()),
  }),
  v.description('A single environment variable override: its database ID and display value.'),
)

export type EnvVarValue = v.InferOutput<typeof EnvVarValueSchema>

export const EnvVarEnvironmentDataSchema = v.object({
  environments: v.pipe(
    v.array(v.string()),
    v.description("Ordered list of environment names (includes 'project' as the first entry)."),
  ),
  variables: v.pipe(
    v.record(v.string(), v.record(v.string(), EnvVarValueSchema)),
    v.description(
      "Dict keyed by variable name. Each value is a dict keyed by environment name (or 'project') mapping to {id, value} pairs.",
    ),
  ),
})

export type EnvVarEnvironmentData = v.InferOutput<typeof EnvVarEnvironmentDataSchema>

export const EnvVarEnvironmentResponseSchema = v.pipe(
  v.object({
    status: v.optional(StatusSchema),
    data: EnvVarEnvironmentDataSchema,
    extra: v.optional(v.object({})),
    error_code: v.optional(v.pipe(v.number(), v.integer())),
  }),
  v.description('Response envelope for the environment/ environment-variable endpoint.'),
)

export type EnvVarEnvironmentResponse = v.InferOutput<typeof EnvVarEnvironmentResponseSchema>

export const EnvVarJobScopeMapSchema = v.pipe(
  v.partial(
    v.object({
      project: EnvVarValueSchema,
      environment: EnvVarValueSchema,
      job: EnvVarValueSchema,
    }),
  ),
  v.description(
    'Overrides for a single variable on the job/ endpoint.\n\nEach scope is optional because a variable may only be set at some levels.',
  ),
)

export type EnvVarJobScopeMap = v.InferOutput<typeof EnvVarJobScopeMapSchema>

export const EnvVarJobResponseSchema = v.pipe(
  v.object({
    status: v.optional(StatusSchema),
    data: v.record(v.string(), EnvVarJobScopeMapSchema),
    extra: v.optional(v.object({})),
    error_code: v.optional(v.pipe(v.number(), v.integer())),
  }),
  v.description(
    'Response envelope for the job/ environment-variable endpoint.\n\n``data`` is a dict keyed by variable name, where each value is a dict keyed by\nscope (``project``, ``environment``, ``job``) mapping to ``{id, value}`` pairs.',
  ),
)

export type EnvVarJobResponse = v.InferOutput<typeof EnvVarJobResponseSchema>

export const EnvVarUserScopeMapSchema = v.pipe(
  v.partial(
    v.object({
      project: EnvVarValueSchema,
      environment: EnvVarValueSchema,
      user: EnvVarValueSchema,
    }),
  ),
  v.description(
    'Overrides for a single variable on the user/ endpoint.\n\nEach scope is optional because a variable may only be set at some levels.',
  ),
)

export type EnvVarUserScopeMap = v.InferOutput<typeof EnvVarUserScopeMapSchema>

export const EnvVarUserResponseSchema = v.pipe(
  v.object({
    status: v.optional(StatusSchema),
    data: v.record(v.string(), EnvVarUserScopeMapSchema),
    extra: v.optional(v.object({})),
    error_code: v.optional(v.pipe(v.number(), v.integer())),
  }),
  v.description(
    'Response envelope for the user/ environment-variable endpoint.\n\n``data`` is a dict keyed by variable name, where each value is a dict keyed by\nscope (``project``, ``environment``, ``user``) mapping to ``{id, value}`` pairs.',
  ),
)

export type EnvVarUserResponse = v.InferOutput<typeof EnvVarUserResponseSchema>

export const EnvironmentOverrideResultResourceSchema = v.object({
  migration_target: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Current override target; null when disabled.')),
  ),
  migration_enabled: v.pipe(v.boolean(), v.description('Whether an override target is set.')),
  migration_change_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description(
        'ID of the current upgrade or revert. Trial results only count runs attributed to this change. Null when the environment has never been upgraded.',
      ),
    ),
  ),
  migration_changed_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'When the current change was made; null when the environment has never been upgraded.',
      ),
    ),
  ),
  environment_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  changed: v.boolean(),
})

export type EnvironmentOverrideResultResource = v.InferOutput<
  typeof EnvironmentOverrideResultResourceSchema
>

export const EnvironmentOverridesResourceSchema = v.object({
  results: v.array(EnvironmentOverrideResultResourceSchema),
  changed_environment_count: v.pipe(v.number(), v.integer()),
})

export type EnvironmentOverridesResource = v.InferOutput<typeof EnvironmentOverridesResourceSchema>

export const EnvironmentOverridesResponseSchema = v.object({
  status: v.optional(StatusSchema),
  data: v.union([EnvironmentOverridesResourceSchema, AllEnvironmentOverridesResourceSchema]),
  extra: v.optional(v.object({})),
  error_code: v.optional(v.pipe(v.number(), v.integer())),
})

export type EnvironmentOverridesResponse = v.InferOutput<typeof EnvironmentOverridesResponseSchema>

export const Type24eEnumSchema = v.pipe(
  v.union([v.literal(0), v.literal(1)]),
  v.description('* `0` - DEFAULT\n* `1` - HYBRID'),
)

export type Type24eEnum = v.InferOutput<typeof Type24eEnumSchema>

export const ProjectSchema = v.object({
  name: v.pipe(v.string(), v.description('The name of the project')),
  account_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The account the project is associated with'),
  ),
  description: v.optional(v.pipe(v.string(), v.description('The description of the project'))),
  connection_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The active connection'),
    ),
  ),
  repository_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The active repository'),
    ),
  ),
  semantic_layer_config_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The active semantic layer configuration'),
    ),
  ),
  state: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
  dbt_project_subdirectory: v.optional(
    v.pipe(
      v.string(),
      v.description('The path in the associated repository where a dbt project can be found'),
    ),
  ),
  docs_job_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The job used for docs generation'),
    ),
  ),
  freshness_job_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The job used for source freshness generation'),
    ),
  ),
  type: v.pipe(
    Type24eEnumSchema,
    v.description('The type of the project\n\n* `0` - DEFAULT\n* `1` - HYBRID'),
  ),
})

export type Project = v.InferOutput<typeof ProjectSchema>

export const EnvironmentV3ResponseSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.metadata({ readOnly: true }),
  ),
  account_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The account the environment is associated with'),
    ),
  ),
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The project the environment is associated with'),
    ),
  ),
  credentials_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The id of the associated credentials. Null for development environments. Must be included when updating a deployment environment or the value will be reset to null.',
      ),
    ),
  ),
  connection_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The id of the associated connection. Must be included when updating an environment or the value will be reset to null.',
      ),
    ),
  ),
  extended_attributes_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  name: v.pipe(
    v.optional(v.string(), 'New Environment'),
    v.description('The name of the environment'),
  ),
  dbt_version: v.pipe(
    v.optional(v.string(), 'latest'),
    v.description('The default dbt Version to use for this environment'),
  ),
  raw_dbt_version: v.pipe(v.string(), v.metadata({ readOnly: true })),
  type: v.optional(Type76eEnumSchema, 'deployment'),
  use_custom_branch: v.optional(v.boolean(), false),
  custom_branch: v.optional(v.string()),
  supports_docs: v.optional(v.boolean(), false),
  deployment_type: v.optional(DeploymentTypeEnumSchema),
  is_deferrable: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
  enable_model_query_history: v.optional(v.boolean(), false),
  enable_dbt_state: v.optional(v.boolean(), false),
  enable_dbt_state_model_lock: v.optional(v.boolean(), true),
  state: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 1),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
  project: v.pipe(ProjectSchema, v.metadata({ readOnly: true })),
  primary_profile_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The id of the primary profile for this environment'),
    ),
  ),
  credentials: v.pipe(PostgresCredentialsSchema, v.metadata({ readOnly: true })),
  fusion_readiness: v.pipe(v.any(), v.metadata({ readOnly: true })),
})

export type EnvironmentV3Response = v.InferOutput<typeof EnvironmentV3ResponseSchema>

export const EnvironmentV3EnvelopedSchema = v.object({
  data: EnvironmentV3ResponseSchema,
  status: ResponseStatusSchema,
})

export type EnvironmentV3Enveloped = v.InferOutput<typeof EnvironmentV3EnvelopedSchema>

export const EnvironmentV3ListEnvelopedSchema = v.object({
  data: v.array(EnvironmentV3ResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type EnvironmentV3ListEnveloped = v.InferOutput<typeof EnvironmentV3ListEnvelopedSchema>

export const EnvironmentV3RequestSchema = v.object({
  account_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The account the environment is associated with'),
  ),
  project_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The project the environment is associated with'),
  ),
  credentials_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The id of the associated credentials. Null for development environments. Must be included when updating a deployment environment or the value will be reset to null.',
      ),
    ),
  ),
  connection_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The id of the associated connection. Must be included when updating an environment or the value will be reset to null.',
      ),
    ),
  ),
  extended_attributes_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('The name of the environment'),
  ),
  dbt_version: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('The default dbt Version to use for this environment'),
  ),
  type: Type76eEnumSchema,
  use_custom_branch: v.boolean(),
  custom_branch: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  supports_docs: v.boolean(),
  deployment_type: v.optional(DeploymentTypeEnumSchema),
  enable_model_query_history: v.optional(v.boolean(), false),
  enable_dbt_state: v.optional(v.boolean(), false),
  enable_dbt_state_model_lock: v.boolean(),
  state: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
  primary_profile_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The id of the primary profile for this environment'),
    ),
  ),
})

export type EnvironmentV3Request = v.InferOutput<typeof EnvironmentV3RequestSchema>

export const EventSchema = v.object({
  id: v.string(),
  subscription_id: v.string(),
  account_identifier: v.string(),
  job_id: v.string(),
  trigger_event_type: v.string(),
  payload: v.string(),
  http_status_code: v.string(),
  account_id: v.string(),
})

export type Event = v.InferOutput<typeof EventSchema>

export const EventResponseEnvelopeSchema = v.object({
  data: EventSchema,
  status: WebhookResponseStatusSchema,
})

export type EventResponseEnvelope = v.InferOutput<typeof EventResponseEnvelopeSchema>

export const ExtendedAttributesSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The ID of the extended attributes record'),
  ),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  account_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The ID of the parent account'),
  ),
  project_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The ID of the parent project'),
  ),
  extended_attributes: v.pipe(
    v.object({}),
    v.description('The key-value pairs stored as extended attributes'),
  ),
  state: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 1),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
  ),
})

export type ExtendedAttributes = v.InferOutput<typeof ExtendedAttributesSchema>

export const ExtendedAttributesCreateBodyRequestSchema = v.pipe(
  v.object({
    extended_attributes: v.pipe(
      v.object({}),
      v.description(
        'The key-value pairs to be stored as extended attributes. dbt guarantees to support extended attributes up to 4096 bytes in serialized JSON form.',
      ),
    ),
  }),
  v.description(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  ),
)

export type ExtendedAttributesCreateBodyRequest = v.InferOutput<
  typeof ExtendedAttributesCreateBodyRequestSchema
>

export const ExtendedAttributesResponseSchema = v.object({
  status: v.optional(StatusSchema),
  data: ExtendedAttributesSchema,
  extra: v.optional(v.object({})),
  error_code: v.optional(v.pipe(v.number(), v.integer())),
})

export type ExtendedAttributesResponse = v.InferOutput<typeof ExtendedAttributesResponseSchema>

export const ExtendedAttributesUpdateBodyRequestSchema = v.pipe(
  v.object({
    extended_attributes: v.pipe(
      v.object({}),
      v.description(
        'The key-value pairs to be stored as extended attributes. dbt guarantees to support extended attributes up to 4096 bytes in serialized JSON form.',
      ),
    ),
    state: v.optional(v.pipe(v.number(), v.integer())),
  }),
  v.description(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  ),
)

export type ExtendedAttributesUpdateBodyRequest = v.InferOutput<
  typeof ExtendedAttributesUpdateBodyRequestSchema
>

export const FiltersSchema = v.object({
  offset: v.pipe(v.number(), v.integer()),
  limit: v.pipe(v.number(), v.integer()),
})

export type Filters = v.InferOutput<typeof FiltersSchema>

export const GetLineageIntegrationWatchSelectionResponseSchema = v.object({
  added: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of collections additionally being watched'),
  ),
  removed: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of collections no longer being watched'),
  ),
})

export type GetLineageIntegrationWatchSelectionResponse = v.InferOutput<
  typeof GetLineageIntegrationWatchSelectionResponseSchema
>

export const ReceiptSchema = v.object({
  id: v.string(),
  event_id: v.string(),
  subscription_id: v.string(),
  dispatched_at: v.string(),
  http_status_code: v.string(),
  error_info: v.string(),
  request_body: v.string(),
  request_headers: v.string(),
  response_body: v.string(),
})

export type Receipt = v.InferOutput<typeof ReceiptSchema>

export const GetWebhooksReceiptResponseEnvelopeSchema = v.object({
  data: ReceiptSchema,
  status: WebhookResponseStatusSchema,
})

export type GetWebhooksReceiptResponseEnvelope = v.InferOutput<
  typeof GetWebhooksReceiptResponseEnvelopeSchema
>

export const GitCloneStrategyEnumSchema = v.pipe(
  v.picklist([
    'azure_active_directory_app',
    'deploy_key',
    'deploy_token',
    'github_app',
    'git_token',
  ]),
  v.description(
    '* `azure_active_directory_app` - azure_active_directory_app\n* `deploy_key` - deploy_key\n* `deploy_token` - deploy_token\n* `github_app` - github_app\n* `git_token` - git_token',
  ),
)

export type GitCloneStrategyEnum = v.InferOutput<typeof GitCloneStrategyEnumSchema>

export const GroupPermissionSchema = v.object({
  account_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  group_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  project_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  all_projects: v.boolean(),
  permission_set: PermissionSetEnumSchema,
  permission_level: v.optional(v.pipe(v.number(), v.integer())),
  state: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 1),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
  writable_environment_categories: v.pipe(
    v.array(v.string()),
    v.description(
      'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
    ),
  ),
})

export type GroupPermission = v.InferOutput<typeof GroupPermissionSchema>

export const GroupResponseSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.metadata({ readOnly: true }),
  ),
  account_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  name: v.optional(v.string()),
  state: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 1),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
  assign_by_default: v.optional(v.boolean(), false),
  sso_mapping_groups: v.optional(v.array(v.string())),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
  group_permissions: v.pipe(
    v.optional(v.array(GroupPermissionSchema), []),
    v.metadata({ readOnly: true }),
  ),
  member_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
  scim_managed: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
})

export type GroupResponse = v.InferOutput<typeof GroupResponseSchema>

export const GroupEnvelopedSchema = v.object({
  data: GroupResponseSchema,
  status: ResponseStatusSchema,
})

export type GroupEnveloped = v.InferOutput<typeof GroupEnvelopedSchema>

export const GroupListEnvelopedSchema = v.object({
  data: v.array(GroupResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type GroupListEnveloped = v.InferOutput<typeof GroupListEnvelopedSchema>

export const GroupPermissionResponseSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.metadata({ readOnly: true }),
  ),
  account_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  group_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  project_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  all_projects: v.optional(v.boolean()),
  permission_set: v.optional(PermissionSetEnumSchema),
  permission_level: v.optional(v.pipe(v.number(), v.integer())),
  state: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 1),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
  writable_environment_categories: v.pipe(
    v.optional(v.array(v.string()), []),
    v.description(
      'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
    ),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type GroupPermissionResponse = v.InferOutput<typeof GroupPermissionResponseSchema>

export const GroupPermissionListEnvelopedSchema = v.object({
  data: v.array(GroupPermissionResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type GroupPermissionListEnveloped = v.InferOutput<typeof GroupPermissionListEnvelopedSchema>

export const GroupPermissionRequestSchema = v.object({
  account_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  group_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  project_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  all_projects: v.boolean(),
  permission_set: PermissionSetEnumSchema,
  permission_level: v.optional(v.pipe(v.number(), v.integer())),
  state: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 1),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
  writable_environment_categories: v.pipe(
    v.array(v.pipe(v.string(), v.minCodePoints(1))),
    v.description(
      'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
    ),
  ),
})

export type GroupPermissionRequest = v.InferOutput<typeof GroupPermissionRequestSchema>

export const GroupPermissionListRequestSchema = v.object({
  '': v.array(GroupPermissionRequestSchema),
})

export type GroupPermissionListRequest = v.InferOutput<typeof GroupPermissionListRequestSchema>

export const GroupRequestSchema = v.object({
  account_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  name: v.pipe(v.string(), v.minCodePoints(1)),
  state: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
  assign_by_default: v.boolean(),
  sso_mapping_groups: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
})

export type GroupRequest = v.InferOutput<typeof GroupRequestSchema>

export const HumanReadableDateStrategyTypeEnumSchema = v.pipe(
  v.picklist(['every_day', 'days_of_week', 'custom_cron', 'interval_cron']),
  v.description(
    '* `every_day` - every_day\n* `days_of_week` - days_of_week\n* `custom_cron` - custom_cron\n* `interval_cron` - interval_cron',
  ),
)

export type HumanReadableDateStrategyTypeEnum = v.InferOutput<
  typeof HumanReadableDateStrategyTypeEnumSchema
>

export const HumanReadableTimeStrategTypeEnumSchema = v.pipe(
  v.picklist(['every_hour', 'at_exact_hours']),
  v.description('* `every_hour` - every_hour\n* `at_exact_hours` - at_exact_hours'),
)

export type HumanReadableTimeStrategTypeEnum = v.InferOutput<
  typeof HumanReadableTimeStrategTypeEnumSchema
>

export const IPRestrictionCidrSchema = v.object({
  state: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
  ip_restriction_rule_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  enabled: v.boolean(),
  cidr: v.string(),
  cidr_ipv6: v.optional(v.string()),
})

export type IPRestrictionCidr = v.InferOutput<typeof IPRestrictionCidrSchema>

export const IPRestrictionRuleSchema = v.object({
  name: v.string(),
  type: v.pipe(v.number(), v.integer()),
  state: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
  ip_restriction_rule_set_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  rule_set_enabled: v.boolean(),
  account_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  cidrs: v.optional(v.array(IPRestrictionCidrSchema)),
  created_by_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  created_by_service_token_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  description: v.optional(v.string()),
})

export type IPRestrictionRule = v.InferOutput<typeof IPRestrictionRuleSchema>

export const IPRestrictionRuleResponseSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.metadata({ readOnly: true }),
  ),
  name: v.optional(v.string()),
  type: v.optional(v.pipe(v.number(), v.integer())),
  state: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 1),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
  ip_restriction_rule_set_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  rule_set_enabled: v.optional(v.boolean()),
  account_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  cidrs: v.optional(v.array(IPRestrictionCidrSchema)),
  created_by_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  created_by_service_token_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  enabled_for_service_tokens: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
  description: v.optional(v.string()),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type IPRestrictionRuleResponse = v.InferOutput<typeof IPRestrictionRuleResponseSchema>

export const IPRestrictionRuleEnvelopedSchema = v.object({
  data: IPRestrictionRuleResponseSchema,
  status: ResponseStatusSchema,
})

export type IPRestrictionRuleEnveloped = v.InferOutput<typeof IPRestrictionRuleEnvelopedSchema>

export const IPRestrictionRuleListEnvelopedSchema = v.object({
  data: v.array(IPRestrictionRuleResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type IPRestrictionRuleListEnveloped = v.InferOutput<
  typeof IPRestrictionRuleListEnvelopedSchema
>

export const IPRestrictionRuleSetResponseSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.metadata({ readOnly: true }),
  ),
  account_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  enabled: v.optional(v.boolean()),
  state: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 1),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
  enabled_for_service_tokens: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type IPRestrictionRuleSetResponse = v.InferOutput<typeof IPRestrictionRuleSetResponseSchema>

export const IPRestrictionRuleSetEnvelopedSchema = v.object({
  data: IPRestrictionRuleSetResponseSchema,
  status: ResponseStatusSchema,
})

export type IPRestrictionRuleSetEnveloped = v.InferOutput<
  typeof IPRestrictionRuleSetEnvelopedSchema
>

export const IPRestrictionSetValidateSchema = v.object({ is_valid_for_admin: v.boolean() })

export type IPRestrictionSetValidate = v.InferOutput<typeof IPRestrictionSetValidateSchema>

export const TargetCapabilityResourceSchema = v.object({
  target: v.pipe(
    v.string(),
    v.description('Supported migration target. Currently only latest is offered.'),
  ),
  display_name: v.string(),
  can_enable: v.boolean(),
  blocked_reason: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Why enabling is blocked: insufficient_permissions or no_legacy_workloads.'),
    ),
  ),
})

export type TargetCapabilityResource = v.InferOutput<typeof TargetCapabilityResourceSchema>

export const UnavailableReasonEnumSchema = v.picklist(['runs_read_denied', 'no_change'])

export type UnavailableReasonEnum = v.InferOutput<typeof UnavailableReasonEnumSchema>

export const NullEnumSchema = v.null()

export type NullEnum = v.InferOutput<typeof NullEnumSchema>

export const MigrationRunCountsResourceSchema = v.nullable(
  v.object({
    succeeded: v.pipe(v.number(), v.integer()),
    failed: v.pipe(v.number(), v.integer()),
    queued: v.pipe(v.number(), v.integer()),
    starting: v.pipe(v.number(), v.integer()),
    running: v.pipe(v.number(), v.integer()),
    cancelled: v.pipe(v.number(), v.integer()),
    unknown: v.pipe(v.number(), v.integer()),
    no_qualifying_run: v.pipe(v.number(), v.integer()),
  }),
)

export type MigrationRunCountsResource = v.InferOutput<typeof MigrationRunCountsResourceSchema>

export const MigrationRunSummaryResourceSchema = v.nullable(
  v.object({
    cohort: CohortEnumSchema,
    job_count: v.pipe(v.number(), v.integer()),
    change_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description(
          'Migration change whose attributed runs are counted; null when there is none.',
        ),
      ),
    ),
    window_started_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'When that change was made. Display only: runs are selected by change, not by time.',
        ),
      ),
    ),
    availability: AvailabilityEnumSchema,
    unavailable_reason: v.optional(
      v.pipe(
        v.nullable(v.union([UnavailableReasonEnumSchema, NullEnumSchema])),
        v.description('no_change when the environment has never been upgraded.'),
      ),
    ),
    counts: v.optional(v.nullable(MigrationRunCountsResourceSchema)),
  }),
)

export type MigrationRunSummaryResource = v.InferOutput<typeof MigrationRunSummaryResourceSchema>

export const InventoryEnvironmentSchema = v.object({
  migration_target: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Current override target; null when disabled.')),
  ),
  migration_enabled: v.pipe(v.boolean(), v.description('Whether an override target is set.')),
  migration_change_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description(
        'ID of the current upgrade or revert. Trial results only count runs attributed to this change. Null when the environment has never been upgraded.',
      ),
    ),
  ),
  migration_changed_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'When the current change was made; null when the environment has never been upgraded.',
      ),
    ),
  ),
  environment_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  environment_name: v.string(),
  project_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  project_name: v.string(),
  environment_type: v.string(),
  deployment_type: v.optional(v.string()),
  configured_dbt_version: v.optional(v.string()),
  baseline_dbt_version: v.pipe(
    v.string(),
    v.description('Resolved version before applying the migration override.'),
  ),
  effective_dbt_version: v.pipe(
    v.string(),
    v.description('Resolved version after applying a supported migration override.'),
  ),
  is_legacy: v.boolean(),
  job_count: v.pipe(v.number(), v.integer()),
  legacy_job_count: v.pipe(v.number(), v.integer()),
  effective_legacy_job_count: v.pipe(v.number(), v.integer()),
  overridden_job_count: v.pipe(v.number(), v.integer()),
  can_enable: v.pipe(
    v.boolean(),
    v.description('Whether this actor may enable or replace the override.'),
  ),
  can_disable: v.pipe(v.boolean(), v.description('Whether this actor may disable the override.')),
  enable_blocked_reason: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'insufficient_permissions or no_legacy_workloads; null when enabling is allowed.',
      ),
    ),
  ),
  disable_blocked_reason: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('insufficient_permissions when the actor cannot disable; null otherwise.'),
    ),
  ),
  can_read_runs: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Omitted when include_run_summary is false.'),
  ),
  last_run_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'Creation time of the most recent readable run across all current inventory jobs. Omitted when include_run_summary is false.',
      ),
    ),
  ),
  resolved_execution_version: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Execution version; currently always equal to effective_dbt_version.'),
    ),
  ),
  execution_blocked_reason: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Currently always null.')),
  ),
  target_capabilities: v.array(TargetCapabilityResourceSchema),
  migration_run_summary: v.pipe(
    v.nullable(MigrationRunSummaryResourceSchema),
    v.description(
      "Outcomes of each baseline legacy job's newest run attributed to the current migration change; null unless include_run_summary is true.",
    ),
  ),
})

export type InventoryEnvironment = v.InferOutput<typeof InventoryEnvironmentSchema>

export const OverrideActionCountsResourceSchema = v.object({
  eligible_environment_count: v.pipe(v.number(), v.integer()),
  legacy_job_count: v.pipe(v.number(), v.integer()),
  excluded_environment_count: v.pipe(v.number(), v.integer()),
})

export type OverrideActionCountsResource = v.InferOutput<typeof OverrideActionCountsResourceSchema>

export const OverrideActionPreviewsResourceSchema = v.nullable(
  v.object({
    enable_latest: OverrideActionCountsResourceSchema,
    disable: OverrideActionCountsResourceSchema,
  }),
)

export type OverrideActionPreviewsResource = v.InferOutput<
  typeof OverrideActionPreviewsResourceSchema
>

export const InventorySummaryResourceSchema = v.object({
  account_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  compliance: ComplianceSummaryResourceSchema,
  environment_count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Environment count in the selected worklist, before pagination.'),
  ),
  supported_targets: v.pipe(
    v.array(v.string()),
    v.description('Targets offered for new overrides; currently only latest.'),
  ),
  actions: v.optional(
    v.pipe(
      v.nullable(OverrideActionPreviewsResourceSchema),
      v.description('Action preview when include_action_counts=true; null otherwise.'),
    ),
  ),
})

export type InventorySummaryResource = v.InferOutput<typeof InventorySummaryResourceSchema>

export const InventoryEnvironmentExtraDataSchema = v.object({
  filters: v.optional(V3RequestParamsSchema),
  order_by: v.optional(v.union([v.string(), v.array(v.string())])),
  pagination: V3ResponsePaginationSchema,
  migration_summary: v.optional(
    v.pipe(
      v.nullable(InventorySummaryResourceSchema),
      v.description('Scoped inventory summary when include_summary=true; null otherwise.'),
    ),
  ),
})

export type InventoryEnvironmentExtraData = v.InferOutput<
  typeof InventoryEnvironmentExtraDataSchema
>

export const InventoryEnvironmentResponseSchema = v.object({
  status: v.optional(StatusSchema),
  data: v.array(InventoryEnvironmentSchema),
  extra: InventoryEnvironmentExtraDataSchema,
  error_code: v.optional(v.pipe(v.number(), v.integer())),
})

export type InventoryEnvironmentResponse = v.InferOutput<typeof InventoryEnvironmentResponseSchema>

export const VersionGroupEnumSchema = v.picklist(['compliant', 'legacy'])

export type VersionGroupEnum = v.InferOutput<typeof VersionGroupEnumSchema>

export const LatestJobRunResourceSchema = v.nullable(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    status: v.pipe(v.number(), v.integer()),
    status_humanized: v.string(),
    status_message: v.nullable(v.string()),
  }),
)

export type LatestJobRunResource = v.InferOutput<typeof LatestJobRunResourceSchema>

export const LastJobRunResourceSchema = v.nullable(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    status: v.pipe(v.number(), v.integer()),
    status_humanized: v.string(),
    status_message: v.nullable(v.string()),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dbt_version: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Version saved on this run; null when execution has not started or the version is unknown.',
      ),
    ),
  }),
)

export type LastJobRunResource = v.InferOutput<typeof LastJobRunResourceSchema>

export const InventoryJobResourceSchema = v.object({
  migration_target: v.nullable(v.string()),
  migration_enabled: v.pipe(v.boolean(), v.description('Whether an override target is set.')),
  migration_change_id: v.nullable(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  migration_changed_at: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  job_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  job_name: v.string(),
  environment_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  configured_dbt_version: v.nullable(v.string()),
  baseline_dbt_version: v.string(),
  effective_dbt_version: v.string(),
  version_source: v.string(),
  is_legacy: v.boolean(),
  is_effectively_legacy: v.boolean(),
  is_overridden: v.boolean(),
  is_deactivated: v.boolean(),
  version_group: VersionGroupEnumSchema,
  can_read_runs: v.boolean(),
  latest_run: v.pipe(
    v.nullable(LatestJobRunResourceSchema),
    v.description(
      'Newest run attributed to the current migration change; null when there is none.',
    ),
  ),
  last_run: v.pipe(
    v.nullable(LastJobRunResourceSchema),
    v.description(
      'Most recently finished run of any kind, including explicit-version runs and runs before the trial.',
    ),
  ),
  resolved_execution_version: v.nullable(v.string()),
  execution_blocked_reason: v.nullable(v.string()),
})

export type InventoryJobResource = v.InferOutput<typeof InventoryJobResourceSchema>

export const InventoryJobPaginationResourceSchema = v.object({
  count: v.pipe(v.number(), v.integer()),
  total_count: v.pipe(v.number(), v.integer()),
  limit: v.pipe(v.number(), v.integer()),
  offset: v.pipe(v.number(), v.integer()),
})

export type InventoryJobPaginationResource = v.InferOutput<
  typeof InventoryJobPaginationResourceSchema
>

export const InventoryJobGroupPageResourceSchema = v.object({
  jobs: v.array(InventoryJobResourceSchema),
  pagination: InventoryJobPaginationResourceSchema,
})

export type InventoryJobGroupPageResource = v.InferOutput<
  typeof InventoryJobGroupPageResourceSchema
>

export const InventoryJobGroupsSchema = v.object({
  environment_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  compliant: InventoryJobGroupPageResourceSchema,
  legacy: InventoryJobGroupPageResourceSchema,
})

export type InventoryJobGroups = v.InferOutput<typeof InventoryJobGroupsSchema>

export const InventoryJobGroupsResponseSchema = v.object({
  status: v.optional(StatusSchema),
  data: InventoryJobGroupsSchema,
  extra: v.optional(v.object({})),
  error_code: v.optional(v.pipe(v.number(), v.integer())),
})

export type InventoryJobGroupsResponse = v.InferOutput<typeof InventoryJobGroupsResponseSchema>

export const InventorySummarySchema = v.object({
  account_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  compliance: ComplianceSummaryResourceSchema,
  environment_count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Environment count in the selected worklist, before pagination.'),
  ),
  supported_targets: v.pipe(
    v.array(v.string()),
    v.description('Targets offered for new overrides; currently only latest.'),
  ),
  actions: v.optional(
    v.pipe(
      v.nullable(OverrideActionPreviewsResourceSchema),
      v.description('Action preview when include_action_counts=true; null otherwise.'),
    ),
  ),
})

export type InventorySummary = v.InferOutput<typeof InventorySummarySchema>

export const InventorySummaryResponseSchema = v.object({
  status: v.optional(StatusSchema),
  data: InventorySummarySchema,
  extra: v.optional(v.object({})),
  error_code: v.optional(v.pipe(v.number(), v.integer())),
})

export type InventorySummaryResponse = v.InferOutput<typeof InventorySummaryResponseSchema>

export const LicenseTypeEnumSchema = v.pipe(
  v.picklist(['developer', 'read_only', 'analyst', 'it']),
  v.description(
    '* `developer` - DEVELOPER\n* `read_only` - READ_ONLY\n* `analyst` - ANALYST\n* `it` - IT',
  ),
)

export type LicenseTypeEnum = v.InferOutput<typeof LicenseTypeEnumSchema>

export const InviteUsersRequestRequestSchema = v.object({
  id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  email_addresses: v.array(v.pipe(v.string(), v.minCodePoints(1))),
  license_type: LicenseTypeEnumSchema,
  group_ids: v.optional(
    v.array(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  ),
})

export type InviteUsersRequestRequest = v.InferOutput<typeof InviteUsersRequestRequestSchema>

export const InviteUsersResponseSchema = v.partial(v.object({ sent: v.array(v.string()) }))

export type InviteUsersResponse = v.InferOutput<typeof InviteUsersResponseSchema>

export const InviteUsersResponseEnvelopedSchema = v.object({
  data: InviteUsersResponseSchema,
  status: ResponseStatusSchema,
})

export type InviteUsersResponseEnveloped = v.InferOutput<typeof InviteUsersResponseEnvelopedSchema>

export const JobDefinitionExecutionSchema = v.object({
  timeout_seconds: v.pipe(v.number(), v.integer()),
})

export type JobDefinitionExecution = v.InferOutput<typeof JobDefinitionExecutionSchema>

export const JobDefinitionScheduleSchema = v.object({
  cron: v.pipe(v.string(), v.description('Cron syntax schedule for the job string')),
  date: HumanReadableDateStrategyTypeEnumSchema,
  time: HumanReadableTimeStrategTypeEnumSchema,
})

export type JobDefinitionSchedule = v.InferOutput<typeof JobDefinitionScheduleSchema>

export const JobDefinitionSettingsSchema = v.object({
  threads: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The maximum number of models to run in parallel in a single dbt run'),
  ),
  target_name: v.pipe(
    v.string(),
    v.description(
      'Informational field that can be consumed in dbt project code with `{{ target.name }}`',
    ),
  ),
})

export type JobDefinitionSettings = v.InferOutput<typeof JobDefinitionSettingsSchema>

export const JobDefinitionTriggersSchema = v.object({
  github_webhook: v.boolean(),
  schedule: v.boolean(),
  git_provider_webhook: v.optional(v.boolean()),
  on_merge: v.optional(v.boolean()),
  custom_branch_only: v.optional(v.pipe(v.boolean(), v.description('(Deprecated)'))),
})

export type JobDefinitionTriggers = v.InferOutput<typeof JobDefinitionTriggersSchema>

export const JobTypeEnumSchema = v.pipe(
  v.picklist(['ci', 'scheduled', 'other', 'merge', 'exposure_sync', 'adaptive', 'hybrid']),
  v.description(
    '* `ci` - ci\n* `scheduled` - scheduled\n* `other` - other\n* `merge` - merge\n* `exposure_sync` - exposure_sync\n* `adaptive` - adaptive\n* `hybrid` - hybrid',
  ),
)

export type JobTypeEnum = v.InferOutput<typeof JobTypeEnumSchema>

export const JobDefinitionV2Schema = v.object({
  environment_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  account_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  project_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  name: v.pipe(v.string(), v.description('The name of the job')),
  description: v.optional(v.string()),
  generate_docs: v.pipe(
    v.boolean(),
    v.description('When true, `dbt docs generate` will be run at the end of all runs for this Job'),
  ),
  run_generate_sources: v.boolean(),
  state: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
  dbt_version: v.optional(
    v.pipe(
      v.string(),
      v.description("When set, overrides the dbt_version specified in the Job's Environment"),
    ),
  ),
  triggers: v.optional(JobDefinitionTriggersSchema),
  settings: JobDefinitionSettingsSchema,
  execution: JobDefinitionExecutionSchema,
  schedule: v.optional(JobDefinitionScheduleSchema),
  execute_steps: v.optional(
    v.pipe(v.array(v.string()), v.description('A list of dbt commands to run')),
  ),
  job_type: v.optional(JobTypeEnumSchema),
  triggers_on_draft_pr: v.optional(v.boolean(), false),
  run_compare_changes: v.optional(v.boolean(), false),
  compare_changes_flags: v.pipe(
    v.optional(v.string(), '--select state:modified'),
    v.description('dbt syntax flags to be used for compare changes'),
  ),
  run_lint: v.optional(v.boolean(), false),
  errors_on_lint_failure: v.optional(v.boolean(), true),
  deferring_environment_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  deferring_job_definition_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  cost_optimization_features: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'List of cost optimization features to enable for this job.\n            <br/><br/>\n            <b>Valid values:</b>\n            <ul>\n              <li>"state_aware_orchestration" - Enable orchestration that adapts to state changes (Private beta, requires fusion)</li>\n              <li>"efficient_testing" - Aggregate generic tests into a single query and reuse redundant tests (Private beta, requires fusion)</li>\n              <li>"dbt_state" - Enable orchestration that adapts to state changes (does not require fusion)</li>\n              <li>"inherit_environment" - Inherit this job\'s dbt State setting from its environment. Must be sent on its own; it cannot be combined with any other value.</li>\n            </ul>\n            <b>Example:</b> ["dbt_state"]\n            ',
      ),
    ),
  ),
})

export type JobDefinitionV2 = v.InferOutput<typeof JobDefinitionV2Schema>

export const JobTimezonesSchema = v.partial(
  v.object({
    timezones: v.pipe(
      v.array(v.string()),
      v.description('Sorted IANA timezone names a job schedule may use, including UTC.'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type JobTimezones = v.InferOutput<typeof JobTimezonesSchema>

export const JobTimezonesResponseSchema = v.object({
  status: v.optional(StatusSchema),
  data: JobTimezonesSchema,
  extra: v.optional(v.object({})),
  error_code: v.optional(v.pipe(v.number(), v.integer())),
})

export type JobTimezonesResponse = v.InferOutput<typeof JobTimezonesResponseSchema>

export const LicenseMapResponseSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.metadata({ readOnly: true }),
  ),
  account_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  license_type: v.optional(LicenseTypeEnumSchema),
  state: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 1),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
  sso_license_mapping_groups: v.optional(v.array(v.string())),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type LicenseMapResponse = v.InferOutput<typeof LicenseMapResponseSchema>

export const LicenseMapEnvelopedSchema = v.object({
  data: LicenseMapResponseSchema,
  status: ResponseStatusSchema,
})

export type LicenseMapEnveloped = v.InferOutput<typeof LicenseMapEnvelopedSchema>

export const LicenseMapListEnvelopedSchema = v.object({
  data: v.array(LicenseMapResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type LicenseMapListEnveloped = v.InferOutput<typeof LicenseMapListEnvelopedSchema>

export const LicenseMapRequestSchema = v.object({
  account_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  license_type: LicenseTypeEnumSchema,
  state: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 1),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
  sso_license_mapping_groups: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
})

export type LicenseMapRequest = v.InferOutput<typeof LicenseMapRequestSchema>

export const WatchSelectionTypeSchema = v.pipe(
  v.picklist(['folder', 'dashboard']),
  v.description('An enumeration.'),
)

export type WatchSelectionType = v.InferOutput<typeof WatchSelectionTypeSchema>

export const WatchSelectionItemSchema = v.object({
  identifier: v.string(),
  name: v.string(),
  type: WatchSelectionTypeSchema,
  watching: v.optional(v.boolean()),
})

export type WatchSelectionItem = v.InferOutput<typeof WatchSelectionItemSchema>

export const LineageIntegrationCollectionSchema = v.object({
  collections: v.pipe(v.array(WatchSelectionItemSchema), v.description('List of collections')),
})

export type LineageIntegrationCollection = v.InferOutput<typeof LineageIntegrationCollectionSchema>

export const LineageIntegrationConfigSchemaSchema = v.partial(v.object({}))

export type LineageIntegrationConfigSchema = v.InferOutput<
  typeof LineageIntegrationConfigSchemaSchema
>

export const LineageIntegrationTypeSchema = v.pipe(
  v.picklist(['tableau', 'powerbi']),
  v.description('An enumeration.'),
)

export type LineageIntegrationType = v.InferOutput<typeof LineageIntegrationTypeSchema>

export const ListGithubApplicationResponseSchema = v.object({
  status: v.optional(StatusSchema),
  data: v.array(GithubApplicationSchema),
  extra: V3ResponseExtraDataSchema,
  error_code: v.optional(v.pipe(v.number(), v.integer())),
})

export type ListGithubApplicationResponse = v.InferOutput<
  typeof ListGithubApplicationResponseSchema
>

export const ListGroupSCIMResponseSchema = v.object({
  status: v.optional(StatusSchema),
  data: v.array(GroupSCIMSchema),
  extra: V3ResponseExtraDataSchema,
  error_code: v.optional(v.pipe(v.number(), v.integer())),
})

export type ListGroupSCIMResponse = v.InferOutput<typeof ListGroupSCIMResponseSchema>

export const ListLineageIntegrationCollectionResponseSchema = v.object({
  status: v.optional(StatusSchema),
  data: v.array(LineageIntegrationCollectionSchema),
  extra: V3ResponseExtraDataSchema,
  error_code: v.optional(v.pipe(v.number(), v.integer())),
})

export type ListLineageIntegrationCollectionResponse = v.InferOutput<
  typeof ListLineageIntegrationCollectionResponseSchema
>

export const ListLineageIntegrationResponseSchema = v.object({
  status: v.optional(StatusSchema),
  data: v.array(LineageIntegrationSchema),
  extra: V3ResponseExtraDataSchema,
  error_code: v.optional(v.pipe(v.number(), v.integer())),
})

export type ListLineageIntegrationResponse = v.InferOutput<
  typeof ListLineageIntegrationResponseSchema
>

export const ListSCIMTokenResponseSchema = v.object({
  status: v.optional(StatusSchema),
  data: v.array(SCIMTokenSchema),
  extra: V3ResponseExtraDataSchema,
  error_code: v.optional(v.pipe(v.number(), v.integer())),
})

export type ListSCIMTokenResponse = v.InferOutput<typeof ListSCIMTokenResponseSchema>

export const ListServiceTokenResponseSchema = v.object({
  status: v.optional(StatusSchema),
  data: v.array(ServiceTokenSchema),
  extra: V3ResponseExtraDataSchema,
  error_code: v.optional(v.pipe(v.number(), v.integer())),
})

export type ListServiceTokenResponse = v.InferOutput<typeof ListServiceTokenResponseSchema>

export const ListUserSCIMResponseSchema = v.object({
  status: v.optional(StatusSchema),
  data: v.array(UserSCIMSchema),
  extra: V3ResponseExtraDataSchema,
  error_code: v.optional(v.pipe(v.number(), v.integer())),
})

export type ListUserSCIMResponse = v.InferOutput<typeof ListUserSCIMResponseSchema>

export const ListWebhooksReceiptsResponseEnvelopeSchema = v.object({
  data: v.array(ReceiptSchema),
  status: WebhookResponseStatusSchema,
})

export type ListWebhooksReceiptsResponseEnvelope = v.InferOutput<
  typeof ListWebhooksReceiptsResponseEnvelopeSchema
>

export const MantleStatusResourceSchema = v.object({
  account_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  project_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  is_legacy: v.pipe(
    v.boolean(),
    v.description('Whether any environment or job resolves to a pre-1.8 dbt Core version'),
  ),
  oldest_legacy_version: v.pipe(
    v.nullable(v.string()),
    v.description('Oldest legacy version as "major.minor"'),
  ),
  legacy_job_count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Jobs with an effective legacy version, pinned or inherited'),
  ),
  target_dbt_version: v.pipe(
    v.string(),
    v.description('Migration target release track, currently "latest"'),
  ),
})

export type MantleStatusResource = v.InferOutput<typeof MantleStatusResourceSchema>

export const MantleEligibilitySchema = v.object({
  project_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  eligible: v.boolean(),
  blocked_reason: v.nullable(BlockedReasonEnumSchema),
  status: v.nullable(MantleStatusResourceSchema),
})

export type MantleEligibility = v.InferOutput<typeof MantleEligibilitySchema>

export const MantleEligibilityResponseSchema = v.object({
  status: v.optional(StatusSchema),
  data: v.array(MantleEligibilitySchema),
  extra: v.optional(v.object({})),
  error_code: v.optional(v.pipe(v.number(), v.integer())),
})

export type MantleEligibilityResponse = v.InferOutput<typeof MantleEligibilityResponseSchema>

export const NotFoundStatusSchema = v.object({
  code: v.optional(v.pipe(v.number(), v.integer()), 404),
  is_success: v.pipe(v.boolean(), v.description('Whether the request was successful or not')),
  user_message: v.pipe(v.string(), v.description('End-user friendly success or error message')),
  developer_message: v.pipe(
    v.string(),
    v.description('Developer friendly success or error message'),
  ),
})

export type NotFoundStatus = v.InferOutput<typeof NotFoundStatusSchema>

export const NotFoundSchema = v.object({
  data: v.optional(v.nullable(v.record(v.string(), v.any()))),
  status: NotFoundStatusSchema,
})

export type NotFound = v.InferOutput<typeof NotFoundSchema>

export const OAuthConfigurationResponseSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.metadata({ readOnly: true }),
  ),
  account_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  type: v.optional(v.string()),
  name: v.optional(v.string()),
  extra_data: v.optional(EntraExtraDataSchema),
  client_id: v.optional(v.string()),
  authorize_url: v.optional(v.string()),
  token_url: v.optional(v.string()),
  redirect_uri: v.optional(v.string()),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type OAuthConfigurationResponse = v.InferOutput<typeof OAuthConfigurationResponseSchema>

export const OAuthConfigurationEnvelopedSchema = v.object({
  data: OAuthConfigurationResponseSchema,
  status: ResponseStatusSchema,
})

export type OAuthConfigurationEnveloped = v.InferOutput<typeof OAuthConfigurationEnvelopedSchema>

export const OAuthConfigurationListEnvelopedSchema = v.object({
  data: v.array(OAuthConfigurationResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type OAuthConfigurationListEnveloped = v.InferOutput<
  typeof OAuthConfigurationListEnvelopedSchema
>

export const OAuthConfigurationRequestSchema = v.object({
  account_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  type: v.pipe(v.string(), v.minCodePoints(1)),
  name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  extra_data: v.optional(EntraExtraDataRequestSchema),
  client_id: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  client_secret: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ writeOnly: true })),
  ),
  authorize_url: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  token_url: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  redirect_uri: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
})

export type OAuthConfigurationRequest = v.InferOutput<typeof OAuthConfigurationRequestSchema>

export const OptionalLineageIntegrationConfigSchemaSchema = v.partial(v.object({}))

export type OptionalLineageIntegrationConfigSchema = v.InferOutput<
  typeof OptionalLineageIntegrationConfigSchemaSchema
>

export const PaginationSchema = v.object({
  total_count: v.pipe(v.number(), v.integer()),
  count: v.pipe(v.number(), v.integer()),
})

export type Pagination = v.InferOutput<typeof PaginationSchema>

export const PaginationExtraSchema = v.object({
  pagination: PaginationSchema,
  filters: FiltersSchema,
})

export type PaginationExtra = v.InferOutput<typeof PaginationExtraSchema>

export const PaginatedWebhooksEventsSchema = v.object({
  data: v.array(EventSchema),
  status: WebhookResponseStatusSchema,
  extra: PaginationExtraSchema,
})

export type PaginatedWebhooksEvents = v.InferOutput<typeof PaginatedWebhooksEventsSchema>

export const PaginatedWebhooksSubscriptionsSchema = v.object({
  data: v.array(SubscriptionSchema),
  status: WebhookResponseStatusSchema,
  extra: PaginationExtraSchema,
})

export type PaginatedWebhooksSubscriptions = v.InferOutput<
  typeof PaginatedWebhooksSubscriptionsSchema
>

export const PatchGithubApplicationRequestRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      app_id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description("The GitHub App's ID"),
      ),
      github_base_url: v.pipe(v.string(), v.description('The base URL of the GitHub instance')),
      install_url: v.pipe(v.string(), v.description('The URL used to install the GitHub App')),
      client_id: v.pipe(v.string(), v.description('The OAuth client ID for the GitHub App')),
      client_secret: v.pipe(
        v.string(),
        v.description('The OAuth client secret for the GitHub App'),
        v.metadata({ writeOnly: true }),
      ),
      private_key: v.pipe(
        v.string(),
        v.description('The private key for the GitHub App'),
        v.metadata({ writeOnly: true }),
      ),
      private_link_endpoint_id: v.pipe(
        v.string(),
        v.description(
          'The PrivateLink endpoint used to reach a GitHub Enterprise Server; null unlinks it',
        ),
      ),
    }),
  ),
  v.description(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  ),
)

export type PatchGithubApplicationRequestRequest = v.InferOutput<
  typeof PatchGithubApplicationRequestRequestSchema
>

export const PatchOpSchema = v.pipe(
  v.picklist(['add', 'remove', 'replace']),
  v.description('An enumeration.'),
)

export type PatchOp = v.InferOutput<typeof PatchOpSchema>

export const PatchOperationSchema = v.object({
  op: v.pipe(PatchOpSchema, v.description('The operation type')),
  path: v.optional(v.pipe(v.string(), v.description('The target [sub]attribute of the operation'))),
  value: v.optional(v.pipe(v.any(), v.description('The value used by the operation'))),
})

export type PatchOperation = v.InferOutput<typeof PatchOperationSchema>

export const PatchGroupSCIMRequestRequestSchema = v.pipe(
  v.object({
    Operations: v.pipe(v.array(PatchOperationSchema), v.description('The operations to perform')),
    schemas: v.optional(v.array(v.any()), ['urn:ietf:params:scim:api:messages:2.0:PatchOp']),
  }),
  v.description(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  ),
)

export type PatchGroupSCIMRequestRequest = v.InferOutput<typeof PatchGroupSCIMRequestRequestSchema>

export const PatchLineageIntegrationRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      name: v.pipe(LineageIntegrationTypeSchema, v.description('The name of the integration')),
      account_id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The account the integration is associated with'),
      ),
      project_id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The project the integration is associated with'),
      ),
      config: v.pipe(
        OptionalLineageIntegrationConfigSchemaSchema,
        v.description('The integration configuration for this type of integration'),
      ),
    }),
  ),
  v.description(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  ),
)

export type PatchLineageIntegrationRequest = v.InferOutput<
  typeof PatchLineageIntegrationRequestSchema
>

export const PostGithubApplicationRequestRequestSchema = v.pipe(
  v.strictObject({
    github_base_url: v.string(),
    app_id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    client_id: v.string(),
    private_key: v.pipe(v.string(), v.metadata({ writeOnly: true })),
    client_secret: v.pipe(v.string(), v.metadata({ writeOnly: true })),
    install_url: v.optional(v.string()),
    private_link_endpoint_id: v.optional(v.string()),
  }),
  v.description(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  ),
)

export type PostGithubApplicationRequestRequest = v.InferOutput<
  typeof PostGithubApplicationRequestRequestSchema
>

export const PostLineageIntegrationRequestSchema = v.pipe(
  v.strictObject({
    name: v.pipe(LineageIntegrationTypeSchema, v.description('The name of the integration')),
    account_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The account the integration is associated with'),
    ),
    project_id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The project the integration is associated with'),
      ),
    ),
    config: v.optional(
      v.pipe(
        LineageIntegrationConfigSchemaSchema,
        v.description('The integration configuration for this type of integration'),
      ),
    ),
  }),
  v.description(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  ),
)

export type PostLineageIntegrationRequest = v.InferOutput<
  typeof PostLineageIntegrationRequestSchema
>

export const PostLineageIntegrationWatchSelectionRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      to_add: v.pipe(
        v.array(WatchSelectionItemSchema),
        v.description('Collections to start watching'),
      ),
      to_remove: v.pipe(
        v.array(v.string()),
        v.description('Identifiers of collections to stop watching'),
      ),
    }),
  ),
  v.description(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  ),
)

export type PostLineageIntegrationWatchSelectionRequest = v.InferOutput<
  typeof PostLineageIntegrationWatchSelectionRequestSchema
>

export const PrivateEndpointDetailSchema = v.object({
  id: v.pipe(v.string(), v.description('The unique identifier of the Private Endpoint.')),
  account_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The ID of the account'),
  ),
  state: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The soft-deletion state of the private endpoint record'),
  ),
  name: v.optional(v.pipe(v.string(), v.description('The name of the Private Endpoint.'))),
  type: v.optional(v.pipe(v.string(), v.description('The type of the Private Endpoint.'))),
  private_link_endpoint: v.optional(
    v.pipe(
      v.string(),
      v.description('The PrivateLink endpoint (DNS entry that lives in the dbt Cloud VPC.'),
    ),
  ),
  cidr_range: v.optional(
    v.pipe(v.string(), v.description('The CIDR range associated with the Private Endpoint.')),
  ),
  egress_cidr: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Egress CIDR block associated with the Private Endpoint. Used by the customer to allowlist this PLE in their warehouse.',
      ),
    ),
  ),
  endpoint_identifier: v.optional(
    v.pipe(v.string(), v.description("The cloud provider's PrivateLink endpoint ID.")),
  ),
  endpoint_state: v.optional(
    v.pipe(v.string(), v.description('The current state of the Private Endpoint.')),
  ),
  connectivity_status: v.optional(
    v.pipe(v.string(), v.description('The connectivity status of the Private Endpoint.')),
  ),
  connection_count: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 0),
    v.description('The number of active connections using this Private Endpoint.'),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The timestamp when the Private Endpoint was created.'),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The timestamp when the Private Endpoint was last updated.'),
  ),
  port: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The network port associated with the Private Endpoint.'),
    ),
  ),
  provisioning_status: v.optional(
    v.pipe(
      v.string(),
      v.description('Current provisioning status of the Private Endpoint, when known.'),
    ),
  ),
  provisioning_status_message: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Customer-facing message describing the current provisioning status, when one is available.',
      ),
    ),
  ),
})

export type PrivateEndpointDetail = v.InferOutput<typeof PrivateEndpointDetailSchema>

export const PrivateEndpointDetailResponseSchema = v.object({
  status: v.optional(StatusSchema),
  data: PrivateEndpointDetailSchema,
  extra: v.optional(v.object({})),
  error_code: v.optional(v.pipe(v.number(), v.integer())),
})

export type PrivateEndpointDetailResponse = v.InferOutput<
  typeof PrivateEndpointDetailResponseSchema
>

export const PrivateEndpointListSchema = v.object({
  id: v.pipe(v.string(), v.description('The unique identifier of the Private Endpoint.')),
  account_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The ID of the account'),
  ),
  state: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The soft-deletion state of the private endpoint record'),
  ),
  name: v.optional(v.pipe(v.string(), v.description('The name of the Private Endpoint.'))),
  type: v.optional(v.pipe(v.string(), v.description('The type of the Private Endpoint.'))),
  private_link_endpoint: v.optional(
    v.pipe(
      v.string(),
      v.description('The PrivateLink endpoint (DNS entry that lives in the dbt Cloud VPC.'),
    ),
  ),
  cidr_range: v.optional(
    v.pipe(v.string(), v.description('The CIDR range associated with the Private Endpoint.')),
  ),
  egress_cidr: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Egress CIDR block associated with the Private Endpoint. Used by the customer to allowlist this PLE in their warehouse.',
      ),
    ),
  ),
  endpoint_identifier: v.optional(
    v.pipe(v.string(), v.description("The cloud provider's PrivateLink endpoint ID.")),
  ),
  endpoint_state: v.optional(
    v.pipe(v.string(), v.description('The current state of the Private Endpoint.')),
  ),
  connectivity_status: v.optional(
    v.pipe(v.string(), v.description('The connectivity status of the Private Endpoint.')),
  ),
  connection_count: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 0),
    v.description('The number of active connections using this Private Endpoint.'),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The timestamp when the Private Endpoint was created.'),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The timestamp when the Private Endpoint was last updated.'),
  ),
})

export type PrivateEndpointList = v.InferOutput<typeof PrivateEndpointListSchema>

export const PrivateEndpointListResponseSchema = v.object({
  status: v.optional(StatusSchema),
  data: v.array(PrivateEndpointListSchema),
  extra: V3ResponseExtraDataSchema,
  error_code: v.optional(v.pipe(v.number(), v.integer())),
})

export type PrivateEndpointListResponse = v.InferOutput<typeof PrivateEndpointListResponseSchema>

export const ProfileEnvironmentBindingSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The ID of the environment binding'),
  ),
  name: v.pipe(v.string(), v.description('The name of the environment binding')),
  type: v.pipe(v.string(), v.description('The type of the environment binding')),
  deployment_type: v.pipe(
    v.string(),
    v.description('The deployment type of the environment binding'),
  ),
})

export type ProfileEnvironmentBinding = v.InferOutput<typeof ProfileEnvironmentBindingSchema>

export const ProfileDetailSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The ID of the profile'),
  ),
  account_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The ID of the account'),
  ),
  project_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The ID of the project'),
  ),
  key: v.pipe(
    v.string(),
    v.description(
      'Unique name for the profile. The profile key must be unique per project and can only contain letters, numbers, dashes, and underscores. It must begin with a letter and end with a letter or number. It cannot contain consecutive dashes or underscores.',
    ),
  ),
  connection_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The ID of the connection. Null for profiles that have not been assigned a connection.',
      ),
    ),
  ),
  credentials_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The ID of the credentials. Null for profiles that have not been assigned credentials.',
      ),
    ),
  ),
  extended_attributes_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The ID of the extended attributes'),
    ),
  ),
  primary_bindings: v.pipe(
    v.array(ProfileEnvironmentBindingSchema),
    v.description('The primary bindings for the profile'),
  ),
  catalog_bindings: v.pipe(
    v.optional(v.array(ProfileEnvironmentBindingSchema), []),
    v.description('The catalog bindings for the profile (deprecated)'),
  ),
})

export type ProfileDetail = v.InferOutput<typeof ProfileDetailSchema>

export const ProfileDetailResponseSchema = v.object({
  status: v.optional(StatusSchema),
  data: ProfileDetailSchema,
  extra: v.optional(v.object({})),
  error_code: v.optional(v.pipe(v.number(), v.integer())),
})

export type ProfileDetailResponse = v.InferOutput<typeof ProfileDetailResponseSchema>

export const ProfileListSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The ID of the profile'),
  ),
  account_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The ID of the account'),
  ),
  project_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The ID of the project'),
  ),
  key: v.pipe(
    v.string(),
    v.description(
      'Unique name for the profile. The profile key must be unique per project and can only contain letters, numbers, dashes, and underscores. It must begin with a letter and end with a letter or number. It cannot contain consecutive dashes or underscores.',
    ),
  ),
  connection_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The ID of the connection. Null for profiles that have not been assigned a connection.',
      ),
    ),
  ),
  credentials_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The ID of the credentials. Null for profiles that have not been assigned credentials.',
      ),
    ),
  ),
  extended_attributes_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The ID of the extended attributes'),
    ),
  ),
  primary_bindings: v.pipe(
    v.array(ProfileEnvironmentBindingSchema),
    v.description('The primary bindings for the profile'),
  ),
  catalog_bindings: v.pipe(
    v.optional(v.array(ProfileEnvironmentBindingSchema), []),
    v.description('The catalog bindings for the profile (deprecated)'),
  ),
})

export type ProfileList = v.InferOutput<typeof ProfileListSchema>

export const ProfileListResponseSchema = v.object({
  status: v.optional(StatusSchema),
  data: ProfileListSchema,
  extra: v.optional(v.object({})),
  error_code: v.optional(v.pipe(v.number(), v.integer())),
})

export type ProfileListResponse = v.InferOutput<typeof ProfileListResponseSchema>

export const RemoteBackendEnumSchema = v.pipe(
  v.picklist(['ado', 'github', 'managed', 'gitlab', 'manual_config']),
  v.description(
    '* `ado` - ado\n* `github` - github\n* `managed` - managed\n* `gitlab` - gitlab\n* `manual_config` - manual_config',
  ),
)

export type RemoteBackendEnum = v.InferOutput<typeof RemoteBackendEnumSchema>

export const RepositoryV3Schema = v.object({
  account_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The account the repo is associated with'),
  ),
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The project the repo is associated with'),
    ),
  ),
  full_name: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "(Deprecated) The name of the repo. The returned value is computed from the remote URL, for example 'your_org/your_repo_name' for 'git://github.com/your_org/your_repo_name.git'.",
      ),
    ),
  ),
  remote_backend: v.optional(
    v.pipe(
      RemoteBackendEnumSchema,
      v.description(
        'The associated git provider⚠️ If not set to the correct values, CI jobs may not trigger and the branch link from the dbt Cloud IDE may not work.\n\n* `ado` - ado\n* `github` - github\n* `managed` - managed\n* `gitlab` - gitlab\n* `manual_config` - manual_config',
      ),
    ),
  ),
  git_clone_strategy: v.optional(
    v.pipe(
      GitCloneStrategyEnumSchema,
      v.description(
        'The strategy to use when cloning the repo\n\n* `azure_active_directory_app` - azure_active_directory_app\n* `deploy_key` - deploy_key\n* `deploy_token` - deploy_token\n* `github_app` - github_app\n* `git_token` - git_token',
      ),
    ),
  ),
  deploy_key_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  repository_credentials_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  github_installation_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  github_webhook_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  state: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
  private_link_endpoint_id: v.optional(v.string()),
  git_provider_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
})

export type RepositoryV3 = v.InferOutput<typeof RepositoryV3Schema>

export const ProjectResponseSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.metadata({ readOnly: true }),
  ),
  name: v.optional(v.pipe(v.string(), v.description('The name of the project'))),
  account_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The account the project is associated with'),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.description('The description of the project'))),
  connection_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The active connection'),
    ),
  ),
  repository_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The active repository'),
    ),
  ),
  semantic_layer_config_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The active semantic layer configuration'),
    ),
  ),
  state: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 1),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
  dbt_project_subdirectory: v.optional(
    v.pipe(
      v.string(),
      v.description('The path in the associated repository where a dbt project can be found'),
    ),
  ),
  docs_job_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The job used for docs generation'),
    ),
  ),
  freshness_job_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The job used for source freshness generation'),
    ),
  ),
  type: v.pipe(
    v.optional(Type24eEnumSchema, 0),
    v.description('The type of the project\n\n* `0` - DEFAULT\n* `1` - HYBRID'),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
  connection: v.pipe(BaseConnectionV3Schema, v.metadata({ readOnly: true })),
  environments: v.pipe(v.array(EnvironmentV3Schema), v.metadata({ readOnly: true })),
  repository: v.pipe(RepositoryV3Schema, v.metadata({ readOnly: true })),
  group_permissions: v.pipe(v.array(GroupPermissionSchema), v.metadata({ readOnly: true })),
  docs_job: v.pipe(JobDefinitionV2Schema, v.metadata({ readOnly: true })),
  freshness_job: v.pipe(JobDefinitionV2Schema, v.metadata({ readOnly: true })),
  fusion_readiness: v.pipe(v.any(), v.metadata({ readOnly: true })),
  default_version: v.pipe(
    v.string(),
    v.description(
      'The default dbt version for new environments in this project. Only populated when the project is fetched directly; null when the project is included as a nested object on another resource.',
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type ProjectResponse = v.InferOutput<typeof ProjectResponseSchema>

export const ProjectEnvelopedSchema = v.object({
  data: ProjectResponseSchema,
  status: ResponseStatusSchema,
})

export type ProjectEnveloped = v.InferOutput<typeof ProjectEnvelopedSchema>

export const ProjectListEnvelopedSchema = v.object({
  data: v.array(ProjectResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type ProjectListEnveloped = v.InferOutput<typeof ProjectListEnvelopedSchema>

export const ProjectRequestSchema = v.object({
  name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('The name of the project')),
  account_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The account the project is associated with'),
  ),
  description: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('The description of the project')),
  ),
  connection_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The active connection'),
    ),
  ),
  repository_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The active repository'),
    ),
  ),
  semantic_layer_config_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The active semantic layer configuration'),
    ),
  ),
  state: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
  dbt_project_subdirectory: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The path in the associated repository where a dbt project can be found'),
    ),
  ),
  docs_job_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The job used for docs generation'),
    ),
  ),
  freshness_job_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The job used for source freshness generation'),
    ),
  ),
  type: v.pipe(
    Type24eEnumSchema,
    v.description('The type of the project\n\n* `0` - DEFAULT\n* `1` - HYBRID'),
  ),
})

export type ProjectRequest = v.InferOutput<typeof ProjectRequestSchema>

export const PublicAuditLogResponseSchema = v.object({
  id: v.optional(v.string()),
  account_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  source: v.optional(v.string()),
  service: v.optional(v.string()),
  actor: v.optional(v.any()),
  event_type: v.optional(v.string()),
  event_label: v.optional(v.string()),
  event_context: v.optional(v.any()),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type PublicAuditLogResponse = v.InferOutput<typeof PublicAuditLogResponseSchema>

export const PublicAuditLogListEnvelopedSchema = v.object({
  data: v.array(PublicAuditLogResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type PublicAuditLogListEnveloped = v.InferOutput<typeof PublicAuditLogListEnvelopedSchema>

export const ReplaceUserSCIMRequestRequestSchema = v.pipe(
  v.object({
    schemas: v.pipe(
      v.array(v.string()),
      v.description('The user schemas supported by the SCIM provider'),
    ),
    externalId: v.optional(
      v.pipe(
        v.string(),
        v.description("The external ID of the user (user's scim id)"),
        v.metadata({ examples: ['12uhdfs0'] }),
      ),
    ),
    userName: v.pipe(
      v.string(),
      v.description('The username for the user which is their email address'),
    ),
    active: v.pipe(v.boolean(), v.description('Whether the user is active')),
    name: v.pipe(
      UserNameComponentSchema,
      v.description("The user's name components"),
      v.metadata({ examples: [{ givenName: 'John', familyName: 'Smith' }] }),
    ),
    emails: v.pipe(
      v.array(UserEmailComponentSchema),
      v.description("The user's email addresses"),
      v.metadata({ examples: [[{ value: 'john.smith@example.com', primary: true }]] }),
    ),
    'urn:ietf:params:scim:schemas:extension:dbtLabs:2.0:User': v.optional(
      v.pipe(
        CustomAttributesComponentSchema,
        v.description('Custom attributes for the user. This is where licenseType will be stored'),
        v.metadata({ examples: [{ licenseType: 'developer' }] }),
      ),
    ),
  }),
  v.description(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  ),
)

export type ReplaceUserSCIMRequestRequest = v.InferOutput<
  typeof ReplaceUserSCIMRequestRequestSchema
>

export const RepositoryGitlabSchema = v.object({
  account_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  repository_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  gitlab_project_id: v.pipe(v.number(), v.integer()),
  state: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
  project_access_token_id: v.optional(v.pipe(v.number(), v.integer())),
  expires_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type RepositoryGitlab = v.InferOutput<typeof RepositoryGitlabSchema>

export const RepositoryV3ResponseSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.metadata({ readOnly: true }),
  ),
  account_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The account the repo is associated with'),
    ),
  ),
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The project the repo is associated with'),
    ),
  ),
  full_name: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "(Deprecated) The name of the repo. The returned value is computed from the remote URL, for example 'your_org/your_repo_name' for 'git://github.com/your_org/your_repo_name.git'.",
      ),
    ),
  ),
  remote_backend: v.optional(
    v.pipe(
      RemoteBackendEnumSchema,
      v.description(
        'The associated git provider⚠️ If not set to the correct values, CI jobs may not trigger and the branch link from the dbt Cloud IDE may not work.\n\n* `ado` - ado\n* `github` - github\n* `managed` - managed\n* `gitlab` - gitlab\n* `manual_config` - manual_config',
      ),
    ),
  ),
  git_clone_strategy: v.optional(
    v.pipe(
      GitCloneStrategyEnumSchema,
      v.description(
        'The strategy to use when cloning the repo\n\n* `azure_active_directory_app` - azure_active_directory_app\n* `deploy_key` - deploy_key\n* `deploy_token` - deploy_token\n* `github_app` - github_app\n* `git_token` - git_token',
      ),
    ),
  ),
  deploy_key_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  repository_credentials_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  github_installation_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  github_webhook_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  state: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 1),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
  private_link_endpoint_id: v.optional(v.string()),
  git_provider_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  github_repo: v.pipe(v.string(), v.metadata({ readOnly: true })),
  name: v.pipe(v.string(), v.metadata({ readOnly: true })),
  web_url: v.pipe(v.string(), v.metadata({ readOnly: true })),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
  deploy_key: v.pipe(DeployKeySchema, v.metadata({ readOnly: true })),
  git_provider: v.pipe(v.any(), v.metadata({ readOnly: true })),
  gitlab: v.pipe(RepositoryGitlabSchema, v.metadata({ readOnly: true })),
  is_private_link_enabled: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Whether the repository is using a private link endpoint'),
    v.metadata({ readOnly: true }),
  ),
})

export type RepositoryV3Response = v.InferOutput<typeof RepositoryV3ResponseSchema>

export const RepositoryV3EnvelopedSchema = v.object({
  data: RepositoryV3ResponseSchema,
  status: ResponseStatusSchema,
})

export type RepositoryV3Enveloped = v.InferOutput<typeof RepositoryV3EnvelopedSchema>

export const RepositoryV3ListEnvelopedSchema = v.object({
  data: v.array(RepositoryV3ResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type RepositoryV3ListEnveloped = v.InferOutput<typeof RepositoryV3ListEnvelopedSchema>

export const RepositoryV3RequestSchema = v.object({
  account_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The account the repo is associated with'),
  ),
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The project the repo is associated with'),
    ),
  ),
  full_name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        "(Deprecated) The name of the repo. The returned value is computed from the remote URL, for example 'your_org/your_repo_name' for 'git://github.com/your_org/your_repo_name.git'.",
      ),
    ),
  ),
  remote_backend: v.optional(
    v.pipe(
      RemoteBackendEnumSchema,
      v.description(
        'The associated git provider⚠️ If not set to the correct values, CI jobs may not trigger and the branch link from the dbt Cloud IDE may not work.\n\n* `ado` - ado\n* `github` - github\n* `managed` - managed\n* `gitlab` - gitlab\n* `manual_config` - manual_config',
      ),
    ),
  ),
  git_clone_strategy: v.optional(
    v.pipe(
      GitCloneStrategyEnumSchema,
      v.description(
        'The strategy to use when cloning the repo\n\n* `azure_active_directory_app` - azure_active_directory_app\n* `deploy_key` - deploy_key\n* `deploy_token` - deploy_token\n* `github_app` - github_app\n* `git_token` - git_token',
      ),
    ),
  ),
  deploy_key_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  repository_credentials_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  github_installation_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  github_webhook_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  state: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
  private_link_endpoint_id: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  git_provider_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
})

export type RepositoryV3Request = v.InferOutput<typeof RepositoryV3RequestSchema>

export const SchemaTypeEnumSchema = v.pipe(
  v.literal('semantic_layer_credentials'),
  v.description('* `semantic_layer_credentials` - semantic_layer_credentials'),
)

export type SchemaTypeEnum = v.InferOutput<typeof SchemaTypeEnumSchema>

export const ServiceTokenLiteSchema = v.object({
  id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  account_id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  uid: v.string(),
  name: v.string(),
})

export type ServiceTokenLite = v.InferOutput<typeof ServiceTokenLiteSchema>

export const SemanticLayerCredentialsResponseSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.metadata({ readOnly: true }),
  ),
  account_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The account the credentials are associated with'),
    ),
  ),
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The project the credentials are associated with'),
    ),
  ),
  adapter_version: v.optional(
    v.pipe(
      AdapterVersionEnumSchema,
      v.description(
        "The adapter version. Should match the associated project's adapter version.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0",
      ),
    ),
  ),
  schema_type: v.pipe(
    v.optional(SchemaTypeEnumSchema, 'semantic_layer_credentials'),
    v.description(
      "The adapter schema type. Always is 'semantic_layer_credentials'\n\n* `semantic_layer_credentials` - semantic_layer_credentials",
    ),
  ),
  name: v.optional(
    v.pipe(v.string(), v.description('The user-facing name to identify these credentials.')),
  ),
  values: v.optional(
    v.pipe(
      v.any(),
      v.description(
        'Key/val pairs of creds values. When returned via API, encrypted values will be excluded.',
      ),
    ),
  ),
  state: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 1),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
  service_tokens: v.pipe(v.array(ServiceTokenLiteSchema), v.metadata({ readOnly: true })),
})

export type SemanticLayerCredentialsResponse = v.InferOutput<
  typeof SemanticLayerCredentialsResponseSchema
>

export const SemanticLayerCredentialsListEnvelopedSchema = v.object({
  data: v.array(SemanticLayerCredentialsResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type SemanticLayerCredentialsListEnveloped = v.InferOutput<
  typeof SemanticLayerCredentialsListEnvelopedSchema
>

export const ServiceTokenResponseSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.metadata({ readOnly: true }),
  ),
  account_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  uid: v.optional(v.string()),
  name: v.optional(v.string()),
  token: v.optional(v.string()),
  state: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 1),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
  token_string: v.pipe(v.string(), v.metadata({ readOnly: true })),
  last_used: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
  last_identify: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
  user_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  user: v.optional(UserSchema),
  type: v.optional(Type34eEnumSchema),
  expires_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  metadata_only: v.optional(v.boolean(), false),
  webhooks_only: v.optional(v.boolean(), false),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
  service_token_permissions: v.pipe(
    v.optional(v.array(ServiceTokenPermissionSchema), []),
    v.metadata({ readOnly: true }),
  ),
})

export type ServiceTokenResponse = v.InferOutput<typeof ServiceTokenResponseSchema>

export const ServiceTokenListEnvelopedSchema = v.object({
  data: v.array(ServiceTokenResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type ServiceTokenListEnveloped = v.InferOutput<typeof ServiceTokenListEnvelopedSchema>

export const ServiceTokenPermissionResponseSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.metadata({ readOnly: true }),
  ),
  account_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  service_token_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  project_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  all_projects: v.optional(v.boolean()),
  permission_set: v.optional(PermissionSetEnumSchema),
  state: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 1),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
  writable_environment_categories: v.pipe(
    v.optional(v.array(v.string()), []),
    v.description(
      'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
    ),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type ServiceTokenPermissionResponse = v.InferOutput<
  typeof ServiceTokenPermissionResponseSchema
>

export const ServiceTokenPermissionListEnvelopedSchema = v.object({
  data: v.array(ServiceTokenPermissionResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type ServiceTokenPermissionListEnveloped = v.InferOutput<
  typeof ServiceTokenPermissionListEnvelopedSchema
>

export const SubscriptionRequestSchema = v.object({
  id: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Webhook name')),
  description: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Webhook description')),
  ),
  event_types: v.pipe(
    v.array(v.any()),
    v.description('Event types that trigger this webhook. Must not be empty.'),
  ),
  job_ids: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('Job IDs that trigger this webhook. Leave empty to trigger for all jobs.'),
    ),
  ),
  client_url: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('Endpoint where events are sent'),
  ),
  active: v.pipe(v.boolean(), v.description('Whether or not this Webhook is currently active')),
  http_status_code: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        'The latest HTTP status code received from the client URL. 0 indicates that the webhook has not been dispatched.',
      ),
    ),
  ),
  dispatched_at: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Timestamp of when the webhook was last dispatched.'),
    ),
  ),
  deactivate_reason: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Reason for deactivation')),
  ),
  account_id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  account_identifier: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
})

export type SubscriptionRequest = v.InferOutput<typeof SubscriptionRequestSchema>

export const SubscriptionResponseEnvelopeSchema = v.object({
  data: SubscriptionSchema,
  status: WebhookResponseStatusSchema,
})

export type SubscriptionResponseEnvelope = v.InferOutput<typeof SubscriptionResponseEnvelopeSchema>

export const TestSubscriptionResponseDataSchema = v.object({ event_id: v.string() })

export type TestSubscriptionResponseData = v.InferOutput<typeof TestSubscriptionResponseDataSchema>

export const TestSubscriptionResponseEnvelopeSchema = v.object({
  data: TestSubscriptionResponseDataSchema,
  status: WebhookResponseStatusSchema,
})

export type TestSubscriptionResponseEnvelope = v.InferOutput<
  typeof TestSubscriptionResponseEnvelopeSchema
>

export const UpdateAnalyticsCredentialBodyRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      config: v.pipe(
        v.object({}),
        v.description('The adapter-specific configuration for the credentials'),
      ),
      account_id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Read-only, ignored.'),
      ),
    }),
  ),
  v.description('New values for analytics credentials.'),
)

export type UpdateAnalyticsCredentialBodyRequest = v.InferOutput<
  typeof UpdateAnalyticsCredentialBodyRequestSchema
>

export const UpdateEnvironmentVariableValuesBodySchema = v.pipe(
  v.pipe(
    v.looseObject({
      name: v.pipe(v.string(), v.description('Current name of the environment variable.')),
      new_name: v.optional(
        v.pipe(
          v.string(),
          v.description("New name for the environment variable. Requires 'name' to also be set."),
        ),
      ),
    }),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['name', 'new_name'].includes(key) ||
          v.safeParse(
            v.pipe(
              v.nullable(v.string()),
              v.description(
                'Value keyed by either an existing env var ID (to update) or an environment name (to create a new override). Set a value to empty string or null to delete that variable override.',
              ),
            ),
            value,
          ).success,
      ),
    ),
  ),
  v.description('A variable, keyed by its current `name`, and its new name and values.'),
)

export type UpdateEnvironmentVariableValuesBody = v.InferOutput<
  typeof UpdateEnvironmentVariableValuesBodySchema
>

export const UpdateEnvironmentVariablesBulkBodyRequestSchema = v.pipe(
  v.strictObject({ env_vars: UpdateEnvironmentVariableValuesBodySchema }),
  v.description('The environment variable to update.'),
)

export type UpdateEnvironmentVariablesBulkBodyRequest = v.InferOutput<
  typeof UpdateEnvironmentVariablesBulkBodyRequestSchema
>

export const UpdateIPRestrictionBodyRequestSchema = v.pipe(
  v.strictObject({
    name: v.pipe(v.string(), v.minCodePoints(1)),
    type: v.pipe(IPRestrictionTypeSchema, v.description('1 allows the ranges, 2 denies them.')),
    description: v.optional(v.string()),
    rule_set_enabled: v.optional(v.boolean()),
    cidrs: v.optional(v.array(IPRestrictionCidrBodySchema), []),
    account_id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Read-only, ignored.'),
      ),
    ),
    ip_restriction_rule_set_id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Read-only, ignored.'),
      ),
    ),
    state: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Read-only, ignored.')),
    ),
    created_by_id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Read-only, ignored.'),
      ),
    ),
    enabled_for_service_tokens: v.optional(
      v.pipe(v.boolean(), v.description('Read-only, ignored.')),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Read-only, ignored.'),
      ),
    ),
  }),
  v.description('New values for an IP restriction rule and its CIDR ranges.'),
)

export type UpdateIPRestrictionBodyRequest = v.InferOutput<
  typeof UpdateIPRestrictionBodyRequestSchema
>

export const UpdateProfileBodyRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      key: v.pipe(
        v.string(),
        v.description(
          'Unique name for the profile. The profile key must be unique per project and can only contain letters, numbers, dashes, and underscores. It must begin with a letter and end with a letter or number. It cannot contain consecutive dashes or underscores.',
        ),
      ),
      connection_id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          "The ID of the connection. Null is only accepted for a profile that has no connection; a profile's connection cannot be removed once set.",
        ),
      ),
      credentials_id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The ID of the credentials. Null is only accepted for a profile that has no credentials; credentials cannot be removed once set.',
        ),
      ),
      extended_attributes_id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ID of the extended attributes. Set to null to unset.'),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Read-only, ignored.'),
      ),
      account_id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Read-only, ignored.'),
      ),
      project_id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Read-only, ignored.'),
      ),
    }),
  ),
  v.description('New values for a profile.'),
)

export type UpdateProfileBodyRequest = v.InferOutput<typeof UpdateProfileBodyRequestSchema>

export const UpdateServiceTokenRequestRequestSchema = v.pipe(
  v.object({ name: v.pipe(v.string(), v.description('The name of the service token')) }),
  v.description('Request body for updating a service token name.'),
)

export type UpdateServiceTokenRequestRequest = v.InferOutput<
  typeof UpdateServiceTokenRequestRequestSchema
>

export const UpdateSubscriptionResponseEnvelopeSchema = v.object({
  data: SubscriptionSchema,
  status: WebhookResponseStatusSchema,
})

export type UpdateSubscriptionResponseEnvelope = v.InferOutput<
  typeof UpdateSubscriptionResponseEnvelopeSchema
>

export const UserValueComponentSchema = v.pipe(
  v.object({ active: v.pipe(v.boolean(), v.description('The active status of the user')) }),
  v.description(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  ),
)

export type UserValueComponent = v.InferOutput<typeof UserValueComponentSchema>

export const UserOperationComponentSchema = v.pipe(
  v.object({
    op: v.pipe(PatchOpSchema, v.description('The operation to perform on the user')),
    value: v.pipe(
      v.union([UserValueComponentSchema, v.string()]),
      v.description('The value to perform the operation on'),
    ),
    path: v.optional(
      v.pipe(v.string(), v.description('The path to the value to perform the operation on')),
    ),
  }),
  v.description(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  ),
)

export type UserOperationComponent = v.InferOutput<typeof UserOperationComponentSchema>

export const UpdateUserSCIMRequestRequestSchema = v.pipe(
  v.object({
    schemas: v.pipe(
      v.array(v.string()),
      v.description('The user schemas supported by the SCIM provider'),
    ),
    Operations: v.pipe(
      v.array(UserOperationComponentSchema),
      v.description('The operations to perform on the user'),
    ),
  }),
  v.description(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  ),
)

export type UpdateUserSCIMRequestRequest = v.InferOutput<typeof UpdateUserSCIMRequestRequestSchema>

export const UserCredentialsResponseSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.metadata({ readOnly: true }),
  ),
  account_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The account the user credentials are associated with'),
    ),
  ),
  user_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The user the user credentials are associated with'),
    ),
  ),
  project_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The project the user credentials are associated with'),
    ),
  ),
  credentials_id: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The credentials the user is associated with'),
    ),
  ),
  state: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 1),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
  credentials: v.pipe(PostgresCredentialsSchema, v.metadata({ readOnly: true })),
  project: v.pipe(ProjectSchema, v.metadata({ readOnly: true })),
})

export type UserCredentialsResponse = v.InferOutput<typeof UserCredentialsResponseSchema>

export const UserCredentialsEnvelopedSchema = v.object({
  data: UserCredentialsResponseSchema,
  status: ResponseStatusSchema,
})

export type UserCredentialsEnveloped = v.InferOutput<typeof UserCredentialsEnvelopedSchema>

export const UserCredentialsListEnvelopedSchema = v.object({
  data: v.array(UserCredentialsResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type UserCredentialsListEnveloped = v.InferOutput<typeof UserCredentialsListEnvelopedSchema>

export const UserCredentialsRequestSchema = v.object({
  account_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The account the user credentials are associated with'),
  ),
  user_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The user the user credentials are associated with'),
  ),
  project_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The project the user credentials are associated with'),
  ),
  credentials_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The credentials the user is associated with'),
  ),
  state: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
})

export type UserCredentialsRequest = v.InferOutput<typeof UserCredentialsRequestSchema>

export const UserLicenseSchema = v.object({
  license_type: v.pipe(
    v.string(),
    v.description('The type of license, e.g. `developer` or `read_only`'),
  ),
  state: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    ),
    v.metadata({ examples: [1] }),
  ),
})

export type UserLicense = v.InferOutput<typeof UserLicenseSchema>

export const UserResponseSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.metadata({ readOnly: true }),
  ),
  first_name: v.optional(v.string()),
  last_name: v.optional(v.string()),
  email: v.pipe(v.string(), v.metadata({ readOnly: true })),
  apitoken_last_used: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
  azure_active_directory_connected: v.pipe(
    v.optional(v.boolean(), false),
    v.metadata({ readOnly: true }),
  ),
  azure_active_directory_token_retrieval_failure: v.pipe(
    v.boolean(),
    v.metadata({ readOnly: true }),
  ),
  azure_active_directory_username: v.pipe(v.string(), v.metadata({ readOnly: true })),
  email_connected: v.pipe(v.optional(v.boolean(), false), v.metadata({ readOnly: true })),
  email_verified: v.pipe(v.optional(v.boolean(), false), v.metadata({ readOnly: true })),
  enterprise_connected: v.pipe(v.optional(v.boolean(), false), v.metadata({ readOnly: true })),
  enterprise_authentication_method: v.pipe(v.string(), v.metadata({ readOnly: true })),
  github_connected: v.pipe(v.optional(v.boolean(), false), v.metadata({ readOnly: true })),
  github_username: v.pipe(v.string(), v.metadata({ readOnly: true })),
  gitlab_connected: v.pipe(v.optional(v.boolean(), false), v.metadata({ readOnly: true })),
  gitlab_username: v.pipe(v.string(), v.metadata({ readOnly: true })),
  is_active: v.pipe(v.optional(v.boolean(), false), v.metadata({ readOnly: true })),
  is_staff: v.pipe(v.optional(v.boolean(), false), v.metadata({ readOnly: true })),
  last_login: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
  show_existing_user_email_verification: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
  sso_only_user: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
  github_token_retrieval_failure: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
  gitlab_token_retrieval_failure: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ readOnly: true }),
  ),
  permissions: v.pipe(v.array(UserLicenseSchema), v.metadata({ readOnly: true })),
  auth_provider_infos: v.pipe(v.any(), v.metadata({ readOnly: true })),
  licenses: v.pipe(v.any(), v.metadata({ readOnly: true })),
})

export type UserResponse = v.InferOutput<typeof UserResponseSchema>

export const UserListEnvelopedSchema = v.object({
  data: v.array(UserResponseSchema),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
})

export type UserListEnveloped = v.InferOutput<typeof UserListEnvelopedSchema>

export const SchemasAdaptersLakeComputeConnectionSchemaAuthTypeSchema = v.pipe(
  v.literal('token'),
  v.description('An enumeration.'),
)

export type SchemasAdaptersLakeComputeConnectionSchemaAuthType = v.InferOutput<
  typeof SchemasAdaptersLakeComputeConnectionSchemaAuthTypeSchema
>

export const BearerAuthenticationSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'Bearer',
}

export const getApiV3AccountsIndexHandler = defineHandler({
  query: v.partial(v.object({ include_related: v.string() })),
  response: AccountListEnvelopedSchema,
})

export const getApiV3AccountsAccountIdAnalyticsCredentialsIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      adapter_version: v.string(),
      connection_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.string(),
    }),
  ),
  response: AnalyticsCredentialsListResponseSchema,
})

export const postApiV3AccountsAccountIdAnalyticsCredentialsIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.pipe(
    v.strictObject({
      connection_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The Connection ID'),
      ),
      config: v.optional(
        v.pipe(
          v.object({}),
          v.description('The adapter-specific configuration for the credentials'),
        ),
      ),
      account_id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Read-only, ignored.'),
        ),
      ),
    }),
    v.description('Analytics credentials for a connection.'),
  ),
  json: CreateAnalyticsCredentialBodyRequestSchema,
  response: AnalyticsCredentialsDetailResponseSchema,
})

export const getApiV3AccountsAccountIdAnalyticsCredentialsIdIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ include_related: v.string() })),
  response: AnalyticsCredentialsDetailResponseSchema,
})

export const deleteApiV3AccountsAccountIdAnalyticsCredentialsIdIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: AnalyticsCredentialsDeleteResponseSchema,
})

export const patchApiV3AccountsAccountIdAnalyticsCredentialsIdIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.pipe(
    v.partial(
      v.strictObject({
        config: v.pipe(
          v.object({}),
          v.description('The adapter-specific configuration for the credentials'),
        ),
        account_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Read-only, ignored.'),
        ),
      }),
    ),
    v.description('New values for analytics credentials.'),
  ),
  json: UpdateAnalyticsCredentialBodyRequestSchema,
  response: AnalyticsCredentialsDetailResponseSchema,
})

export const postApiV3AccountsAccountIdAssignGroupsIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    desired_group_ids: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      ),
    ),
    add_group_ids: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      ),
    ),
    remove_group_ids: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      ),
    ),
  }),
  json: AssignGroupsRequestRequestSchema,
  response: GroupListEnvelopedSchema,
})

export const getApiV3AccountsAccountIdAuditLogsIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ include_related: v.string() })),
  response: PublicAuditLogListEnvelopedSchema,
})

export const getApiV3AccountsAccountIdAuditLogsDownloadIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ include_related: v.string() })),
})

export const getApiV3AccountsAccountIdAuditLogsExportIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ include_related: v.string() })),
  response: AuditLogBulkExportStatusResponseEnvelopedSchema,
})

export const postApiV3AccountsAccountIdAuditLogsExportIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: AuditLogStartBulkExportResponseEnvelopedSchema,
})

export const getApiV3AccountsAccountIdAuditLogsExportJobIdentifierDownloadIndexHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      job_identifier: v.string(),
    }),
    query: v.partial(v.object({ include_related: v.string() })),
    response: AuditLogBulkExportDownloadResponseEnvelopedSchema,
  })

export const getApiV3AccountsAccountIdConnectionsIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      adapter_version: v.picklist([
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
      has_analytics_credentials: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      has_catalog_ingestion_enabled: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      has_cost_insights_enabled: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      has_cost_management_enabled: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      has_platform_metadata_credentials: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      include_related: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name__icontains: v.string(),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      private_endpoint_id: v.string(),
    }),
  ),
  response: AccountConnectionListResponseSchema,
})

export const postApiV3AccountsAccountIdConnectionsIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  form: v.pipe(
    v.strictObject({
      account_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The account the connection is associated with'),
      ),
      name: v.pipe(v.string(), v.description('The name of the connection')),
      adapter_version: v.pipe(
        DbtAdapterVersionSchema,
        v.description(
          'Identifies the warehouse and version of its adapter. Please note that Clickhouse is in private beta; to request access, contact your account representative.',
        ),
      ),
      private_link_endpoint_id: v.optional(v.string()),
      is_ssh_tunnel_enabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      oauth_configuration_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      config: v.pipe(
        v.union([
          v.object({
            account: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            database: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            warehouse: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            client_session_keep_alive: v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            role: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
            allow_sso: v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            oauth_client_id: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
            oauth_client_secret: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
          }),
          v.object({
            hostname: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
            dbname: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(63)),
            port: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 65535 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.gtValue(0),
                  v.maxValue(65535),
                ),
                '5432',
              ),
              v.metadata({ default: 5432 }),
            ),
            retries: v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 10 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(10),
              ),
            ),
          }),
          v.object({
            hostname: v.string(),
            dbname: v.string(),
            port: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 65535 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.gtValue(0),
                  v.maxValue(65535),
                ),
                '5439',
              ),
              v.metadata({ default: 5439 }),
            ),
            retries: v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 10 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(10),
              ),
            ),
          }),
          v.object({
            project_id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            timeout_seconds: v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 86400 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(86400),
            ),
            private_key_id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            private_key: v.pipe(v.string(), v.metadata({ writeOnly: true })),
            client_email: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
            client_id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            auth_uri: v.string(),
            token_uri: v.string(),
            auth_provider_x509_cert_url: v.string(),
            client_x509_cert_url: v.string(),
            priority: v.optional(SchemasAdaptersBigqueryV0ConnectionSchemaPrioritySchema),
            scopes: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ),
            location: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
            maximum_bytes_billed: v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
            execution_project: v.optional(v.string()),
            impersonate_service_account: v.optional(v.string()),
            retries: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 0, maximum: 60 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(0),
                  v.maxValue(60),
                ),
                '1',
              ),
              v.metadata({ default: 1 }),
            ),
            job_retry_deadline_seconds: v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
            job_creation_timeout_seconds: v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
            application_id: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
            application_secret: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
            gcs_bucket: v.optional(v.string()),
            dataproc_region: v.optional(v.string()),
            dataproc_cluster_name: v.optional(v.string()),
            api_endpoint: v.optional(v.string()),
          }),
          v.object({
            deployment_env_auth_type: v.optional(
              DeploymentEnvironmentAuthTypeSchema,
              'service-account-json',
            ),
            project_id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            private_key_id: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
            private_key: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
            client_email: v.optional(v.pipe(v.string(), v.maxCodePoints(1024))),
            client_id: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
            auth_uri: v.optional(v.string()),
            token_uri: v.optional(v.string()),
            auth_provider_x509_cert_url: v.optional(v.string()),
            client_x509_cert_url: v.optional(v.string()),
            job_execution_timeout_seconds: v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 86400 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.gtValue(0),
                v.maxValue(86400),
              ),
            ),
            priority: v.optional(SchemasAdaptersBigqueryV1ConnectionSchemaPrioritySchema),
            scopes: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ),
            location: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
            maximum_bytes_billed: v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
            execution_project: v.optional(v.string()),
            impersonate_service_account: v.optional(v.string()),
            retries: v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 60 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(60),
              ),
            ),
            job_retry_deadline_seconds: v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
            job_creation_timeout_seconds: v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
            application_id: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
            application_secret: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
            gcs_bucket: v.optional(v.string()),
            dataproc_region: v.optional(v.string()),
            dataproc_cluster_name: v.optional(v.string()),
            api_endpoint: v.optional(v.string()),
            adapter_id: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Deprecated, use credentials.adapter_version'),
              ),
            ),
          }),
          v.object({
            host: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
            port: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 65535 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.gtValue(0),
                  v.maxValue(65535),
                ),
                '8443',
              ),
              v.metadata({ default: 8443 }),
            ),
            database: v.optional(v.pipe(v.string(), v.maxCodePoints(255)), ''),
            adapter_id: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Deprecated, use credentials.adapter_version'),
              ),
            ),
          }),
          v.object({
            host: v.pipe(v.string(), v.regex(/.*databricks.*/)),
            http_path: v.pipe(v.string(), v.regex(/^(\/sql\/|sql\/)/)),
            catalog: v.optional(v.string(), ''),
            client_id: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
            client_secret: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
            scopes: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ),
            adapter_id: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Deprecated, use connection_details.adapter_version'),
              ),
            ),
          }),
          v.object({
            host: v.string(),
            method: v.optional(MethodSchema, 'odbc'),
            port: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 65535 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(65535),
                ),
                '443',
              ),
              v.metadata({ default: 443 }),
            ),
            cluster: v.optional(v.string(), ''),
            endpoint: v.optional(v.string(), ''),
            driver: v.optional(v.string(), '/opt/simba/spark/lib/64/libsparkodbc_sb64.so'),
            organization: v.optional(v.string(), ''),
            user: v.optional(v.string(), ''),
            adapter_id: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Deprecated, use connection_details.adapter_version'),
              ),
            ),
          }),
          v.object({
            host: v.string(),
            method: v.optional(v.string(), 'ldap'),
            port: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 65535 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.gtValue(0),
                  v.maxValue(65535),
                ),
                '443',
              ),
              v.metadata({ default: 443 }),
            ),
            adapter_id: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Deprecated, use connection_details.adapter_version'),
              ),
            ),
          }),
          v.object({
            server: v.string(),
            database: v.string(),
            driver: v.optional(v.string(), 'ODBC Driver 18 for SQL Server'),
            port: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 65535 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(65535),
                ),
                '1433',
              ),
              v.metadata({ default: 1433 }),
            ),
            retries: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                '1',
              ),
              v.metadata({ default: 1 }),
            ),
            login_timeout: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                '0',
              ),
              v.metadata({ default: 0 }),
            ),
            query_timeout: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                '0',
              ),
              v.metadata({ default: 0 }),
            ),
            adapter_id: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Deprecated, use connection_details.adapter_version'),
              ),
            ),
          }),
          v.object({
            host: v.string(),
            database: v.string(),
            driver: v.optional(v.string(), 'ODBC Driver 18 for SQL Server'),
            port: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 65535 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.gtValue(0),
                  v.maxValue(65535),
                ),
                '1433',
              ),
              v.metadata({ default: 1433 }),
            ),
            retries: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                '1',
              ),
              v.metadata({ default: 1 }),
            ),
            login_timeout: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                '0',
              ),
              v.metadata({ default: 0 }),
            ),
            query_timeout: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                '0',
              ),
              v.metadata({ default: 0 }),
            ),
            adapter_id: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Deprecated, use connection_details.adapter_version'),
              ),
            ),
          }),
          v.object({
            host: v.string(),
            cluster: v.string(),
            method: v.optional(ConnectionMethodSchema, 'http'),
            connect_timeout: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                '10',
              ),
              v.metadata({ default: 10 }),
            ),
            connect_retries: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                '0',
              ),
              v.metadata({ default: 0 }),
            ),
            organization: v.optional(v.string(), ''),
            user: v.optional(v.string(), ''),
            auth: v.optional(v.string(), ''),
            kerberos_service_name: v.optional(v.string(), ''),
            port: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 65535 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(65535),
                ),
                '443',
              ),
              v.metadata({ default: 443 }),
            ),
            adapter_id: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Deprecated, use connection_details.adapter_version'),
              ),
            ),
          }),
          v.object({
            region_name: v.string(),
            database: v.string(),
            work_group: v.optional(v.string()),
            spark_work_group: v.optional(v.string()),
            s3_staging_dir: v.string(),
            s3_data_dir: v.optional(v.string()),
            s3_data_naming: v.optional(v.string()),
            s3_tmp_table_dir: v.optional(v.string()),
            poll_interval: v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
            num_retries: v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
            num_boto3_retries: v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
            num_iceberg_retries: v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
            adapter_id: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Deprecated, use connection_details.adapter_version'),
              ),
            ),
          }),
          v.object({
            login_url: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            database: v.optional(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
              'default',
            ),
            data_transform_run_timeout: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                '180000',
              ),
              v.metadata({ default: 180000 }),
            ),
            auth_type: v.optional(
              SchemasAdaptersSalesforceConnectionSchemaAuthTypeSchema,
              'jwt_bearer',
            ),
            adapter_id: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Deprecated, use connection_details.adapter_version'),
              ),
            ),
          }),
          v.object({
            port: v.optional(v.string()),
            tmode: v.optional(v.literal('ANSI'), 'ANSI'),
            host: v.string(),
            retries: v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
            request_timeout: v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
            adapter_id: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Deprecated, use connection_details.adapter_version'),
              ),
            ),
          }),
        ]),
        v.description('The adapter-specific configuration for the connection'),
      ),
    }),
    v.description(
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
    ),
  ),
  json: AccountConnectionCreateBodyRequestSchema,
  response: AccountConnectionDetailResponseSchema,
})

export const getApiV3AccountsAccountIdConnectionsIdIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ include_related: v.string() })),
  response: AccountConnectionDetailResponseSchema,
})

export const deleteApiV3AccountsAccountIdConnectionsIdIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const patchApiV3AccountsAccountIdConnectionsIdIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.pipe(
    v.strictObject({
      account_id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The account the connection is associated with'),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.description('The name of the connection'))),
      private_link_endpoint_id: v.optional(v.string()),
      is_ssh_tunnel_enabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      oauth_configuration_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      config: v.optional(
        v.pipe(
          v.union([
            v.partial(
              v.object({
                account: v.string(),
                database: v.string(),
                warehouse: v.string(),
                client_session_keep_alive: v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                role: v.string(),
                allow_sso: v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                oauth_client_id: v.pipe(v.string(), v.metadata({ writeOnly: true })),
                oauth_client_secret: v.pipe(v.string(), v.metadata({ writeOnly: true })),
              }),
            ),
            v.partial(
              v.object({
                hostname: v.string(),
                dbname: v.string(),
                port: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                retries: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
              }),
            ),
            v.partial(
              v.object({
                hostname: v.string(),
                dbname: v.string(),
                port: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                retries: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
              }),
            ),
            v.partial(
              v.object({
                project_id: v.string(),
                timeout_seconds: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                private_key_id: v.string(),
                private_key: v.pipe(v.string(), v.metadata({ writeOnly: true })),
                client_email: v.string(),
                client_id: v.string(),
                auth_uri: v.string(),
                token_uri: v.string(),
                auth_provider_x509_cert_url: v.string(),
                client_x509_cert_url: v.string(),
                priority: SchemasAdaptersBigqueryV0ConnectionSchemaPrioritySchema,
                scopes: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
                location: v.string(),
                maximum_bytes_billed: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                execution_project: v.string(),
                impersonate_service_account: v.string(),
                retries: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                job_retry_deadline_seconds: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                job_creation_timeout_seconds: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                application_id: v.pipe(v.string(), v.metadata({ writeOnly: true })),
                application_secret: v.pipe(v.string(), v.metadata({ writeOnly: true })),
                gcs_bucket: v.string(),
                dataproc_region: v.string(),
                dataproc_cluster_name: v.string(),
                api_endpoint: v.string(),
              }),
            ),
            v.partial(
              v.object({
                deployment_env_auth_type: DeploymentEnvironmentAuthTypeSchema,
                project_id: v.string(),
                private_key_id: v.string(),
                private_key: v.pipe(v.string(), v.metadata({ writeOnly: true })),
                client_email: v.string(),
                client_id: v.string(),
                auth_uri: v.string(),
                token_uri: v.string(),
                auth_provider_x509_cert_url: v.string(),
                client_x509_cert_url: v.string(),
                job_execution_timeout_seconds: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                priority: SchemasAdaptersBigqueryV1ConnectionSchemaPrioritySchema,
                scopes: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
                location: v.string(),
                maximum_bytes_billed: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                execution_project: v.string(),
                impersonate_service_account: v.string(),
                retries: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                job_retry_deadline_seconds: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                job_creation_timeout_seconds: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                application_id: v.pipe(v.string(), v.metadata({ writeOnly: true })),
                application_secret: v.pipe(v.string(), v.metadata({ writeOnly: true })),
                gcs_bucket: v.string(),
                dataproc_region: v.string(),
                dataproc_cluster_name: v.string(),
                api_endpoint: v.string(),
                adapter_id: v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              }),
            ),
            v.partial(
              v.object({
                host: v.string(),
                port: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                database: v.string(),
                adapter_id: v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              }),
            ),
            v.partial(
              v.object({
                host: v.string(),
                http_path: v.string(),
                catalog: v.string(),
                client_id: v.pipe(v.string(), v.metadata({ writeOnly: true })),
                client_secret: v.pipe(v.string(), v.metadata({ writeOnly: true })),
                scopes: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
                adapter_id: v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              }),
            ),
            v.partial(
              v.object({
                host: v.string(),
                method: MethodSchema,
                port: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                cluster: v.string(),
                endpoint: v.string(),
                driver: v.string(),
                organization: v.string(),
                user: v.string(),
                adapter_id: v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              }),
            ),
            v.partial(
              v.object({
                host: v.string(),
                method: v.string(),
                port: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                adapter_id: v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              }),
            ),
            v.partial(
              v.object({
                server: v.string(),
                database: v.string(),
                driver: v.string(),
                port: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                retries: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                login_timeout: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                query_timeout: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                adapter_id: v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              }),
            ),
            v.partial(
              v.object({
                host: v.string(),
                database: v.string(),
                driver: v.string(),
                port: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                retries: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                login_timeout: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                query_timeout: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                adapter_id: v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              }),
            ),
            v.partial(
              v.object({
                host: v.string(),
                cluster: v.string(),
                method: ConnectionMethodSchema,
                connect_timeout: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                connect_retries: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                organization: v.string(),
                user: v.string(),
                auth: v.string(),
                kerberos_service_name: v.string(),
                port: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                adapter_id: v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              }),
            ),
            v.partial(
              v.object({
                region_name: v.string(),
                database: v.string(),
                work_group: v.string(),
                spark_work_group: v.string(),
                s3_staging_dir: v.string(),
                s3_data_dir: v.string(),
                s3_data_naming: v.string(),
                s3_tmp_table_dir: v.string(),
                poll_interval: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                num_retries: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                num_boto3_retries: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                num_iceberg_retries: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                adapter_id: v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              }),
            ),
            v.partial(
              v.object({
                login_url: v.string(),
                database: v.string(),
                data_transform_run_timeout: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                auth_type: SchemasAdaptersSalesforceConnectionSchemaAuthTypeSchema,
                adapter_id: v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              }),
            ),
            v.partial(
              v.object({
                port: v.string(),
                tmode: v.string(),
                host: v.string(),
                retries: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                request_timeout: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                adapter_id: v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              }),
            ),
          ]),
          v.description('The adapter-specific configuration for the connection'),
        ),
      ),
    }),
    v.description(
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
    ),
  ),
  json: AccountConnectionUpdateBodyRequestSchema,
  response: AccountConnectionDetailResponseSchema,
})

export const deleteApiV3AccountsAccountIdEnvironmentsEnvironmentIdSaoCacheIndexHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      environment_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  })

export const getApiV3AccountsAccountIdFavoriteAssetsIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      environment_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  response: DetailFavoriteAssetResponseSchema,
})

export const getApiV3AccountsAccountIdGithubApplicationsIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      app_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      github_base_url: v.string(),
      include_related: v.string(),
      install_url: v.string(),
    }),
  ),
  response: ListGithubApplicationResponseSchema,
})

export const postApiV3AccountsAccountIdGithubApplicationsIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.pipe(
    v.strictObject({
      github_base_url: v.string(),
      app_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      client_id: v.string(),
      private_key: v.pipe(v.string(), v.metadata({ writeOnly: true })),
      client_secret: v.pipe(v.string(), v.metadata({ writeOnly: true })),
      install_url: v.optional(v.string()),
      private_link_endpoint_id: v.optional(v.string()),
    }),
    v.description(
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
    ),
  ),
  json: PostGithubApplicationRequestRequestSchema,
  response: DetailGithubApplicationResponseSchema,
})

export const getApiV3AccountsAccountIdGithubApplicationsIdIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ include_related: v.string() })),
  response: DetailGithubApplicationResponseSchema,
})

export const deleteApiV3AccountsAccountIdGithubApplicationsIdIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const patchApiV3AccountsAccountIdGithubApplicationsIdIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.pipe(
    v.partial(
      v.strictObject({
        app_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description("The GitHub App's ID"),
        ),
        github_base_url: v.pipe(v.string(), v.description('The base URL of the GitHub instance')),
        install_url: v.pipe(v.string(), v.description('The URL used to install the GitHub App')),
        client_id: v.pipe(v.string(), v.description('The OAuth client ID for the GitHub App')),
        client_secret: v.pipe(
          v.string(),
          v.description('The OAuth client secret for the GitHub App'),
          v.metadata({ writeOnly: true }),
        ),
        private_key: v.pipe(
          v.string(),
          v.description('The private key for the GitHub App'),
          v.metadata({ writeOnly: true }),
        ),
        private_link_endpoint_id: v.pipe(
          v.string(),
          v.description(
            'The PrivateLink endpoint used to reach a GitHub Enterprise Server; null unlinks it',
          ),
        ),
      }),
    ),
    v.description(
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
    ),
  ),
  json: PatchGithubApplicationRequestRequestSchema,
  response: DetailGithubApplicationResponseSchema,
})

export const postApiV3AccountsAccountIdGroupPermissionsGroupIdIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    group_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.object({
    '': v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.object({
          account_id: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          group_id: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          project_id: v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          all_projects: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          permission_set: PermissionSetEnumSchema,
          permission_level: v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
          state: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.description(
              'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
            ),
            v.metadata({ examples: [1], default: 1 }),
          ),
          writable_environment_categories: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.minCodePoints(1))),
            ),
            v.description(
              'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
            ),
          ),
        }),
      ),
    ),
  }),
  json: GroupPermissionListRequestSchema,
  response: GroupPermissionListEnvelopedSchema,
})

export const getApiV3AccountsAccountIdGroupsIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    include_related: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    name: v.optional(v.string()),
    name__icontains: v.optional(v.string()),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    order_by: v.optional(v.string(), 'id'),
    pk: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    pk__in: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      ),
    ),
    state: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.picklist(['active', 'deleted', 'all']),
      ]),
      'active',
    ),
  }),
  response: GroupListEnvelopedSchema,
})

export const postApiV3AccountsAccountIdGroupsIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.pipe(
    v.strictObject({
      name: v.string(),
      account_id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Defaults to the account in the path.'),
        ),
      ),
      state: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '1',
        ),
        v.description('1 is active, 2 deletes the group.'),
        v.metadata({ default: 1 }),
      ),
      assign_by_default: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      sso_mapping_groups: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Read-only, ignored.'),
        ),
      ),
      created_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Read-only, ignored.'),
        ),
      ),
      updated_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Read-only, ignored.'),
        ),
      ),
      group_permissions: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.object({})),
          ),
          v.description('Read-only, ignored.'),
        ),
      ),
      member_count: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('Read-only, ignored.'),
        ),
      ),
      scim_managed: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Read-only, ignored.'),
        ),
      ),
    }),
    v.description('A permission group.'),
  ),
  json: CreateGroupBodyRequestSchema,
  response: GroupEnvelopedSchema,
})

export const getApiV3AccountsAccountIdGroupsIdIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ include_related: v.string() })),
  response: GroupEnvelopedSchema,
})

export const postApiV3AccountsAccountIdGroupsIdIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.pipe(v.string(), v.minCodePoints(1)),
    state: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.description(
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      ),
      v.metadata({ examples: [1] }),
    ),
    assign_by_default: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    sso_mapping_groups: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.string(), v.minCodePoints(1))),
      ),
    ),
  }),
  json: GroupRequestSchema,
  response: GroupEnvelopedSchema,
})

export const postApiV3AccountsAccountIdInvitesIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.object({
    id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    email_addresses: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.pipe(v.string(), v.minCodePoints(1))),
    ),
    license_type: LicenseTypeEnumSchema,
    group_ids: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      ),
    ),
  }),
  json: InviteUsersRequestRequestSchema,
  response: InviteUsersResponseEnvelopedSchema,
})

export const getApiV3AccountsAccountIdIpRestrictionsIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ include_related: v.string() })),
  response: IPRestrictionRuleListEnvelopedSchema,
})

export const postApiV3AccountsAccountIdIpRestrictionsIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.pipe(
    v.strictObject({
      name: v.pipe(v.string(), v.minCodePoints(1)),
      type: v.pipe(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [1, 2] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(1), v.literal(2)]),
          ),
          v.description('An enumeration.'),
        ),
        v.description('1 allows the ranges, 2 denies them.'),
      ),
      description: v.optional(v.string()),
      rule_set_enabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      cidrs: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.strictObject({
                id: v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                ),
                cidr: v.string(),
                enabled: v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  'true',
                ),
                state: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.description('1 keeps the range, 2 deletes it.'),
                  ),
                ),
                ip_restriction_rule_id: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?\d+$/),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description('Read-only, ignored.'),
                  ),
                ),
                cidr_ipv6: v.optional(v.pipe(v.string(), v.description('Read-only, ignored.'))),
                created_at: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('Read-only, ignored.'),
                  ),
                ),
                updated_at: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('Read-only, ignored.'),
                  ),
                ),
              }),
              v.description(
                'A CIDR range in an IP restriction rule. Include `id` to update an existing range.',
              ),
            ),
          ),
        ),
        [],
      ),
      account_id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Read-only, ignored.'),
        ),
      ),
      ip_restriction_rule_set_id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Read-only, ignored.'),
        ),
      ),
      state: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('Read-only, ignored.'),
        ),
      ),
      created_by_id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Read-only, ignored.'),
        ),
      ),
      enabled_for_service_tokens: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Read-only, ignored.'),
        ),
      ),
    }),
    v.description('An IP restriction rule and its CIDR ranges.'),
  ),
  json: CreateIPRestrictionBodyRequestSchema,
  response: IPRestrictionRuleEnvelopedSchema,
})

export const postApiV3AccountsAccountIdIpRestrictionsSetIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.pipe(
    v.strictObject({
      enabled: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      account_id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Read-only, ignored.'),
        ),
      ),
      state: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('Read-only, ignored.'),
        ),
      ),
    }),
    v.description('Turns IP restrictions on or off for the account.'),
  ),
  json: EnableIPRestrictionsBodyRequestSchema,
  response: IPRestrictionRuleSetEnvelopedSchema,
})

export const getApiV3AccountsAccountIdIpRestrictionsSetIdValidateIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ include_related: v.string() })),
  response: IPRestrictionSetValidateSchema,
})

export const getApiV3AccountsAccountIdIpRestrictionsSetIdValidateRuleIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    rule_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ include_related: v.string() })),
  response: IPRestrictionSetValidateSchema,
})

export const getApiV3AccountsAccountIdIpRestrictionsIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ include_related: v.string() })),
  response: IPRestrictionRuleEnvelopedSchema,
})

export const putApiV3AccountsAccountIdIpRestrictionsIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.pipe(
    v.strictObject({
      name: v.pipe(v.string(), v.minCodePoints(1)),
      type: v.pipe(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [1, 2] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(1), v.literal(2)]),
          ),
          v.description('An enumeration.'),
        ),
        v.description('1 allows the ranges, 2 denies them.'),
      ),
      description: v.optional(v.string()),
      rule_set_enabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      cidrs: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.strictObject({
                id: v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                ),
                cidr: v.string(),
                enabled: v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  'true',
                ),
                state: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.description('1 keeps the range, 2 deletes it.'),
                  ),
                ),
                ip_restriction_rule_id: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?\d+$/),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description('Read-only, ignored.'),
                  ),
                ),
                cidr_ipv6: v.optional(v.pipe(v.string(), v.description('Read-only, ignored.'))),
                created_at: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('Read-only, ignored.'),
                  ),
                ),
                updated_at: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('Read-only, ignored.'),
                  ),
                ),
              }),
              v.description(
                'A CIDR range in an IP restriction rule. Include `id` to update an existing range.',
              ),
            ),
          ),
        ),
        [],
      ),
      account_id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Read-only, ignored.'),
        ),
      ),
      ip_restriction_rule_set_id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Read-only, ignored.'),
        ),
      ),
      state: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('Read-only, ignored.'),
        ),
      ),
      created_by_id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Read-only, ignored.'),
        ),
      ),
      enabled_for_service_tokens: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Read-only, ignored.'),
        ),
      ),
      id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Read-only, ignored.'),
        ),
      ),
    }),
    v.description('New values for an IP restriction rule and its CIDR ranges.'),
  ),
  json: UpdateIPRestrictionBodyRequestSchema,
  response: IPRestrictionRuleSchema,
})

export const deleteApiV3AccountsAccountIdIpRestrictionsIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const getApiV3AccountsAccountIdJobsTimezonesIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ include_related: v.string() })),
  response: JobTimezonesResponseSchema,
})

export const getApiV3AccountsAccountIdLicenseMapsIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    include_related: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    order_by: v.optional(v.string(), 'id'),
    pk: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    state: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.picklist(['active', 'deleted', 'all']),
      ]),
      'active',
    ),
  }),
  response: LicenseMapListEnvelopedSchema,
})

export const postApiV3AccountsAccountIdLicenseMapsIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    license_type: LicenseTypeEnumSchema,
    state: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.description(
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      ),
      v.metadata({ examples: [1], default: 1 }),
    ),
    sso_license_mapping_groups: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.string(), v.minCodePoints(1))),
      ),
    ),
  }),
  json: LicenseMapRequestSchema,
  response: LicenseMapEnvelopedSchema,
})

export const getApiV3AccountsAccountIdLicenseMapsIdIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ include_related: v.string() })),
  response: LicenseMapEnvelopedSchema,
})

export const postApiV3AccountsAccountIdLicenseMapsIdIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    license_type: LicenseTypeEnumSchema,
    state: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.description(
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      ),
      v.metadata({ examples: [1], default: 1 }),
    ),
    sso_license_mapping_groups: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.string(), v.minCodePoints(1))),
      ),
    ),
  }),
  json: LicenseMapRequestSchema,
  response: LicenseMapEnvelopedSchema,
})

export const deleteApiV3AccountsAccountIdLicenseMapsIdIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const getApiV3AccountsAccountIdMantleMigrationStatusIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    project_ids: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
      ),
      v.minLength(1),
      v.maxLength(100),
      v.check((input) => new Set(input).size === input.length),
    ),
  }),
  response: MantleEligibilityResponseSchema,
})

export const postApiV3AccountsAccountIdMigrationInventoryEnvironmentOverridesDisableIndexHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
    form: DisableEnvironmentOverridesBodyRequestSchema,
    json: DisableEnvironmentOverridesBodyRequestSchema,
    response: EnvironmentOverridesResponseSchema,
  })

export const postApiV3AccountsAccountIdMigrationInventoryEnvironmentOverridesEnableIndexHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
    form: EnableEnvironmentOverridesBodyRequestSchema,
    json: EnableEnvironmentOverridesBodyRequestSchema,
    response: EnvironmentOverridesResponseSchema,
  })

export const getApiV3AccountsAccountIdMigrationInventoryEnvironmentsIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      include_run_summary: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      include_summary: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      view: v.picklist(['all', 'enabled']),
    }),
  ),
  response: InventoryEnvironmentResponseSchema,
})

export const getApiV3AccountsAccountIdMigrationInventoryEnvironmentsEnvironmentIdJobGroupsIndexHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      environment_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
    query: v.partial(
      v.object({
        compliant_limit: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        compliant_offset: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        include_related: v.string(),
        legacy_limit: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        legacy_offset: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    response: InventoryJobGroupsResponseSchema,
  })

export const getApiV3AccountsAccountIdMigrationInventorySummaryIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      excluded_environment_ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
        ),
        v.maxLength(100),
        v.check((input) => new Set(input).size === input.length),
      ),
      include_action_counts: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      view: v.picklist(['all', 'enabled']),
    }),
  ),
  response: InventorySummaryResponseSchema,
})

export const getApiV3AccountsAccountIdOauthConfigurationsIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    client_id: v.optional(v.string()),
    include_related: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    order_by: v.optional(v.string(), 'id'),
    pk: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    state: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.picklist(['active', 'deleted', 'all']),
      ]),
      'active',
    ),
    type: v.optional(v.string()),
  }),
  response: OAuthConfigurationListEnvelopedSchema,
})

export const postApiV3AccountsAccountIdOauthConfigurationsIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    type: v.pipe(v.string(), v.minCodePoints(1)),
    name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    extra_data: v.optional(EntraExtraDataRequestSchema),
    client_id: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    client_secret: v.optional(
      v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ writeOnly: true })),
    ),
    authorize_url: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    token_url: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    redirect_uri: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  }),
  json: OAuthConfigurationRequestSchema,
  response: OAuthConfigurationEnvelopedSchema,
})

export const getApiV3AccountsAccountIdOauthConfigurationsIdIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ include_related: v.string() })),
  response: OAuthConfigurationEnvelopedSchema,
})

export const postApiV3AccountsAccountIdOauthConfigurationsIdIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    type: v.pipe(v.string(), v.minCodePoints(1)),
    name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    extra_data: v.optional(EntraExtraDataRequestSchema),
    client_id: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    client_secret: v.optional(
      v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ writeOnly: true })),
    ),
    authorize_url: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    token_url: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    redirect_uri: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  }),
  json: OAuthConfigurationRequestSchema,
  response: OAuthConfigurationEnvelopedSchema,
})

export const deleteApiV3AccountsAccountIdOauthConfigurationsIdIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const getApiV3AccountsAccountIdPrivateEndpointsIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      include_related: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      search: v.string(),
      type: v.string(),
    }),
  ),
  response: PrivateEndpointListResponseSchema,
})

export const postApiV3AccountsAccountIdPrivateEndpointsIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
})

export const getApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuidIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    pl_endpoint_ksuid: v.string(),
  }),
  query: v.partial(v.object({ include_related: v.string() })),
  response: PrivateEndpointDetailResponseSchema,
})

export const deleteApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuidIndexHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      pl_endpoint_ksuid: v.string(),
    }),
  })

export const patchApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuidIndexHandler = defineHandler(
  {
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      pl_endpoint_ksuid: v.string(),
    }),
  },
)

export const getApiV3AccountsAccountIdProjectsIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    include_related: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    name__icontains: v.optional(v.string()),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    order_by: v.optional(v.string(), 'id'),
    pk: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    pk__gt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    pk__in: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      ),
    ),
    state: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.picklist(['active', 'deleted', 'all']),
      ]),
      'active',
    ),
  }),
  response: ProjectListEnvelopedSchema,
})

export const postApiV3AccountsAccountIdProjectsIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.object({
    name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('The name of the project')),
    account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The account the project is associated with'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('The description of the project'),
      ),
    ),
    connection_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The active connection'),
      ),
    ),
    repository_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The active repository'),
      ),
    ),
    semantic_layer_config_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The active semantic layer configuration'),
      ),
    ),
    state: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.description(
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      ),
      v.metadata({ examples: [1] }),
    ),
    dbt_project_subdirectory: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('The path in the associated repository where a dbt project can be found'),
      ),
    ),
    docs_job_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The job used for docs generation'),
      ),
    ),
    freshness_job_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The job used for source freshness generation'),
      ),
    ),
    type: v.pipe(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1)]),
        ),
        v.description('* `0` - DEFAULT\n* `1` - HYBRID'),
      ),
      v.description('The type of the project\n\n* `0` - DEFAULT\n* `1` - HYBRID'),
    ),
  }),
  json: ProjectRequestSchema,
  response: ProjectEnvelopedSchema,
})

export const getApiV3AccountsAccountIdProjectsIdIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ include_related: v.string() })),
  response: ProjectEnvelopedSchema,
})

export const postApiV3AccountsAccountIdProjectsIdIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.object({
    name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('The name of the project')),
    account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The account the project is associated with'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('The description of the project'),
      ),
    ),
    connection_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The active connection'),
      ),
    ),
    repository_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The active repository'),
      ),
    ),
    semantic_layer_config_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The active semantic layer configuration'),
      ),
    ),
    state: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.description(
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      ),
      v.metadata({ examples: [1] }),
    ),
    dbt_project_subdirectory: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('The path in the associated repository where a dbt project can be found'),
      ),
    ),
    docs_job_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The job used for docs generation'),
      ),
    ),
    freshness_job_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The job used for source freshness generation'),
      ),
    ),
    type: v.pipe(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1)]),
        ),
        v.description('* `0` - DEFAULT\n* `1` - HYBRID'),
      ),
      v.description('The type of the project\n\n* `0` - DEFAULT\n* `1` - HYBRID'),
    ),
  }),
  json: ProjectRequestSchema,
  response: ProjectEnvelopedSchema,
})

export const deleteApiV3AccountsAccountIdProjectsIdIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const postApiV3AccountsAccountIdProjectsProjectIdAdaptersIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    project_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    project_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    created_by_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    created_by_service_token_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    adapter_version: AdapterVersionEnumSchema,
    metadata_json: v.any(),
    state: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.description(
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  json: DbtAdapterRequestSchema,
  response: DbtAdapterEnvelopedSchema,
})

export const getApiV3AccountsAccountIdProjectsProjectIdAdaptersIdIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    project_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ include_related: v.string() })),
  response: DbtAdapterEnvelopedSchema,
})

export const postApiV3AccountsAccountIdProjectsProjectIdAdaptersIdIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    project_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    project_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    created_by_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    created_by_service_token_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    adapter_version: AdapterVersionEnumSchema,
    metadata_json: v.any(),
    state: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.description(
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  json: DbtAdapterRequestSchema,
  response: DbtAdapterEnvelopedSchema,
})

export const deleteApiV3AccountsAccountIdProjectsProjectIdAdaptersIdIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    project_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const getApiV3AccountsAccountIdProjectsProjectIdConnectionsIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    project_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    adapter_version: v.optional(
      v.picklist([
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
      ]),
    ),
    has_catalog_ingestion_enabled: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    has_cost_insights_enabled: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    has_cost_management_enabled: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    has_platform_metadata_credentials: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    include_related: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    order_by: v.optional(v.string(), 'id'),
    pk: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    state: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.picklist(['active', 'deleted', 'all']),
      ]),
      'active',
    ),
  }),
  response: BaseConnectionV3ListEnvelopedSchema,
})

export const postApiV3AccountsAccountIdProjectsProjectIdConnectionsIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    project_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.object({
    account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The account the connection is associated with'),
    ),
    project_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The project the connection is associated with'),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The name of the connection'),
    ),
    type: ConnectionTypeEnumSchema,
    adapter_version: v.optional(AdapterVersionEnumSchema),
    created_by_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    created_by_service_token_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    state: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.description(
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      ),
      v.metadata({ examples: [1] }),
    ),
    private_link_endpoint_id: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    oauth_configuration_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The OAuth Configuration associated with this connection. When set,developer credentials leveraging OAuth may be created.',
        ),
      ),
    ),
  }),
  json: BaseConnectionV3RequestSchema,
  response: BaseConnectionV3EnvelopedSchema,
})

export const getApiV3AccountsAccountIdProjectsProjectIdConnectionsIdIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    project_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ include_related: v.string() })),
  response: BaseConnectionV3EnvelopedSchema,
})

export const postApiV3AccountsAccountIdProjectsProjectIdConnectionsIdIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    project_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.object({
    account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The account the connection is associated with'),
    ),
    project_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The project the connection is associated with'),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The name of the connection'),
    ),
    type: ConnectionTypeEnumSchema,
    adapter_version: v.optional(AdapterVersionEnumSchema),
    created_by_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    created_by_service_token_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    state: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.description(
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      ),
      v.metadata({ examples: [1] }),
    ),
    private_link_endpoint_id: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    oauth_configuration_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The OAuth Configuration associated with this connection. When set,developer credentials leveraging OAuth may be created.',
        ),
      ),
    ),
  }),
  json: BaseConnectionV3RequestSchema,
  response: BaseConnectionV3EnvelopedSchema,
})

export const deleteApiV3AccountsAccountIdProjectsProjectIdConnectionsIdIndexHandler = defineHandler(
  {
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  },
)

export const getApiV3AccountsAccountIdProjectsProjectIdCredentialsIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    project_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ include_related: v.string() })),
  response: CredentialsResponseListEnvelopedSchema,
})

export const postApiV3AccountsAccountIdProjectsProjectIdCredentialsIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    project_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.variant('type', [
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      type: ConnectionTypeEnumSchema,
      state: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
        v.metadata({ examples: [1] }),
      ),
      threads: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      username: v.pipe(v.string(), v.minCodePoints(1)),
      default_schema: v.pipe(v.string(), v.minCodePoints(1)),
      target_name: v.pipe(v.string(), v.minCodePoints(1)),
      password: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ writeOnly: true })),
      ),
      adapter_version: v.optional(
        v.pipe(
          AdapterVersionEnumSchema,
          v.description(
            'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
          ),
        ),
      ),
    }),
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      type: ConnectionTypeEnumSchema,
      state: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
        v.metadata({ examples: [1] }),
      ),
      threads: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      auth_type: RedshiftCredentialsAuthTypeEnumSchema,
      username: v.optional(v.pipe(v.string(), v.minCodePoints(1)), ''),
      default_schema: v.pipe(v.string(), v.minCodePoints(1)),
      target_name: v.pipe(v.string(), v.minCodePoints(1)),
      password: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ writeOnly: true })),
      ),
      adapter_version: v.optional(
        v.pipe(
          AdapterVersionEnumSchema,
          v.description(
            'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
          ),
        ),
      ),
    }),
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      type: ConnectionTypeEnumSchema,
      state: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
        v.metadata({ examples: [1] }),
      ),
      threads: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      auth_type: SnowflakeCredentialsAuthTypeEnumSchema,
      schema: v.pipe(v.string(), v.minCodePoints(1)),
      user: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      target_name: v.pipe(v.string(), v.minCodePoints(1)),
      role: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      database: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      warehouse: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      _refresh_token: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      password: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ writeOnly: true })),
      ),
      private_key: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ writeOnly: true })),
      ),
      private_key_passphrase: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ writeOnly: true })),
      ),
      adapter_version: v.optional(
        v.pipe(
          AdapterVersionEnumSchema,
          v.description(
            'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
          ),
        ),
      ),
    }),
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      type: ConnectionTypeEnumSchema,
      state: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
        v.metadata({ examples: [1] }),
      ),
      threads: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      schema: v.pipe(v.string(), v.minCodePoints(1)),
      target_name: v.pipe(v.string(), v.minCodePoints(1)),
      _refresh_token: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      adapter_version: v.optional(
        v.pipe(
          AdapterVersionEnumSchema,
          v.description(
            'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
          ),
        ),
      ),
    }),
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      type: ConnectionTypeEnumSchema,
      state: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
        v.metadata({ examples: [1] }),
      ),
      threads: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      adapter_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      credential_details: v.optional(
        v.pipe(EncryptedJSONValueRequestSchema, v.metadata({ writeOnly: true })),
      ),
      target_name: v.pipe(v.string(), v.minCodePoints(1)),
      adapter_version: v.optional(
        v.pipe(
          AdapterVersionEnumSchema,
          v.description(
            'The version of the adapter used to create this connection. Can use instead of adapter_id. Please note that Clickhouse is in private beta; to request access, contact your account representative.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
          ),
        ),
      ),
    }),
  ]),
  json: CredentialsRequestRequestSchema,
  response: CredentialsResponseEnvelopedSchema,
})

export const getApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    project_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ include_related: v.string() })),
  response: CredentialsResponseEnvelopedSchema,
})

export const postApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    project_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.variant('type', [
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      type: ConnectionTypeEnumSchema,
      state: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
        v.metadata({ examples: [1] }),
      ),
      threads: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      username: v.pipe(v.string(), v.minCodePoints(1)),
      default_schema: v.pipe(v.string(), v.minCodePoints(1)),
      target_name: v.pipe(v.string(), v.minCodePoints(1)),
      password: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ writeOnly: true })),
      ),
      adapter_version: v.optional(
        v.pipe(
          AdapterVersionEnumSchema,
          v.description(
            'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
          ),
        ),
      ),
    }),
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      type: ConnectionTypeEnumSchema,
      state: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
        v.metadata({ examples: [1] }),
      ),
      threads: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      auth_type: RedshiftCredentialsAuthTypeEnumSchema,
      username: v.optional(v.pipe(v.string(), v.minCodePoints(1)), ''),
      default_schema: v.pipe(v.string(), v.minCodePoints(1)),
      target_name: v.pipe(v.string(), v.minCodePoints(1)),
      password: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ writeOnly: true })),
      ),
      adapter_version: v.optional(
        v.pipe(
          AdapterVersionEnumSchema,
          v.description(
            'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
          ),
        ),
      ),
    }),
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      type: ConnectionTypeEnumSchema,
      state: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
        v.metadata({ examples: [1] }),
      ),
      threads: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      auth_type: SnowflakeCredentialsAuthTypeEnumSchema,
      schema: v.pipe(v.string(), v.minCodePoints(1)),
      user: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      target_name: v.pipe(v.string(), v.minCodePoints(1)),
      role: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      database: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      warehouse: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      _refresh_token: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      password: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ writeOnly: true })),
      ),
      private_key: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ writeOnly: true })),
      ),
      private_key_passphrase: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ writeOnly: true })),
      ),
      adapter_version: v.optional(
        v.pipe(
          AdapterVersionEnumSchema,
          v.description(
            'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
          ),
        ),
      ),
    }),
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      type: ConnectionTypeEnumSchema,
      state: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
        v.metadata({ examples: [1] }),
      ),
      threads: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      schema: v.pipe(v.string(), v.minCodePoints(1)),
      target_name: v.pipe(v.string(), v.minCodePoints(1)),
      _refresh_token: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      adapter_version: v.optional(
        v.pipe(
          AdapterVersionEnumSchema,
          v.description(
            'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
          ),
        ),
      ),
    }),
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      type: ConnectionTypeEnumSchema,
      state: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
        v.metadata({ examples: [1] }),
      ),
      threads: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      adapter_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      credential_details: v.optional(
        v.pipe(EncryptedJSONValueRequestSchema, v.metadata({ writeOnly: true })),
      ),
      target_name: v.pipe(v.string(), v.minCodePoints(1)),
      adapter_version: v.optional(
        v.pipe(
          AdapterVersionEnumSchema,
          v.description(
            'The version of the adapter used to create this connection. Can use instead of adapter_id. Please note that Clickhouse is in private beta; to request access, contact your account representative.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
          ),
        ),
      ),
    }),
  ]),
  json: CredentialsRequestRequestSchema,
  response: CredentialsResponseEnvelopedSchema,
})

export const deleteApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndexHandler = defineHandler(
  {
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  },
)

export const patchApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    project_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.variant('type', [
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      type: ConnectionTypeEnumSchema,
      state: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
        v.metadata({ examples: [1] }),
      ),
      threads: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      username: v.pipe(v.string(), v.minCodePoints(1)),
      default_schema: v.pipe(v.string(), v.minCodePoints(1)),
      target_name: v.pipe(v.string(), v.minCodePoints(1)),
      password: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ writeOnly: true })),
      ),
      adapter_version: v.optional(
        v.pipe(
          AdapterVersionEnumSchema,
          v.description(
            'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
          ),
        ),
      ),
    }),
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      type: ConnectionTypeEnumSchema,
      state: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
        v.metadata({ examples: [1] }),
      ),
      threads: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      auth_type: RedshiftCredentialsAuthTypeEnumSchema,
      username: v.optional(v.pipe(v.string(), v.minCodePoints(1)), ''),
      default_schema: v.pipe(v.string(), v.minCodePoints(1)),
      target_name: v.pipe(v.string(), v.minCodePoints(1)),
      password: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ writeOnly: true })),
      ),
      adapter_version: v.optional(
        v.pipe(
          AdapterVersionEnumSchema,
          v.description(
            'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
          ),
        ),
      ),
    }),
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      type: ConnectionTypeEnumSchema,
      state: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
        v.metadata({ examples: [1] }),
      ),
      threads: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      auth_type: SnowflakeCredentialsAuthTypeEnumSchema,
      schema: v.pipe(v.string(), v.minCodePoints(1)),
      user: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      target_name: v.pipe(v.string(), v.minCodePoints(1)),
      role: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      database: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      warehouse: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      _refresh_token: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      password: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ writeOnly: true })),
      ),
      private_key: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ writeOnly: true })),
      ),
      private_key_passphrase: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ writeOnly: true })),
      ),
      adapter_version: v.optional(
        v.pipe(
          AdapterVersionEnumSchema,
          v.description(
            'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
          ),
        ),
      ),
    }),
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      type: ConnectionTypeEnumSchema,
      state: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
        v.metadata({ examples: [1] }),
      ),
      threads: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      schema: v.pipe(v.string(), v.minCodePoints(1)),
      target_name: v.pipe(v.string(), v.minCodePoints(1)),
      _refresh_token: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      adapter_version: v.optional(
        v.pipe(
          AdapterVersionEnumSchema,
          v.description(
            'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
          ),
        ),
      ),
    }),
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      type: ConnectionTypeEnumSchema,
      state: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
        v.metadata({ examples: [1] }),
      ),
      threads: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      adapter_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      credential_details: v.optional(
        v.pipe(EncryptedJSONValueRequestSchema, v.metadata({ writeOnly: true })),
      ),
      target_name: v.pipe(v.string(), v.minCodePoints(1)),
      adapter_version: v.optional(
        v.pipe(
          AdapterVersionEnumSchema,
          v.description(
            'The version of the adapter used to create this connection. Can use instead of adapter_id. Please note that Clickhouse is in private beta; to request access, contact your account representative.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
          ),
        ),
      ),
    }),
  ]),
  json: CredentialsRequestRequestSchema,
  response: CredentialsResponseEnvelopedSchema,
})

export const postApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesIndexHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
    form: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      type: CustomEnvironmentVariableTypeEnumSchema,
      user_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      environment_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      job_definition_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      raw_value: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ writeOnly: true })),
      ),
      display_value: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      state: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '1',
        ),
        v.description(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
        v.metadata({ examples: [1], default: 1 }),
      ),
    }),
    json: CustomEnvironmentVariableRequestSchema,
    response: CustomEnvironmentVariableEnvelopedSchema,
  })

export const postApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesIdIndexHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
    form: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      type: CustomEnvironmentVariableTypeEnumSchema,
      user_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      environment_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      job_definition_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      raw_value: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ writeOnly: true })),
      ),
      display_value: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      state: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '1',
        ),
        v.description(
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        ),
        v.metadata({ examples: [1], default: 1 }),
      ),
    }),
    json: CustomEnvironmentVariableRequestSchema,
    response: CustomEnvironmentVariableEnvelopedSchema,
  })

export const deleteApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesIdIndexHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  })

export const putApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesBulkIndexHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
    form: UpdateEnvironmentVariablesBulkBodyRequestSchema,
    json: UpdateEnvironmentVariablesBulkBodyRequestSchema,
    response: BulkPutSuccessResponseEnvelopedSchema,
  })

export const postApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesBulkIndexHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
    form: v.pipe(
      v.strictObject({
        env_var: v.union([
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(CreateEnvironmentVariableValuesBodySchema),
          ),
          CreateEnvironmentVariableValuesBodySchema,
        ]),
      }),
      v.description('One variable, or a list of variables, to create.'),
    ),
    json: CreateEnvironmentVariablesBulkBodyRequestSchema,
    response: CustomEnvironmentVariableBulkResponseListEnvelopedSchema,
  })

export const deleteApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesBulkIndexHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  })

export const getApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesEnvironmentIndexHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
    query: v.partial(v.object({ include_related: v.string() })),
    response: EnvVarEnvironmentResponseSchema,
  })

export const getApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesJobIndexHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
    query: v.object({
      include_related: v.optional(v.string()),
      job_definition_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
    response: EnvVarJobResponseSchema,
  })

export const getApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesUserIndexHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
    query: v.object({
      include_related: v.optional(v.string()),
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
    response: EnvVarUserResponseSchema,
  })

export const getApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    project_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    credentials_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    dbt_version: v.optional(v.string()),
    dbt_version__in: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    deployment_type: v.optional(v.picklist(['production', 'staging'])),
    deployment_type__in: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['production', 'staging'])),
      ),
    ),
    id__gt: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    include_related: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    name: v.optional(v.string()),
    name__icontains: v.optional(v.string()),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    order_by: v.optional(v.string(), 'id'),
    pk: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    pk__in: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      ),
    ),
    project_id__in: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      ),
    ),
    state: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.picklist(['active', 'deleted', 'all']),
      ]),
      'active',
    ),
    type: v.optional(v.string()),
  }),
  response: EnvironmentV3ListEnvelopedSchema,
})

export const postApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    project_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.object({
    account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The account the environment is associated with'),
    ),
    project_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The project the environment is associated with'),
    ),
    credentials_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The id of the associated credentials. Null for development environments. Must be included when updating a deployment environment or the value will be reset to null.',
        ),
      ),
    ),
    connection_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The id of the associated connection. Must be included when updating an environment or the value will be reset to null.',
        ),
      ),
    ),
    extended_attributes_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The name of the environment'),
    ),
    dbt_version: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The default dbt Version to use for this environment'),
    ),
    type: Type76eEnumSchema,
    use_custom_branch: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    custom_branch: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    supports_docs: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    deployment_type: v.optional(DeploymentTypeEnumSchema),
    enable_model_query_history: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    enable_dbt_state: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    enable_dbt_state_model_lock: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    state: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.description(
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      ),
      v.metadata({ examples: [1] }),
    ),
    primary_profile_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The id of the primary profile for this environment'),
      ),
    ),
  }),
  json: EnvironmentV3RequestSchema,
  response: EnvironmentV3EnvelopedSchema,
})

export const getApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIdIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    project_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ include_related: v.string() })),
  response: EnvironmentV3EnvelopedSchema,
})

export const postApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIdIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    project_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.object({
    account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The account the environment is associated with'),
    ),
    project_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The project the environment is associated with'),
    ),
    credentials_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The id of the associated credentials. Null for development environments. Must be included when updating a deployment environment or the value will be reset to null.',
        ),
      ),
    ),
    connection_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The id of the associated connection. Must be included when updating an environment or the value will be reset to null.',
        ),
      ),
    ),
    extended_attributes_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The name of the environment'),
    ),
    dbt_version: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The default dbt Version to use for this environment'),
    ),
    type: Type76eEnumSchema,
    use_custom_branch: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    custom_branch: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    supports_docs: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    deployment_type: v.optional(DeploymentTypeEnumSchema),
    enable_model_query_history: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    enable_dbt_state: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    enable_dbt_state_model_lock: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    state: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.description(
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      ),
      v.metadata({ examples: [1] }),
    ),
    primary_profile_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The id of the primary profile for this environment'),
      ),
    ),
  }),
  json: EnvironmentV3RequestSchema,
  response: EnvironmentV3EnvelopedSchema,
})

export const deleteApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIdIndexHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  })

export const postApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIndexHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
    form: ExtendedAttributesCreateBodyRequestSchema,
    json: ExtendedAttributesCreateBodyRequestSchema,
    response: ExtendedAttributesResponseSchema,
  })

export const getApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIdIndexHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
    query: v.partial(v.object({ include_related: v.string() })),
    response: ExtendedAttributesResponseSchema,
  })

export const deleteApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIdIndexHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  })

export const patchApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIdIndexHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
    form: v.pipe(
      v.object({
        extended_attributes: v.pipe(
          v.object({}),
          v.description(
            'The key-value pairs to be stored as extended attributes. dbt guarantees to support extended attributes up to 4096 bytes in serialized JSON form.',
          ),
        ),
        state: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
      v.description(
        'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
      ),
    ),
    json: ExtendedAttributesUpdateBodyRequestSchema,
    response: ExtendedAttributesResponseSchema,
  })

export const getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIndexHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
    query: v.partial(v.object({ include_related: v.string() })),
    response: ListLineageIntegrationResponseSchema,
  })

export const postApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIndexHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
    form: v.pipe(
      v.strictObject({
        name: v.pipe(LineageIntegrationTypeSchema, v.description('The name of the integration')),
        account_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The account the integration is associated with'),
        ),
        project_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The project the integration is associated with'),
          ),
        ),
        config: v.optional(
          v.pipe(
            LineageIntegrationConfigSchemaSchema,
            v.description('The integration configuration for this type of integration'),
          ),
        ),
      }),
      v.description(
        'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
      ),
    ),
    json: PostLineageIntegrationRequestSchema,
    response: DetailLineageIntegrationResponseSchema,
  })

export const getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdIndexHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
    query: v.partial(v.object({ include_related: v.string() })),
    response: DetailLineageIntegrationResponseSchema,
  })

export const deleteApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdIndexHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  })

export const patchApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdIndexHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
    form: v.pipe(
      v.partial(
        v.strictObject({
          name: v.pipe(LineageIntegrationTypeSchema, v.description('The name of the integration')),
          account_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The account the integration is associated with'),
          ),
          project_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The project the integration is associated with'),
          ),
          config: v.pipe(
            OptionalLineageIntegrationConfigSchemaSchema,
            v.description('The integration configuration for this type of integration'),
          ),
        }),
      ),
      v.description(
        'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
      ),
    ),
    json: PatchLineageIntegrationRequestSchema,
    response: DetailLineageIntegrationResponseSchema,
  })

export const getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdCollectionsIndexHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
    query: v.partial(v.object({ collection_id: v.string(), include_related: v.string() })),
    response: ListLineageIntegrationCollectionResponseSchema,
  })

export const getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdCollectionsCollectionIdIndexHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      collection_id: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
    query: v.partial(v.object({ include_related: v.string() })),
    response: ListLineageIntegrationCollectionResponseSchema,
  })

export const postApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdSelectionsHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
    form: v.pipe(
      v.partial(
        v.strictObject({
          to_add: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.object({
                  identifier: v.string(),
                  name: v.string(),
                  type: WatchSelectionTypeSchema,
                  watching: v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                  ),
                }),
              ),
            ),
            v.description('Collections to start watching'),
          ),
          to_remove: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description('Identifiers of collections to stop watching'),
          ),
        }),
      ),
      v.description(
        'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
      ),
    ),
    json: PostLineageIntegrationWatchSelectionRequestSchema,
    response: GetLineageIntegrationWatchSelectionResponseSchema,
  })

export const postApiV3AccountsAccountIdProjectsProjectIdManagedRepositoriesIndexHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
    form: CreateManagedRepositoryRequestRequestSchema,
    json: CreateManagedRepositoryRequestRequestSchema,
    response: RepositoryV3EnvelopedSchema,
  })

export const getApiV3AccountsAccountIdProjectsProjectIdManagedRepositoriesRepositoryIdDownloadIndexHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      repository_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
    query: v.partial(v.object({ include_related: v.string() })),
  })

export const getApiV3AccountsAccountIdProjectsProjectIdProfilesIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    project_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      connection_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.string(),
      key: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      profile_ids: v.any(),
    }),
  ),
  response: ProfileListResponseSchema,
})

export const postApiV3AccountsAccountIdProjectsProjectIdProfilesIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    project_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  form: v.pipe(
    v.strictObject({
      key: v.pipe(
        v.string(),
        v.description(
          'Unique name for the profile. The profile key must be unique per project and can only contain letters, numbers, dashes, and underscores. It must begin with a letter and end with a letter or number. It cannot contain consecutive dashes or underscores.',
        ),
      ),
      connection_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ID of the connection'),
      ),
      credentials_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ID of the credentials'),
      ),
      extended_attributes_id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The ID of the extended attributes'),
        ),
      ),
      account_id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Read-only, ignored.'),
        ),
      ),
      project_id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Read-only, ignored.'),
        ),
      ),
    }),
    v.description('A profile: a connection, credentials and optional extended attributes.'),
  ),
  json: CreateProfileBodyRequestSchema,
  response: ProfileDetailResponseSchema,
})

export const getApiV3AccountsAccountIdProjectsProjectIdProfilesIdIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    project_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ include_related: v.string() })),
  response: ProfileDetailResponseSchema,
})

export const deleteApiV3AccountsAccountIdProjectsProjectIdProfilesIdIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    project_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const patchApiV3AccountsAccountIdProjectsProjectIdProfilesIdIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    project_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.pipe(
    v.partial(
      v.strictObject({
        key: v.pipe(
          v.string(),
          v.description(
            'Unique name for the profile. The profile key must be unique per project and can only contain letters, numbers, dashes, and underscores. It must begin with a letter and end with a letter or number. It cannot contain consecutive dashes or underscores.',
          ),
        ),
        connection_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            "The ID of the connection. Null is only accepted for a profile that has no connection; a profile's connection cannot be removed once set.",
          ),
        ),
        credentials_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'The ID of the credentials. Null is only accepted for a profile that has no credentials; credentials cannot be removed once set.',
          ),
        ),
        extended_attributes_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The ID of the extended attributes. Set to null to unset.'),
        ),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Read-only, ignored.'),
        ),
        account_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Read-only, ignored.'),
        ),
        project_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Read-only, ignored.'),
        ),
      }),
    ),
    v.description('New values for a profile.'),
  ),
  json: UpdateProfileBodyRequestSchema,
  response: ProfileDetailResponseSchema,
})

export const getApiV3AccountsAccountIdProjectsProjectIdRepositoriesIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    project_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    include_related: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    order_by: v.optional(v.string(), 'id'),
    pk: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    project_id__in: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      ),
    ),
    remote_url: v.optional(v.string()),
    state: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.picklist(['active', 'deleted', 'all']),
      ]),
      'active',
    ),
  }),
  response: RepositoryV3ListEnvelopedSchema,
})

export const postApiV3AccountsAccountIdProjectsProjectIdRepositoriesIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    project_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.object({
    account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The account the repo is associated with'),
    ),
    project_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The project the repo is associated with'),
      ),
    ),
    full_name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          "(Deprecated) The name of the repo. The returned value is computed from the remote URL, for example 'your_org/your_repo_name' for 'git://github.com/your_org/your_repo_name.git'.",
        ),
      ),
    ),
    remote_backend: v.optional(
      v.pipe(
        RemoteBackendEnumSchema,
        v.description(
          'The associated git provider⚠️ If not set to the correct values, CI jobs may not trigger and the branch link from the dbt Cloud IDE may not work.\n\n* `ado` - ado\n* `github` - github\n* `managed` - managed\n* `gitlab` - gitlab\n* `manual_config` - manual_config',
        ),
      ),
    ),
    git_clone_strategy: v.optional(
      v.pipe(
        GitCloneStrategyEnumSchema,
        v.description(
          'The strategy to use when cloning the repo\n\n* `azure_active_directory_app` - azure_active_directory_app\n* `deploy_key` - deploy_key\n* `deploy_token` - deploy_token\n* `github_app` - github_app\n* `git_token` - git_token',
        ),
      ),
    ),
    deploy_key_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    repository_credentials_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    github_installation_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    github_webhook_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    state: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.description(
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      ),
      v.metadata({ examples: [1] }),
    ),
    private_link_endpoint_id: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    git_provider_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  }),
  json: RepositoryV3RequestSchema,
  response: RepositoryV3EnvelopedSchema,
})

export const getApiV3AccountsAccountIdProjectsProjectIdRepositoriesIdIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    project_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ include_related: v.string() })),
  response: RepositoryV3EnvelopedSchema,
})

export const postApiV3AccountsAccountIdProjectsProjectIdRepositoriesIdIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    project_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.object({
    account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The account the repo is associated with'),
    ),
    project_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The project the repo is associated with'),
      ),
    ),
    full_name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          "(Deprecated) The name of the repo. The returned value is computed from the remote URL, for example 'your_org/your_repo_name' for 'git://github.com/your_org/your_repo_name.git'.",
        ),
      ),
    ),
    remote_backend: v.optional(
      v.pipe(
        RemoteBackendEnumSchema,
        v.description(
          'The associated git provider⚠️ If not set to the correct values, CI jobs may not trigger and the branch link from the dbt Cloud IDE may not work.\n\n* `ado` - ado\n* `github` - github\n* `managed` - managed\n* `gitlab` - gitlab\n* `manual_config` - manual_config',
        ),
      ),
    ),
    git_clone_strategy: v.optional(
      v.pipe(
        GitCloneStrategyEnumSchema,
        v.description(
          'The strategy to use when cloning the repo\n\n* `azure_active_directory_app` - azure_active_directory_app\n* `deploy_key` - deploy_key\n* `deploy_token` - deploy_token\n* `github_app` - github_app\n* `git_token` - git_token',
        ),
      ),
    ),
    deploy_key_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    repository_credentials_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    github_installation_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    github_webhook_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    state: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.description(
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      ),
      v.metadata({ examples: [1] }),
    ),
    private_link_endpoint_id: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    git_provider_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  }),
  json: RepositoryV3RequestSchema,
  response: RepositoryV3EnvelopedSchema,
})

export const deleteApiV3AccountsAccountIdProjectsProjectIdRepositoriesIdIndexHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  })

export const getApiV3AccountsAccountIdScimConfigIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ include_related: v.string() })),
  response: DetailSCIMConfigResponseSchema,
})

export const postApiV3AccountsAccountIdScimConfigIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.pipe(
    v.strictObject({
      enabled: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      manual_updates_allowed: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      scim_controlled_license_type: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
    v.description(
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
    ),
  ),
  json: CreateSCIMConfigurationRequestRequestSchema,
  response: DetailSCIMConfigResponseSchema,
})

export const getApiV3AccountsAccountIdScimConfigTokensIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ include_related: v.string() })),
  response: ListSCIMTokenResponseSchema,
})

export const postApiV3AccountsAccountIdScimConfigTokensIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: CreateSCIMTokenRequestRequestSchema,
  json: CreateSCIMTokenRequestRequestSchema,
  response: DetailCreateSCIMTokenResponseSchema,
})

export const getApiV3AccountsAccountIdScimConfigTokensIdIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ include_related: v.string() })),
  response: DetailSCIMTokenResponseSchema,
})

export const deleteApiV3AccountsAccountIdScimConfigTokensIdIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const getApiV3AccountsAccountIdScimV2GroupsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ include_related: v.string() })),
  response: ListGroupSCIMResponseSchema,
})

export const postApiV3AccountsAccountIdScimV2GroupsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: CreateOrReplaceGroupSCIMRequestRequestSchema,
  response: DetailGroupSCIMResponseSchema,
})

export const getApiV3AccountsAccountIdScimV2GroupsGroupIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    group_id: v.string(),
  }),
  query: v.partial(v.object({ include_related: v.string() })),
  response: DetailGroupSCIMResponseSchema,
})

export const putApiV3AccountsAccountIdScimV2GroupsGroupIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    group_id: v.string(),
  }),
  json: CreateOrReplaceGroupSCIMRequestRequestSchema,
  response: DetailGroupSCIMResponseSchema,
})

export const deleteApiV3AccountsAccountIdScimV2GroupsGroupIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    group_id: v.string(),
  }),
})

export const patchApiV3AccountsAccountIdScimV2GroupsGroupIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    group_id: v.string(),
  }),
  json: PatchGroupSCIMRequestRequestSchema,
  response: DetailGroupSCIMResponseSchema,
})

export const getApiV3AccountsAccountIdScimV2ResourceTypesHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ include_related: v.string() })),
  response: DetailSCIMListResponseSchema,
})

export const getApiV3AccountsAccountIdScimV2ResourceTypesResourceTypeHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    resource_type: v.string(),
  }),
  query: v.partial(v.object({ include_related: v.string() })),
  response: DetailSCIMResourceTypeResponseSchema,
})

export const getApiV3AccountsAccountIdScimV2SchemasHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ include_related: v.string() })),
  response: DetailSCIMListResponseSchema,
})

export const getApiV3AccountsAccountIdScimV2SchemasSchemaUriHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    schema_uri: v.string(),
  }),
  query: v.partial(v.object({ include_related: v.string() })),
  response: DetailSCIMResourceTypeResponseSchema,
})

export const getApiV3AccountsAccountIdScimV2ServiceProviderConfigHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ include_related: v.string() })),
})

export const getApiV3AccountsAccountIdScimV2UsersHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ include_related: v.string() })),
  response: ListUserSCIMResponseSchema,
})

export const postApiV3AccountsAccountIdScimV2UsersHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: CreateUserSCIMRequestRequestSchema,
  response: DetailUserSCIMResponseSchema,
})

export const getApiV3AccountsAccountIdScimV2UsersUserIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    user_id: v.string(),
  }),
  query: v.partial(v.object({ include_related: v.string() })),
  response: DetailUserSCIMResponseSchema,
})

export const putApiV3AccountsAccountIdScimV2UsersUserIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    user_id: v.string(),
  }),
  json: ReplaceUserSCIMRequestRequestSchema,
  response: DetailUserSCIMResponseSchema,
})

export const deleteApiV3AccountsAccountIdScimV2UsersUserIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    user_id: v.string(),
  }),
})

export const patchApiV3AccountsAccountIdScimV2UsersUserIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    user_id: v.string(),
  }),
  json: UpdateUserSCIMRequestRequestSchema,
  response: DetailUserSCIMResponseSchema,
})

export const getApiV3AccountsAccountIdSemanticLayerCredentialsIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.object({
    include_related: v.optional(v.string()),
    order_by: v.optional(v.string(), 'id'),
    pk: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    project_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    state: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.picklist(['active', 'deleted', 'all']),
      ]),
      'active',
    ),
  }),
  response: SemanticLayerCredentialsListEnvelopedSchema,
})

export const getApiV3AccountsAccountIdServiceTokensIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      include_related: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: ListServiceTokenResponseSchema,
})

export const postApiV3AccountsAccountIdServiceTokensIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  form: v.pipe(
    v.object({
      name: v.pipe(v.string(), v.description('The name of the service token')),
      permission_grants: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.object({
                permission_set: PredefinedPermissionSetSchema,
                project_id: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?\d+$/),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description(
                      'The project to which the permissions are scoped. If none, then the permissions apply to all projects.',
                    ),
                  ),
                ),
                writable_environment_categories: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.string()),
                    ),
                    v.description(
                      'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
                    ),
                  ),
                ),
              }),
            ),
          ),
          v.description('Permissions to assign to the service token'),
        ),
      ),
      expires_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'When the token stops authenticating. Omit for no expiry. Must be in the future, no more than 365 days out, with a timezone offset.',
          ),
        ),
      ),
      service_principal_id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Issues the token on this service principal, which holds its permissions. Takes no permission grants.',
          ),
        ),
      ),
      metadata_only: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v.description('Deprecated. Use the metadata_only permission set instead.'),
      ),
      webhooks_only: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
    v.description(
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
    ),
  ),
  json: CreateServiceTokenRequestRequestSchema,
  response: DetailCreateServiceTokenResponseSchema,
})

export const getApiV3AccountsAccountIdServiceTokensIdIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ include_related: v.string() })),
  response: DetailServiceTokenResponseSchema,
})

export const putApiV3AccountsAccountIdServiceTokensIdIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: UpdateServiceTokenRequestRequestSchema,
  json: UpdateServiceTokenRequestRequestSchema,
  response: DetailServiceTokenResponseSchema,
})

export const deleteApiV3AccountsAccountIdServiceTokensIdIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const getApiV3AccountsAccountIdServiceTokensServiceTokenIdPermissionsIndexHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      service_token_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
    query: v.partial(v.object({ include_related: v.string() })),
    response: ServiceTokenPermissionListEnvelopedSchema,
  })

export const getApiV3AccountsAccountIdUsersIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      group_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      include_related: v.string(),
      license_type: v.picklist(['analyst', 'developer', 'it', 'read_only']),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      omit_permissions: v.picklist(['0', '1']),
      order_by: v.picklist([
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
      ]),
      pk: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      pk__in: v.string(),
      search: v.string(),
    }),
  ),
  response: UserListEnvelopedSchema,
})

export const getApiV3AccountsAccountIdUsersIdIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ include_related: v.string() })),
  response: DetailAccountUserResponseSchema,
})

export const getApiV3AccountsAccountIdUsersUserIdAccountApikeysIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ include_related: v.string() })),
  response: ServiceTokenListEnvelopedSchema,
})

export const postApiV3AccountsAccountIdUsersUserIdAccountApikeysIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.pipe(
    v.object({
      name: v.pipe(v.string(), v.minCodePoints(1)),
      type: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2)]),
        ),
      ),
      expires_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'When the token stops authenticating, ISO 8601 with a timezone offset. Omit for no expiry.',
          ),
        ),
      ),
    }),
    v.description('Request body for creating an account-scoped personal access token.'),
  ),
  json: CreateAccountScopedPATBodyRequestSchema,
  response: DetailCreateAccountScopedPATResponseSchema,
})

export const getApiV3AccountsAccountIdUsersUserIdAccountApikeysIdIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ include_related: v.string() })),
  response: AccountScopedPATResponseEnvelopedSchema,
})

export const postApiV3AccountsAccountIdUsersUserIdAccountApikeysIdIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: AccountScopedPATRotateRequestRequestSchema,
  json: AccountScopedPATRotateRequestRequestSchema,
  response: DetailCreateAccountScopedPATResponseSchema,
})

export const deleteApiV3AccountsAccountIdUsersUserIdAccountApikeysIdIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const getApiV3AccountsAccountIdWebhooksEventEventIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    event_id: v.string(),
  }),
  query: v.partial(v.object({ include_related: v.string() })),
  response: EventResponseEnvelopeSchema,
})

export const getApiV3AccountsAccountIdWebhooksEventEventIdReceiptsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    event_id: v.string(),
  }),
  query: v.partial(v.object({ include_related: v.string() })),
  response: ListWebhooksReceiptsResponseEnvelopeSchema,
})

export const getApiV3AccountsAccountIdWebhooksReceiptReceiptIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    receipt_id: v.string(),
  }),
  query: v.partial(v.object({ include_related: v.string() })),
  response: GetWebhooksReceiptResponseEnvelopeSchema,
})

export const getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    subscription_id: v.string(),
  }),
  query: v.partial(v.object({ include_related: v.string() })),
  response: SubscriptionResponseEnvelopeSchema,
})

export const putApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    subscription_id: v.string(),
  }),
  form: v.object({
    id: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Webhook name')),
    description: v.optional(
      v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Webhook description')),
    ),
    event_types: v.pipe(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.any()),
      ),
      v.description('Event types that trigger this webhook. Must not be empty.'),
    ),
    job_ids: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        ),
        v.description('Job IDs that trigger this webhook. Leave empty to trigger for all jobs.'),
      ),
    ),
    client_url: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Endpoint where events are sent'),
    ),
    active: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      v.description('Whether or not this Webhook is currently active'),
    ),
    http_status_code: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          'The latest HTTP status code received from the client URL. 0 indicates that the webhook has not been dispatched.',
        ),
      ),
    ),
    dispatched_at: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Timestamp of when the webhook was last dispatched.'),
      ),
    ),
    deactivate_reason: v.optional(
      v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Reason for deactivation')),
    ),
    account_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    account_identifier: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  }),
  json: SubscriptionRequestSchema,
  response: UpdateSubscriptionResponseEnvelopeSchema,
})

export const deleteApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    subscription_id: v.string(),
  }),
  response: DeleteSubscriptionResponseEnvelopeSchema,
})

export const getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdEventEventIdReceiptHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      event_id: v.string(),
      subscription_id: v.string(),
    }),
    query: v.partial(v.object({ include_related: v.string() })),
    response: ListWebhooksReceiptsResponseEnvelopeSchema,
  })

export const getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdEventsHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      subscription_id: v.string(),
    }),
    query: v.partial(v.object({ include_related: v.string() })),
    response: PaginatedWebhooksEventsSchema,
  })

export const getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdTestHandler = defineHandler(
  {
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      subscription_id: v.string(),
    }),
    query: v.partial(v.object({ include_related: v.string() })),
    response: TestSubscriptionResponseEnvelopeSchema,
  },
)

export const getApiV3AccountsAccountIdWebhooksSubscriptionsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      include_related: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: PaginatedWebhooksSubscriptionsSchema,
})

export const postApiV3AccountsAccountIdWebhooksSubscriptionsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  form: v.object({
    id: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Webhook name')),
    description: v.optional(
      v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Webhook description')),
    ),
    event_types: v.pipe(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.any()),
      ),
      v.description('Event types that trigger this webhook. Must not be empty.'),
    ),
    job_ids: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        ),
        v.description('Job IDs that trigger this webhook. Leave empty to trigger for all jobs.'),
      ),
    ),
    client_url: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Endpoint where events are sent'),
    ),
    active: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      v.description('Whether or not this Webhook is currently active'),
    ),
    http_status_code: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          'The latest HTTP status code received from the client URL. 0 indicates that the webhook has not been dispatched.',
        ),
      ),
    ),
    dispatched_at: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Timestamp of when the webhook was last dispatched.'),
      ),
    ),
    deactivate_reason: v.optional(
      v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Reason for deactivation')),
    ),
    account_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    account_identifier: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  }),
  json: SubscriptionRequestSchema,
  response: CreateSubscriptionResponseEnvelopeSchema,
})

export const getApiV3AdapterSchemaIndexHandler = defineHandler({
  query: v.object({
    adapter_version: v.picklist([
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
    include_related: v.optional(v.string()),
  }),
  response: AdapterSchemaResponseEnvelopedSchema,
})

export const getApiV3UsersUserIdCredentialsIndexHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ include_related: v.string() })),
  response: UserCredentialsListEnvelopedSchema,
})

export const postApiV3UsersUserIdCredentialsIndexHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.object({
    account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The account the user credentials are associated with'),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The user the user credentials are associated with'),
    ),
    project_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The project the user credentials are associated with'),
    ),
    credentials_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The credentials the user is associated with'),
    ),
    state: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.description(
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  json: UserCredentialsRequestSchema,
  response: UserCredentialsEnvelopedSchema,
})

export const getApiV3UsersUserIdCredentialsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ include_related: v.string() })),
  response: UserCredentialsListEnvelopedSchema,
})

export const postApiV3UsersUserIdCredentialsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.object({
    account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The account the user credentials are associated with'),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The user the user credentials are associated with'),
    ),
    project_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The project the user credentials are associated with'),
    ),
    credentials_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The credentials the user is associated with'),
    ),
    state: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.description(
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  json: UserCredentialsRequestSchema,
  response: UserCredentialsEnvelopedSchema,
})

export const deleteApiV3UsersUserIdCredentialsIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})
