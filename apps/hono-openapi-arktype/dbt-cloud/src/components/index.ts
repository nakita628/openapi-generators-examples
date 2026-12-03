import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const DbtAdapterVersionSchema = type(
  "'apache_spark_v0' | 'databricks_spark_v0' | 'databricks_v0' | 'trino_v0' | 'snowflake_v0' | 'bigquery_v0' | 'bigquery_v1' | 'postgres_v0' | 'redshift_v0' | 'salesforce_v0' | 'synapse_v0' | 'fabric_v0' | 'athena_v0' | 'teradata_v0' | 'clickhouse_v0'",
)
  .describe('An enumeration.')
  .configure({ ref: 'DbtAdapterVersion' })

export type DbtAdapterVersion = typeof DbtAdapterVersionSchema.infer

export const SnowflakeConnectionSchema = type({
  account: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  database: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  warehouse: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'client_session_keep_alive?': 'boolean',
  'role?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'allow_sso?': 'boolean',
  'oauth_client_id?': 'string',
  'oauth_client_secret?': 'string',
}).configure({ ref: 'SnowflakeConnection' })

export type SnowflakeConnection = typeof SnowflakeConnectionSchema.infer

export const PostgresConnectionSchema = type({
  hostname: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
  dbname: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
  'port?': 'number.integer > 0 & number.integer <= 65535',
  'retries?': 'number.integer >= 0 & number.integer <= 10',
}).configure({ ref: 'PostgresConnection' })

export type PostgresConnection = typeof PostgresConnectionSchema.infer

export const RedshiftConnectionSchema = type({
  hostname: 'string',
  dbname: 'string',
  'port?': 'number.integer > 0 & number.integer <= 65535',
  'retries?': 'number.integer >= 0 & number.integer <= 10',
}).configure({ ref: 'RedshiftConnection' })

export type RedshiftConnection = typeof RedshiftConnectionSchema.infer

export const SchemasAdaptersBigqueryV0ConnectionSchemaPrioritySchema = type(
  "'interactive' | 'batch'",
)
  .describe('An enumeration.')
  .configure({ ref: 'schemas__adapters__bigquery__v0__connection_schema__Priority' })

export type SchemasAdaptersBigqueryV0ConnectionSchemaPriority =
  typeof SchemasAdaptersBigqueryV0ConnectionSchemaPrioritySchema.infer

export const BigqueryConnectionSchema = type({
  project_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  timeout_seconds: 'number.integer > 0 & number.integer <= 86400',
  private_key_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  private_key: 'string',
  client_email: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
  client_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  auth_uri: 'string',
  token_uri: 'string',
  auth_provider_x509_cert_url: 'string',
  client_x509_cert_url: 'string',
  'priority?': SchemasAdaptersBigqueryV0ConnectionSchemaPrioritySchema,
  'scopes?': 'string[]',
  'location?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'maximum_bytes_billed?': 'number.integer',
  'execution_project?': 'string',
  'impersonate_service_account?': 'string',
  'retries?': 'number.integer >= 0 & number.integer <= 60',
  'job_retry_deadline_seconds?': 'number.integer',
  'job_creation_timeout_seconds?': 'number.integer',
  'application_id?': 'string',
  'application_secret?': 'string',
  'gcs_bucket?': 'string',
  'dataproc_region?': 'string',
  'dataproc_cluster_name?': 'string',
  'api_endpoint?': 'string',
}).configure({ ref: 'BigqueryConnection' })

export type BigqueryConnection = typeof BigqueryConnectionSchema.infer

export const DeploymentEnvironmentAuthTypeSchema = type(
  "'service-account-json' | 'external-oauth-wif'",
)
  .describe('An enumeration.')
  .configure({ ref: 'DeploymentEnvironmentAuthType' })

export type DeploymentEnvironmentAuthType = typeof DeploymentEnvironmentAuthTypeSchema.infer

export const SchemasAdaptersBigqueryV1ConnectionSchemaPrioritySchema = type(
  "'interactive' | 'batch'",
)
  .describe('An enumeration.')
  .configure({ ref: 'schemas__adapters__bigquery__v1__connection_schema__Priority' })

export type SchemasAdaptersBigqueryV1ConnectionSchemaPriority =
  typeof SchemasAdaptersBigqueryV1ConnectionSchemaPrioritySchema.infer

export const BigqueryConnectionV1Schema = type({
  'deployment_env_auth_type?': DeploymentEnvironmentAuthTypeSchema,
  project_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'private_key_id?': type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  'private_key?': 'string',
  'client_email?': type('string').narrow(
    (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
  ),
  'client_id?': type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  'auth_uri?': 'string',
  'token_uri?': 'string',
  'auth_provider_x509_cert_url?': 'string',
  'client_x509_cert_url?': 'string',
  'job_execution_timeout_seconds?': 'number.integer > 0 & number.integer <= 86400',
  'priority?': SchemasAdaptersBigqueryV1ConnectionSchemaPrioritySchema,
  'scopes?': 'string[]',
  'location?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'maximum_bytes_billed?': 'number.integer',
  'execution_project?': 'string',
  'impersonate_service_account?': 'string',
  'retries?': 'number.integer >= 0 & number.integer <= 60',
  'job_retry_deadline_seconds?': 'number.integer',
  'job_creation_timeout_seconds?': 'number.integer',
  'application_id?': 'string',
  'application_secret?': 'string',
  'gcs_bucket?': 'string',
  'dataproc_region?': 'string',
  'dataproc_cluster_name?': 'string',
  'api_endpoint?': 'string',
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Deprecated, use credentials.adapter_version'),
}).configure({ ref: 'BigqueryConnectionV1' })

export type BigqueryConnectionV1 = typeof BigqueryConnectionV1Schema.infer

export const ClickHouseConnectionSchema = type({
  host: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
  'port?': 'number.integer > 0 & number.integer <= 65535',
  'database?': type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Deprecated, use credentials.adapter_version'),
}).configure({ ref: 'ClickHouseConnection' })

export type ClickHouseConnection = typeof ClickHouseConnectionSchema.infer

export const DatabricksConnectionSchema = type({
  host: type('string').and(/.*databricks.*/),
  http_path: type('string').and(/^(\/sql\/|sql\/)/),
  'catalog?': 'string',
  'client_id?': 'string',
  'client_secret?': 'string',
  'scopes?': 'string[]',
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Deprecated, use connection_details.adapter_version'),
}).configure({ ref: 'DatabricksConnection' })

export type DatabricksConnection = typeof DatabricksConnectionSchema.infer

export const MethodSchema = type("'odbc'").describe('An enumeration.').configure({ ref: 'Method' })

export type Method = typeof MethodSchema.infer

export const DatabricksSparkConnectionSchema = type({
  host: 'string',
  'method?': MethodSchema,
  'port?': 'number.integer >= 1 & number.integer <= 65535',
  'cluster?': 'string',
  'endpoint?': 'string',
  'driver?': 'string',
  'organization?': 'string',
  'user?': 'string',
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Deprecated, use connection_details.adapter_version'),
}).configure({ ref: 'DatabricksSparkConnection' })

export type DatabricksSparkConnection = typeof DatabricksSparkConnectionSchema.infer

export const TrinoConnectionSchema = type({
  host: 'string',
  'method?': 'string',
  'port?': 'number.integer > 0 & number.integer <= 65535',
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Deprecated, use connection_details.adapter_version'),
}).configure({ ref: 'TrinoConnection' })

export type TrinoConnection = typeof TrinoConnectionSchema.infer

export const FabricConnectionSchema = type({
  server: 'string',
  database: 'string',
  'driver?': 'string',
  'port?': 'number.integer >= 1 & number.integer <= 65535',
  'retries?': 'number.integer',
  'login_timeout?': 'number.integer',
  'query_timeout?': 'number.integer',
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Deprecated, use connection_details.adapter_version'),
}).configure({ ref: 'FabricConnection' })

export type FabricConnection = typeof FabricConnectionSchema.infer

export const SynapseConnectionSchema = type({
  host: 'string',
  database: 'string',
  'driver?': 'string',
  'port?': 'number.integer > 0 & number.integer <= 65535',
  'retries?': 'number.integer',
  'login_timeout?': 'number.integer',
  'query_timeout?': 'number.integer',
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Deprecated, use connection_details.adapter_version'),
}).configure({ ref: 'SynapseConnection' })

export type SynapseConnection = typeof SynapseConnectionSchema.infer

export const ConnectionMethodSchema = type("'http' | 'thrift'")
  .describe('An enumeration.')
  .configure({ ref: 'ConnectionMethod' })

export type ConnectionMethod = typeof ConnectionMethodSchema.infer

export const ApacheSparkConnectionSchema = type({
  host: 'string',
  cluster: 'string',
  'method?': ConnectionMethodSchema,
  'connect_timeout?': 'number.integer',
  'connect_retries?': 'number.integer',
  'organization?': 'string',
  'user?': 'string',
  'auth?': 'string',
  'kerberos_service_name?': 'string',
  'port?': 'number.integer >= 1 & number.integer <= 65535',
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Deprecated, use connection_details.adapter_version'),
}).configure({ ref: 'ApacheSparkConnection' })

export type ApacheSparkConnection = typeof ApacheSparkConnectionSchema.infer

export const AthenaConnectionSchema = type({
  region_name: 'string',
  database: 'string',
  'work_group?': 'string',
  'spark_work_group?': 'string',
  s3_staging_dir: 'string',
  's3_data_dir?': 'string',
  's3_data_naming?': 'string',
  's3_tmp_table_dir?': 'string',
  'poll_interval?': 'number.integer',
  'num_retries?': 'number.integer',
  'num_boto3_retries?': 'number.integer',
  'num_iceberg_retries?': 'number.integer',
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Deprecated, use connection_details.adapter_version'),
}).configure({ ref: 'AthenaConnection' })

export type AthenaConnection = typeof AthenaConnectionSchema.infer

export const SchemasAdaptersSalesforceConnectionSchemaAuthTypeSchema = type("'jwt_bearer'")
  .describe('An enumeration.')
  .configure({ ref: 'schemas__adapters__salesforce__connection_schema__AuthType' })

export type SchemasAdaptersSalesforceConnectionSchemaAuthType =
  typeof SchemasAdaptersSalesforceConnectionSchemaAuthTypeSchema.infer

export const SalesforceConnectionSchema = type({
  login_url: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'database?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'data_transform_run_timeout?': 'number.integer',
  'auth_type?': SchemasAdaptersSalesforceConnectionSchemaAuthTypeSchema,
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Deprecated, use connection_details.adapter_version'),
}).configure({ ref: 'SalesforceConnection' })

export type SalesforceConnection = typeof SalesforceConnectionSchema.infer

export const TeradataConnectionSchema = type({
  'port?': 'string',
  'tmode?': "'ANSI'",
  host: 'string',
  'retries?': 'number.integer',
  'request_timeout?': 'number.integer',
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Deprecated, use connection_details.adapter_version'),
}).configure({ ref: 'TeradataConnection' })

export type TeradataConnection = typeof TeradataConnectionSchema.infer

export const AccountConnectionCreateBodyRequestSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the connection is associated with'),
  name: type('string').describe('The name of the connection'),
  adapter_version: DbtAdapterVersionSchema.describe(
    'Identifies the warehouse and version of its adapter. Please note that Clickhouse is in private beta; to request access, contact your account representative.',
  ),
  'private_link_endpoint_id?': 'string',
  'is_ssh_tunnel_enabled?': 'boolean',
  'oauth_configuration_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  config: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(type(SnowflakeConnectionSchema).or(PostgresConnectionSchema)).or(
                            RedshiftConnectionSchema,
                          ),
                        ).or(BigqueryConnectionSchema),
                      ).or(BigqueryConnectionV1Schema),
                    ).or(ClickHouseConnectionSchema),
                  ).or(DatabricksConnectionSchema),
                ).or(DatabricksSparkConnectionSchema),
              ).or(TrinoConnectionSchema),
            ).or(FabricConnectionSchema),
          ).or(SynapseConnectionSchema),
        ).or(ApacheSparkConnectionSchema),
      ).or(AthenaConnectionSchema),
    ).or(SalesforceConnectionSchema),
  )
    .or(TeradataConnectionSchema)
    .describe('The adapter-specific configuration for the connection'),
  '+': 'reject',
})
  .describe(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  )
  .configure({ ref: 'AccountConnectionCreateBodyRequest' })

export type AccountConnectionCreateBodyRequest =
  typeof AccountConnectionCreateBodyRequestSchema.infer

export const AccountConnectionDetailSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the connection is associated with'),
  name: type('string').describe('The name of the connection'),
  adapter_version: DbtAdapterVersionSchema.describe(
    'Identifies the warehouse and version of its adapter',
  ),
  'private_link_endpoint_id?': 'string',
  'is_ssh_tunnel_enabled?': 'boolean',
  oauth_redirect_uri: type('string').describe(
    'If OAuth is enabled for this connection, this field is used internally by dbt Cloud',
  ),
  'oauth_configuration_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'is_configured_for_native_oauth?': 'boolean',
  'platform_metadata_credentials_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'analytics_credentials_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  config: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(type(SnowflakeConnectionSchema).or(PostgresConnectionSchema)).or(
                            RedshiftConnectionSchema,
                          ),
                        ).or(BigqueryConnectionSchema),
                      ).or(BigqueryConnectionV1Schema),
                    ).or(ClickHouseConnectionSchema),
                  ).or(DatabricksConnectionSchema),
                ).or(DatabricksSparkConnectionSchema),
              ).or(TrinoConnectionSchema),
            ).or(FabricConnectionSchema),
          ).or(SynapseConnectionSchema),
        ).or(ApacheSparkConnectionSchema),
      ).or(AthenaConnectionSchema),
    ).or(SalesforceConnectionSchema),
  )
    .or(TeradataConnectionSchema)
    .describe('The adapter-specific configuration for the connection'),
}).configure({ ref: 'AccountConnectionDetail' })

export type AccountConnectionDetail = typeof AccountConnectionDetailSchema.infer

export const StatusSchema = type({
  'code?': 'number.integer',
  'is_success?': 'boolean',
  'user_message?': 'string',
  'developer_message?': 'string',
}).configure({ ref: 'Status' })

export type Status = typeof StatusSchema.infer

export const AccountConnectionDetailResponseSchema = type({
  'status?': StatusSchema,
  data: AccountConnectionDetailSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
}).configure({ ref: 'AccountConnectionDetailResponse' })

export type AccountConnectionDetailResponse = typeof AccountConnectionDetailResponseSchema.infer

export const AccountConnectionListSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the connection is associated with'),
  name: type('string').describe('The name of the connection'),
  adapter_version: DbtAdapterVersionSchema.describe(
    'Identifies the warehouse and version of its adapter',
  ),
  'private_link_endpoint_id?': 'string',
  'is_ssh_tunnel_enabled?': 'boolean',
  'oauth_configuration_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The OAuth Configuration associated with this connection. When set,developer credentials leveraging OAuth may be created.',
    ),
  environment__count: type('number.integer').describe(
    'The number of environments using this connection',
  ),
  'platform_metadata_credentials_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'analytics_credentials_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'config?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(type(SnowflakeConnectionSchema).or(PostgresConnectionSchema)).or(
                            RedshiftConnectionSchema,
                          ),
                        ).or(BigqueryConnectionSchema),
                      ).or(BigqueryConnectionV1Schema),
                    ).or(ClickHouseConnectionSchema),
                  ).or(DatabricksConnectionSchema),
                ).or(DatabricksSparkConnectionSchema),
              ).or(TrinoConnectionSchema),
            ).or(FabricConnectionSchema),
          ).or(SynapseConnectionSchema),
        ).or(ApacheSparkConnectionSchema),
      ).or(AthenaConnectionSchema),
    ).or(SalesforceConnectionSchema),
  )
    .or(TeradataConnectionSchema)
    .describe(
      'This field will always be null in list responses. To retrieve connection configuration details, use the Retrieve Account Connection endpoint instead.',
    ),
}).configure({ ref: 'AccountConnectionList' })

export type AccountConnectionList = typeof AccountConnectionListSchema.infer

export const AccountConnectionListResponseSchema = type({
  'status?': StatusSchema,
  data: AccountConnectionListSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
}).configure({ ref: 'AccountConnectionListResponse' })

export type AccountConnectionListResponse = typeof AccountConnectionListResponseSchema.infer

export const OptionalSnowflakeConnectionSchema = type({
  'account?': 'string',
  'database?': 'string',
  'warehouse?': 'string',
  'client_session_keep_alive?': 'boolean',
  'role?': 'string',
  'allow_sso?': 'boolean',
  'oauth_client_id?': 'string',
  'oauth_client_secret?': 'string',
}).configure({ ref: 'OptionalSnowflakeConnection' })

export type OptionalSnowflakeConnection = typeof OptionalSnowflakeConnectionSchema.infer

export const OptionalPostgresConnectionSchema = type({
  'hostname?': 'string',
  'dbname?': 'string',
  'port?': 'number.integer',
  'retries?': 'number.integer',
}).configure({ ref: 'OptionalPostgresConnection' })

export type OptionalPostgresConnection = typeof OptionalPostgresConnectionSchema.infer

export const OptionalRedshiftConnectionSchema = type({
  'hostname?': 'string',
  'dbname?': 'string',
  'port?': 'number.integer',
  'retries?': 'number.integer',
}).configure({ ref: 'OptionalRedshiftConnection' })

export type OptionalRedshiftConnection = typeof OptionalRedshiftConnectionSchema.infer

export const OptionalBigqueryConnectionSchema = type({
  'project_id?': 'string',
  'timeout_seconds?': 'number.integer',
  'private_key_id?': 'string',
  'private_key?': 'string',
  'client_email?': 'string',
  'client_id?': 'string',
  'auth_uri?': 'string',
  'token_uri?': 'string',
  'auth_provider_x509_cert_url?': 'string',
  'client_x509_cert_url?': 'string',
  'priority?': SchemasAdaptersBigqueryV0ConnectionSchemaPrioritySchema,
  'scopes?': 'string[]',
  'location?': 'string',
  'maximum_bytes_billed?': 'number.integer',
  'execution_project?': 'string',
  'impersonate_service_account?': 'string',
  'retries?': 'number.integer',
  'job_retry_deadline_seconds?': 'number.integer',
  'job_creation_timeout_seconds?': 'number.integer',
  'application_id?': 'string',
  'application_secret?': 'string',
  'gcs_bucket?': 'string',
  'dataproc_region?': 'string',
  'dataproc_cluster_name?': 'string',
  'api_endpoint?': 'string',
}).configure({ ref: 'OptionalBigqueryConnection' })

export type OptionalBigqueryConnection = typeof OptionalBigqueryConnectionSchema.infer

export const OptionalBigqueryConnectionV1Schema = type({
  'deployment_env_auth_type?': DeploymentEnvironmentAuthTypeSchema,
  'project_id?': 'string',
  'private_key_id?': 'string',
  'private_key?': 'string',
  'client_email?': 'string',
  'client_id?': 'string',
  'auth_uri?': 'string',
  'token_uri?': 'string',
  'auth_provider_x509_cert_url?': 'string',
  'client_x509_cert_url?': 'string',
  'job_execution_timeout_seconds?': 'number.integer',
  'priority?': SchemasAdaptersBigqueryV1ConnectionSchemaPrioritySchema,
  'scopes?': 'string[]',
  'location?': 'string',
  'maximum_bytes_billed?': 'number.integer',
  'execution_project?': 'string',
  'impersonate_service_account?': 'string',
  'retries?': 'number.integer',
  'job_retry_deadline_seconds?': 'number.integer',
  'job_creation_timeout_seconds?': 'number.integer',
  'application_id?': 'string',
  'application_secret?': 'string',
  'gcs_bucket?': 'string',
  'dataproc_region?': 'string',
  'dataproc_cluster_name?': 'string',
  'api_endpoint?': 'string',
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'OptionalBigqueryConnectionV1' })

export type OptionalBigqueryConnectionV1 = typeof OptionalBigqueryConnectionV1Schema.infer

export const OptionalClickHouseConnectionSchema = type({
  'host?': 'string',
  'port?': 'number.integer',
  'database?': 'string',
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'OptionalClickHouseConnection' })

export type OptionalClickHouseConnection = typeof OptionalClickHouseConnectionSchema.infer

export const OptionalDatabricksConnectionSchema = type({
  'host?': 'string',
  'http_path?': 'string',
  'catalog?': 'string',
  'client_id?': 'string',
  'client_secret?': 'string',
  'scopes?': 'string[]',
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'OptionalDatabricksConnection' })

export type OptionalDatabricksConnection = typeof OptionalDatabricksConnectionSchema.infer

export const OptionalDatabricksSparkConnectionSchema = type({
  'host?': 'string',
  'method?': MethodSchema,
  'port?': 'number.integer',
  'cluster?': 'string',
  'endpoint?': 'string',
  'driver?': 'string',
  'organization?': 'string',
  'user?': 'string',
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'OptionalDatabricksSparkConnection' })

export type OptionalDatabricksSparkConnection = typeof OptionalDatabricksSparkConnectionSchema.infer

export const OptionalTrinoConnectionSchema = type({
  'host?': 'string',
  'method?': 'string',
  'port?': 'number.integer',
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'OptionalTrinoConnection' })

export type OptionalTrinoConnection = typeof OptionalTrinoConnectionSchema.infer

export const OptionalFabricConnectionSchema = type({
  'server?': 'string',
  'database?': 'string',
  'driver?': 'string',
  'port?': 'number.integer',
  'retries?': 'number.integer',
  'login_timeout?': 'number.integer',
  'query_timeout?': 'number.integer',
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'OptionalFabricConnection' })

export type OptionalFabricConnection = typeof OptionalFabricConnectionSchema.infer

export const OptionalSynapseConnectionSchema = type({
  'host?': 'string',
  'database?': 'string',
  'driver?': 'string',
  'port?': 'number.integer',
  'retries?': 'number.integer',
  'login_timeout?': 'number.integer',
  'query_timeout?': 'number.integer',
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'OptionalSynapseConnection' })

export type OptionalSynapseConnection = typeof OptionalSynapseConnectionSchema.infer

export const OptionalApacheSparkConnectionSchema = type({
  'host?': 'string',
  'cluster?': 'string',
  'method?': ConnectionMethodSchema,
  'connect_timeout?': 'number.integer',
  'connect_retries?': 'number.integer',
  'organization?': 'string',
  'user?': 'string',
  'auth?': 'string',
  'kerberos_service_name?': 'string',
  'port?': 'number.integer',
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'OptionalApacheSparkConnection' })

export type OptionalApacheSparkConnection = typeof OptionalApacheSparkConnectionSchema.infer

export const OptionalAthenaConnectionSchema = type({
  'region_name?': 'string',
  'database?': 'string',
  'work_group?': 'string',
  'spark_work_group?': 'string',
  's3_staging_dir?': 'string',
  's3_data_dir?': 'string',
  's3_data_naming?': 'string',
  's3_tmp_table_dir?': 'string',
  'poll_interval?': 'number.integer',
  'num_retries?': 'number.integer',
  'num_boto3_retries?': 'number.integer',
  'num_iceberg_retries?': 'number.integer',
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'OptionalAthenaConnection' })

export type OptionalAthenaConnection = typeof OptionalAthenaConnectionSchema.infer

export const OptionalSalesforceConnectionSchema = type({
  'login_url?': 'string',
  'database?': 'string',
  'data_transform_run_timeout?': 'number.integer',
  'auth_type?': SchemasAdaptersSalesforceConnectionSchemaAuthTypeSchema,
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'OptionalSalesforceConnection' })

export type OptionalSalesforceConnection = typeof OptionalSalesforceConnectionSchema.infer

export const OptionalTeradataConnectionSchema = type({
  'port?': 'string',
  'tmode?': 'string',
  'host?': 'string',
  'retries?': 'number.integer',
  'request_timeout?': 'number.integer',
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'OptionalTeradataConnection' })

export type OptionalTeradataConnection = typeof OptionalTeradataConnectionSchema.infer

export const AccountConnectionUpdateBodyRequestSchema = type({
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the connection is associated with'),
  'name?': type('string').describe('The name of the connection'),
  'private_link_endpoint_id?': 'string',
  'is_ssh_tunnel_enabled?': 'boolean',
  'oauth_configuration_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'config?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(OptionalSnowflakeConnectionSchema).or(
                              OptionalPostgresConnectionSchema,
                            ),
                          ).or(OptionalRedshiftConnectionSchema),
                        ).or(OptionalBigqueryConnectionSchema),
                      ).or(OptionalBigqueryConnectionV1Schema),
                    ).or(OptionalClickHouseConnectionSchema),
                  ).or(OptionalDatabricksConnectionSchema),
                ).or(OptionalDatabricksSparkConnectionSchema),
              ).or(OptionalTrinoConnectionSchema),
            ).or(OptionalFabricConnectionSchema),
          ).or(OptionalSynapseConnectionSchema),
        ).or(OptionalApacheSparkConnectionSchema),
      ).or(OptionalAthenaConnectionSchema),
    ).or(OptionalSalesforceConnectionSchema),
  )
    .or(OptionalTeradataConnectionSchema)
    .describe('The adapter-specific configuration for the connection'),
  '+': 'reject',
})
  .describe(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  )
  .configure({ ref: 'AccountConnectionUpdateBodyRequest' })

export type AccountConnectionUpdateBodyRequest =
  typeof AccountConnectionUpdateBodyRequestSchema.infer

export const PlanEnumSchema = type
  .enumerated(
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
  )
  .describe(
    '* `bc_2027` - BC_2027\n* `cancelled` - CANCELLED\n* `cancelled_2022` - CANCELLED_2022\n* `cancelled_2025` - CANCELLED_2025\n* `developer` - DEVELOPER\n* `developer_2022` - DEVELOPER_2022\n* `enterprise` - ENTERPRISE\n* `enterprise_2025` - ENTERPRISE_2025\n* `enterprise_plus_2025` - ENTERPRISE_PLUS_2025\n* `free` - FREE\n* `starter_2025` - STARTER_2025\n* `team` - TEAM\n* `team_2022` - TEAM_2022\n* `team_annual` - TEAM_ANNUAL\n* `trial` - TRIAL\n* `trial_2022` - TRIAL_2022\n* `trial_2025` - TRIAL_2025\n* `usage_2026` - USAGE_2026\n* `usage_managed_2026` - USAGE_MANAGED_2026',
  )
  .configure({ ref: 'PlanEnum' })

export type PlanEnum = typeof PlanEnumSchema.infer

export const LockCauseEnumSchema = type(
  "'trial_expired' | 'cancelled' | 'unpaid' | 'provisioned_team_annual' | 'other' | 'migrated' | 'workshop' | 'frozen'",
)
  .describe(
    '* `trial_expired` - TRIAL_EXPIRED\n* `cancelled` - CANCELLED\n* `unpaid` - UNPAID\n* `provisioned_team_annual` - PROVISIONED_TEAM_ANNUAL\n* `other` - OTHER\n* `migrated` - MIGRATED\n* `workshop` - WORKSHOP\n* `frozen` - FROZEN',
  )
  .configure({ ref: 'LockCauseEnum' })

export type LockCauseEnum = typeof LockCauseEnumSchema.infer

export const DefaultLicenseTypeEnumSchema = type("'developer' | 'read_only' | 'analyst' | 'it'")
  .describe(
    '* `developer` - DEVELOPER\n* `read_only` - READ_ONLY\n* `analyst` - ANALYST\n* `it` - IT',
  )
  .configure({ ref: 'DefaultLicenseTypeEnum' })

export type DefaultLicenseTypeEnum = typeof DefaultLicenseTypeEnumSchema.infer

export const GroupSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  name: 'string',
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  assign_by_default: 'boolean',
  'sso_mapping_groups?': 'string[]',
}).configure({ ref: 'Group' })

export type Group = typeof GroupSchema.infer

export const AccountResponseSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': type('string').describe('The name of the account'),
  plan: PlanEnumSchema.describe(
    'The active plan type for the account\n\n* `bc_2027` - BC_2027\n* `cancelled` - CANCELLED\n* `cancelled_2022` - CANCELLED_2022\n* `cancelled_2025` - CANCELLED_2025\n* `developer` - DEVELOPER\n* `developer_2022` - DEVELOPER_2022\n* `enterprise` - ENTERPRISE\n* `enterprise_2025` - ENTERPRISE_2025\n* `enterprise_plus_2025` - ENTERPRISE_PLUS_2025\n* `free` - FREE\n* `starter_2025` - STARTER_2025\n* `team` - TEAM\n* `team_2022` - TEAM_2022\n* `team_annual` - TEAM_ANNUAL\n* `trial` - TRIAL\n* `trial_2022` - TRIAL_2022\n* `trial_2025` - TRIAL_2025\n* `usage_2026` - USAGE_2026\n* `usage_managed_2026` - USAGE_MANAGED_2026',
  ),
  run_slots: type('number.integer').describe('The total number of run slots the account may use'),
  developer_seats: type('number.integer').describe(
    'The total number of developer seats the account may use',
  ),
  it_seats: type('number.integer').describe('The total number of IT seats the account may use'),
  explorer_seats: type('number.integer').describe(
    'The total number of explorer seats the account may use',
  ),
  analyst_seats: type('number.integer').describe(
    'The total number of pre-purchased analyst seats for the account',
  ),
  read_only_seats: type('number.integer').describe(
    'The total number of Read Only seats the account may use',
  ),
  locked: type('boolean').describe('Whether the account is currently locked'),
  lock_reason: type('string').describe('Why the account is locked'),
  lock_cause: LockCauseEnumSchema.describe(
    'Why the account is locked\n\n* `trial_expired` - TRIAL_EXPIRED\n* `cancelled` - CANCELLED\n* `unpaid` - UNPAID\n* `provisioned_team_annual` - PROVISIONED_TEAM_ANNUAL\n* `other` - OTHER\n* `migrated` - MIGRATED\n* `workshop` - WORKSHOP\n* `frozen` - FROZEN',
  ),
  unlocked_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  pending_cancel: type('boolean').describe('Whether the account is pending cancellation'),
  billing_email_address: type('string').describe(
    'The email address to send billing notifications to',
  ),
  pod_memory_request_mebibytes: type('number.integer').describe(
    'The amount of memory (in MiB) to request for run pods',
  ),
  develop_pod_memory_request_mebibytes: type('number.integer').describe(
    'The amount of memory (in MiB) to request for develop pods',
  ),
  run_duration_limit_seconds: type('number.integer').describe(
    'The maximum duration that a run may is permitted to execute for before it is terminated',
  ),
  queue_limit: type('number.integer').describe(
    'The maximum number of runs that may be queued at once',
  ),
  enterprise_login_slug: type('string').describe('The enterprise login URL, if available'),
  business_critical: type('boolean').describe(
    'Whether this account is on a Business Critical plan',
  ),
  'default_license_type?': DefaultLicenseTypeEnumSchema.describe(
    "The license type assigned to new users provisioned onto this account when no other license type is determined (e.g. no SSO group mapping, SCIM payload, or existing invite). Analyst and IT can only be set when the account's plan includes that license type.\n\n* `developer` - DEVELOPER\n* `read_only` - READ_ONLY\n* `analyst` - ANALYST\n* `it` - IT",
  ),
  starter_repo_url: type('string').describe(
    'If defined, the URL used to initialize new dbt projects',
  ),
  git_auth_level: 'string',
  identifier: type('string').describe('A globally unique (cross-cell) identifier'),
  trial_end_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  static_subdomain: 'string',
  vanity_subdomain: 'string',
  run_locked_until: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'state?': type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  'docs_job_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('(Deprecated)'),
  'freshness_job_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('(Deprecated)'),
  copilot_locked_until: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When copilot will be enabled again for the account'),
  agent_credit_locked: type('boolean').describe(
    "True when the account's agent-credit balance is depleted and dbt-owned-key agent calls should be refused. Cleared on successful top-up.",
  ),
  account_migration_events: type('unknown[]').describe('(Deprecated)'),
  groups: type(GroupSchema).array().describe('The user groups in the account'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'AccountResponse' })

export type AccountResponse = typeof AccountResponseSchema.infer

export const CustomPaginationSchema = type({
  count: type('number.integer').describe('Number of items in the current page'),
  total_count: type('number.integer').describe('Total number of items'),
}).configure({ ref: 'CustomPagination' })

export type CustomPagination = typeof CustomPaginationSchema.infer

export const ExtraSchema = type({
  filters: type({ '[string]': 'unknown' }).describe('Filters applied to the request'),
  order_by: type('string').describe('Ordering applied to the request'),
  pagination: CustomPaginationSchema,
}).configure({ ref: 'Extra' })

export type Extra = typeof ExtraSchema.infer

export const ResponseStatusSchema = type({
  'code?': type('number.integer').describe('HTTP status code'),
  is_success: type('boolean').describe('Whether the request was successful or not'),
  user_message: type('string').describe('End-user friendly success or error message'),
  developer_message: type('string').describe('Developer friendly success or error message'),
}).configure({ ref: 'ResponseStatus' })

export type ResponseStatus = typeof ResponseStatusSchema.infer

export const AccountListEnvelopedSchema = type({
  data: type(AccountResponseSchema).array(),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
}).configure({ ref: 'AccountListEnveloped' })

export type AccountListEnveloped = typeof AccountListEnvelopedSchema.infer

export const UserSchema = type({ first_name: 'string', last_name: 'string' }).configure({
  ref: 'User',
})

export type User = typeof UserSchema.infer

export const Type34eEnumSchema = type('1 | 2 | 3 | 4')
  .describe('* `1` - CLOUD_CLI\n* `2` - GENERAL\n* `3` - NATIVE_APP_USER_LINK\n* `4` - SCIM')
  .configure({ ref: 'Type34eEnum' })

export type Type34eEnum = typeof Type34eEnumSchema.infer

export const PermissionSetEnumSchema = type
  .enumerated(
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
  )
  .describe(
    '* `account_admin` - ACCOUNT_ADMIN\n* `account_viewer` - ACCOUNT_VIEWER\n* `admin` - ADMIN\n* `analyst` - ANALYST\n* `analyst_read` - ANALYST_READ\n* `billing_admin` - BILLING_ADMIN\n* `cost_insights_admin` - COST_INSIGHTS_ADMIN\n* `cost_insights_viewer` - COST_INSIGHTS_VIEWER\n* `cost_management_admin` - COST_MANAGEMENT_ADMIN\n* `cost_management_viewer` - COST_MANAGEMENT_VIEWER\n* `database_admin` - DATABASE_ADMIN\n* `developer` - DEVELOPER\n* `fusion_admin` - V2_MIGRATION_ADMIN\n* `git_admin` - GIT_ADMIN\n* `job_admin` - JOB_ADMIN\n* `job_creator` - JOB_CREATOR\n* `job_runner` - JOB_RUNNER\n* `job_viewer` - JOB_VIEWER\n* `manage_marketplace_apps` - MANAGE_MARKETPLACE_APPS\n* `member` - MEMBER\n* `metadata_only` - METADATA_ONLY\n* `notification_manager` - NOTIFICATION_MANAGER\n* `owner` - OWNER\n* `project_creator` - PROJECT_CREATOR\n* `readonly` - READONLY\n* `scim_only` - SCIM_ONLY\n* `security_admin` - SECURITY_ADMIN\n* `semantic_layer_only` - SEMANTIC_LAYER_ONLY\n* `stakeholder` - STAKEHOLDER\n* `team_admin` - TEAM_ADMIN\n* `webhooks_only` - WEBHOOKS_ONLY',
  )
  .configure({ ref: 'PermissionSetEnum' })

export type PermissionSetEnum = typeof PermissionSetEnumSchema.infer

export const ServiceTokenPermissionSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  service_token_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  all_projects: 'boolean',
  permission_set: PermissionSetEnumSchema,
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  writable_environment_categories: type('string[]').describe(
    'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
  ),
}).configure({ ref: 'ServiceTokenPermission' })

export type ServiceTokenPermission = typeof ServiceTokenPermissionSchema.infer

export const AccountScopedPATResponseSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'uid?': 'string',
  'name?': 'string',
  'token?': 'string',
  'state?': type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  token_string: 'string',
  last_used: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_identify: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'user?': UserSchema,
  'type?': Type34eEnumSchema,
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'metadata_only?': 'boolean',
  'webhooks_only?': 'boolean',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  service_token_permissions: type(ServiceTokenPermissionSchema).array(),
}).configure({ ref: 'AccountScopedPATResponse' })

export type AccountScopedPATResponse = typeof AccountScopedPATResponseSchema.infer

export const AccountScopedPATResponseEnvelopedSchema = type({
  data: AccountScopedPATResponseSchema,
  status: ResponseStatusSchema,
}).configure({ ref: 'AccountScopedPATResponseEnveloped' })

export type AccountScopedPATResponseEnveloped = typeof AccountScopedPATResponseEnvelopedSchema.infer

export const AccountScopedPATRotateRequestRequestSchema = type({
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'AccountScopedPATRotateRequestRequest' })

export type AccountScopedPATRotateRequestRequest =
  typeof AccountScopedPATRotateRequestRequestSchema.infer

export const LicenseTypeSchema = type("'developer' | 'read_only' | 'analyst' | 'it'")
  .describe('An enumeration.')
  .configure({ ref: 'LicenseType' })

export type LicenseType = typeof LicenseTypeSchema.infer

export const AccountUserLicenseSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  license_type: LicenseTypeSchema,
}).configure({ ref: 'AccountUserLicense' })

export type AccountUserLicense = typeof AccountUserLicenseSchema.infer

export const AccountUserSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  email: type('string').describe('The email address of the user'),
  first_name: type('string').describe('The first name of the user'),
  last_name: type('string').describe('The last name of the user'),
  fullname: type('string').describe('The full name of the user'),
  email_verified: type('boolean').describe('Whether the user has verified their email'),
  license: AccountUserLicenseSchema.describe('The license assigned to the user for the account'),
  'is_active?': type('boolean').describe('A boolean indicating if this user is active'),
  'is_staff?': 'boolean',
  'scim_managed?': type('boolean').describe('Whether the user is managed via SCIM'),
}).configure({ ref: 'AccountUser' })

export type AccountUser = typeof AccountUserSchema.infer

export const ConnectionTypeEnumSchema = type(
  "'postgres' | 'redshift' | 'snowflake' | 'bigquery' | 'adapter'",
)
  .describe(
    '* `postgres` - postgres\n* `redshift` - redshift\n* `snowflake` - snowflake\n* `bigquery` - bigquery\n* `adapter` - adapter',
  )
  .configure({ ref: 'ConnectionTypeEnum' })

export type ConnectionTypeEnum = typeof ConnectionTypeEnumSchema.infer

export const AdapterPrivateLinkPropertiesSchema = type({
  endpoint_type: ConnectionTypeEnumSchema.describe(
    'The type of private link endpoint eligible. Typically ["adapter"]\n\n* `postgres` - postgres\n* `redshift` - redshift\n* `snowflake` - snowflake\n* `bigquery` - bigquery\n* `adapter` - adapter',
  ),
  'hostname_field?': type('string').describe(
    'The field in the connection schema that contains the hostname',
  ),
  strip_suffix: type('string').describe(
    'Suffix to be stripped from the private link endpoint to obtain the hostname for the connection',
  ),
}).configure({ ref: 'AdapterPrivateLinkProperties' })

export type AdapterPrivateLinkProperties = typeof AdapterPrivateLinkPropertiesSchema.infer

export const AdapterMetadataSchema = type({
  title: type('string').describe('Brief human-facing name for the adapter'),
  docs_link: type('string').describe('Link to the dbt core docs for this adapter'),
  image_link: 'string',
  'private_link?': AdapterPrivateLinkPropertiesSchema.describe(
    'Private link properties of the adapter; None means PrivateLink is unsupported',
  ),
}).configure({ ref: 'AdapterMetadata' })

export type AdapterMetadata = typeof AdapterMetadataSchema.infer

export const FieldGroupSchema = type({ name: 'string', members: 'string[]' }).configure({
  ref: 'FieldGroup',
})

export type FieldGroup = typeof FieldGroupSchema.infer

export const SchemaSchema = type({
  'field_order?': type('string[]').describe('The field order for display in the UI'),
  'field_groups?': type(FieldGroupSchema)
    .array()
    .describe('Specification of how certain fields should be grouped'),
}).configure({ ref: 'Schema' })

export type Schema = typeof SchemaSchema.infer

export const AdapterSchema = type({
  metadata: AdapterMetadataSchema.describe('High level information about the adapter'),
  'connection?': SchemaSchema.describe('The set of connection-level fields for this adapter'),
  'credential?': SchemaSchema.describe('The set of credential-level fields for this adapter'),
  'platform_metadata_credentials?': SchemaSchema.describe(
    'The set of platform metadata credential-level fields for this adapter',
  ),
  'analytics_credentials?': SchemaSchema.describe(
    'The set of analytics credentials fields for this adapter',
  ),
  'semantic_layer_credentials?': SchemaSchema.describe(
    'The set of semantic layer credential-level fields for this adapter',
  ),
  'cost_insights_config?': SchemaSchema.describe(
    'The set of cost insights configuration fields for this adapter',
  ),
}).configure({ ref: 'Adapter' })

export type Adapter = typeof AdapterSchema.infer

export const AdapterConfigSchemaSchema = type({}).configure({ ref: 'AdapterConfigSchema' })

export type AdapterConfigSchema = typeof AdapterConfigSchemaSchema.infer

export const AdapterSchemaResponseSchema = type({ 'adapter?': AdapterSchema }).configure({
  ref: 'AdapterSchemaResponse',
})

export type AdapterSchemaResponse = typeof AdapterSchemaResponseSchema.infer

export const AdapterSchemaResponseEnvelopedSchema = type({
  data: AdapterSchemaResponseSchema,
  status: ResponseStatusSchema,
}).configure({ ref: 'AdapterSchemaResponseEnveloped' })

export type AdapterSchemaResponseEnveloped = typeof AdapterSchemaResponseEnvelopedSchema.infer

export const AdapterVersionEnumSchema = type(
  "'apache_spark_v0' | 'databricks_spark_v0' | 'databricks_v0' | 'trino_v0' | 'snowflake_v0' | 'bigquery_v0' | 'bigquery_v1' | 'postgres_v0' | 'redshift_v0' | 'salesforce_v0' | 'synapse_v0' | 'fabric_v0' | 'athena_v0' | 'teradata_v0' | 'clickhouse_v0'",
)
  .describe(
    '* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
  )
  .configure({ ref: 'AdapterVersionEnum' })

export type AdapterVersionEnum = typeof AdapterVersionEnumSchema.infer

export const All597EnumSchema = type('false').configure({ ref: 'All597Enum' })

export type All597Enum = typeof All597EnumSchema.infer

export const All61dEnumSchema = type('true').configure({ ref: 'All61dEnum' })

export type All61dEnum = typeof All61dEnumSchema.infer

export const SelectionEnumSchema = type("'all'").configure({ ref: 'SelectionEnum' })

export type SelectionEnum = typeof SelectionEnumSchema.infer

export const StatusEnumSchema = type("'complete' | 'partial'").configure({ ref: 'StatusEnum' })

export type StatusEnum = typeof StatusEnumSchema.infer

export const StopReasonEnumSchema = type("'request_limit'").configure({ ref: 'StopReasonEnum' })

export type StopReasonEnum = typeof StopReasonEnumSchema.infer

export const AllEnvironmentOverridesResourceSchema = type({
  selection: SelectionEnumSchema,
  status: StatusEnumSchema,
  processed_environment_count: 'number.integer',
  changed_environment_count: 'number.integer',
  unchanged_environment_count: 'number.integer',
  skipped_environment_count: 'number.integer',
  remaining_environment_count: type('number.integer').describe(
    "Matching environments still after this request's slice when it committed.",
  ),
  stop_reason: type(StopReasonEnumSchema)
    .or('null')
    .describe('request_limit when more environments remain; null when complete.'),
  next_cursor: type('string | null').describe(
    'Resume with the identical all-mode selection and action.',
  ),
}).configure({ ref: 'AllEnvironmentOverridesResource' })

export type AllEnvironmentOverridesResource = typeof AllEnvironmentOverridesResourceSchema.infer

export const AnalyticsCredentialsDeleteSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of the deleted credentials'),
}).configure({ ref: 'AnalyticsCredentialsDelete' })

export type AnalyticsCredentialsDelete = typeof AnalyticsCredentialsDeleteSchema.infer

export const AnalyticsCredentialsDeleteResponseSchema = type({
  'status?': StatusSchema,
  data: AnalyticsCredentialsDeleteSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
}).configure({ ref: 'AnalyticsCredentialsDeleteResponse' })

export type AnalyticsCredentialsDeleteResponse =
  typeof AnalyticsCredentialsDeleteResponseSchema.infer

export const AnalyticsCredentialsDetailSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID for the credential'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the associated account'),
  connection_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The Connection ID'),
  adapter_version: type('string').describe('The adapter version'),
  config: AdapterConfigSchemaSchema.describe(
    'The adapter-specific configuration for the credentials',
  ),
}).configure({ ref: 'AnalyticsCredentialsDetail' })

export type AnalyticsCredentialsDetail = typeof AnalyticsCredentialsDetailSchema.infer

export const AnalyticsCredentialsDetailResponseSchema = type({
  'status?': StatusSchema,
  data: AnalyticsCredentialsDetailSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
}).configure({ ref: 'AnalyticsCredentialsDetailResponse' })

export type AnalyticsCredentialsDetailResponse =
  typeof AnalyticsCredentialsDetailResponseSchema.infer

export const AnalyticsCredentialsListSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID for the credential'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the associated account'),
  connection_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The Connection ID'),
  adapter_version: type('string').describe('The adapter version'),
}).configure({ ref: 'AnalyticsCredentialsList' })

export type AnalyticsCredentialsList = typeof AnalyticsCredentialsListSchema.infer

export const V3RequestParamsSchema = type({})
  .describe(
    'Base class for all URL request parameters.\nIt is expected that each endpoint extends this class to define its own parameters format',
  )
  .configure({ ref: 'V3RequestParams' })

export type V3RequestParams = typeof V3RequestParamsSchema.infer

export const V3ResponsePaginationSchema = type({
  count: 'number.integer',
  total_count: 'number.integer',
}).configure({ ref: 'V3ResponsePagination' })

export type V3ResponsePagination = typeof V3ResponsePaginationSchema.infer

export const V3ResponseExtraDataSchema = type({
  'filters?': V3RequestParamsSchema,
  'order_by?': 'string | string[]',
  pagination: V3ResponsePaginationSchema,
}).configure({ ref: 'V3ResponseExtraData' })

export type V3ResponseExtraData = typeof V3ResponseExtraDataSchema.infer

export const AnalyticsCredentialsListResponseSchema = type({
  'status?': StatusSchema,
  data: type(AnalyticsCredentialsListSchema).array(),
  extra: V3ResponseExtraDataSchema,
  'error_code?': 'number.integer',
}).configure({ ref: 'AnalyticsCredentialsListResponse' })

export type AnalyticsCredentialsListResponse = typeof AnalyticsCredentialsListResponseSchema.infer

export const AssignGroupsRequestRequestSchema = type({
  user_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'desired_group_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
  'add_group_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
  'remove_group_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
}).configure({ ref: 'AssignGroupsRequestRequest' })

export type AssignGroupsRequestRequest = typeof AssignGroupsRequestRequestSchema.infer

export const AuditLogBulkExportDownloadResponseSchema = type({
  'download_url?': 'string',
}).configure({ ref: 'AuditLogBulkExportDownloadResponse' })

export type AuditLogBulkExportDownloadResponse =
  typeof AuditLogBulkExportDownloadResponseSchema.infer

export const AuditLogBulkExportDownloadResponseEnvelopedSchema = type({
  data: AuditLogBulkExportDownloadResponseSchema,
  status: ResponseStatusSchema,
}).configure({ ref: 'AuditLogBulkExportDownloadResponseEnveloped' })

export type AuditLogBulkExportDownloadResponseEnveloped =
  typeof AuditLogBulkExportDownloadResponseEnvelopedSchema.infer

export const AuditLogBulkExportStatusResponseSchema = type({ 'is_running?': 'boolean' }).configure({
  ref: 'AuditLogBulkExportStatusResponse',
})

export type AuditLogBulkExportStatusResponse = typeof AuditLogBulkExportStatusResponseSchema.infer

export const AuditLogBulkExportStatusResponseEnvelopedSchema = type({
  data: AuditLogBulkExportStatusResponseSchema,
  status: ResponseStatusSchema,
}).configure({ ref: 'AuditLogBulkExportStatusResponseEnveloped' })

export type AuditLogBulkExportStatusResponseEnveloped =
  typeof AuditLogBulkExportStatusResponseEnvelopedSchema.infer

export const AuditLogStartBulkExportResponseSchema = type({ 'job_id?': 'string' }).configure({
  ref: 'AuditLogStartBulkExportResponse',
})

export type AuditLogStartBulkExportResponse = typeof AuditLogStartBulkExportResponseSchema.infer

export const AuditLogStartBulkExportResponseEnvelopedSchema = type({
  data: AuditLogStartBulkExportResponseSchema,
  status: ResponseStatusSchema,
}).configure({ ref: 'AuditLogStartBulkExportResponseEnveloped' })

export type AuditLogStartBulkExportResponseEnveloped =
  typeof AuditLogStartBulkExportResponseEnvelopedSchema.infer

export const AvailabilityEnumSchema = type("'available' | 'empty' | 'unavailable'").configure({
  ref: 'AvailabilityEnum',
})

export type AvailabilityEnum = typeof AvailabilityEnumSchema.infer

export const BaseConnectionV3Schema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the connection is associated with'),
  project_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The project the connection is associated with'),
  name: type('string').describe('The name of the connection'),
  type: ConnectionTypeEnumSchema,
  'adapter_version?': AdapterVersionEnumSchema,
  'created_by_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'created_by_service_token_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  'private_link_endpoint_id?': 'string',
  'oauth_configuration_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The OAuth Configuration associated with this connection. When set,developer credentials leveraging OAuth may be created.',
    ),
}).configure({ ref: 'BaseConnectionV3' })

export type BaseConnectionV3 = typeof BaseConnectionV3Schema.infer

export const BaseConnectionV3ResponseSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the connection is associated with'),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The project the connection is associated with'),
  'name?': type('string').describe('The name of the connection'),
  'type?': ConnectionTypeEnumSchema,
  'adapter_version?': AdapterVersionEnumSchema,
  'created_by_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'created_by_service_token_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'state?': type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  'private_link_endpoint_id?': 'string',
  oauth_redirect_uri: type('string').describe(
    'If OAuth is enabled for this connection, this field is used internally by dbt Cloud',
  ),
  'oauth_configuration_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The OAuth Configuration associated with this connection. When set,developer credentials leveraging OAuth may be created.',
    ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'BaseConnectionV3Response' })

export type BaseConnectionV3Response = typeof BaseConnectionV3ResponseSchema.infer

export const BaseConnectionV3EnvelopedSchema = type({
  data: BaseConnectionV3ResponseSchema,
  status: ResponseStatusSchema,
}).configure({ ref: 'BaseConnectionV3Enveloped' })

export type BaseConnectionV3Enveloped = typeof BaseConnectionV3EnvelopedSchema.infer

export const BaseConnectionV3ListEnvelopedSchema = type({
  data: type(BaseConnectionV3ResponseSchema).array(),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
}).configure({ ref: 'BaseConnectionV3ListEnveloped' })

export type BaseConnectionV3ListEnveloped = typeof BaseConnectionV3ListEnvelopedSchema.infer

export const BaseConnectionV3RequestSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the connection is associated with'),
  project_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The project the connection is associated with'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The name of the connection'),
  type: ConnectionTypeEnumSchema,
  'adapter_version?': AdapterVersionEnumSchema,
  'created_by_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'created_by_service_token_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  'private_link_endpoint_id?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'oauth_configuration_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The OAuth Configuration associated with this connection. When set,developer credentials leveraging OAuth may be created.',
    ),
}).configure({ ref: 'BaseConnectionV3Request' })

export type BaseConnectionV3Request = typeof BaseConnectionV3RequestSchema.infer

export const BasisEnumSchema = type("'effective'").configure({ ref: 'BasisEnum' })

export type BasisEnum = typeof BasisEnumSchema.infer

export const BigqueryCredentialsSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  type: ConnectionTypeEnumSchema,
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  threads: 'number.integer',
  schema: 'string',
  target_name: 'string',
  '_refresh_token?': 'string',
  'adapter_version?': AdapterVersionEnumSchema.describe(
    'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
  ),
}).configure({ ref: 'BigqueryCredentials' })

export type BigqueryCredentials = typeof BigqueryCredentialsSchema.infer

export const BigqueryCredentialsRequestSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  type: ConnectionTypeEnumSchema,
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  threads: 'number.integer',
  schema: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  target_name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  '_refresh_token?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'adapter_version?': AdapterVersionEnumSchema.describe(
    'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
  ),
}).configure({ ref: 'BigqueryCredentialsRequest' })

export type BigqueryCredentialsRequest = typeof BigqueryCredentialsRequestSchema.infer

export const BlockedReasonEnumSchema = type(
  "'not_legacy' | 'no_develop_access' | 'unavailable'",
).configure({ ref: 'BlockedReasonEnum' })

export type BlockedReasonEnum = typeof BlockedReasonEnumSchema.infer

export const BulkPutErrorResponseSchema = type({ 'reason?': 'string' }).configure({
  ref: 'BulkPutErrorResponse',
})

export type BulkPutErrorResponse = typeof BulkPutErrorResponseSchema.infer

export const BulkPutErrorResponseEnvelopedSchema = type({
  data: BulkPutErrorResponseSchema,
  status: ResponseStatusSchema,
}).configure({ ref: 'BulkPutErrorResponseEnveloped' })

export type BulkPutErrorResponseEnveloped = typeof BulkPutErrorResponseEnvelopedSchema.infer

export const BulkPutSuccessResponseSchema = type({
  'message?': 'string',
  'new_var_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
  'deleted_var_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
  'failures?': type('unknown').describe('Map of environment name to failure reason.'),
}).configure({ ref: 'BulkPutSuccessResponse' })

export type BulkPutSuccessResponse = typeof BulkPutSuccessResponseSchema.infer

export const BulkPutSuccessResponseEnvelopedSchema = type({
  data: BulkPutSuccessResponseSchema,
  status: ResponseStatusSchema,
}).configure({ ref: 'BulkPutSuccessResponseEnveloped' })

export type BulkPutSuccessResponseEnveloped = typeof BulkPutSuccessResponseEnvelopedSchema.infer

export const CohortEnumSchema = type("'baseline_legacy'").configure({ ref: 'CohortEnum' })

export type CohortEnum = typeof CohortEnumSchema.infer

export const ComplianceCountsResourceSchema = type({
  total: 'number.integer',
  compliant: 'number.integer',
  non_compliant: 'number.integer',
}).configure({ ref: 'ComplianceCountsResource' })

export type ComplianceCountsResource = typeof ComplianceCountsResourceSchema.infer

export const ScopeEnumSchema = type("'account' | 'project'").configure({ ref: 'ScopeEnum' })

export type ScopeEnum = typeof ScopeEnumSchema.infer

export const ComplianceSummaryResourceSchema = type({
  basis: BasisEnumSchema.describe('Compliance uses effective execution versions after overrides.'),
  scope: ScopeEnumSchema.describe('Scope of readable resources included in these counts.'),
  projects: ComplianceCountsResourceSchema,
  environments: ComplianceCountsResourceSchema,
  jobs: ComplianceCountsResourceSchema,
}).configure({ ref: 'ComplianceSummaryResource' })

export type ComplianceSummaryResource = typeof ComplianceSummaryResourceSchema.infer

export const ServiceTokenTypeSchema = type('1 | 2 | 3 | 4')
  .describe('An enumeration.')
  .configure({ ref: 'ServiceTokenType' })

export type ServiceTokenType = typeof ServiceTokenTypeSchema.infer

export const CreateAccountScopedPATSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the service token is associated with'),
  'user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'type?': ServiceTokenTypeSchema,
  uid: type('string').describe('The unique identifier for the service token'),
  name: type('string').describe('The name of the service token'),
  state: type('number.integer').describe(
    'The liveness state of the service token. A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  'token?': type('string').describe('The hashed token secret'),
  token_string: type('string').describe('The full token string used to authenticate clients'),
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the token stops authenticating. Null means it never expires.'),
  'last_used?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Deprecated.'),
  'last_identify?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Deprecated.'),
  'user?': type({}).describe('Deprecated.'),
  'service_token_permissions?': type(type({})).array().describe('Deprecated.'),
  'semantic_layer_credentials?': type(type({})).array().describe('Deprecated.'),
  'metadata_only?': type('boolean').describe('Deprecated.'),
  'webhooks_only?': type('boolean').describe('Deprecated.'),
}).configure({ ref: 'CreateAccountScopedPAT' })

export type CreateAccountScopedPAT = typeof CreateAccountScopedPATSchema.infer

export const CreateAccountScopedPATBodyTypeEnumSchema = type('1 | 2').configure({
  ref: 'CreateAccountScopedPATBodyTypeEnum',
})

export type CreateAccountScopedPATBodyTypeEnum =
  typeof CreateAccountScopedPATBodyTypeEnumSchema.infer

export const CreateAccountScopedPATBodyRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'type?': CreateAccountScopedPATBodyTypeEnumSchema,
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'When the token stops authenticating, ISO 8601 with a timezone offset. Omit for no expiry.',
  ),
})
  .describe('Request body for creating an account-scoped personal access token.')
  .configure({ ref: 'CreateAccountScopedPATBodyRequest' })

export type CreateAccountScopedPATBodyRequest = typeof CreateAccountScopedPATBodyRequestSchema.infer

export const CreateAnalyticsCredentialBodyRequestSchema = type({
  connection_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The Connection ID'),
  'config?': type({}).describe('The adapter-specific configuration for the credentials'),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Read-only, ignored.'),
  '+': 'reject',
})
  .describe('Analytics credentials for a connection.')
  .configure({ ref: 'CreateAnalyticsCredentialBodyRequest' })

export type CreateAnalyticsCredentialBodyRequest =
  typeof CreateAnalyticsCredentialBodyRequestSchema.infer

export const CreateEnvironmentVariableValuesBodySchema = type({
  new_name: type('string').describe('Name of the variable to create.'),
  'project?': type('string').describe('The project-wide default value.'),
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        ['new_name', 'project'].includes(key) ||
        type('string | null')
          .describe(
            'Value keyed by either an existing env var ID (to update) or an environment name (to create a new override). Set a value to empty string or null to delete that variable override.',
          )
          .allows(value),
    ),
  )
  .describe('A new variable, keyed by `new_name`, and its value per environment name.')
  .configure({ ref: 'CreateEnvironmentVariableValuesBody' })

export type CreateEnvironmentVariableValuesBody =
  typeof CreateEnvironmentVariableValuesBodySchema.infer

export const CreateEnvironmentVariablesBulkBodyRequestSchema = type({
  env_var: type(type(CreateEnvironmentVariableValuesBodySchema).array()).or(
    CreateEnvironmentVariableValuesBodySchema,
  ),
  '+': 'reject',
})
  .describe('One variable, or a list of variables, to create.')
  .configure({ ref: 'CreateEnvironmentVariablesBulkBodyRequest' })

export type CreateEnvironmentVariablesBulkBodyRequest =
  typeof CreateEnvironmentVariablesBulkBodyRequestSchema.infer

export const CreateGroupBodyRequestSchema = type({
  name: 'string',
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Defaults to the account in the path.'),
  'state?': type('number.integer').describe('1 is active, 2 deletes the group.'),
  'assign_by_default?': 'boolean',
  'sso_mapping_groups?': 'string[]',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Read-only, ignored.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Read-only, ignored.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Read-only, ignored.'),
  'group_permissions?': type(type({})).array().describe('Read-only, ignored.'),
  'member_count?': type('number.integer').describe('Read-only, ignored.'),
  'scim_managed?': type('boolean').describe('Read-only, ignored.'),
  '+': 'reject',
})
  .describe('A permission group.')
  .configure({ ref: 'CreateGroupBodyRequest' })

export type CreateGroupBodyRequest = typeof CreateGroupBodyRequestSchema.infer

export const IPRestrictionTypeSchema = type('1 | 2')
  .describe('An enumeration.')
  .configure({ ref: 'IPRestrictionType' })

export type IPRestrictionType = typeof IPRestrictionTypeSchema.infer

export const IPRestrictionCidrBodySchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  cidr: 'string',
  'enabled?': 'boolean',
  'state?': type('number.integer').describe('1 keeps the range, 2 deletes it.'),
  'ip_restriction_rule_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Read-only, ignored.'),
  'cidr_ipv6?': type('string').describe('Read-only, ignored.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Read-only, ignored.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Read-only, ignored.'),
  '+': 'reject',
})
  .describe('A CIDR range in an IP restriction rule. Include `id` to update an existing range.')
  .configure({ ref: 'IPRestrictionCidrBody' })

export type IPRestrictionCidrBody = typeof IPRestrictionCidrBodySchema.infer

export const CreateIPRestrictionBodyRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  type: IPRestrictionTypeSchema.describe('1 allows the ranges, 2 denies them.'),
  'description?': 'string',
  'rule_set_enabled?': 'boolean',
  'cidrs?': type(IPRestrictionCidrBodySchema).array(),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Read-only, ignored.'),
  'ip_restriction_rule_set_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Read-only, ignored.'),
  'state?': type('number.integer').describe('Read-only, ignored.'),
  'created_by_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Read-only, ignored.'),
  'enabled_for_service_tokens?': type('boolean').describe('Read-only, ignored.'),
  '+': 'reject',
})
  .describe('An IP restriction rule and its CIDR ranges.')
  .configure({ ref: 'CreateIPRestrictionBodyRequest' })

export type CreateIPRestrictionBodyRequest = typeof CreateIPRestrictionBodyRequestSchema.infer

export const CreateManagedRepositoryRequestRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).configure({ ref: 'CreateManagedRepositoryRequestRequest' })

export type CreateManagedRepositoryRequestRequest =
  typeof CreateManagedRepositoryRequestRequestSchema.infer

export const GroupMemberComponentSchema = type({
  value: type('string').describe('The ID of the member'),
  display: type('string').describe('The display name of the member'),
}).configure({ ref: 'GroupMemberComponent' })

export type GroupMemberComponent = typeof GroupMemberComponentSchema.infer

export const CreateOrReplaceGroupSCIMRequestRequestSchema = type({
  schemas: type('string[]').describe('The SCIM schema of the request'),
  'externalId?': type('string').describe('The external ID of the group'),
  displayName: type('string').describe('The display name of the group'),
  'members?': type(GroupMemberComponentSchema).array().describe('The members of the group'),
})
  .describe(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  )
  .configure({ ref: 'CreateOrReplaceGroupSCIMRequestRequest' })

export type CreateOrReplaceGroupSCIMRequestRequest =
  typeof CreateOrReplaceGroupSCIMRequestRequestSchema.infer

export const CreateProfileBodyRequestSchema = type({
  key: type('string').describe(
    'Unique name for the profile. The profile key must be unique per project and can only contain letters, numbers, dashes, and underscores. It must begin with a letter and end with a letter or number. It cannot contain consecutive dashes or underscores.',
  ),
  connection_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the connection'),
  credentials_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the credentials'),
  'extended_attributes_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the extended attributes'),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Read-only, ignored.'),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Read-only, ignored.'),
  '+': 'reject',
})
  .describe('A profile: a connection, credentials and optional extended attributes.')
  .configure({ ref: 'CreateProfileBodyRequest' })

export type CreateProfileBodyRequest = typeof CreateProfileBodyRequestSchema.infer

export const CreateSCIMConfigurationRequestRequestSchema = type({
  enabled: 'boolean',
  manual_updates_allowed: 'boolean',
  'scim_controlled_license_type?': 'boolean',
  '+': 'reject',
})
  .describe(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  )
  .configure({ ref: 'CreateSCIMConfigurationRequestRequest' })

export type CreateSCIMConfigurationRequestRequest =
  typeof CreateSCIMConfigurationRequestRequestSchema.infer

export const CreateSCIMTokenSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  name: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_used?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  token_string: 'string',
}).configure({ ref: 'CreateSCIMToken' })

export type CreateSCIMToken = typeof CreateSCIMTokenSchema.infer

export const CreateSCIMTokenRequestRequestSchema = type({ name: 'string', '+': 'reject' })
  .describe(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  )
  .configure({ ref: 'CreateSCIMTokenRequestRequest' })

export type CreateSCIMTokenRequestRequest = typeof CreateSCIMTokenRequestRequestSchema.infer

export const PredefinedPermissionSetSchema = type
  .enumerated(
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
  )
  .describe('An enumeration.')
  .configure({ ref: 'PredefinedPermissionSet' })

export type PredefinedPermissionSet = typeof PredefinedPermissionSetSchema.infer

export const ServiceTokenPermissionGrantSchema = type({
  permission_set: PredefinedPermissionSetSchema,
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The project to which the permissions are scoped. If none, then the permissions apply to all projects.',
    ),
  'writable_environment_categories?': type('string[]').describe(
    'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
  ),
}).configure({ ref: 'ServiceTokenPermissionGrant' })

export type ServiceTokenPermissionGrant = typeof ServiceTokenPermissionGrantSchema.infer

export const CreateServiceTokenSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the service token is associated with'),
  uid: type('string').describe('The unique identifier for the service token'),
  name: type('string').describe('The name of the service token'),
  state: type('number.integer').describe(
    'The liveness state of the service token. A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  'permission_grants?': type(ServiceTokenPermissionGrantSchema)
    .array()
    .describe('The permissions to be assigned to the service token'),
  'last_used?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the service token was last used'),
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the token stops authenticating. Null means it never expires.'),
  'semantic_layer_credentials?': type(type({})).array(),
  'metadata_only?': type('boolean').describe(
    'Deprecated. Use the metadata_only permission set instead.',
  ),
  'webhooks_only?': 'boolean',
  'service_principal_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The service principal the token acts as, if any.'),
  'is_expired?': 'boolean',
  'token?': type('string').describe('The hashed token secret'),
  token_string: type('string').describe('The full token string used to authenticate clients'),
  'last_identify?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'user?': type({}),
  'type?': ServiceTokenTypeSchema,
  'service_token_permissions?': type(type({})).array(),
}).configure({ ref: 'CreateServiceToken' })

export type CreateServiceToken = typeof CreateServiceTokenSchema.infer

export const CreateServiceTokenRequestRequestSchema = type({
  name: type('string').describe('The name of the service token'),
  'permission_grants?': type(ServiceTokenPermissionGrantSchema)
    .array()
    .describe('Permissions to assign to the service token'),
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'When the token stops authenticating. Omit for no expiry. Must be in the future, no more than 365 days out, with a timezone offset.',
  ),
  'service_principal_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Issues the token on this service principal, which holds its permissions. Takes no permission grants.',
    ),
  'metadata_only?': type('boolean').describe(
    'Deprecated. Use the metadata_only permission set instead.',
  ),
  'webhooks_only?': 'boolean',
})
  .describe(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  )
  .configure({ ref: 'CreateServiceTokenRequestRequest' })

export type CreateServiceTokenRequestRequest = typeof CreateServiceTokenRequestRequestSchema.infer

export const SubscriptionSchema = type({
  'id?': 'string',
  name: type('string').describe('Webhook name'),
  'description?': type('string').describe('Webhook description'),
  event_types: type('unknown[]').describe(
    'Event types that trigger this webhook. Must not be empty.',
  ),
  'job_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('Job IDs that trigger this webhook. Leave empty to trigger for all jobs.'),
  client_url: type('string').describe('Endpoint where events are sent'),
  active: type('boolean').describe('Whether or not this Webhook is currently active'),
  'http_status_code?': type('string').describe(
    'The latest HTTP status code received from the client URL. 0 indicates that the webhook has not been dispatched.',
  ),
  'dispatched_at?': type('string').describe('Timestamp of when the webhook was last dispatched.'),
  'deactivate_reason?': type('string').describe('Reason for deactivation'),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'account_identifier?': 'string',
}).configure({ ref: 'Subscription' })

export type Subscription = typeof SubscriptionSchema.infer

export const WebhookResponseStatusSchema = type({ code: 'number.integer' }).configure({
  ref: 'WebhookResponseStatus',
})

export type WebhookResponseStatus = typeof WebhookResponseStatusSchema.infer

export const CreateSubscriptionResponseEnvelopeSchema = type({
  data: SubscriptionSchema,
  status: WebhookResponseStatusSchema,
}).configure({ ref: 'CreateSubscriptionResponseEnvelope' })

export type CreateSubscriptionResponseEnvelope =
  typeof CreateSubscriptionResponseEnvelopeSchema.infer

export const UserNameComponentSchema = type({
  'givenName?': type('string').describe('The given name of the user'),
  'familyName?': type('string').describe('The family name of the user'),
})
  .describe(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  )
  .configure({ ref: 'UserNameComponent' })

export type UserNameComponent = typeof UserNameComponentSchema.infer

export const UserEmailComponentSchema = type({
  'value?': type('string').describe('The email address of the user'),
  'primary?': type('boolean').describe(
    'Whether the email address is the primary email address of the user',
  ),
  'type?': type('string').describe('The type of the email address'),
})
  .describe(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  )
  .configure({ ref: 'UserEmailComponent' })

export type UserEmailComponent = typeof UserEmailComponentSchema.infer

export const CustomAttributesComponentSchema = type({
  licenseType: LicenseTypeSchema.describe('The license type of the user'),
})
  .describe(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  )
  .configure({ ref: 'CustomAttributesComponent' })

export type CustomAttributesComponent = typeof CustomAttributesComponentSchema.infer

export const CreateUserSCIMRequestRequestSchema = type({
  schemas: type('string[]').describe('The user schemas supported by the SCIM provider'),
  'externalId?': type('string').describe("The external ID of the user (user's scim id)"),
  userName: type('string').describe('The username for the user which is their email address'),
  active: type('boolean').describe('Whether the user is active'),
  name: UserNameComponentSchema.describe("The user's name components"),
  emails: type(UserEmailComponentSchema).array().describe("The user's email addresses"),
  'urn:ietf:params:scim:schemas:extension:dbtLabs:2.0:User?':
    CustomAttributesComponentSchema.describe(
      "Custom attributes for the user. This is where licenseType will be stored. When omitted, the account's default license type is used.",
    ),
})
  .describe(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  )
  .configure({ ref: 'CreateUserSCIMRequestRequest' })

export type CreateUserSCIMRequestRequest = typeof CreateUserSCIMRequestRequestSchema.infer

export const PostgresCredentialsRequestSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  type: ConnectionTypeEnumSchema,
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  threads: 'number.integer',
  username: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  default_schema: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  target_name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'password?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'adapter_version?': AdapterVersionEnumSchema.describe(
    'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
  ),
}).configure({ ref: 'PostgresCredentialsRequest' })

export type PostgresCredentialsRequest = typeof PostgresCredentialsRequestSchema.infer

export const RedshiftCredentialsAuthTypeEnumSchema = type("'password' | 'external_oauth'")
  .describe('* `password` - PASSWORD\n* `external_oauth` - OAUTH')
  .configure({ ref: 'RedshiftCredentialsAuthTypeEnum' })

export type RedshiftCredentialsAuthTypeEnum = typeof RedshiftCredentialsAuthTypeEnumSchema.infer

export const RedshiftCredentialsRequestSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  type: ConnectionTypeEnumSchema,
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  threads: 'number.integer',
  auth_type: RedshiftCredentialsAuthTypeEnumSchema,
  'username?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  default_schema: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  target_name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'password?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'adapter_version?': AdapterVersionEnumSchema.describe(
    'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
  ),
}).configure({ ref: 'RedshiftCredentialsRequest' })

export type RedshiftCredentialsRequest = typeof RedshiftCredentialsRequestSchema.infer

export const SnowflakeCredentialsAuthTypeEnumSchema = type(
  "'password' | 'keypair' | 'sso' | 'external_oauth'",
)
  .describe(
    '* `password` - PASSWORD\n* `keypair` - KEYPAIR\n* `sso` - SSO\n* `external_oauth` - EXTERNAL_OAUTH',
  )
  .configure({ ref: 'SnowflakeCredentialsAuthTypeEnum' })

export type SnowflakeCredentialsAuthTypeEnum = typeof SnowflakeCredentialsAuthTypeEnumSchema.infer

export const SnowflakeCredentialsRequestSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  type: ConnectionTypeEnumSchema,
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  threads: 'number.integer',
  auth_type: SnowflakeCredentialsAuthTypeEnumSchema,
  schema: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'user?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  target_name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'role?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'database?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'warehouse?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  '_refresh_token?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'password?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'private_key?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'private_key_passphrase?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'adapter_version?': AdapterVersionEnumSchema.describe(
    'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
  ),
}).configure({ ref: 'SnowflakeCredentialsRequest' })

export type SnowflakeCredentialsRequest = typeof SnowflakeCredentialsRequestSchema.infer

export const EncryptedJSONValueRequestSchema = type({
  '_ciphertext?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).configure({ ref: 'EncryptedJSONValueRequest' })

export type EncryptedJSONValueRequest = typeof EncryptedJSONValueRequestSchema.infer

export const DbtAdapterCredentialsRequestSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  type: ConnectionTypeEnumSchema,
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  threads: 'number.integer',
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'credential_details?': EncryptedJSONValueRequestSchema,
  target_name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'adapter_version?': AdapterVersionEnumSchema.describe(
    'The version of the adapter used to create this connection. Can use instead of adapter_id. Please note that Clickhouse is in private beta; to request access, contact your account representative.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
  ),
}).configure({ ref: 'DbtAdapterCredentialsRequest' })

export type DbtAdapterCredentialsRequest = typeof DbtAdapterCredentialsRequestSchema.infer

export const CredentialsRequestRequestSchema = type(
  type(
    type(
      type(type(PostgresCredentialsRequestSchema).and({ type: "'postgres'" })).or(
        type(RedshiftCredentialsRequestSchema).and({ type: "'redshift'" }),
      ),
    ).or(type(SnowflakeCredentialsRequestSchema).and({ type: "'snowflake'" })),
  ).or(type(BigqueryCredentialsRequestSchema).and({ type: "'bigquery'" })),
)
  .or(type(DbtAdapterCredentialsRequestSchema).and({ type: "'adapter'" }))
  .configure({ ref: 'CredentialsRequestRequest' })

export type CredentialsRequestRequest = typeof CredentialsRequestRequestSchema.infer

export const PostgresCredentialsSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  type: ConnectionTypeEnumSchema,
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  threads: 'number.integer',
  username: 'string',
  default_schema: 'string',
  target_name: 'string',
  'adapter_version?': AdapterVersionEnumSchema.describe(
    'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
  ),
}).configure({ ref: 'PostgresCredentials' })

export type PostgresCredentials = typeof PostgresCredentialsSchema.infer

export const RedshiftCredentialsSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  type: ConnectionTypeEnumSchema,
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  threads: 'number.integer',
  auth_type: RedshiftCredentialsAuthTypeEnumSchema,
  'username?': 'string',
  default_schema: 'string',
  target_name: 'string',
  'adapter_version?': AdapterVersionEnumSchema.describe(
    'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
  ),
}).configure({ ref: 'RedshiftCredentials' })

export type RedshiftCredentials = typeof RedshiftCredentialsSchema.infer

export const SnowflakeCredentialsSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  type: ConnectionTypeEnumSchema,
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  threads: 'number.integer',
  auth_type: SnowflakeCredentialsAuthTypeEnumSchema,
  schema: 'string',
  'user?': 'string',
  target_name: 'string',
  'role?': 'string',
  'database?': 'string',
  'warehouse?': 'string',
  '_refresh_token?': 'string',
  'adapter_version?': AdapterVersionEnumSchema.describe(
    'The version of the adapter used to create this connection. Can use instead of adapter_id.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
  ),
}).configure({ ref: 'SnowflakeCredentials' })

export type SnowflakeCredentials = typeof SnowflakeCredentialsSchema.infer

export const DbtAdapterCredentialsSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  type: ConnectionTypeEnumSchema,
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  threads: 'number.integer',
  'adapter_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  target_name: 'string',
  'adapter_version?': AdapterVersionEnumSchema.describe(
    'The version of the adapter used to create this connection. Can use instead of adapter_id. Please note that Clickhouse is in private beta; to request access, contact your account representative.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
  ),
}).configure({ ref: 'DbtAdapterCredentials' })

export type DbtAdapterCredentials = typeof DbtAdapterCredentialsSchema.infer

export const CredentialsResponseSchema = type(
  type(
    type(
      type(type(PostgresCredentialsSchema).and({ type: "'postgres'" })).or(
        type(RedshiftCredentialsSchema).and({ type: "'redshift'" }),
      ),
    ).or(type(SnowflakeCredentialsSchema).and({ type: "'snowflake'" })),
  ).or(type(BigqueryCredentialsSchema).and({ type: "'bigquery'" })),
)
  .or(type(DbtAdapterCredentialsSchema).and({ type: "'adapter'" }))
  .configure({ ref: 'CredentialsResponse' })

export type CredentialsResponse = typeof CredentialsResponseSchema.infer

export const CredentialsResponseEnvelopedSchema = type({
  data: CredentialsResponseSchema,
  status: ResponseStatusSchema,
}).configure({ ref: 'CredentialsResponseEnveloped' })

export type CredentialsResponseEnveloped = typeof CredentialsResponseEnvelopedSchema.infer

export const CredentialsResponseListSchema = type(
  type(
    type(
      type(type(PostgresCredentialsSchema).and({ type: "'postgres'" })).or(
        type(RedshiftCredentialsSchema).and({ type: "'redshift'" }),
      ),
    ).or(type(SnowflakeCredentialsSchema).and({ type: "'snowflake'" })),
  ).or(type(BigqueryCredentialsSchema).and({ type: "'bigquery'" })),
)
  .or(type(DbtAdapterCredentialsSchema).and({ type: "'adapter'" }))
  .configure({ ref: 'CredentialsResponseList' })

export type CredentialsResponseList = typeof CredentialsResponseListSchema.infer

export const CredentialsResponseListEnvelopedSchema = type({
  data: type(CredentialsResponseListSchema).array(),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
}).configure({ ref: 'CredentialsResponseListEnveloped' })

export type CredentialsResponseListEnveloped = typeof CredentialsResponseListEnvelopedSchema.infer

export const ResponseDataSchema = type({
  message: 'string',
  new_var_ids: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
  'failures?': type('unknown').describe(
    'This field will detail specific failures within a single environment variable you are attempting to create.',
  ),
}).configure({ ref: 'ResponseData' })

export type ResponseData = typeof ResponseDataSchema.infer

export const CustomEnvironmentVariableBulkResponseSchema = type({
  'status?': 'string',
  'status_code?': 'number.integer',
  'key_name?': 'string',
  'data?': ResponseDataSchema,
}).configure({ ref: 'CustomEnvironmentVariableBulkResponse' })

export type CustomEnvironmentVariableBulkResponse =
  typeof CustomEnvironmentVariableBulkResponseSchema.infer

export const CustomEnvironmentVariableBulkResponseFailResponseSchema = type({
  'status?': 'string',
  'status_code?': 'number.integer',
  'key_name?': 'string',
  'reason?': 'string',
}).configure({ ref: 'CustomEnvironmentVariableBulkResponseFailResponse' })

export type CustomEnvironmentVariableBulkResponseFailResponse =
  typeof CustomEnvironmentVariableBulkResponseFailResponseSchema.infer

export const CustomEnvironmentVariableBulkResponseFailListEnvelopedSchema = type({
  data: type(CustomEnvironmentVariableBulkResponseFailResponseSchema).array(),
  status: ResponseStatusSchema,
}).configure({ ref: 'CustomEnvironmentVariableBulkResponseFailListEnveloped' })

export type CustomEnvironmentVariableBulkResponseFailListEnveloped =
  typeof CustomEnvironmentVariableBulkResponseFailListEnvelopedSchema.infer

export const CustomEnvironmentVariableBulkResponseListEnvelopedSchema = type({
  data: type(CustomEnvironmentVariableBulkResponseSchema).array(),
  status: ResponseStatusSchema,
}).configure({ ref: 'CustomEnvironmentVariableBulkResponseListEnveloped' })

export type CustomEnvironmentVariableBulkResponseListEnveloped =
  typeof CustomEnvironmentVariableBulkResponseListEnvelopedSchema.infer

export const CustomEnvironmentVariableTypeEnumSchema = type(
  "'project' | 'environment' | 'job' | 'user'",
)
  .describe('* `project` - project\n* `environment` - environment\n* `job` - job\n* `user` - user')
  .configure({ ref: 'CustomEnvironmentVariableTypeEnum' })

export type CustomEnvironmentVariableTypeEnum = typeof CustomEnvironmentVariableTypeEnumSchema.infer

export const Type76eEnumSchema = type("'development' | 'deployment'")
  .describe('* `development` - DEVELOPMENT\n* `deployment` - DEPLOYMENT')
  .configure({ ref: 'Type76eEnum' })

export type Type76eEnum = typeof Type76eEnumSchema.infer

export const DeploymentTypeEnumSchema = type("'production' | 'staging'")
  .describe('* `production` - production\n* `staging` - staging')
  .configure({ ref: 'DeploymentTypeEnum' })

export type DeploymentTypeEnum = typeof DeploymentTypeEnumSchema.infer

export const EnvironmentV3Schema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the environment is associated with'),
  project_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The project the environment is associated with'),
  'credentials_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The id of the associated credentials. Null for development environments. Must be included when updating a deployment environment or the value will be reset to null.',
    ),
  'connection_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The id of the associated connection. Must be included when updating an environment or the value will be reset to null.',
    ),
  'extended_attributes_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  name: type('string').describe('The name of the environment'),
  dbt_version: type('string').describe('The default dbt Version to use for this environment'),
  type: Type76eEnumSchema,
  use_custom_branch: 'boolean',
  'custom_branch?': 'string',
  supports_docs: 'boolean',
  'deployment_type?': DeploymentTypeEnumSchema,
  'enable_model_query_history?': 'boolean',
  'enable_dbt_state?': 'boolean',
  enable_dbt_state_model_lock: 'boolean',
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  'primary_profile_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of the primary profile for this environment'),
}).configure({ ref: 'EnvironmentV3' })

export type EnvironmentV3 = typeof EnvironmentV3Schema.infer

export const CustomEnvironmentVariableResponseSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
  'type?': CustomEnvironmentVariableTypeEnumSchema,
  'user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'environment_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'job_definition_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'display_value?': 'string',
  'state?': type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  environment: EnvironmentV3Schema,
}).configure({ ref: 'CustomEnvironmentVariableResponse' })

export type CustomEnvironmentVariableResponse = typeof CustomEnvironmentVariableResponseSchema.infer

export const CustomEnvironmentVariableEnvelopedSchema = type({
  data: CustomEnvironmentVariableResponseSchema,
  status: ResponseStatusSchema,
}).configure({ ref: 'CustomEnvironmentVariableEnveloped' })

export type CustomEnvironmentVariableEnveloped =
  typeof CustomEnvironmentVariableEnvelopedSchema.infer

export const CustomEnvironmentVariableRequestSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  project_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  type: CustomEnvironmentVariableTypeEnumSchema,
  'user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'environment_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'job_definition_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'raw_value?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'display_value?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'state?': type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
}).configure({ ref: 'CustomEnvironmentVariableRequest' })

export type CustomEnvironmentVariableRequest = typeof CustomEnvironmentVariableRequestSchema.infer

export const DbtAdapterResponseSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'created_by_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'created_by_service_token_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'adapter_version?': AdapterVersionEnumSchema,
  'metadata_json?': 'unknown',
  'state?': type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'DbtAdapterResponse' })

export type DbtAdapterResponse = typeof DbtAdapterResponseSchema.infer

export const DbtAdapterEnvelopedSchema = type({
  data: DbtAdapterResponseSchema,
  status: ResponseStatusSchema,
}).configure({ ref: 'DbtAdapterEnveloped' })

export type DbtAdapterEnveloped = typeof DbtAdapterEnvelopedSchema.infer

export const DbtAdapterRequestSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  project_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'created_by_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'created_by_service_token_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  adapter_version: AdapterVersionEnumSchema,
  metadata_json: 'unknown',
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
}).configure({ ref: 'DbtAdapterRequest' })

export type DbtAdapterRequest = typeof DbtAdapterRequestSchema.infer

export const DeleteSubscriptionResponseDataSchema = type({ id: 'string' }).configure({
  ref: 'DeleteSubscriptionResponseData',
})

export type DeleteSubscriptionResponseData = typeof DeleteSubscriptionResponseDataSchema.infer

export const DeleteSubscriptionResponseStatusSchema = type({
  code: 'number.integer',
  is_success: 'boolean',
}).configure({ ref: 'DeleteSubscriptionResponseStatus' })

export type DeleteSubscriptionResponseStatus = typeof DeleteSubscriptionResponseStatusSchema.infer

export const DeleteSubscriptionResponseEnvelopeSchema = type({
  data: DeleteSubscriptionResponseDataSchema,
  status: DeleteSubscriptionResponseStatusSchema,
}).configure({ ref: 'DeleteSubscriptionResponseEnvelope' })

export type DeleteSubscriptionResponseEnvelope =
  typeof DeleteSubscriptionResponseEnvelopeSchema.infer

export const DeployKeySchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  public_key: 'string',
  'state?': type('number.integer').describe('(Deprecated)'),
}).configure({ ref: 'DeployKey' })

export type DeployKey = typeof DeployKeySchema.infer

export const DetailAccountUserResponseSchema = type({
  'status?': StatusSchema,
  data: AccountUserSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
}).configure({ ref: 'DetailAccountUserResponse' })

export type DetailAccountUserResponse = typeof DetailAccountUserResponseSchema.infer

export const DetailCreateAccountScopedPATResponseSchema = type({
  'status?': StatusSchema,
  data: CreateAccountScopedPATSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
}).configure({ ref: 'DetailCreateAccountScopedPATResponse' })

export type DetailCreateAccountScopedPATResponse =
  typeof DetailCreateAccountScopedPATResponseSchema.infer

export const DetailCreateSCIMTokenResponseSchema = type({
  'status?': StatusSchema,
  data: CreateSCIMTokenSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
}).configure({ ref: 'DetailCreateSCIMTokenResponse' })

export type DetailCreateSCIMTokenResponse = typeof DetailCreateSCIMTokenResponseSchema.infer

export const DetailCreateServiceTokenResponseSchema = type({
  'status?': StatusSchema,
  data: CreateServiceTokenSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
}).configure({ ref: 'DetailCreateServiceTokenResponse' })

export type DetailCreateServiceTokenResponse = typeof DetailCreateServiceTokenResponseSchema.infer

export const FavoriteAssetSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The project ID the favorited asset is associated with. Can be null for data warehouse assets.',
    ),
  'environment_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The environment ID the favorited asset is associated with'),
  asset_id: type('string').describe('The asset ID of the favorited asset'),
  name: type('string').describe('The name of the favorited asset'),
  platform: type('string').describe('The platform of the favorited asset'),
  'asset_type?': type('string').describe('The resource type of the favorited asset'),
}).configure({ ref: 'FavoriteAsset' })

export type FavoriteAsset = typeof FavoriteAssetSchema.infer

export const DetailFavoriteAssetResponseSchema = type({
  'status?': StatusSchema,
  data: FavoriteAssetSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
}).configure({ ref: 'DetailFavoriteAssetResponse' })

export type DetailFavoriteAssetResponse = typeof DetailFavoriteAssetResponseSchema.infer

export const GithubApplicationSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  app_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  github_base_url: 'string',
  github_api_url: 'string',
  'install_url?': 'string',
  client_id: 'string',
  oauth_redirect_uri: 'string',
  'private_link_endpoint_id?': 'string',
}).configure({ ref: 'GithubApplication' })

export type GithubApplication = typeof GithubApplicationSchema.infer

export const DetailGithubApplicationResponseSchema = type({
  'status?': StatusSchema,
  data: GithubApplicationSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
}).configure({ ref: 'DetailGithubApplicationResponse' })

export type DetailGithubApplicationResponse = typeof DetailGithubApplicationResponseSchema.infer

export const MetaComponentSchema = type({
  resourceType: type('string').describe('The resource type of the metadata'),
  location: type('string').describe('The location of the resource'),
  'created?': type('string').describe('The date and time the resource was created'),
  'lastModified?': type('string').describe('The date and time the resource was last modified'),
})
  .describe(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  )
  .configure({ ref: 'MetaComponent' })

export type MetaComponent = typeof MetaComponentSchema.infer

export const GroupSCIMSchema = type({
  id: type('string').describe('The ID of the group'),
  'externalId?': type('string').describe('The external ID of the group'),
  displayName: type('string').describe('The display name of the group'),
  'members?': type(GroupMemberComponentSchema).array().describe('The members of the group'),
  meta: MetaComponentSchema.describe('The metadata of the group'),
  'schemas?': 'unknown[]',
}).configure({ ref: 'GroupSCIM' })

export type GroupSCIM = typeof GroupSCIMSchema.infer

export const DetailGroupSCIMResponseSchema = type({
  'status?': StatusSchema,
  data: GroupSCIMSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
}).configure({ ref: 'DetailGroupSCIMResponse' })

export type DetailGroupSCIMResponse = typeof DetailGroupSCIMResponseSchema.infer

export const LineageIntegrationSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("The integration's ID"),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the integration is associated with'),
  project_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The project the integration is associated with'),
  name: type('string').describe('The name of the integration'),
}).configure({ ref: 'LineageIntegration' })

export type LineageIntegration = typeof LineageIntegrationSchema.infer

export const DetailLineageIntegrationResponseSchema = type({
  'status?': StatusSchema,
  data: LineageIntegrationSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
}).configure({ ref: 'DetailLineageIntegrationResponse' })

export type DetailLineageIntegrationResponse = typeof DetailLineageIntegrationResponseSchema.infer

export const SCIMConfigSchema = type({
  enabled: 'boolean',
  manual_updates_allowed: 'boolean',
  scim_controlled_license_type: 'boolean',
}).configure({ ref: 'SCIMConfig' })

export type SCIMConfig = typeof SCIMConfigSchema.infer

export const DetailSCIMConfigResponseSchema = type({
  'status?': StatusSchema,
  data: SCIMConfigSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
}).configure({ ref: 'DetailSCIMConfigResponse' })

export type DetailSCIMConfigResponse = typeof DetailSCIMConfigResponseSchema.infer

export const SCIMListSchema = type({
  'schemas?': type('string[]').describe('The SCIM schema of the response'),
  totalResults: type('number.integer').describe('The total number of results'),
  startIndex: type('number.integer').describe('The start index of the results'),
  itemsPerPage: type('number.integer').describe('The number of results per page'),
  Resources: type('unknown[]').describe('The list of resources'),
}).configure({ ref: 'SCIMList' })

export type SCIMList = typeof SCIMListSchema.infer

export const DetailSCIMListResponseSchema = type({
  'status?': StatusSchema,
  data: SCIMListSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
}).configure({ ref: 'DetailSCIMListResponse' })

export type DetailSCIMListResponse = typeof DetailSCIMListResponseSchema.infer

export const SCIMSchemaExtensionSchema = type({
  schema: type('string').describe('The URI of an extension schema supported by the resource type'),
  required: type('boolean').describe(
    'Whether the extension schema is required for the resource type',
  ),
}).configure({ ref: 'SCIMSchemaExtension' })

export type SCIMSchemaExtension = typeof SCIMSchemaExtensionSchema.infer

export const SCIMResourceTypeSchema = type({
  'schemas?': type('string[]').describe('The SCIM schema of the resource type'),
  id: type('string').describe('The ID of the resource type'),
  name: type('string').describe('The name of the resource type'),
  endpoint: type('string').describe('The endpoint to access the resource type'),
  description: type('string').describe('The description of the resource type'),
  schema: type('string').describe('The schema of the resource type'),
  'schemaExtensions?': type(SCIMSchemaExtensionSchema)
    .array()
    .describe('The extension schemas supported by the resource type'),
  meta: MetaComponentSchema.describe('The metadata of the resource type'),
}).configure({ ref: 'SCIMResourceType' })

export type SCIMResourceType = typeof SCIMResourceTypeSchema.infer

export const DetailSCIMResourceTypeResponseSchema = type({
  'status?': StatusSchema,
  data: SCIMResourceTypeSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
}).configure({ ref: 'DetailSCIMResourceTypeResponse' })

export type DetailSCIMResourceTypeResponse = typeof DetailSCIMResourceTypeResponseSchema.infer

export const SCIMTokenSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  name: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_used?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'SCIMToken' })

export type SCIMToken = typeof SCIMTokenSchema.infer

export const DetailSCIMTokenResponseSchema = type({
  'status?': StatusSchema,
  data: SCIMTokenSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
}).configure({ ref: 'DetailSCIMTokenResponse' })

export type DetailSCIMTokenResponse = typeof DetailSCIMTokenResponseSchema.infer

export const ServiceTokenSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the service token is associated with'),
  uid: type('string').describe('The unique identifier for the service token'),
  name: type('string').describe('The name of the service token'),
  state: type('number.integer').describe(
    'The liveness state of the service token. A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  'permission_grants?': type(ServiceTokenPermissionGrantSchema)
    .array()
    .describe('The permissions to be assigned to the service token'),
  'last_used?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the service token was last used'),
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the token stops authenticating. Null means it never expires.'),
  'semantic_layer_credentials?': type(type({}))
    .array()
    .describe('The semantic layer credentials associated with the service token'),
  'metadata_only?': type('boolean').describe(
    'Deprecated. Use the metadata_only permission set instead.',
  ),
  'webhooks_only?': 'boolean',
  'service_principal_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The service principal the token acts as, if any.'),
  'is_expired?': 'boolean',
}).configure({ ref: 'ServiceToken' })

export type ServiceToken = typeof ServiceTokenSchema.infer

export const DetailServiceTokenResponseSchema = type({
  'status?': StatusSchema,
  data: ServiceTokenSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
}).configure({ ref: 'DetailServiceTokenResponse' })

export type DetailServiceTokenResponse = typeof DetailServiceTokenResponseSchema.infer

export const UserGroupComponentSchema = type({
  id: type('string').describe('The ID of the group'),
  'externalId?': type('string').describe('The external ID of the group'),
  displayName: type('string').describe('The display name of the group'),
  'members?': type(GroupMemberComponentSchema).array().describe('The members of the group'),
  meta: MetaComponentSchema.describe('The metadata of the group'),
  'schemas?': 'unknown[]',
  value: type('string').describe('The ID of the group'),
  display: type('string').describe('The display name of the group'),
}).configure({ ref: 'UserGroupComponent' })

export type UserGroupComponent = typeof UserGroupComponentSchema.infer

export const UserSCIMSchema = type({
  id: type('string').describe('The unique identifier for the user'),
  'externalId?': type('string').describe("The external ID of the user (user's scim id)"),
  userName: type('string').describe('The username for the user which is their email address'),
  active: type('boolean').describe('Whether the user is active'),
  'schemas?': type('string[]').describe('The schemas supported by the SCIM provider'),
  name: UserNameComponentSchema.describe("The user's name components"),
  emails: type(UserEmailComponentSchema).array().describe("The user's email addresses"),
  'groups?': type(UserGroupComponentSchema).array().describe('The groups the user belongs to'),
  meta: MetaComponentSchema.describe('The metadata for the user'),
  'urn:ietf:params:scim:schemas:extension:dbtLabs:2.0:User?':
    CustomAttributesComponentSchema.describe(
      'Custom attributes for the user. This is where licenseType will be stored',
    ),
}).configure({ ref: 'UserSCIM' })

export type UserSCIM = typeof UserSCIMSchema.infer

export const DetailUserSCIMResponseSchema = type({
  'status?': StatusSchema,
  data: UserSCIMSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
}).configure({ ref: 'DetailUserSCIMResponse' })

export type DetailUserSCIMResponse = typeof DetailUserSCIMResponseSchema.infer

export const ViewEnumSchema = type("'all' | 'enabled'").configure({ ref: 'ViewEnum' })

export type ViewEnum = typeof ViewEnumSchema.infer

export const DisableEnvironmentOverridesBodyRequestSchema = type('unknown | unknown')
  .describe(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  )
  .configure({ ref: 'DisableEnvironmentOverridesBodyRequest' })

export type DisableEnvironmentOverridesBodyRequest =
  typeof DisableEnvironmentOverridesBodyRequestSchema.infer

export const TargetDbtVersionEnumSchema = type("'latest'").configure({
  ref: 'TargetDbtVersionEnum',
})

export type TargetDbtVersionEnum = typeof TargetDbtVersionEnumSchema.infer

export const EnableEnvironmentOverridesBodyRequestSchema = type('unknown | unknown')
  .describe(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  )
  .configure({ ref: 'EnableEnvironmentOverridesBodyRequest' })

export type EnableEnvironmentOverridesBodyRequest =
  typeof EnableEnvironmentOverridesBodyRequestSchema.infer

export const EnableIPRestrictionsBodyRequestSchema = type({
  enabled: 'boolean',
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Read-only, ignored.'),
  'state?': type('number.integer').describe('Read-only, ignored.'),
  '+': 'reject',
})
  .describe('Turns IP restrictions on or off for the account.')
  .configure({ ref: 'EnableIPRestrictionsBodyRequest' })

export type EnableIPRestrictionsBodyRequest = typeof EnableIPRestrictionsBodyRequestSchema.infer

export const EncryptedJSONValueSchema = type({ '_ciphertext?': 'string' }).configure({
  ref: 'EncryptedJSONValue',
})

export type EncryptedJSONValue = typeof EncryptedJSONValueSchema.infer

export const EntraExtraDataSchema = type({ application_id_uri: 'string' }).configure({
  ref: 'EntraExtraData',
})

export type EntraExtraData = typeof EntraExtraDataSchema.infer

export const EntraExtraDataRequestSchema = type({
  application_id_uri: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).configure({ ref: 'EntraExtraDataRequest' })

export type EntraExtraDataRequest = typeof EntraExtraDataRequestSchema.infer

export const EnvVarValueSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'value?': 'string',
})
  .describe('A single environment variable override: its database ID and display value.')
  .configure({ ref: 'EnvVarValue' })

export type EnvVarValue = typeof EnvVarValueSchema.infer

export const EnvVarEnvironmentDataSchema = type({
  environments: type('string[]').describe(
    "Ordered list of environment names (includes 'project' as the first entry).",
  ),
  variables: type({ '[string]': type({ '[string]': EnvVarValueSchema }) }).describe(
    "Dict keyed by variable name. Each value is a dict keyed by environment name (or 'project') mapping to {id, value} pairs.",
  ),
}).configure({ ref: 'EnvVarEnvironmentData' })

export type EnvVarEnvironmentData = typeof EnvVarEnvironmentDataSchema.infer

export const EnvVarEnvironmentResponseSchema = type({
  'status?': StatusSchema,
  data: EnvVarEnvironmentDataSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
})
  .describe('Response envelope for the environment/ environment-variable endpoint.')
  .configure({ ref: 'EnvVarEnvironmentResponse' })

export type EnvVarEnvironmentResponse = typeof EnvVarEnvironmentResponseSchema.infer

export const EnvVarJobScopeMapSchema = type({
  'project?': EnvVarValueSchema,
  'environment?': EnvVarValueSchema,
  'job?': EnvVarValueSchema,
})
  .describe(
    'Overrides for a single variable on the job/ endpoint.\n\nEach scope is optional because a variable may only be set at some levels.',
  )
  .configure({ ref: 'EnvVarJobScopeMap' })

export type EnvVarJobScopeMap = typeof EnvVarJobScopeMapSchema.infer

export const EnvVarJobResponseSchema = type({
  'status?': StatusSchema,
  data: type({ '[string]': EnvVarJobScopeMapSchema }),
  'extra?': type({}),
  'error_code?': 'number.integer',
})
  .describe(
    'Response envelope for the job/ environment-variable endpoint.\n\n``data`` is a dict keyed by variable name, where each value is a dict keyed by\nscope (``project``, ``environment``, ``job``) mapping to ``{id, value}`` pairs.',
  )
  .configure({ ref: 'EnvVarJobResponse' })

export type EnvVarJobResponse = typeof EnvVarJobResponseSchema.infer

export const EnvVarUserScopeMapSchema = type({
  'project?': EnvVarValueSchema,
  'environment?': EnvVarValueSchema,
  'user?': EnvVarValueSchema,
})
  .describe(
    'Overrides for a single variable on the user/ endpoint.\n\nEach scope is optional because a variable may only be set at some levels.',
  )
  .configure({ ref: 'EnvVarUserScopeMap' })

export type EnvVarUserScopeMap = typeof EnvVarUserScopeMapSchema.infer

export const EnvVarUserResponseSchema = type({
  'status?': StatusSchema,
  data: type({ '[string]': EnvVarUserScopeMapSchema }),
  'extra?': type({}),
  'error_code?': 'number.integer',
})
  .describe(
    'Response envelope for the user/ environment-variable endpoint.\n\n``data`` is a dict keyed by variable name, where each value is a dict keyed by\nscope (``project``, ``environment``, ``user``) mapping to ``{id, value}`` pairs.',
  )
  .configure({ ref: 'EnvVarUserResponse' })

export type EnvVarUserResponse = typeof EnvVarUserResponseSchema.infer

export const EnvironmentOverrideResultResourceSchema = type({
  'migration_target?': type('string | null').describe(
    'Current override target; null when disabled.',
  ),
  migration_enabled: type('boolean').describe('Whether an override target is set.'),
  'migration_change_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      'ID of the current upgrade or revert. Trial results only count runs attributed to this change. Null when the environment has never been upgraded.',
    ),
  'migration_changed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'When the current change was made; null when the environment has never been upgraded.',
    ),
  environment_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  changed: 'boolean',
}).configure({ ref: 'EnvironmentOverrideResultResource' })

export type EnvironmentOverrideResultResource = typeof EnvironmentOverrideResultResourceSchema.infer

export const EnvironmentOverridesResourceSchema = type({
  results: type(EnvironmentOverrideResultResourceSchema).array(),
  changed_environment_count: 'number.integer',
}).configure({ ref: 'EnvironmentOverridesResource' })

export type EnvironmentOverridesResource = typeof EnvironmentOverridesResourceSchema.infer

export const EnvironmentOverridesResponseSchema = type({
  'status?': StatusSchema,
  data: type(EnvironmentOverridesResourceSchema).or(AllEnvironmentOverridesResourceSchema),
  'extra?': type({}),
  'error_code?': 'number.integer',
}).configure({ ref: 'EnvironmentOverridesResponse' })

export type EnvironmentOverridesResponse = typeof EnvironmentOverridesResponseSchema.infer

export const Type24eEnumSchema = type('0 | 1')
  .describe('* `0` - DEFAULT\n* `1` - HYBRID')
  .configure({ ref: 'Type24eEnum' })

export type Type24eEnum = typeof Type24eEnumSchema.infer

export const ProjectSchema = type({
  name: type('string').describe('The name of the project'),
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the project is associated with'),
  'description?': type('string').describe('The description of the project'),
  'connection_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The active connection'),
  'repository_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The active repository'),
  'semantic_layer_config_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The active semantic layer configuration'),
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  'dbt_project_subdirectory?': type('string').describe(
    'The path in the associated repository where a dbt project can be found',
  ),
  'docs_job_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The job used for docs generation'),
  'freshness_job_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The job used for source freshness generation'),
  type: Type24eEnumSchema.describe('The type of the project\n\n* `0` - DEFAULT\n* `1` - HYBRID'),
}).configure({ ref: 'Project' })

export type Project = typeof ProjectSchema.infer

export const EnvironmentV3ResponseSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the environment is associated with'),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The project the environment is associated with'),
  'credentials_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The id of the associated credentials. Null for development environments. Must be included when updating a deployment environment or the value will be reset to null.',
    ),
  'connection_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The id of the associated connection. Must be included when updating an environment or the value will be reset to null.',
    ),
  'extended_attributes_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': type('string').describe('The name of the environment'),
  'dbt_version?': type('string').describe('The default dbt Version to use for this environment'),
  raw_dbt_version: 'string',
  'type?': Type76eEnumSchema,
  'use_custom_branch?': 'boolean',
  'custom_branch?': 'string',
  'supports_docs?': 'boolean',
  'deployment_type?': DeploymentTypeEnumSchema,
  is_deferrable: 'boolean',
  'enable_model_query_history?': 'boolean',
  'enable_dbt_state?': 'boolean',
  'enable_dbt_state_model_lock?': 'boolean',
  'state?': type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  project: ProjectSchema,
  'primary_profile_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of the primary profile for this environment'),
  credentials: PostgresCredentialsSchema,
  fusion_readiness: 'unknown',
}).configure({ ref: 'EnvironmentV3Response' })

export type EnvironmentV3Response = typeof EnvironmentV3ResponseSchema.infer

export const EnvironmentV3EnvelopedSchema = type({
  data: EnvironmentV3ResponseSchema,
  status: ResponseStatusSchema,
}).configure({ ref: 'EnvironmentV3Enveloped' })

export type EnvironmentV3Enveloped = typeof EnvironmentV3EnvelopedSchema.infer

export const EnvironmentV3ListEnvelopedSchema = type({
  data: type(EnvironmentV3ResponseSchema).array(),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
}).configure({ ref: 'EnvironmentV3ListEnveloped' })

export type EnvironmentV3ListEnveloped = typeof EnvironmentV3ListEnvelopedSchema.infer

export const EnvironmentV3RequestSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the environment is associated with'),
  project_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The project the environment is associated with'),
  'credentials_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The id of the associated credentials. Null for development environments. Must be included when updating a deployment environment or the value will be reset to null.',
    ),
  'connection_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The id of the associated connection. Must be included when updating an environment or the value will be reset to null.',
    ),
  'extended_attributes_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The name of the environment'),
  dbt_version: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The default dbt Version to use for this environment'),
  type: Type76eEnumSchema,
  use_custom_branch: 'boolean',
  'custom_branch?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  supports_docs: 'boolean',
  'deployment_type?': DeploymentTypeEnumSchema,
  'enable_model_query_history?': 'boolean',
  'enable_dbt_state?': 'boolean',
  enable_dbt_state_model_lock: 'boolean',
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  'primary_profile_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of the primary profile for this environment'),
}).configure({ ref: 'EnvironmentV3Request' })

export type EnvironmentV3Request = typeof EnvironmentV3RequestSchema.infer

export const EventSchema = type({
  id: 'string',
  subscription_id: 'string',
  account_identifier: 'string',
  job_id: 'string',
  trigger_event_type: 'string',
  payload: 'string',
  http_status_code: 'string',
  account_id: 'string',
}).configure({ ref: 'Event' })

export type Event = typeof EventSchema.infer

export const EventResponseEnvelopeSchema = type({
  data: EventSchema,
  status: WebhookResponseStatusSchema,
}).configure({ ref: 'EventResponseEnvelope' })

export type EventResponseEnvelope = typeof EventResponseEnvelopeSchema.infer

export const ExtendedAttributesSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the extended attributes record'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the parent account'),
  project_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the parent project'),
  extended_attributes: type({}).describe('The key-value pairs stored as extended attributes'),
  'state?': type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
}).configure({ ref: 'ExtendedAttributes' })

export type ExtendedAttributes = typeof ExtendedAttributesSchema.infer

export const ExtendedAttributesCreateBodyRequestSchema = type({
  extended_attributes: type({}).describe(
    'The key-value pairs to be stored as extended attributes. dbt guarantees to support extended attributes up to 4096 bytes in serialized JSON form.',
  ),
})
  .describe(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  )
  .configure({ ref: 'ExtendedAttributesCreateBodyRequest' })

export type ExtendedAttributesCreateBodyRequest =
  typeof ExtendedAttributesCreateBodyRequestSchema.infer

export const ExtendedAttributesResponseSchema = type({
  'status?': StatusSchema,
  data: ExtendedAttributesSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
}).configure({ ref: 'ExtendedAttributesResponse' })

export type ExtendedAttributesResponse = typeof ExtendedAttributesResponseSchema.infer

export const ExtendedAttributesUpdateBodyRequestSchema = type({
  extended_attributes: type({}).describe(
    'The key-value pairs to be stored as extended attributes. dbt guarantees to support extended attributes up to 4096 bytes in serialized JSON form.',
  ),
  'state?': 'number.integer',
})
  .describe(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  )
  .configure({ ref: 'ExtendedAttributesUpdateBodyRequest' })

export type ExtendedAttributesUpdateBodyRequest =
  typeof ExtendedAttributesUpdateBodyRequestSchema.infer

export const FiltersSchema = type({ offset: 'number.integer', limit: 'number.integer' }).configure({
  ref: 'Filters',
})

export type Filters = typeof FiltersSchema.infer

export const GetLineageIntegrationWatchSelectionResponseSchema = type({
  added: type('number.integer').describe('Number of collections additionally being watched'),
  removed: type('number.integer').describe('Number of collections no longer being watched'),
}).configure({ ref: 'GetLineageIntegrationWatchSelectionResponse' })

export type GetLineageIntegrationWatchSelectionResponse =
  typeof GetLineageIntegrationWatchSelectionResponseSchema.infer

export const ReceiptSchema = type({
  id: 'string',
  event_id: 'string',
  subscription_id: 'string',
  dispatched_at: 'string',
  http_status_code: 'string',
  error_info: 'string',
  request_body: 'string',
  request_headers: 'string',
  response_body: 'string',
}).configure({ ref: 'Receipt' })

export type Receipt = typeof ReceiptSchema.infer

export const GetWebhooksReceiptResponseEnvelopeSchema = type({
  data: ReceiptSchema,
  status: WebhookResponseStatusSchema,
}).configure({ ref: 'GetWebhooksReceiptResponseEnvelope' })

export type GetWebhooksReceiptResponseEnvelope =
  typeof GetWebhooksReceiptResponseEnvelopeSchema.infer

export const GitCloneStrategyEnumSchema = type(
  "'azure_active_directory_app' | 'deploy_key' | 'deploy_token' | 'github_app' | 'git_token'",
)
  .describe(
    '* `azure_active_directory_app` - azure_active_directory_app\n* `deploy_key` - deploy_key\n* `deploy_token` - deploy_token\n* `github_app` - github_app\n* `git_token` - git_token',
  )
  .configure({ ref: 'GitCloneStrategyEnum' })

export type GitCloneStrategyEnum = typeof GitCloneStrategyEnumSchema.infer

export const GroupPermissionSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  group_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  all_projects: 'boolean',
  permission_set: PermissionSetEnumSchema,
  'permission_level?': 'number.integer',
  'state?': type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  writable_environment_categories: type('string[]').describe(
    'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
  ),
}).configure({ ref: 'GroupPermission' })

export type GroupPermission = typeof GroupPermissionSchema.infer

export const GroupResponseSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
  'state?': type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  'assign_by_default?': 'boolean',
  'sso_mapping_groups?': 'string[]',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  group_permissions: type(GroupPermissionSchema).array(),
  member_count: 'number.integer',
  scim_managed: 'boolean',
}).configure({ ref: 'GroupResponse' })

export type GroupResponse = typeof GroupResponseSchema.infer

export const GroupEnvelopedSchema = type({
  data: GroupResponseSchema,
  status: ResponseStatusSchema,
}).configure({ ref: 'GroupEnveloped' })

export type GroupEnveloped = typeof GroupEnvelopedSchema.infer

export const GroupListEnvelopedSchema = type({
  data: type(GroupResponseSchema).array(),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
}).configure({ ref: 'GroupListEnveloped' })

export type GroupListEnveloped = typeof GroupListEnvelopedSchema.infer

export const GroupPermissionResponseSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'group_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'all_projects?': 'boolean',
  'permission_set?': PermissionSetEnumSchema,
  'permission_level?': 'number.integer',
  'state?': type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  'writable_environment_categories?': type('string[]').describe(
    'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'GroupPermissionResponse' })

export type GroupPermissionResponse = typeof GroupPermissionResponseSchema.infer

export const GroupPermissionListEnvelopedSchema = type({
  data: type(GroupPermissionResponseSchema).array(),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
}).configure({ ref: 'GroupPermissionListEnveloped' })

export type GroupPermissionListEnveloped = typeof GroupPermissionListEnvelopedSchema.infer

export const GroupPermissionRequestSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  group_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  all_projects: 'boolean',
  permission_set: PermissionSetEnumSchema,
  'permission_level?': 'number.integer',
  'state?': type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  writable_environment_categories: type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .array()
    .describe(
      'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
    ),
}).configure({ ref: 'GroupPermissionRequest' })

export type GroupPermissionRequest = typeof GroupPermissionRequestSchema.infer

export const GroupPermissionListRequestSchema = type({
  '': type(GroupPermissionRequestSchema).array(),
}).configure({ ref: 'GroupPermissionListRequest' })

export type GroupPermissionListRequest = typeof GroupPermissionListRequestSchema.infer

export const GroupRequestSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  assign_by_default: 'boolean',
  'sso_mapping_groups?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
}).configure({ ref: 'GroupRequest' })

export type GroupRequest = typeof GroupRequestSchema.infer

export const HumanReadableDateStrategyTypeEnumSchema = type(
  "'every_day' | 'days_of_week' | 'custom_cron' | 'interval_cron'",
)
  .describe(
    '* `every_day` - every_day\n* `days_of_week` - days_of_week\n* `custom_cron` - custom_cron\n* `interval_cron` - interval_cron',
  )
  .configure({ ref: 'HumanReadableDateStrategyTypeEnum' })

export type HumanReadableDateStrategyTypeEnum = typeof HumanReadableDateStrategyTypeEnumSchema.infer

export const HumanReadableTimeStrategTypeEnumSchema = type("'every_hour' | 'at_exact_hours'")
  .describe('* `every_hour` - every_hour\n* `at_exact_hours` - at_exact_hours')
  .configure({ ref: 'HumanReadableTimeStrategTypeEnum' })

export type HumanReadableTimeStrategTypeEnum = typeof HumanReadableTimeStrategTypeEnumSchema.infer

export const IPRestrictionCidrSchema = type({
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  ip_restriction_rule_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  enabled: 'boolean',
  cidr: 'string',
  'cidr_ipv6?': 'string',
}).configure({ ref: 'IPRestrictionCidr' })

export type IPRestrictionCidr = typeof IPRestrictionCidrSchema.infer

export const IPRestrictionRuleSchema = type({
  name: 'string',
  type: 'number.integer',
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  ip_restriction_rule_set_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  rule_set_enabled: 'boolean',
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'cidrs?': type(IPRestrictionCidrSchema).array(),
  'created_by_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'created_by_service_token_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'description?': 'string',
}).configure({ ref: 'IPRestrictionRule' })

export type IPRestrictionRule = typeof IPRestrictionRuleSchema.infer

export const IPRestrictionRuleResponseSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
  'type?': 'number.integer',
  'state?': type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  'ip_restriction_rule_set_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'rule_set_enabled?': 'boolean',
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'cidrs?': type(IPRestrictionCidrSchema).array(),
  'created_by_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'created_by_service_token_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  enabled_for_service_tokens: 'boolean',
  'description?': 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'IPRestrictionRuleResponse' })

export type IPRestrictionRuleResponse = typeof IPRestrictionRuleResponseSchema.infer

export const IPRestrictionRuleEnvelopedSchema = type({
  data: IPRestrictionRuleResponseSchema,
  status: ResponseStatusSchema,
}).configure({ ref: 'IPRestrictionRuleEnveloped' })

export type IPRestrictionRuleEnveloped = typeof IPRestrictionRuleEnvelopedSchema.infer

export const IPRestrictionRuleListEnvelopedSchema = type({
  data: type(IPRestrictionRuleResponseSchema).array(),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
}).configure({ ref: 'IPRestrictionRuleListEnveloped' })

export type IPRestrictionRuleListEnveloped = typeof IPRestrictionRuleListEnvelopedSchema.infer

export const IPRestrictionRuleSetResponseSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'enabled?': 'boolean',
  'state?': type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  enabled_for_service_tokens: 'boolean',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'IPRestrictionRuleSetResponse' })

export type IPRestrictionRuleSetResponse = typeof IPRestrictionRuleSetResponseSchema.infer

export const IPRestrictionRuleSetEnvelopedSchema = type({
  data: IPRestrictionRuleSetResponseSchema,
  status: ResponseStatusSchema,
}).configure({ ref: 'IPRestrictionRuleSetEnveloped' })

export type IPRestrictionRuleSetEnveloped = typeof IPRestrictionRuleSetEnvelopedSchema.infer

export const IPRestrictionSetValidateSchema = type({ is_valid_for_admin: 'boolean' }).configure({
  ref: 'IPRestrictionSetValidate',
})

export type IPRestrictionSetValidate = typeof IPRestrictionSetValidateSchema.infer

export const TargetCapabilityResourceSchema = type({
  target: type('string').describe('Supported migration target. Currently only latest is offered.'),
  display_name: 'string',
  can_enable: 'boolean',
  'blocked_reason?': type('string | null').describe(
    'Why enabling is blocked: insufficient_permissions or no_legacy_workloads.',
  ),
}).configure({ ref: 'TargetCapabilityResource' })

export type TargetCapabilityResource = typeof TargetCapabilityResourceSchema.infer

export const UnavailableReasonEnumSchema = type("'runs_read_denied' | 'no_change'").configure({
  ref: 'UnavailableReasonEnum',
})

export type UnavailableReasonEnum = typeof UnavailableReasonEnumSchema.infer

export const NullEnumSchema = type('null').configure({ ref: 'NullEnum' })

export type NullEnum = typeof NullEnumSchema.infer

export const MigrationRunCountsResourceSchema = type(
  type({
    succeeded: 'number.integer',
    failed: 'number.integer',
    queued: 'number.integer',
    starting: 'number.integer',
    running: 'number.integer',
    cancelled: 'number.integer',
    unknown: 'number.integer',
    no_qualifying_run: 'number.integer',
  }),
)
  .or('null')
  .configure({ ref: 'MigrationRunCountsResource' })

export type MigrationRunCountsResource = typeof MigrationRunCountsResourceSchema.infer

export const MigrationRunSummaryResourceSchema = type(
  type({
    cohort: CohortEnumSchema,
    job_count: 'number.integer',
    'change_id?': type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    )
      .or('null')
      .describe('Migration change whose attributed runs are counted; null when there is none.'),
    'window_started_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe(
        'When that change was made. Display only: runs are selected by change, not by time.',
      ),
    availability: AvailabilityEnumSchema,
    'unavailable_reason?': type(type(UnavailableReasonEnumSchema).or(NullEnumSchema))
      .or('null')
      .describe('no_change when the environment has never been upgraded.'),
    'counts?': type(MigrationRunCountsResourceSchema).or('null'),
  }),
)
  .or('null')
  .configure({ ref: 'MigrationRunSummaryResource' })

export type MigrationRunSummaryResource = typeof MigrationRunSummaryResourceSchema.infer

export const InventoryEnvironmentSchema = type({
  'migration_target?': type('string | null').describe(
    'Current override target; null when disabled.',
  ),
  migration_enabled: type('boolean').describe('Whether an override target is set.'),
  'migration_change_id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      'ID of the current upgrade or revert. Trial results only count runs attributed to this change. Null when the environment has never been upgraded.',
    ),
  'migration_changed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'When the current change was made; null when the environment has never been upgraded.',
    ),
  environment_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  environment_name: 'string',
  project_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  project_name: 'string',
  environment_type: 'string',
  'deployment_type?': 'string',
  'configured_dbt_version?': 'string',
  baseline_dbt_version: type('string').describe(
    'Resolved version before applying the migration override.',
  ),
  effective_dbt_version: type('string').describe(
    'Resolved version after applying a supported migration override.',
  ),
  is_legacy: 'boolean',
  job_count: 'number.integer',
  legacy_job_count: 'number.integer',
  effective_legacy_job_count: 'number.integer',
  overridden_job_count: 'number.integer',
  can_enable: type('boolean').describe('Whether this actor may enable or replace the override.'),
  can_disable: type('boolean').describe('Whether this actor may disable the override.'),
  'enable_blocked_reason?': type('string | null').describe(
    'insufficient_permissions or no_legacy_workloads; null when enabling is allowed.',
  ),
  'disable_blocked_reason?': type('string | null').describe(
    'insufficient_permissions when the actor cannot disable; null otherwise.',
  ),
  'can_read_runs?': type('boolean').describe('Omitted when include_run_summary is false.'),
  'last_run_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Creation time of the most recent readable run across all current inventory jobs. Omitted when include_run_summary is false.',
    ),
  'resolved_execution_version?': type('string | null').describe(
    'Execution version; currently always equal to effective_dbt_version.',
  ),
  'execution_blocked_reason?': type('string | null').describe('Currently always null.'),
  target_capabilities: type(TargetCapabilityResourceSchema).array(),
  migration_run_summary: type(MigrationRunSummaryResourceSchema)
    .or('null')
    .describe(
      "Outcomes of each baseline legacy job's newest run attributed to the current migration change; null unless include_run_summary is true.",
    ),
}).configure({ ref: 'InventoryEnvironment' })

export type InventoryEnvironment = typeof InventoryEnvironmentSchema.infer

export const OverrideActionCountsResourceSchema = type({
  eligible_environment_count: 'number.integer',
  legacy_job_count: 'number.integer',
  excluded_environment_count: 'number.integer',
}).configure({ ref: 'OverrideActionCountsResource' })

export type OverrideActionCountsResource = typeof OverrideActionCountsResourceSchema.infer

export const OverrideActionPreviewsResourceSchema = type(
  type({
    enable_latest: OverrideActionCountsResourceSchema,
    disable: OverrideActionCountsResourceSchema,
  }),
)
  .or('null')
  .configure({ ref: 'OverrideActionPreviewsResource' })

export type OverrideActionPreviewsResource = typeof OverrideActionPreviewsResourceSchema.infer

export const InventorySummaryResourceSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  compliance: ComplianceSummaryResourceSchema,
  environment_count: type('number.integer').describe(
    'Environment count in the selected worklist, before pagination.',
  ),
  supported_targets: type('string[]').describe(
    'Targets offered for new overrides; currently only latest.',
  ),
  'actions?': type(OverrideActionPreviewsResourceSchema)
    .or('null')
    .describe('Action preview when include_action_counts=true; null otherwise.'),
}).configure({ ref: 'InventorySummaryResource' })

export type InventorySummaryResource = typeof InventorySummaryResourceSchema.infer

export const InventoryEnvironmentExtraDataSchema = type({
  'filters?': V3RequestParamsSchema,
  'order_by?': 'string | string[]',
  pagination: V3ResponsePaginationSchema,
  'migration_summary?': type(InventorySummaryResourceSchema)
    .or('null')
    .describe('Scoped inventory summary when include_summary=true; null otherwise.'),
}).configure({ ref: 'InventoryEnvironmentExtraData' })

export type InventoryEnvironmentExtraData = typeof InventoryEnvironmentExtraDataSchema.infer

export const InventoryEnvironmentResponseSchema = type({
  'status?': StatusSchema,
  data: type(InventoryEnvironmentSchema).array(),
  extra: InventoryEnvironmentExtraDataSchema,
  'error_code?': 'number.integer',
}).configure({ ref: 'InventoryEnvironmentResponse' })

export type InventoryEnvironmentResponse = typeof InventoryEnvironmentResponseSchema.infer

export const VersionGroupEnumSchema = type("'compliant' | 'legacy'").configure({
  ref: 'VersionGroupEnum',
})

export type VersionGroupEnum = typeof VersionGroupEnumSchema.infer

export const LatestJobRunResourceSchema = type(
  type({
    id: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    status: 'number.integer',
    status_humanized: 'string',
    status_message: 'string | null',
  }),
)
  .or('null')
  .configure({ ref: 'LatestJobRunResource' })

export type LatestJobRunResource = typeof LatestJobRunResourceSchema.infer

export const LastJobRunResourceSchema = type(
  type({
    id: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    status: 'number.integer',
    status_humanized: 'string',
    status_message: 'string | null',
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    dbt_version: type('string | null').describe(
      'Version saved on this run; null when execution has not started or the version is unknown.',
    ),
  }),
)
  .or('null')
  .configure({ ref: 'LastJobRunResource' })

export type LastJobRunResource = typeof LastJobRunResourceSchema.infer

export const InventoryJobResourceSchema = type({
  migration_target: 'string | null',
  migration_enabled: type('boolean').describe('Whether an override target is set.'),
  migration_change_id: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  migration_changed_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  job_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  job_name: 'string',
  environment_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  configured_dbt_version: 'string | null',
  baseline_dbt_version: 'string',
  effective_dbt_version: 'string',
  version_source: 'string',
  is_legacy: 'boolean',
  is_effectively_legacy: 'boolean',
  is_overridden: 'boolean',
  is_deactivated: 'boolean',
  version_group: VersionGroupEnumSchema,
  can_read_runs: 'boolean',
  latest_run: type(LatestJobRunResourceSchema)
    .or('null')
    .describe('Newest run attributed to the current migration change; null when there is none.'),
  last_run: type(LastJobRunResourceSchema)
    .or('null')
    .describe(
      'Most recently finished run of any kind, including explicit-version runs and runs before the trial.',
    ),
  resolved_execution_version: 'string | null',
  execution_blocked_reason: 'string | null',
}).configure({ ref: 'InventoryJobResource' })

export type InventoryJobResource = typeof InventoryJobResourceSchema.infer

export const InventoryJobPaginationResourceSchema = type({
  count: 'number.integer',
  total_count: 'number.integer',
  limit: 'number.integer',
  offset: 'number.integer',
}).configure({ ref: 'InventoryJobPaginationResource' })

export type InventoryJobPaginationResource = typeof InventoryJobPaginationResourceSchema.infer

export const InventoryJobGroupPageResourceSchema = type({
  jobs: type(InventoryJobResourceSchema).array(),
  pagination: InventoryJobPaginationResourceSchema,
}).configure({ ref: 'InventoryJobGroupPageResource' })

export type InventoryJobGroupPageResource = typeof InventoryJobGroupPageResourceSchema.infer

export const InventoryJobGroupsSchema = type({
  environment_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  compliant: InventoryJobGroupPageResourceSchema,
  legacy: InventoryJobGroupPageResourceSchema,
}).configure({ ref: 'InventoryJobGroups' })

export type InventoryJobGroups = typeof InventoryJobGroupsSchema.infer

export const InventoryJobGroupsResponseSchema = type({
  'status?': StatusSchema,
  data: InventoryJobGroupsSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
}).configure({ ref: 'InventoryJobGroupsResponse' })

export type InventoryJobGroupsResponse = typeof InventoryJobGroupsResponseSchema.infer

export const InventorySummarySchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  compliance: ComplianceSummaryResourceSchema,
  environment_count: type('number.integer').describe(
    'Environment count in the selected worklist, before pagination.',
  ),
  supported_targets: type('string[]').describe(
    'Targets offered for new overrides; currently only latest.',
  ),
  'actions?': type(OverrideActionPreviewsResourceSchema)
    .or('null')
    .describe('Action preview when include_action_counts=true; null otherwise.'),
}).configure({ ref: 'InventorySummary' })

export type InventorySummary = typeof InventorySummarySchema.infer

export const InventorySummaryResponseSchema = type({
  'status?': StatusSchema,
  data: InventorySummarySchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
}).configure({ ref: 'InventorySummaryResponse' })

export type InventorySummaryResponse = typeof InventorySummaryResponseSchema.infer

export const LicenseTypeEnumSchema = type("'developer' | 'read_only' | 'analyst' | 'it'")
  .describe(
    '* `developer` - DEVELOPER\n* `read_only` - READ_ONLY\n* `analyst` - ANALYST\n* `it` - IT',
  )
  .configure({ ref: 'LicenseTypeEnum' })

export type LicenseTypeEnum = typeof LicenseTypeEnumSchema.infer

export const InviteUsersRequestRequestSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  email_addresses: type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  license_type: LicenseTypeEnumSchema,
  'group_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
}).configure({ ref: 'InviteUsersRequestRequest' })

export type InviteUsersRequestRequest = typeof InviteUsersRequestRequestSchema.infer

export const InviteUsersResponseSchema = type({ 'sent?': 'string[]' }).configure({
  ref: 'InviteUsersResponse',
})

export type InviteUsersResponse = typeof InviteUsersResponseSchema.infer

export const InviteUsersResponseEnvelopedSchema = type({
  data: InviteUsersResponseSchema,
  status: ResponseStatusSchema,
}).configure({ ref: 'InviteUsersResponseEnveloped' })

export type InviteUsersResponseEnveloped = typeof InviteUsersResponseEnvelopedSchema.infer

export const JobDefinitionExecutionSchema = type({ timeout_seconds: 'number.integer' }).configure({
  ref: 'JobDefinitionExecution',
})

export type JobDefinitionExecution = typeof JobDefinitionExecutionSchema.infer

export const JobDefinitionScheduleSchema = type({
  cron: type('string').describe('Cron syntax schedule for the job string'),
  date: HumanReadableDateStrategyTypeEnumSchema,
  time: HumanReadableTimeStrategTypeEnumSchema,
}).configure({ ref: 'JobDefinitionSchedule' })

export type JobDefinitionSchedule = typeof JobDefinitionScheduleSchema.infer

export const JobDefinitionSettingsSchema = type({
  threads: type('number.integer').describe(
    'The maximum number of models to run in parallel in a single dbt run',
  ),
  target_name: type('string').describe(
    'Informational field that can be consumed in dbt project code with `{{ target.name }}`',
  ),
}).configure({ ref: 'JobDefinitionSettings' })

export type JobDefinitionSettings = typeof JobDefinitionSettingsSchema.infer

export const JobDefinitionTriggersSchema = type({
  github_webhook: 'boolean',
  schedule: 'boolean',
  'git_provider_webhook?': 'boolean',
  'on_merge?': 'boolean',
  'custom_branch_only?': type('boolean').describe('(Deprecated)'),
}).configure({ ref: 'JobDefinitionTriggers' })

export type JobDefinitionTriggers = typeof JobDefinitionTriggersSchema.infer

export const JobTypeEnumSchema = type(
  "'ci' | 'scheduled' | 'other' | 'merge' | 'exposure_sync' | 'adaptive' | 'hybrid'",
)
  .describe(
    '* `ci` - ci\n* `scheduled` - scheduled\n* `other` - other\n* `merge` - merge\n* `exposure_sync` - exposure_sync\n* `adaptive` - adaptive\n* `hybrid` - hybrid',
  )
  .configure({ ref: 'JobTypeEnum' })

export type JobTypeEnum = typeof JobTypeEnumSchema.infer

export const JobDefinitionV2Schema = type({
  environment_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  project_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  name: type('string').describe('The name of the job'),
  'description?': 'string',
  generate_docs: type('boolean').describe(
    'When true, `dbt docs generate` will be run at the end of all runs for this Job',
  ),
  run_generate_sources: 'boolean',
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  'dbt_version?': type('string').describe(
    "When set, overrides the dbt_version specified in the Job's Environment",
  ),
  'triggers?': JobDefinitionTriggersSchema,
  settings: JobDefinitionSettingsSchema,
  execution: JobDefinitionExecutionSchema,
  'schedule?': JobDefinitionScheduleSchema,
  'execute_steps?': type('string[]').describe('A list of dbt commands to run'),
  'job_type?': JobTypeEnumSchema,
  'triggers_on_draft_pr?': 'boolean',
  'run_compare_changes?': 'boolean',
  'compare_changes_flags?': type('string').describe(
    'dbt syntax flags to be used for compare changes',
  ),
  'run_lint?': 'boolean',
  'errors_on_lint_failure?': 'boolean',
  'deferring_environment_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'deferring_job_definition_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'cost_optimization_features?': type('string[]').describe(
    'List of cost optimization features to enable for this job.\n            <br/><br/>\n            <b>Valid values:</b>\n            <ul>\n              <li>"state_aware_orchestration" - Enable orchestration that adapts to state changes (Private beta, requires fusion)</li>\n              <li>"efficient_testing" - Aggregate generic tests into a single query and reuse redundant tests (Private beta, requires fusion)</li>\n              <li>"dbt_state" - Enable orchestration that adapts to state changes (does not require fusion)</li>\n              <li>"inherit_environment" - Inherit this job\'s dbt State setting from its environment. Must be sent on its own; it cannot be combined with any other value.</li>\n            </ul>\n            <b>Example:</b> ["dbt_state"]\n            ',
  ),
}).configure({ ref: 'JobDefinitionV2' })

export type JobDefinitionV2 = typeof JobDefinitionV2Schema.infer

export const JobTimezonesSchema = type({
  'timezones?': type('string[]').describe(
    'Sorted IANA timezone names a job schedule may use, including UTC.',
  ),
}).configure({ ref: 'JobTimezones' })

export type JobTimezones = typeof JobTimezonesSchema.infer

export const JobTimezonesResponseSchema = type({
  'status?': StatusSchema,
  data: JobTimezonesSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
}).configure({ ref: 'JobTimezonesResponse' })

export type JobTimezonesResponse = typeof JobTimezonesResponseSchema.infer

export const LicenseMapResponseSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'license_type?': LicenseTypeEnumSchema,
  'state?': type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  'sso_license_mapping_groups?': 'string[]',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'LicenseMapResponse' })

export type LicenseMapResponse = typeof LicenseMapResponseSchema.infer

export const LicenseMapEnvelopedSchema = type({
  data: LicenseMapResponseSchema,
  status: ResponseStatusSchema,
}).configure({ ref: 'LicenseMapEnveloped' })

export type LicenseMapEnveloped = typeof LicenseMapEnvelopedSchema.infer

export const LicenseMapListEnvelopedSchema = type({
  data: type(LicenseMapResponseSchema).array(),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
}).configure({ ref: 'LicenseMapListEnveloped' })

export type LicenseMapListEnveloped = typeof LicenseMapListEnvelopedSchema.infer

export const LicenseMapRequestSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  license_type: LicenseTypeEnumSchema,
  'state?': type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  'sso_license_mapping_groups?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
}).configure({ ref: 'LicenseMapRequest' })

export type LicenseMapRequest = typeof LicenseMapRequestSchema.infer

export const WatchSelectionTypeSchema = type("'folder' | 'dashboard'")
  .describe('An enumeration.')
  .configure({ ref: 'WatchSelectionType' })

export type WatchSelectionType = typeof WatchSelectionTypeSchema.infer

export const WatchSelectionItemSchema = type({
  identifier: 'string',
  name: 'string',
  type: WatchSelectionTypeSchema,
  'watching?': 'boolean',
}).configure({ ref: 'WatchSelectionItem' })

export type WatchSelectionItem = typeof WatchSelectionItemSchema.infer

export const LineageIntegrationCollectionSchema = type({
  collections: type(WatchSelectionItemSchema).array().describe('List of collections'),
}).configure({ ref: 'LineageIntegrationCollection' })

export type LineageIntegrationCollection = typeof LineageIntegrationCollectionSchema.infer

export const LineageIntegrationConfigSchemaSchema = type({}).configure({
  ref: 'LineageIntegrationConfigSchema',
})

export type LineageIntegrationConfigSchema = typeof LineageIntegrationConfigSchemaSchema.infer

export const LineageIntegrationTypeSchema = type("'tableau' | 'powerbi'")
  .describe('An enumeration.')
  .configure({ ref: 'LineageIntegrationType' })

export type LineageIntegrationType = typeof LineageIntegrationTypeSchema.infer

export const ListGithubApplicationResponseSchema = type({
  'status?': StatusSchema,
  data: type(GithubApplicationSchema).array(),
  extra: V3ResponseExtraDataSchema,
  'error_code?': 'number.integer',
}).configure({ ref: 'ListGithubApplicationResponse' })

export type ListGithubApplicationResponse = typeof ListGithubApplicationResponseSchema.infer

export const ListGroupSCIMResponseSchema = type({
  'status?': StatusSchema,
  data: type(GroupSCIMSchema).array(),
  extra: V3ResponseExtraDataSchema,
  'error_code?': 'number.integer',
}).configure({ ref: 'ListGroupSCIMResponse' })

export type ListGroupSCIMResponse = typeof ListGroupSCIMResponseSchema.infer

export const ListLineageIntegrationCollectionResponseSchema = type({
  'status?': StatusSchema,
  data: type(LineageIntegrationCollectionSchema).array(),
  extra: V3ResponseExtraDataSchema,
  'error_code?': 'number.integer',
}).configure({ ref: 'ListLineageIntegrationCollectionResponse' })

export type ListLineageIntegrationCollectionResponse =
  typeof ListLineageIntegrationCollectionResponseSchema.infer

export const ListLineageIntegrationResponseSchema = type({
  'status?': StatusSchema,
  data: type(LineageIntegrationSchema).array(),
  extra: V3ResponseExtraDataSchema,
  'error_code?': 'number.integer',
}).configure({ ref: 'ListLineageIntegrationResponse' })

export type ListLineageIntegrationResponse = typeof ListLineageIntegrationResponseSchema.infer

export const ListSCIMTokenResponseSchema = type({
  'status?': StatusSchema,
  data: type(SCIMTokenSchema).array(),
  extra: V3ResponseExtraDataSchema,
  'error_code?': 'number.integer',
}).configure({ ref: 'ListSCIMTokenResponse' })

export type ListSCIMTokenResponse = typeof ListSCIMTokenResponseSchema.infer

export const ListServiceTokenResponseSchema = type({
  'status?': StatusSchema,
  data: type(ServiceTokenSchema).array(),
  extra: V3ResponseExtraDataSchema,
  'error_code?': 'number.integer',
}).configure({ ref: 'ListServiceTokenResponse' })

export type ListServiceTokenResponse = typeof ListServiceTokenResponseSchema.infer

export const ListUserSCIMResponseSchema = type({
  'status?': StatusSchema,
  data: type(UserSCIMSchema).array(),
  extra: V3ResponseExtraDataSchema,
  'error_code?': 'number.integer',
}).configure({ ref: 'ListUserSCIMResponse' })

export type ListUserSCIMResponse = typeof ListUserSCIMResponseSchema.infer

export const ListWebhooksReceiptsResponseEnvelopeSchema = type({
  data: type(ReceiptSchema).array(),
  status: WebhookResponseStatusSchema,
}).configure({ ref: 'ListWebhooksReceiptsResponseEnvelope' })

export type ListWebhooksReceiptsResponseEnvelope =
  typeof ListWebhooksReceiptsResponseEnvelopeSchema.infer

export const MantleStatusResourceSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  project_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  is_legacy: type('boolean').describe(
    'Whether any environment or job resolves to a pre-1.8 dbt Core version',
  ),
  oldest_legacy_version: type('string | null').describe('Oldest legacy version as "major.minor"'),
  legacy_job_count: type('number.integer').describe(
    'Jobs with an effective legacy version, pinned or inherited',
  ),
  target_dbt_version: type('string').describe('Migration target release track, currently "latest"'),
}).configure({ ref: 'MantleStatusResource' })

export type MantleStatusResource = typeof MantleStatusResourceSchema.infer

export const MantleEligibilitySchema = type({
  project_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  eligible: 'boolean',
  blocked_reason: type(BlockedReasonEnumSchema).or('null'),
  status: type(MantleStatusResourceSchema).or('null'),
}).configure({ ref: 'MantleEligibility' })

export type MantleEligibility = typeof MantleEligibilitySchema.infer

export const MantleEligibilityResponseSchema = type({
  'status?': StatusSchema,
  data: type(MantleEligibilitySchema).array(),
  'extra?': type({}),
  'error_code?': 'number.integer',
}).configure({ ref: 'MantleEligibilityResponse' })

export type MantleEligibilityResponse = typeof MantleEligibilityResponseSchema.infer

export const NotFoundStatusSchema = type({
  'code?': 'number.integer',
  is_success: type('boolean').describe('Whether the request was successful or not'),
  user_message: type('string').describe('End-user friendly success or error message'),
  developer_message: type('string').describe('Developer friendly success or error message'),
}).configure({ ref: 'NotFoundStatus' })

export type NotFoundStatus = typeof NotFoundStatusSchema.infer

export const NotFoundSchema = type({
  'data?': type(type({ '[string]': 'unknown' })).or('null'),
  status: NotFoundStatusSchema,
}).configure({ ref: 'NotFound' })

export type NotFound = typeof NotFoundSchema.infer

export const OAuthConfigurationResponseSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'type?': 'string',
  'name?': 'string',
  'extra_data?': EntraExtraDataSchema,
  'client_id?': 'string',
  'authorize_url?': 'string',
  'token_url?': 'string',
  'redirect_uri?': 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'OAuthConfigurationResponse' })

export type OAuthConfigurationResponse = typeof OAuthConfigurationResponseSchema.infer

export const OAuthConfigurationEnvelopedSchema = type({
  data: OAuthConfigurationResponseSchema,
  status: ResponseStatusSchema,
}).configure({ ref: 'OAuthConfigurationEnveloped' })

export type OAuthConfigurationEnveloped = typeof OAuthConfigurationEnvelopedSchema.infer

export const OAuthConfigurationListEnvelopedSchema = type({
  data: type(OAuthConfigurationResponseSchema).array(),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
}).configure({ ref: 'OAuthConfigurationListEnveloped' })

export type OAuthConfigurationListEnveloped = typeof OAuthConfigurationListEnvelopedSchema.infer

export const OAuthConfigurationRequestSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  type: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'extra_data?': EntraExtraDataRequestSchema,
  'client_id?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'client_secret?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'authorize_url?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'token_url?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'redirect_uri?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).configure({ ref: 'OAuthConfigurationRequest' })

export type OAuthConfigurationRequest = typeof OAuthConfigurationRequestSchema.infer

export const OptionalLineageIntegrationConfigSchemaSchema = type({}).configure({
  ref: 'OptionalLineageIntegrationConfigSchema',
})

export type OptionalLineageIntegrationConfigSchema =
  typeof OptionalLineageIntegrationConfigSchemaSchema.infer

export const PaginationSchema = type({
  total_count: 'number.integer',
  count: 'number.integer',
}).configure({ ref: 'Pagination' })

export type Pagination = typeof PaginationSchema.infer

export const PaginationExtraSchema = type({
  pagination: PaginationSchema,
  filters: FiltersSchema,
}).configure({ ref: 'PaginationExtra' })

export type PaginationExtra = typeof PaginationExtraSchema.infer

export const PaginatedWebhooksEventsSchema = type({
  data: type(EventSchema).array(),
  status: WebhookResponseStatusSchema,
  extra: PaginationExtraSchema,
}).configure({ ref: 'PaginatedWebhooksEvents' })

export type PaginatedWebhooksEvents = typeof PaginatedWebhooksEventsSchema.infer

export const PaginatedWebhooksSubscriptionsSchema = type({
  data: type(SubscriptionSchema).array(),
  status: WebhookResponseStatusSchema,
  extra: PaginationExtraSchema,
}).configure({ ref: 'PaginatedWebhooksSubscriptions' })

export type PaginatedWebhooksSubscriptions = typeof PaginatedWebhooksSubscriptionsSchema.infer

export const PatchGithubApplicationRequestRequestSchema = type({
  'app_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("The GitHub App's ID"),
  'github_base_url?': type('string').describe('The base URL of the GitHub instance'),
  'install_url?': type('string').describe('The URL used to install the GitHub App'),
  'client_id?': type('string').describe('The OAuth client ID for the GitHub App'),
  'client_secret?': type('string').describe('The OAuth client secret for the GitHub App'),
  'private_key?': type('string').describe('The private key for the GitHub App'),
  'private_link_endpoint_id?': type('string').describe(
    'The PrivateLink endpoint used to reach a GitHub Enterprise Server; null unlinks it',
  ),
  '+': 'reject',
})
  .describe(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  )
  .configure({ ref: 'PatchGithubApplicationRequestRequest' })

export type PatchGithubApplicationRequestRequest =
  typeof PatchGithubApplicationRequestRequestSchema.infer

export const PatchOpSchema = type("'add' | 'remove' | 'replace'")
  .describe('An enumeration.')
  .configure({ ref: 'PatchOp' })

export type PatchOp = typeof PatchOpSchema.infer

export const PatchOperationSchema = type({
  op: PatchOpSchema.describe('The operation type'),
  'path?': type('string').describe('The target [sub]attribute of the operation'),
  'value?': type('unknown').describe('The value used by the operation'),
}).configure({ ref: 'PatchOperation' })

export type PatchOperation = typeof PatchOperationSchema.infer

export const PatchGroupSCIMRequestRequestSchema = type({
  Operations: type(PatchOperationSchema).array().describe('The operations to perform'),
  'schemas?': 'unknown[]',
})
  .describe(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  )
  .configure({ ref: 'PatchGroupSCIMRequestRequest' })

export type PatchGroupSCIMRequestRequest = typeof PatchGroupSCIMRequestRequestSchema.infer

export const PatchLineageIntegrationRequestSchema = type({
  'name?': LineageIntegrationTypeSchema.describe('The name of the integration'),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the integration is associated with'),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The project the integration is associated with'),
  'config?': OptionalLineageIntegrationConfigSchemaSchema.describe(
    'The integration configuration for this type of integration',
  ),
  '+': 'reject',
})
  .describe(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  )
  .configure({ ref: 'PatchLineageIntegrationRequest' })

export type PatchLineageIntegrationRequest = typeof PatchLineageIntegrationRequestSchema.infer

export const PostGithubApplicationRequestRequestSchema = type({
  github_base_url: 'string',
  app_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  client_id: 'string',
  private_key: 'string',
  client_secret: 'string',
  'install_url?': 'string',
  'private_link_endpoint_id?': 'string',
  '+': 'reject',
})
  .describe(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  )
  .configure({ ref: 'PostGithubApplicationRequestRequest' })

export type PostGithubApplicationRequestRequest =
  typeof PostGithubApplicationRequestRequestSchema.infer

export const PostLineageIntegrationRequestSchema = type({
  name: LineageIntegrationTypeSchema.describe('The name of the integration'),
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the integration is associated with'),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The project the integration is associated with'),
  'config?': LineageIntegrationConfigSchemaSchema.describe(
    'The integration configuration for this type of integration',
  ),
  '+': 'reject',
})
  .describe(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  )
  .configure({ ref: 'PostLineageIntegrationRequest' })

export type PostLineageIntegrationRequest = typeof PostLineageIntegrationRequestSchema.infer

export const PostLineageIntegrationWatchSelectionRequestSchema = type({
  'to_add?': type(WatchSelectionItemSchema).array().describe('Collections to start watching'),
  'to_remove?': type('string[]').describe('Identifiers of collections to stop watching'),
  '+': 'reject',
})
  .describe(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  )
  .configure({ ref: 'PostLineageIntegrationWatchSelectionRequest' })

export type PostLineageIntegrationWatchSelectionRequest =
  typeof PostLineageIntegrationWatchSelectionRequestSchema.infer

export const PrivateEndpointDetailSchema = type({
  id: type('string').describe('The unique identifier of the Private Endpoint.'),
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the account'),
  state: type('number.integer').describe('The soft-deletion state of the private endpoint record'),
  'name?': type('string').describe('The name of the Private Endpoint.'),
  'type?': type('string').describe('The type of the Private Endpoint.'),
  'private_link_endpoint?': type('string').describe(
    'The PrivateLink endpoint (DNS entry that lives in the dbt Cloud VPC.',
  ),
  'cidr_range?': type('string').describe('The CIDR range associated with the Private Endpoint.'),
  'egress_cidr?': type('string').describe(
    'Egress CIDR block associated with the Private Endpoint. Used by the customer to allowlist this PLE in their warehouse.',
  ),
  'endpoint_identifier?': type('string').describe("The cloud provider's PrivateLink endpoint ID."),
  'endpoint_state?': type('string').describe('The current state of the Private Endpoint.'),
  'connectivity_status?': type('string').describe(
    'The connectivity status of the Private Endpoint.',
  ),
  'connection_count?': type('number.integer').describe(
    'The number of active connections using this Private Endpoint.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the Private Endpoint was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the Private Endpoint was last updated.'),
  'port?': type('number.integer').describe(
    'The network port associated with the Private Endpoint.',
  ),
  'provisioning_status?': type('string').describe(
    'Current provisioning status of the Private Endpoint, when known.',
  ),
  'provisioning_status_message?': type('string').describe(
    'Customer-facing message describing the current provisioning status, when one is available.',
  ),
}).configure({ ref: 'PrivateEndpointDetail' })

export type PrivateEndpointDetail = typeof PrivateEndpointDetailSchema.infer

export const PrivateEndpointDetailResponseSchema = type({
  'status?': StatusSchema,
  data: PrivateEndpointDetailSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
}).configure({ ref: 'PrivateEndpointDetailResponse' })

export type PrivateEndpointDetailResponse = typeof PrivateEndpointDetailResponseSchema.infer

export const PrivateEndpointListSchema = type({
  id: type('string').describe('The unique identifier of the Private Endpoint.'),
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the account'),
  state: type('number.integer').describe('The soft-deletion state of the private endpoint record'),
  'name?': type('string').describe('The name of the Private Endpoint.'),
  'type?': type('string').describe('The type of the Private Endpoint.'),
  'private_link_endpoint?': type('string').describe(
    'The PrivateLink endpoint (DNS entry that lives in the dbt Cloud VPC.',
  ),
  'cidr_range?': type('string').describe('The CIDR range associated with the Private Endpoint.'),
  'egress_cidr?': type('string').describe(
    'Egress CIDR block associated with the Private Endpoint. Used by the customer to allowlist this PLE in their warehouse.',
  ),
  'endpoint_identifier?': type('string').describe("The cloud provider's PrivateLink endpoint ID."),
  'endpoint_state?': type('string').describe('The current state of the Private Endpoint.'),
  'connectivity_status?': type('string').describe(
    'The connectivity status of the Private Endpoint.',
  ),
  'connection_count?': type('number.integer').describe(
    'The number of active connections using this Private Endpoint.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the Private Endpoint was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the Private Endpoint was last updated.'),
}).configure({ ref: 'PrivateEndpointList' })

export type PrivateEndpointList = typeof PrivateEndpointListSchema.infer

export const PrivateEndpointListResponseSchema = type({
  'status?': StatusSchema,
  data: type(PrivateEndpointListSchema).array(),
  extra: V3ResponseExtraDataSchema,
  'error_code?': 'number.integer',
}).configure({ ref: 'PrivateEndpointListResponse' })

export type PrivateEndpointListResponse = typeof PrivateEndpointListResponseSchema.infer

export const ProfileEnvironmentBindingSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the environment binding'),
  name: type('string').describe('The name of the environment binding'),
  type: type('string').describe('The type of the environment binding'),
  deployment_type: type('string').describe('The deployment type of the environment binding'),
}).configure({ ref: 'ProfileEnvironmentBinding' })

export type ProfileEnvironmentBinding = typeof ProfileEnvironmentBindingSchema.infer

export const ProfileDetailSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the profile'),
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the account'),
  project_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the project'),
  key: type('string').describe(
    'Unique name for the profile. The profile key must be unique per project and can only contain letters, numbers, dashes, and underscores. It must begin with a letter and end with a letter or number. It cannot contain consecutive dashes or underscores.',
  ),
  'connection_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the connection. Null for profiles that have not been assigned a connection.',
    ),
  'credentials_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the credentials. Null for profiles that have not been assigned credentials.',
    ),
  'extended_attributes_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the extended attributes'),
  primary_bindings: type(ProfileEnvironmentBindingSchema)
    .array()
    .describe('The primary bindings for the profile'),
  'catalog_bindings?': type(ProfileEnvironmentBindingSchema)
    .array()
    .describe('The catalog bindings for the profile (deprecated)'),
}).configure({ ref: 'ProfileDetail' })

export type ProfileDetail = typeof ProfileDetailSchema.infer

export const ProfileDetailResponseSchema = type({
  'status?': StatusSchema,
  data: ProfileDetailSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
}).configure({ ref: 'ProfileDetailResponse' })

export type ProfileDetailResponse = typeof ProfileDetailResponseSchema.infer

export const ProfileListSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the profile'),
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the account'),
  project_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the project'),
  key: type('string').describe(
    'Unique name for the profile. The profile key must be unique per project and can only contain letters, numbers, dashes, and underscores. It must begin with a letter and end with a letter or number. It cannot contain consecutive dashes or underscores.',
  ),
  'connection_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the connection. Null for profiles that have not been assigned a connection.',
    ),
  'credentials_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the credentials. Null for profiles that have not been assigned credentials.',
    ),
  'extended_attributes_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the extended attributes'),
  primary_bindings: type(ProfileEnvironmentBindingSchema)
    .array()
    .describe('The primary bindings for the profile'),
  'catalog_bindings?': type(ProfileEnvironmentBindingSchema)
    .array()
    .describe('The catalog bindings for the profile (deprecated)'),
}).configure({ ref: 'ProfileList' })

export type ProfileList = typeof ProfileListSchema.infer

export const ProfileListResponseSchema = type({
  'status?': StatusSchema,
  data: ProfileListSchema,
  'extra?': type({}),
  'error_code?': 'number.integer',
}).configure({ ref: 'ProfileListResponse' })

export type ProfileListResponse = typeof ProfileListResponseSchema.infer

export const RemoteBackendEnumSchema = type(
  "'ado' | 'github' | 'managed' | 'gitlab' | 'manual_config'",
)
  .describe(
    '* `ado` - ado\n* `github` - github\n* `managed` - managed\n* `gitlab` - gitlab\n* `manual_config` - manual_config',
  )
  .configure({ ref: 'RemoteBackendEnum' })

export type RemoteBackendEnum = typeof RemoteBackendEnumSchema.infer

export const RepositoryV3Schema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the repo is associated with'),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The project the repo is associated with'),
  'full_name?': type('string').describe(
    "(Deprecated) The name of the repo. The returned value is computed from the remote URL, for example 'your_org/your_repo_name' for 'git://github.com/your_org/your_repo_name.git'.",
  ),
  'remote_backend?': RemoteBackendEnumSchema.describe(
    'The associated git provider⚠️ If not set to the correct values, CI jobs may not trigger and the branch link from the dbt Cloud IDE may not work.\n\n* `ado` - ado\n* `github` - github\n* `managed` - managed\n* `gitlab` - gitlab\n* `manual_config` - manual_config',
  ),
  'git_clone_strategy?': GitCloneStrategyEnumSchema.describe(
    'The strategy to use when cloning the repo\n\n* `azure_active_directory_app` - azure_active_directory_app\n* `deploy_key` - deploy_key\n* `deploy_token` - deploy_token\n* `github_app` - github_app\n* `git_token` - git_token',
  ),
  'deploy_key_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'repository_credentials_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'github_installation_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'github_webhook_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  'private_link_endpoint_id?': 'string',
  'git_provider_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'RepositoryV3' })

export type RepositoryV3 = typeof RepositoryV3Schema.infer

export const ProjectResponseSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': type('string').describe('The name of the project'),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the project is associated with'),
  'description?': type('string').describe('The description of the project'),
  'connection_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The active connection'),
  'repository_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The active repository'),
  'semantic_layer_config_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The active semantic layer configuration'),
  'state?': type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  'dbt_project_subdirectory?': type('string').describe(
    'The path in the associated repository where a dbt project can be found',
  ),
  'docs_job_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The job used for docs generation'),
  'freshness_job_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The job used for source freshness generation'),
  'type?': Type24eEnumSchema.describe('The type of the project\n\n* `0` - DEFAULT\n* `1` - HYBRID'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  connection: BaseConnectionV3Schema,
  environments: type(EnvironmentV3Schema).array(),
  repository: RepositoryV3Schema,
  group_permissions: type(GroupPermissionSchema).array(),
  docs_job: JobDefinitionV2Schema,
  freshness_job: JobDefinitionV2Schema,
  fusion_readiness: 'unknown',
  default_version: type('string').describe(
    'The default dbt version for new environments in this project. Only populated when the project is fetched directly; null when the project is included as a nested object on another resource.',
  ),
}).configure({ ref: 'ProjectResponse' })

export type ProjectResponse = typeof ProjectResponseSchema.infer

export const ProjectEnvelopedSchema = type({
  data: ProjectResponseSchema,
  status: ResponseStatusSchema,
}).configure({ ref: 'ProjectEnveloped' })

export type ProjectEnveloped = typeof ProjectEnvelopedSchema.infer

export const ProjectListEnvelopedSchema = type({
  data: type(ProjectResponseSchema).array(),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
}).configure({ ref: 'ProjectListEnveloped' })

export type ProjectListEnveloped = typeof ProjectListEnvelopedSchema.infer

export const ProjectRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The name of the project'),
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the project is associated with'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The description of the project'),
  'connection_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The active connection'),
  'repository_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The active repository'),
  'semantic_layer_config_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The active semantic layer configuration'),
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  'dbt_project_subdirectory?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The path in the associated repository where a dbt project can be found'),
  'docs_job_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The job used for docs generation'),
  'freshness_job_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The job used for source freshness generation'),
  type: Type24eEnumSchema.describe('The type of the project\n\n* `0` - DEFAULT\n* `1` - HYBRID'),
}).configure({ ref: 'ProjectRequest' })

export type ProjectRequest = typeof ProjectRequestSchema.infer

export const PublicAuditLogResponseSchema = type({
  'id?': 'string',
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'source?': 'string',
  'service?': 'string',
  'actor?': 'unknown',
  'event_type?': 'string',
  'event_label?': 'string',
  'event_context?': 'unknown',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'PublicAuditLogResponse' })

export type PublicAuditLogResponse = typeof PublicAuditLogResponseSchema.infer

export const PublicAuditLogListEnvelopedSchema = type({
  data: type(PublicAuditLogResponseSchema).array(),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
}).configure({ ref: 'PublicAuditLogListEnveloped' })

export type PublicAuditLogListEnveloped = typeof PublicAuditLogListEnvelopedSchema.infer

export const ReplaceUserSCIMRequestRequestSchema = type({
  schemas: type('string[]').describe('The user schemas supported by the SCIM provider'),
  'externalId?': type('string').describe("The external ID of the user (user's scim id)"),
  userName: type('string').describe('The username for the user which is their email address'),
  active: type('boolean').describe('Whether the user is active'),
  name: UserNameComponentSchema.describe("The user's name components"),
  emails: type(UserEmailComponentSchema).array().describe("The user's email addresses"),
  'urn:ietf:params:scim:schemas:extension:dbtLabs:2.0:User?':
    CustomAttributesComponentSchema.describe(
      'Custom attributes for the user. This is where licenseType will be stored',
    ),
})
  .describe(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  )
  .configure({ ref: 'ReplaceUserSCIMRequestRequest' })

export type ReplaceUserSCIMRequestRequest = typeof ReplaceUserSCIMRequestRequestSchema.infer

export const RepositoryGitlabSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'repository_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  gitlab_project_id: 'number.integer',
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  'project_access_token_id?': 'number.integer',
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'RepositoryGitlab' })

export type RepositoryGitlab = typeof RepositoryGitlabSchema.infer

export const RepositoryV3ResponseSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the repo is associated with'),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The project the repo is associated with'),
  'full_name?': type('string').describe(
    "(Deprecated) The name of the repo. The returned value is computed from the remote URL, for example 'your_org/your_repo_name' for 'git://github.com/your_org/your_repo_name.git'.",
  ),
  'remote_backend?': RemoteBackendEnumSchema.describe(
    'The associated git provider⚠️ If not set to the correct values, CI jobs may not trigger and the branch link from the dbt Cloud IDE may not work.\n\n* `ado` - ado\n* `github` - github\n* `managed` - managed\n* `gitlab` - gitlab\n* `manual_config` - manual_config',
  ),
  'git_clone_strategy?': GitCloneStrategyEnumSchema.describe(
    'The strategy to use when cloning the repo\n\n* `azure_active_directory_app` - azure_active_directory_app\n* `deploy_key` - deploy_key\n* `deploy_token` - deploy_token\n* `github_app` - github_app\n* `git_token` - git_token',
  ),
  'deploy_key_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'repository_credentials_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'github_installation_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'github_webhook_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'state?': type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  'private_link_endpoint_id?': 'string',
  'git_provider_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  github_repo: 'string',
  name: 'string',
  web_url: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  deploy_key: DeployKeySchema,
  git_provider: 'unknown',
  gitlab: RepositoryGitlabSchema,
  is_private_link_enabled: type('boolean').describe(
    'Whether the repository is using a private link endpoint',
  ),
}).configure({ ref: 'RepositoryV3Response' })

export type RepositoryV3Response = typeof RepositoryV3ResponseSchema.infer

export const RepositoryV3EnvelopedSchema = type({
  data: RepositoryV3ResponseSchema,
  status: ResponseStatusSchema,
}).configure({ ref: 'RepositoryV3Enveloped' })

export type RepositoryV3Enveloped = typeof RepositoryV3EnvelopedSchema.infer

export const RepositoryV3ListEnvelopedSchema = type({
  data: type(RepositoryV3ResponseSchema).array(),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
}).configure({ ref: 'RepositoryV3ListEnveloped' })

export type RepositoryV3ListEnveloped = typeof RepositoryV3ListEnvelopedSchema.infer

export const RepositoryV3RequestSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the repo is associated with'),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The project the repo is associated with'),
  'full_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      "(Deprecated) The name of the repo. The returned value is computed from the remote URL, for example 'your_org/your_repo_name' for 'git://github.com/your_org/your_repo_name.git'.",
    ),
  'remote_backend?': RemoteBackendEnumSchema.describe(
    'The associated git provider⚠️ If not set to the correct values, CI jobs may not trigger and the branch link from the dbt Cloud IDE may not work.\n\n* `ado` - ado\n* `github` - github\n* `managed` - managed\n* `gitlab` - gitlab\n* `manual_config` - manual_config',
  ),
  'git_clone_strategy?': GitCloneStrategyEnumSchema.describe(
    'The strategy to use when cloning the repo\n\n* `azure_active_directory_app` - azure_active_directory_app\n* `deploy_key` - deploy_key\n* `deploy_token` - deploy_token\n* `github_app` - github_app\n* `git_token` - git_token',
  ),
  'deploy_key_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'repository_credentials_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'github_installation_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'github_webhook_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  'private_link_endpoint_id?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'git_provider_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'RepositoryV3Request' })

export type RepositoryV3Request = typeof RepositoryV3RequestSchema.infer

export const SchemaTypeEnumSchema = type("'semantic_layer_credentials'")
  .describe('* `semantic_layer_credentials` - semantic_layer_credentials')
  .configure({ ref: 'SchemaTypeEnum' })

export type SchemaTypeEnum = typeof SchemaTypeEnumSchema.infer

export const ServiceTokenLiteSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  uid: 'string',
  name: 'string',
}).configure({ ref: 'ServiceTokenLite' })

export type ServiceTokenLite = typeof ServiceTokenLiteSchema.infer

export const SemanticLayerCredentialsResponseSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the credentials are associated with'),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The project the credentials are associated with'),
  'adapter_version?': AdapterVersionEnumSchema.describe(
    "The adapter version. Should match the associated project's adapter version.\n\n* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0",
  ),
  'schema_type?': SchemaTypeEnumSchema.describe(
    "The adapter schema type. Always is 'semantic_layer_credentials'\n\n* `semantic_layer_credentials` - semantic_layer_credentials",
  ),
  'name?': type('string').describe('The user-facing name to identify these credentials.'),
  'values?': type('unknown').describe(
    'Key/val pairs of creds values. When returned via API, encrypted values will be excluded.',
  ),
  'state?': type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  service_tokens: type(ServiceTokenLiteSchema).array(),
}).configure({ ref: 'SemanticLayerCredentialsResponse' })

export type SemanticLayerCredentialsResponse = typeof SemanticLayerCredentialsResponseSchema.infer

export const SemanticLayerCredentialsListEnvelopedSchema = type({
  data: type(SemanticLayerCredentialsResponseSchema).array(),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
}).configure({ ref: 'SemanticLayerCredentialsListEnveloped' })

export type SemanticLayerCredentialsListEnveloped =
  typeof SemanticLayerCredentialsListEnvelopedSchema.infer

export const ServiceTokenResponseSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'uid?': 'string',
  'name?': 'string',
  'token?': 'string',
  'state?': type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  token_string: 'string',
  last_used: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_identify: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'user?': UserSchema,
  'type?': Type34eEnumSchema,
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'metadata_only?': 'boolean',
  'webhooks_only?': 'boolean',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  service_token_permissions: type(ServiceTokenPermissionSchema).array(),
}).configure({ ref: 'ServiceTokenResponse' })

export type ServiceTokenResponse = typeof ServiceTokenResponseSchema.infer

export const ServiceTokenListEnvelopedSchema = type({
  data: type(ServiceTokenResponseSchema).array(),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
}).configure({ ref: 'ServiceTokenListEnveloped' })

export type ServiceTokenListEnveloped = typeof ServiceTokenListEnvelopedSchema.infer

export const ServiceTokenPermissionResponseSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'service_token_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'all_projects?': 'boolean',
  'permission_set?': PermissionSetEnumSchema,
  'state?': type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  'writable_environment_categories?': type('string[]').describe(
    'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'ServiceTokenPermissionResponse' })

export type ServiceTokenPermissionResponse = typeof ServiceTokenPermissionResponseSchema.infer

export const ServiceTokenPermissionListEnvelopedSchema = type({
  data: type(ServiceTokenPermissionResponseSchema).array(),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
}).configure({ ref: 'ServiceTokenPermissionListEnveloped' })

export type ServiceTokenPermissionListEnveloped =
  typeof ServiceTokenPermissionListEnvelopedSchema.infer

export const SubscriptionRequestSchema = type({
  'id?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Webhook name'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Webhook description'),
  event_types: type('unknown[]').describe(
    'Event types that trigger this webhook. Must not be empty.',
  ),
  'job_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('Job IDs that trigger this webhook. Leave empty to trigger for all jobs.'),
  client_url: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Endpoint where events are sent'),
  active: type('boolean').describe('Whether or not this Webhook is currently active'),
  'http_status_code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'The latest HTTP status code received from the client URL. 0 indicates that the webhook has not been dispatched.',
    ),
  'dispatched_at?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Timestamp of when the webhook was last dispatched.'),
  'deactivate_reason?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Reason for deactivation'),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'account_identifier?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).configure({ ref: 'SubscriptionRequest' })

export type SubscriptionRequest = typeof SubscriptionRequestSchema.infer

export const SubscriptionResponseEnvelopeSchema = type({
  data: SubscriptionSchema,
  status: WebhookResponseStatusSchema,
}).configure({ ref: 'SubscriptionResponseEnvelope' })

export type SubscriptionResponseEnvelope = typeof SubscriptionResponseEnvelopeSchema.infer

export const TestSubscriptionResponseDataSchema = type({ event_id: 'string' }).configure({
  ref: 'TestSubscriptionResponseData',
})

export type TestSubscriptionResponseData = typeof TestSubscriptionResponseDataSchema.infer

export const TestSubscriptionResponseEnvelopeSchema = type({
  data: TestSubscriptionResponseDataSchema,
  status: WebhookResponseStatusSchema,
}).configure({ ref: 'TestSubscriptionResponseEnvelope' })

export type TestSubscriptionResponseEnvelope = typeof TestSubscriptionResponseEnvelopeSchema.infer

export const UpdateAnalyticsCredentialBodyRequestSchema = type({
  'config?': type({}).describe('The adapter-specific configuration for the credentials'),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Read-only, ignored.'),
  '+': 'reject',
})
  .describe('New values for analytics credentials.')
  .configure({ ref: 'UpdateAnalyticsCredentialBodyRequest' })

export type UpdateAnalyticsCredentialBodyRequest =
  typeof UpdateAnalyticsCredentialBodyRequestSchema.infer

export const UpdateEnvironmentVariableValuesBodySchema = type({
  name: type('string').describe('Current name of the environment variable.'),
  'new_name?': type('string').describe(
    "New name for the environment variable. Requires 'name' to also be set.",
  ),
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        ['name', 'new_name'].includes(key) ||
        type('string | null')
          .describe(
            'Value keyed by either an existing env var ID (to update) or an environment name (to create a new override). Set a value to empty string or null to delete that variable override.',
          )
          .allows(value),
    ),
  )
  .describe('A variable, keyed by its current `name`, and its new name and values.')
  .configure({ ref: 'UpdateEnvironmentVariableValuesBody' })

export type UpdateEnvironmentVariableValuesBody =
  typeof UpdateEnvironmentVariableValuesBodySchema.infer

export const UpdateEnvironmentVariablesBulkBodyRequestSchema = type({
  env_vars: UpdateEnvironmentVariableValuesBodySchema,
  '+': 'reject',
})
  .describe('The environment variable to update.')
  .configure({ ref: 'UpdateEnvironmentVariablesBulkBodyRequest' })

export type UpdateEnvironmentVariablesBulkBodyRequest =
  typeof UpdateEnvironmentVariablesBulkBodyRequestSchema.infer

export const UpdateIPRestrictionBodyRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  type: IPRestrictionTypeSchema.describe('1 allows the ranges, 2 denies them.'),
  'description?': 'string',
  'rule_set_enabled?': 'boolean',
  'cidrs?': type(IPRestrictionCidrBodySchema).array(),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Read-only, ignored.'),
  'ip_restriction_rule_set_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Read-only, ignored.'),
  'state?': type('number.integer').describe('Read-only, ignored.'),
  'created_by_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Read-only, ignored.'),
  'enabled_for_service_tokens?': type('boolean').describe('Read-only, ignored.'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Read-only, ignored.'),
  '+': 'reject',
})
  .describe('New values for an IP restriction rule and its CIDR ranges.')
  .configure({ ref: 'UpdateIPRestrictionBodyRequest' })

export type UpdateIPRestrictionBodyRequest = typeof UpdateIPRestrictionBodyRequestSchema.infer

export const UpdateProfileBodyRequestSchema = type({
  'key?': type('string').describe(
    'Unique name for the profile. The profile key must be unique per project and can only contain letters, numbers, dashes, and underscores. It must begin with a letter and end with a letter or number. It cannot contain consecutive dashes or underscores.',
  ),
  'connection_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "The ID of the connection. Null is only accepted for a profile that has no connection; a profile's connection cannot be removed once set.",
    ),
  'credentials_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The ID of the credentials. Null is only accepted for a profile that has no credentials; credentials cannot be removed once set.',
    ),
  'extended_attributes_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the extended attributes. Set to null to unset.'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Read-only, ignored.'),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Read-only, ignored.'),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Read-only, ignored.'),
  '+': 'reject',
})
  .describe('New values for a profile.')
  .configure({ ref: 'UpdateProfileBodyRequest' })

export type UpdateProfileBodyRequest = typeof UpdateProfileBodyRequestSchema.infer

export const UpdateServiceTokenRequestRequestSchema = type({
  name: type('string').describe('The name of the service token'),
})
  .describe('Request body for updating a service token name.')
  .configure({ ref: 'UpdateServiceTokenRequestRequest' })

export type UpdateServiceTokenRequestRequest = typeof UpdateServiceTokenRequestRequestSchema.infer

export const UpdateSubscriptionResponseEnvelopeSchema = type({
  data: SubscriptionSchema,
  status: WebhookResponseStatusSchema,
}).configure({ ref: 'UpdateSubscriptionResponseEnvelope' })

export type UpdateSubscriptionResponseEnvelope =
  typeof UpdateSubscriptionResponseEnvelopeSchema.infer

export const UserValueComponentSchema = type({
  active: type('boolean').describe('The active status of the user'),
})
  .describe(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  )
  .configure({ ref: 'UserValueComponent' })

export type UserValueComponent = typeof UserValueComponentSchema.infer

export const UserOperationComponentSchema = type({
  op: PatchOpSchema.describe('The operation to perform on the user'),
  value: type(UserValueComponentSchema)
    .or('string')
    .describe('The value to perform the operation on'),
  'path?': type('string').describe('The path to the value to perform the operation on'),
})
  .describe(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  )
  .configure({ ref: 'UserOperationComponent' })

export type UserOperationComponent = typeof UserOperationComponentSchema.infer

export const UpdateUserSCIMRequestRequestSchema = type({
  schemas: type('string[]').describe('The user schemas supported by the SCIM provider'),
  Operations: type(UserOperationComponentSchema)
    .array()
    .describe('The operations to perform on the user'),
})
  .describe(
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  )
  .configure({ ref: 'UpdateUserSCIMRequestRequest' })

export type UpdateUserSCIMRequestRequest = typeof UpdateUserSCIMRequestRequestSchema.infer

export const UserCredentialsResponseSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'account_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the user credentials are associated with'),
  'user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The user the user credentials are associated with'),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The project the user credentials are associated with'),
  'credentials_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The credentials the user is associated with'),
  'state?': type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  credentials: PostgresCredentialsSchema,
  project: ProjectSchema,
}).configure({ ref: 'UserCredentialsResponse' })

export type UserCredentialsResponse = typeof UserCredentialsResponseSchema.infer

export const UserCredentialsEnvelopedSchema = type({
  data: UserCredentialsResponseSchema,
  status: ResponseStatusSchema,
}).configure({ ref: 'UserCredentialsEnveloped' })

export type UserCredentialsEnveloped = typeof UserCredentialsEnvelopedSchema.infer

export const UserCredentialsListEnvelopedSchema = type({
  data: type(UserCredentialsResponseSchema).array(),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
}).configure({ ref: 'UserCredentialsListEnveloped' })

export type UserCredentialsListEnveloped = typeof UserCredentialsListEnvelopedSchema.infer

export const UserCredentialsRequestSchema = type({
  account_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account the user credentials are associated with'),
  user_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The user the user credentials are associated with'),
  project_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The project the user credentials are associated with'),
  credentials_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The credentials the user is associated with'),
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
}).configure({ ref: 'UserCredentialsRequest' })

export type UserCredentialsRequest = typeof UserCredentialsRequestSchema.infer

export const UserLicenseSchema = type({
  license_type: type('string').describe('The type of license, e.g. `developer` or `read_only`'),
  state: type('number.integer').describe(
    'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
  ),
}).configure({ ref: 'UserLicense' })

export type UserLicense = typeof UserLicenseSchema.infer

export const UserResponseSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'first_name?': 'string',
  'last_name?': 'string',
  email: 'string',
  apitoken_last_used: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  azure_active_directory_connected: 'boolean',
  azure_active_directory_token_retrieval_failure: 'boolean',
  azure_active_directory_username: 'string',
  email_connected: 'boolean',
  email_verified: 'boolean',
  enterprise_connected: 'boolean',
  enterprise_authentication_method: 'string',
  github_connected: 'boolean',
  github_username: 'string',
  gitlab_connected: 'boolean',
  gitlab_username: 'string',
  is_active: 'boolean',
  is_staff: 'boolean',
  last_login: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  show_existing_user_email_verification: 'boolean',
  sso_only_user: 'boolean',
  github_token_retrieval_failure: 'boolean',
  gitlab_token_retrieval_failure: 'boolean',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  permissions: type(UserLicenseSchema).array(),
  auth_provider_infos: 'unknown',
  licenses: 'unknown',
}).configure({ ref: 'UserResponse' })

export type UserResponse = typeof UserResponseSchema.infer

export const UserListEnvelopedSchema = type({
  data: type(UserResponseSchema).array(),
  extra: ExtraSchema,
  status: ResponseStatusSchema,
}).configure({ ref: 'UserListEnveloped' })

export type UserListEnveloped = typeof UserListEnvelopedSchema.infer

export const SchemasAdaptersLakeComputeConnectionSchemaAuthTypeSchema = type("'token'")
  .describe('An enumeration.')
  .configure({ ref: 'schemas__adapters__lake_compute__connection_schema__AuthType' })

export type SchemasAdaptersLakeComputeConnectionSchemaAuthType =
  typeof SchemasAdaptersLakeComputeConnectionSchemaAuthTypeSchema.infer

export const BearerAuthenticationSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'Bearer',
}
