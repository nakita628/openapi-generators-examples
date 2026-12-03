import { Type, type Static } from 'typebox'

export const DbtAdapterVersionSchema = Type.Union(
  [
    Type.Literal('apache_spark_v0'),
    Type.Literal('databricks_spark_v0'),
    Type.Literal('databricks_v0'),
    Type.Literal('trino_v0'),
    Type.Literal('snowflake_v0'),
    Type.Literal('bigquery_v0'),
    Type.Literal('bigquery_v1'),
    Type.Literal('postgres_v0'),
    Type.Literal('redshift_v0'),
    Type.Literal('salesforce_v0'),
    Type.Literal('synapse_v0'),
    Type.Literal('fabric_v0'),
    Type.Literal('athena_v0'),
    Type.Literal('teradata_v0'),
    Type.Literal('clickhouse_v0'),
  ],
  { ref: 'DbtAdapterVersion', description: 'An enumeration.' },
)

export type DbtAdapterVersion = Static<typeof DbtAdapterVersionSchema>

export const SnowflakeConnectionSchema = Type.Object(
  {
    account: Type.String({ minLength: 1, maxLength: 255 }),
    database: Type.String({ minLength: 1, maxLength: 255 }),
    warehouse: Type.String({ minLength: 1, maxLength: 255 }),
    client_session_keep_alive: Type.Optional(Type.Boolean({ default: false })),
    role: Type.Optional(Type.String({ minLength: 1, maxLength: 255 })),
    allow_sso: Type.Optional(Type.Boolean({ default: false })),
    oauth_client_id: Type.Optional(Type.String({ writeOnly: true })),
    oauth_client_secret: Type.Optional(Type.String({ writeOnly: true })),
  },
  { ref: 'SnowflakeConnection' },
)

export type SnowflakeConnection = Static<typeof SnowflakeConnectionSchema>

export const PostgresConnectionSchema = Type.Object(
  {
    hostname: Type.String({ minLength: 1, maxLength: 1024 }),
    dbname: Type.String({ minLength: 1, maxLength: 63 }),
    port: Type.Optional(Type.Integer({ exclusiveMinimum: 0, maximum: 65535, default: 5432 })),
    retries: Type.Optional(Type.Integer({ minimum: 0, maximum: 10 })),
  },
  { ref: 'PostgresConnection' },
)

export type PostgresConnection = Static<typeof PostgresConnectionSchema>

export const RedshiftConnectionSchema = Type.Object(
  {
    hostname: Type.String(),
    dbname: Type.String(),
    port: Type.Optional(Type.Integer({ exclusiveMinimum: 0, maximum: 65535, default: 5439 })),
    retries: Type.Optional(Type.Integer({ minimum: 0, maximum: 10 })),
  },
  { ref: 'RedshiftConnection' },
)

export type RedshiftConnection = Static<typeof RedshiftConnectionSchema>

export const SchemasAdaptersBigqueryV0ConnectionSchemaPrioritySchema = Type.Union(
  [Type.Literal('interactive'), Type.Literal('batch')],
  {
    ref: 'schemas__adapters__bigquery__v0__connection_schema__Priority',
    description: 'An enumeration.',
  },
)

export type SchemasAdaptersBigqueryV0ConnectionSchemaPriority = Static<
  typeof SchemasAdaptersBigqueryV0ConnectionSchemaPrioritySchema
>

export const BigqueryConnectionSchema = Type.Object(
  {
    project_id: Type.String({ minLength: 1, maxLength: 255 }),
    timeout_seconds: Type.Integer({ exclusiveMinimum: 0, maximum: 86400 }),
    private_key_id: Type.String({ minLength: 1, maxLength: 255 }),
    private_key: Type.String({ writeOnly: true }),
    client_email: Type.String({ minLength: 1, maxLength: 1024 }),
    client_id: Type.String({ minLength: 1, maxLength: 255 }),
    auth_uri: Type.String(),
    token_uri: Type.String(),
    auth_provider_x509_cert_url: Type.String(),
    client_x509_cert_url: Type.String(),
    priority: Type.Optional(SchemasAdaptersBigqueryV0ConnectionSchemaPrioritySchema),
    scopes: Type.Optional(Type.Array(Type.String())),
    location: Type.Optional(Type.String({ minLength: 1, maxLength: 255 })),
    maximum_bytes_billed: Type.Optional(Type.Integer()),
    execution_project: Type.Optional(Type.String()),
    impersonate_service_account: Type.Optional(Type.String()),
    retries: Type.Optional(Type.Integer({ minimum: 0, maximum: 60, default: 1 })),
    job_retry_deadline_seconds: Type.Optional(Type.Integer()),
    job_creation_timeout_seconds: Type.Optional(Type.Integer()),
    application_id: Type.Optional(Type.String({ writeOnly: true })),
    application_secret: Type.Optional(Type.String({ writeOnly: true })),
    gcs_bucket: Type.Optional(Type.String()),
    dataproc_region: Type.Optional(Type.String()),
    dataproc_cluster_name: Type.Optional(Type.String()),
    api_endpoint: Type.Optional(Type.String()),
  },
  { ref: 'BigqueryConnection' },
)

export type BigqueryConnection = Static<typeof BigqueryConnectionSchema>

export const DeploymentEnvironmentAuthTypeSchema = Type.Union(
  [Type.Literal('service-account-json'), Type.Literal('external-oauth-wif')],
  { ref: 'DeploymentEnvironmentAuthType', description: 'An enumeration.' },
)

export type DeploymentEnvironmentAuthType = Static<typeof DeploymentEnvironmentAuthTypeSchema>

export const SchemasAdaptersBigqueryV1ConnectionSchemaPrioritySchema = Type.Union(
  [Type.Literal('interactive'), Type.Literal('batch')],
  {
    ref: 'schemas__adapters__bigquery__v1__connection_schema__Priority',
    description: 'An enumeration.',
  },
)

export type SchemasAdaptersBigqueryV1ConnectionSchemaPriority = Static<
  typeof SchemasAdaptersBigqueryV1ConnectionSchemaPrioritySchema
>

export const BigqueryConnectionV1Schema = Type.Object(
  {
    deployment_env_auth_type: Type.Optional(
      Type.Intersect([DeploymentEnvironmentAuthTypeSchema], { default: 'service-account-json' }),
    ),
    project_id: Type.String({ minLength: 1, maxLength: 255 }),
    private_key_id: Type.Optional(Type.String({ maxLength: 255 })),
    private_key: Type.Optional(Type.String({ writeOnly: true })),
    client_email: Type.Optional(Type.String({ maxLength: 1024 })),
    client_id: Type.Optional(Type.String({ maxLength: 255 })),
    auth_uri: Type.Optional(Type.String()),
    token_uri: Type.Optional(Type.String()),
    auth_provider_x509_cert_url: Type.Optional(Type.String()),
    client_x509_cert_url: Type.Optional(Type.String()),
    job_execution_timeout_seconds: Type.Optional(
      Type.Integer({ exclusiveMinimum: 0, maximum: 86400 }),
    ),
    priority: Type.Optional(SchemasAdaptersBigqueryV1ConnectionSchemaPrioritySchema),
    scopes: Type.Optional(Type.Array(Type.String())),
    location: Type.Optional(Type.String({ minLength: 1, maxLength: 255 })),
    maximum_bytes_billed: Type.Optional(Type.Integer()),
    execution_project: Type.Optional(Type.String()),
    impersonate_service_account: Type.Optional(Type.String()),
    retries: Type.Optional(Type.Integer({ minimum: 0, maximum: 60 })),
    job_retry_deadline_seconds: Type.Optional(Type.Integer()),
    job_creation_timeout_seconds: Type.Optional(Type.Integer()),
    application_id: Type.Optional(Type.String({ writeOnly: true })),
    application_secret: Type.Optional(Type.String({ writeOnly: true })),
    gcs_bucket: Type.Optional(Type.String()),
    dataproc_region: Type.Optional(Type.String()),
    dataproc_cluster_name: Type.Optional(Type.String()),
    api_endpoint: Type.Optional(Type.String()),
    adapter_id: Type.Optional(
      Type.Integer({ description: 'Deprecated, use credentials.adapter_version' }),
    ),
  },
  { ref: 'BigqueryConnectionV1' },
)

export type BigqueryConnectionV1 = Static<typeof BigqueryConnectionV1Schema>

export const ClickHouseConnectionSchema = Type.Object(
  {
    host: Type.String({ minLength: 1, maxLength: 1024 }),
    port: Type.Optional(Type.Integer({ exclusiveMinimum: 0, maximum: 65535, default: 8443 })),
    database: Type.Optional(Type.String({ maxLength: 255, default: '' })),
    adapter_id: Type.Optional(
      Type.Integer({ description: 'Deprecated, use credentials.adapter_version' }),
    ),
  },
  { ref: 'ClickHouseConnection' },
)

export type ClickHouseConnection = Static<typeof ClickHouseConnectionSchema>

export const DatabricksConnectionSchema = Type.Object(
  {
    host: Type.String({ pattern: '.*databricks.*' }),
    http_path: Type.String({ pattern: '^(\\/sql\\/|sql\\/)' }),
    catalog: Type.Optional(Type.String({ default: '' })),
    client_id: Type.Optional(Type.String({ writeOnly: true })),
    client_secret: Type.Optional(Type.String({ writeOnly: true })),
    scopes: Type.Optional(Type.Array(Type.String())),
    adapter_id: Type.Optional(
      Type.Integer({ description: 'Deprecated, use connection_details.adapter_version' }),
    ),
  },
  { ref: 'DatabricksConnection' },
)

export type DatabricksConnection = Static<typeof DatabricksConnectionSchema>

export const MethodSchema = Type.Literal('odbc', { ref: 'Method', description: 'An enumeration.' })

export type Method = Static<typeof MethodSchema>

export const DatabricksSparkConnectionSchema = Type.Object(
  {
    host: Type.String(),
    method: Type.Optional(Type.Intersect([MethodSchema], { default: 'odbc' })),
    port: Type.Optional(Type.Integer({ minimum: 1, maximum: 65535, default: 443 })),
    cluster: Type.Optional(Type.String({ default: '' })),
    endpoint: Type.Optional(Type.String({ default: '' })),
    driver: Type.Optional(Type.String({ default: '/opt/simba/spark/lib/64/libsparkodbc_sb64.so' })),
    organization: Type.Optional(Type.String({ default: '' })),
    user: Type.Optional(Type.String({ default: '' })),
    adapter_id: Type.Optional(
      Type.Integer({ description: 'Deprecated, use connection_details.adapter_version' }),
    ),
  },
  { ref: 'DatabricksSparkConnection' },
)

export type DatabricksSparkConnection = Static<typeof DatabricksSparkConnectionSchema>

export const TrinoConnectionSchema = Type.Object(
  {
    host: Type.String(),
    method: Type.Optional(Type.String({ default: 'ldap' })),
    port: Type.Optional(Type.Integer({ exclusiveMinimum: 0, maximum: 65535, default: 443 })),
    adapter_id: Type.Optional(
      Type.Integer({ description: 'Deprecated, use connection_details.adapter_version' }),
    ),
  },
  { ref: 'TrinoConnection' },
)

export type TrinoConnection = Static<typeof TrinoConnectionSchema>

export const FabricConnectionSchema = Type.Object(
  {
    server: Type.String(),
    database: Type.String(),
    driver: Type.Optional(Type.String({ default: 'ODBC Driver 18 for SQL Server' })),
    port: Type.Optional(Type.Integer({ minimum: 1, maximum: 65535, default: 1433 })),
    retries: Type.Optional(Type.Integer({ default: 1 })),
    login_timeout: Type.Optional(Type.Integer({ default: 0 })),
    query_timeout: Type.Optional(Type.Integer({ default: 0 })),
    adapter_id: Type.Optional(
      Type.Integer({ description: 'Deprecated, use connection_details.adapter_version' }),
    ),
  },
  { ref: 'FabricConnection' },
)

export type FabricConnection = Static<typeof FabricConnectionSchema>

export const SynapseConnectionSchema = Type.Object(
  {
    host: Type.String(),
    database: Type.String(),
    driver: Type.Optional(Type.String({ default: 'ODBC Driver 18 for SQL Server' })),
    port: Type.Optional(Type.Integer({ exclusiveMinimum: 0, maximum: 65535, default: 1433 })),
    retries: Type.Optional(Type.Integer({ default: 1 })),
    login_timeout: Type.Optional(Type.Integer({ default: 0 })),
    query_timeout: Type.Optional(Type.Integer({ default: 0 })),
    adapter_id: Type.Optional(
      Type.Integer({ description: 'Deprecated, use connection_details.adapter_version' }),
    ),
  },
  { ref: 'SynapseConnection' },
)

export type SynapseConnection = Static<typeof SynapseConnectionSchema>

export const ConnectionMethodSchema = Type.Union([Type.Literal('http'), Type.Literal('thrift')], {
  ref: 'ConnectionMethod',
  description: 'An enumeration.',
})

export type ConnectionMethod = Static<typeof ConnectionMethodSchema>

export const ApacheSparkConnectionSchema = Type.Object(
  {
    host: Type.String(),
    cluster: Type.String(),
    method: Type.Optional(Type.Intersect([ConnectionMethodSchema], { default: 'http' })),
    connect_timeout: Type.Optional(Type.Integer({ default: 10 })),
    connect_retries: Type.Optional(Type.Integer({ default: 0 })),
    organization: Type.Optional(Type.String({ default: '' })),
    user: Type.Optional(Type.String({ default: '' })),
    auth: Type.Optional(Type.String({ default: '' })),
    kerberos_service_name: Type.Optional(Type.String({ default: '' })),
    port: Type.Optional(Type.Integer({ minimum: 1, maximum: 65535, default: 443 })),
    adapter_id: Type.Optional(
      Type.Integer({ description: 'Deprecated, use connection_details.adapter_version' }),
    ),
  },
  { ref: 'ApacheSparkConnection' },
)

export type ApacheSparkConnection = Static<typeof ApacheSparkConnectionSchema>

export const AthenaConnectionSchema = Type.Object(
  {
    region_name: Type.String(),
    database: Type.String(),
    work_group: Type.Optional(Type.String()),
    spark_work_group: Type.Optional(Type.String()),
    s3_staging_dir: Type.String(),
    s3_data_dir: Type.Optional(Type.String()),
    s3_data_naming: Type.Optional(Type.String()),
    s3_tmp_table_dir: Type.Optional(Type.String()),
    poll_interval: Type.Optional(Type.Integer()),
    num_retries: Type.Optional(Type.Integer()),
    num_boto3_retries: Type.Optional(Type.Integer()),
    num_iceberg_retries: Type.Optional(Type.Integer()),
    adapter_id: Type.Optional(
      Type.Integer({ description: 'Deprecated, use connection_details.adapter_version' }),
    ),
  },
  { ref: 'AthenaConnection' },
)

export type AthenaConnection = Static<typeof AthenaConnectionSchema>

export const SchemasAdaptersSalesforceConnectionSchemaAuthTypeSchema = Type.Literal('jwt_bearer', {
  ref: 'schemas__adapters__salesforce__connection_schema__AuthType',
  description: 'An enumeration.',
})

export type SchemasAdaptersSalesforceConnectionSchemaAuthType = Static<
  typeof SchemasAdaptersSalesforceConnectionSchemaAuthTypeSchema
>

export const SalesforceConnectionSchema = Type.Object(
  {
    login_url: Type.String({ minLength: 1, maxLength: 255 }),
    database: Type.Optional(Type.String({ minLength: 1, maxLength: 255, default: 'default' })),
    data_transform_run_timeout: Type.Optional(Type.Integer({ default: 180000 })),
    auth_type: Type.Optional(
      Type.Intersect([SchemasAdaptersSalesforceConnectionSchemaAuthTypeSchema], {
        default: 'jwt_bearer',
      }),
    ),
    adapter_id: Type.Optional(
      Type.Integer({ description: 'Deprecated, use connection_details.adapter_version' }),
    ),
  },
  { ref: 'SalesforceConnection' },
)

export type SalesforceConnection = Static<typeof SalesforceConnectionSchema>

export const TeradataConnectionSchema = Type.Object(
  {
    port: Type.Optional(Type.String()),
    tmode: Type.Optional(Type.Literal('ANSI', { default: 'ANSI' })),
    host: Type.String(),
    retries: Type.Optional(Type.Integer()),
    request_timeout: Type.Optional(Type.Integer()),
    adapter_id: Type.Optional(
      Type.Integer({ description: 'Deprecated, use connection_details.adapter_version' }),
    ),
  },
  { ref: 'TeradataConnection' },
)

export type TeradataConnection = Static<typeof TeradataConnectionSchema>

export const AccountConnectionCreateBodyRequestSchema = Type.Object(
  {
    account_id: Type.Integer({ description: 'The account the connection is associated with' }),
    name: Type.String({ description: 'The name of the connection' }),
    adapter_version: DbtAdapterVersionSchema,
    private_link_endpoint_id: Type.Optional(Type.String()),
    is_ssh_tunnel_enabled: Type.Optional(Type.Boolean({ default: false })),
    oauth_configuration_id: Type.Optional(Type.Integer()),
    config: Type.Union(
      [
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
      ],
      { description: 'The adapter-specific configuration for the connection' },
    ),
  },
  {
    ref: 'AccountConnectionCreateBodyRequest',
    additionalProperties: false,
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export type AccountConnectionCreateBodyRequest = Static<
  typeof AccountConnectionCreateBodyRequestSchema
>

export const AccountConnectionDetailSchema = Type.Object(
  {
    id: Type.Integer(),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    account_id: Type.Integer({ description: 'The account the connection is associated with' }),
    name: Type.String({ description: 'The name of the connection' }),
    adapter_version: DbtAdapterVersionSchema,
    private_link_endpoint_id: Type.Optional(Type.String()),
    is_ssh_tunnel_enabled: Type.Optional(Type.Boolean({ default: false })),
    oauth_redirect_uri: Type.String({
      description:
        'If OAuth is enabled for this connection, this field is used internally by dbt Cloud',
    }),
    oauth_configuration_id: Type.Optional(Type.Integer()),
    is_configured_for_native_oauth: Type.Optional(Type.Boolean()),
    platform_metadata_credentials_id: Type.Optional(Type.Integer()),
    analytics_credentials_id: Type.Optional(Type.Integer()),
    config: Type.Union(
      [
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
      ],
      { description: 'The adapter-specific configuration for the connection' },
    ),
  },
  { ref: 'AccountConnectionDetail' },
)

export type AccountConnectionDetail = Static<typeof AccountConnectionDetailSchema>

export const StatusSchema = Type.Object(
  {
    code: Type.Optional(Type.Integer()),
    is_success: Type.Optional(Type.Boolean()),
    user_message: Type.Optional(Type.String()),
    developer_message: Type.Optional(Type.String({ default: '' })),
  },
  { ref: 'Status' },
)

export type Status = Static<typeof StatusSchema>

export const AccountConnectionDetailResponseSchema = Type.Object(
  {
    status: Type.Optional(StatusSchema),
    data: AccountConnectionDetailSchema,
    extra: Type.Optional(Type.Object({})),
    error_code: Type.Optional(Type.Integer()),
  },
  { ref: 'AccountConnectionDetailResponse' },
)

export type AccountConnectionDetailResponse = Static<typeof AccountConnectionDetailResponseSchema>

export const AccountConnectionListSchema = Type.Object(
  {
    id: Type.Integer(),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    account_id: Type.Integer({ description: 'The account the connection is associated with' }),
    name: Type.String({ description: 'The name of the connection' }),
    adapter_version: DbtAdapterVersionSchema,
    private_link_endpoint_id: Type.Optional(Type.String()),
    is_ssh_tunnel_enabled: Type.Optional(Type.Boolean({ default: false })),
    oauth_configuration_id: Type.Optional(
      Type.Integer({
        description:
          'The OAuth Configuration associated with this connection. When set,developer credentials leveraging OAuth may be created.',
      }),
    ),
    environment__count: Type.Integer({
      description: 'The number of environments using this connection',
    }),
    platform_metadata_credentials_id: Type.Optional(Type.Integer()),
    analytics_credentials_id: Type.Optional(Type.Integer()),
    config: Type.Optional(
      Type.Union(
        [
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
        ],
        {
          description:
            'This field will always be null in list responses. To retrieve connection configuration details, use the Retrieve Account Connection endpoint instead.',
        },
      ),
    ),
  },
  { ref: 'AccountConnectionList' },
)

export type AccountConnectionList = Static<typeof AccountConnectionListSchema>

export const AccountConnectionListResponseSchema = Type.Object(
  {
    status: Type.Optional(StatusSchema),
    data: AccountConnectionListSchema,
    extra: Type.Optional(Type.Object({})),
    error_code: Type.Optional(Type.Integer()),
  },
  { ref: 'AccountConnectionListResponse' },
)

export type AccountConnectionListResponse = Static<typeof AccountConnectionListResponseSchema>

export const OptionalSnowflakeConnectionSchema = Type.Object(
  {
    account: Type.Optional(Type.String()),
    database: Type.Optional(Type.String()),
    warehouse: Type.Optional(Type.String()),
    client_session_keep_alive: Type.Optional(Type.Boolean()),
    role: Type.Optional(Type.String()),
    allow_sso: Type.Optional(Type.Boolean()),
    oauth_client_id: Type.Optional(Type.String({ writeOnly: true })),
    oauth_client_secret: Type.Optional(Type.String({ writeOnly: true })),
  },
  { ref: 'OptionalSnowflakeConnection' },
)

export type OptionalSnowflakeConnection = Static<typeof OptionalSnowflakeConnectionSchema>

export const OptionalPostgresConnectionSchema = Type.Object(
  {
    hostname: Type.Optional(Type.String()),
    dbname: Type.Optional(Type.String()),
    port: Type.Optional(Type.Integer()),
    retries: Type.Optional(Type.Integer()),
  },
  { ref: 'OptionalPostgresConnection' },
)

export type OptionalPostgresConnection = Static<typeof OptionalPostgresConnectionSchema>

export const OptionalRedshiftConnectionSchema = Type.Object(
  {
    hostname: Type.Optional(Type.String()),
    dbname: Type.Optional(Type.String()),
    port: Type.Optional(Type.Integer()),
    retries: Type.Optional(Type.Integer()),
  },
  { ref: 'OptionalRedshiftConnection' },
)

export type OptionalRedshiftConnection = Static<typeof OptionalRedshiftConnectionSchema>

export const OptionalBigqueryConnectionSchema = Type.Object(
  {
    project_id: Type.Optional(Type.String()),
    timeout_seconds: Type.Optional(Type.Integer()),
    private_key_id: Type.Optional(Type.String()),
    private_key: Type.Optional(Type.String({ writeOnly: true })),
    client_email: Type.Optional(Type.String()),
    client_id: Type.Optional(Type.String()),
    auth_uri: Type.Optional(Type.String()),
    token_uri: Type.Optional(Type.String()),
    auth_provider_x509_cert_url: Type.Optional(Type.String()),
    client_x509_cert_url: Type.Optional(Type.String()),
    priority: Type.Optional(SchemasAdaptersBigqueryV0ConnectionSchemaPrioritySchema),
    scopes: Type.Optional(Type.Array(Type.String())),
    location: Type.Optional(Type.String()),
    maximum_bytes_billed: Type.Optional(Type.Integer()),
    execution_project: Type.Optional(Type.String()),
    impersonate_service_account: Type.Optional(Type.String()),
    retries: Type.Optional(Type.Integer()),
    job_retry_deadline_seconds: Type.Optional(Type.Integer()),
    job_creation_timeout_seconds: Type.Optional(Type.Integer()),
    application_id: Type.Optional(Type.String({ writeOnly: true })),
    application_secret: Type.Optional(Type.String({ writeOnly: true })),
    gcs_bucket: Type.Optional(Type.String()),
    dataproc_region: Type.Optional(Type.String()),
    dataproc_cluster_name: Type.Optional(Type.String()),
    api_endpoint: Type.Optional(Type.String()),
  },
  { ref: 'OptionalBigqueryConnection' },
)

export type OptionalBigqueryConnection = Static<typeof OptionalBigqueryConnectionSchema>

export const OptionalBigqueryConnectionV1Schema = Type.Object(
  {
    deployment_env_auth_type: Type.Optional(DeploymentEnvironmentAuthTypeSchema),
    project_id: Type.Optional(Type.String()),
    private_key_id: Type.Optional(Type.String()),
    private_key: Type.Optional(Type.String({ writeOnly: true })),
    client_email: Type.Optional(Type.String()),
    client_id: Type.Optional(Type.String()),
    auth_uri: Type.Optional(Type.String()),
    token_uri: Type.Optional(Type.String()),
    auth_provider_x509_cert_url: Type.Optional(Type.String()),
    client_x509_cert_url: Type.Optional(Type.String()),
    job_execution_timeout_seconds: Type.Optional(Type.Integer()),
    priority: Type.Optional(SchemasAdaptersBigqueryV1ConnectionSchemaPrioritySchema),
    scopes: Type.Optional(Type.Array(Type.String())),
    location: Type.Optional(Type.String()),
    maximum_bytes_billed: Type.Optional(Type.Integer()),
    execution_project: Type.Optional(Type.String()),
    impersonate_service_account: Type.Optional(Type.String()),
    retries: Type.Optional(Type.Integer()),
    job_retry_deadline_seconds: Type.Optional(Type.Integer()),
    job_creation_timeout_seconds: Type.Optional(Type.Integer()),
    application_id: Type.Optional(Type.String({ writeOnly: true })),
    application_secret: Type.Optional(Type.String({ writeOnly: true })),
    gcs_bucket: Type.Optional(Type.String()),
    dataproc_region: Type.Optional(Type.String()),
    dataproc_cluster_name: Type.Optional(Type.String()),
    api_endpoint: Type.Optional(Type.String()),
    adapter_id: Type.Optional(Type.Integer()),
  },
  { ref: 'OptionalBigqueryConnectionV1' },
)

export type OptionalBigqueryConnectionV1 = Static<typeof OptionalBigqueryConnectionV1Schema>

export const OptionalClickHouseConnectionSchema = Type.Object(
  {
    host: Type.Optional(Type.String()),
    port: Type.Optional(Type.Integer()),
    database: Type.Optional(Type.String()),
    adapter_id: Type.Optional(Type.Integer()),
  },
  { ref: 'OptionalClickHouseConnection' },
)

export type OptionalClickHouseConnection = Static<typeof OptionalClickHouseConnectionSchema>

export const OptionalDatabricksConnectionSchema = Type.Object(
  {
    host: Type.Optional(Type.String()),
    http_path: Type.Optional(Type.String()),
    catalog: Type.Optional(Type.String()),
    client_id: Type.Optional(Type.String({ writeOnly: true })),
    client_secret: Type.Optional(Type.String({ writeOnly: true })),
    scopes: Type.Optional(Type.Array(Type.String())),
    adapter_id: Type.Optional(Type.Integer()),
  },
  { ref: 'OptionalDatabricksConnection' },
)

export type OptionalDatabricksConnection = Static<typeof OptionalDatabricksConnectionSchema>

export const OptionalDatabricksSparkConnectionSchema = Type.Object(
  {
    host: Type.Optional(Type.String()),
    method: Type.Optional(MethodSchema),
    port: Type.Optional(Type.Integer()),
    cluster: Type.Optional(Type.String()),
    endpoint: Type.Optional(Type.String()),
    driver: Type.Optional(Type.String()),
    organization: Type.Optional(Type.String()),
    user: Type.Optional(Type.String()),
    adapter_id: Type.Optional(Type.Integer()),
  },
  { ref: 'OptionalDatabricksSparkConnection' },
)

export type OptionalDatabricksSparkConnection = Static<
  typeof OptionalDatabricksSparkConnectionSchema
>

export const OptionalTrinoConnectionSchema = Type.Object(
  {
    host: Type.Optional(Type.String()),
    method: Type.Optional(Type.String()),
    port: Type.Optional(Type.Integer()),
    adapter_id: Type.Optional(Type.Integer()),
  },
  { ref: 'OptionalTrinoConnection' },
)

export type OptionalTrinoConnection = Static<typeof OptionalTrinoConnectionSchema>

export const OptionalFabricConnectionSchema = Type.Object(
  {
    server: Type.Optional(Type.String()),
    database: Type.Optional(Type.String()),
    driver: Type.Optional(Type.String()),
    port: Type.Optional(Type.Integer()),
    retries: Type.Optional(Type.Integer()),
    login_timeout: Type.Optional(Type.Integer()),
    query_timeout: Type.Optional(Type.Integer()),
    adapter_id: Type.Optional(Type.Integer()),
  },
  { ref: 'OptionalFabricConnection' },
)

export type OptionalFabricConnection = Static<typeof OptionalFabricConnectionSchema>

export const OptionalSynapseConnectionSchema = Type.Object(
  {
    host: Type.Optional(Type.String()),
    database: Type.Optional(Type.String()),
    driver: Type.Optional(Type.String()),
    port: Type.Optional(Type.Integer()),
    retries: Type.Optional(Type.Integer()),
    login_timeout: Type.Optional(Type.Integer()),
    query_timeout: Type.Optional(Type.Integer()),
    adapter_id: Type.Optional(Type.Integer()),
  },
  { ref: 'OptionalSynapseConnection' },
)

export type OptionalSynapseConnection = Static<typeof OptionalSynapseConnectionSchema>

export const OptionalApacheSparkConnectionSchema = Type.Object(
  {
    host: Type.Optional(Type.String()),
    cluster: Type.Optional(Type.String()),
    method: Type.Optional(ConnectionMethodSchema),
    connect_timeout: Type.Optional(Type.Integer()),
    connect_retries: Type.Optional(Type.Integer()),
    organization: Type.Optional(Type.String()),
    user: Type.Optional(Type.String()),
    auth: Type.Optional(Type.String()),
    kerberos_service_name: Type.Optional(Type.String()),
    port: Type.Optional(Type.Integer()),
    adapter_id: Type.Optional(Type.Integer()),
  },
  { ref: 'OptionalApacheSparkConnection' },
)

export type OptionalApacheSparkConnection = Static<typeof OptionalApacheSparkConnectionSchema>

export const OptionalAthenaConnectionSchema = Type.Object(
  {
    region_name: Type.Optional(Type.String()),
    database: Type.Optional(Type.String()),
    work_group: Type.Optional(Type.String()),
    spark_work_group: Type.Optional(Type.String()),
    s3_staging_dir: Type.Optional(Type.String()),
    s3_data_dir: Type.Optional(Type.String()),
    s3_data_naming: Type.Optional(Type.String()),
    s3_tmp_table_dir: Type.Optional(Type.String()),
    poll_interval: Type.Optional(Type.Integer()),
    num_retries: Type.Optional(Type.Integer()),
    num_boto3_retries: Type.Optional(Type.Integer()),
    num_iceberg_retries: Type.Optional(Type.Integer()),
    adapter_id: Type.Optional(Type.Integer()),
  },
  { ref: 'OptionalAthenaConnection' },
)

export type OptionalAthenaConnection = Static<typeof OptionalAthenaConnectionSchema>

export const OptionalSalesforceConnectionSchema = Type.Object(
  {
    login_url: Type.Optional(Type.String()),
    database: Type.Optional(Type.String()),
    data_transform_run_timeout: Type.Optional(Type.Integer()),
    auth_type: Type.Optional(SchemasAdaptersSalesforceConnectionSchemaAuthTypeSchema),
    adapter_id: Type.Optional(Type.Integer()),
  },
  { ref: 'OptionalSalesforceConnection' },
)

export type OptionalSalesforceConnection = Static<typeof OptionalSalesforceConnectionSchema>

export const OptionalTeradataConnectionSchema = Type.Object(
  {
    port: Type.Optional(Type.String()),
    tmode: Type.Optional(Type.String()),
    host: Type.Optional(Type.String()),
    retries: Type.Optional(Type.Integer()),
    request_timeout: Type.Optional(Type.Integer()),
    adapter_id: Type.Optional(Type.Integer()),
  },
  { ref: 'OptionalTeradataConnection' },
)

export type OptionalTeradataConnection = Static<typeof OptionalTeradataConnectionSchema>

export const AccountConnectionUpdateBodyRequestSchema = Type.Object(
  {
    account_id: Type.Optional(
      Type.Integer({ description: 'The account the connection is associated with' }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the connection' })),
    private_link_endpoint_id: Type.Optional(Type.String()),
    is_ssh_tunnel_enabled: Type.Optional(Type.Boolean({ default: false })),
    oauth_configuration_id: Type.Optional(Type.Integer()),
    config: Type.Optional(
      Type.Union(
        [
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
        ],
        { description: 'The adapter-specific configuration for the connection' },
      ),
    ),
  },
  {
    ref: 'AccountConnectionUpdateBodyRequest',
    additionalProperties: false,
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export type AccountConnectionUpdateBodyRequest = Static<
  typeof AccountConnectionUpdateBodyRequestSchema
>

export const PlanEnumSchema = Type.Union(
  [
    Type.Literal('bc_2027'),
    Type.Literal('cancelled'),
    Type.Literal('cancelled_2022'),
    Type.Literal('cancelled_2025'),
    Type.Literal('developer'),
    Type.Literal('developer_2022'),
    Type.Literal('enterprise'),
    Type.Literal('enterprise_2025'),
    Type.Literal('enterprise_plus_2025'),
    Type.Literal('free'),
    Type.Literal('starter_2025'),
    Type.Literal('team'),
    Type.Literal('team_2022'),
    Type.Literal('team_annual'),
    Type.Literal('trial'),
    Type.Literal('trial_2022'),
    Type.Literal('trial_2025'),
    Type.Literal('usage_2026'),
    Type.Literal('usage_managed_2026'),
  ],
  {
    ref: 'PlanEnum',
    description:
      '* `bc_2027` - BC_2027\n* `cancelled` - CANCELLED\n* `cancelled_2022` - CANCELLED_2022\n* `cancelled_2025` - CANCELLED_2025\n* `developer` - DEVELOPER\n* `developer_2022` - DEVELOPER_2022\n* `enterprise` - ENTERPRISE\n* `enterprise_2025` - ENTERPRISE_2025\n* `enterprise_plus_2025` - ENTERPRISE_PLUS_2025\n* `free` - FREE\n* `starter_2025` - STARTER_2025\n* `team` - TEAM\n* `team_2022` - TEAM_2022\n* `team_annual` - TEAM_ANNUAL\n* `trial` - TRIAL\n* `trial_2022` - TRIAL_2022\n* `trial_2025` - TRIAL_2025\n* `usage_2026` - USAGE_2026\n* `usage_managed_2026` - USAGE_MANAGED_2026',
  },
)

export type PlanEnum = Static<typeof PlanEnumSchema>

export const LockCauseEnumSchema = Type.Union(
  [
    Type.Literal('trial_expired'),
    Type.Literal('cancelled'),
    Type.Literal('unpaid'),
    Type.Literal('provisioned_team_annual'),
    Type.Literal('other'),
    Type.Literal('migrated'),
    Type.Literal('workshop'),
    Type.Literal('frozen'),
  ],
  {
    ref: 'LockCauseEnum',
    description:
      '* `trial_expired` - TRIAL_EXPIRED\n* `cancelled` - CANCELLED\n* `unpaid` - UNPAID\n* `provisioned_team_annual` - PROVISIONED_TEAM_ANNUAL\n* `other` - OTHER\n* `migrated` - MIGRATED\n* `workshop` - WORKSHOP\n* `frozen` - FROZEN',
  },
)

export type LockCauseEnum = Static<typeof LockCauseEnumSchema>

export const DefaultLicenseTypeEnumSchema = Type.Union(
  [
    Type.Literal('developer'),
    Type.Literal('read_only'),
    Type.Literal('analyst'),
    Type.Literal('it'),
  ],
  {
    ref: 'DefaultLicenseTypeEnum',
    description:
      '* `developer` - DEVELOPER\n* `read_only` - READ_ONLY\n* `analyst` - ANALYST\n* `it` - IT',
  },
)

export type DefaultLicenseTypeEnum = Static<typeof DefaultLicenseTypeEnumSchema>

export const GroupSchema = Type.Object(
  {
    account_id: Type.Integer(),
    name: Type.String(),
    state: Type.Integer({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
    assign_by_default: Type.Boolean(),
    sso_mapping_groups: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'Group' },
)

export type Group = Static<typeof GroupSchema>

export const AccountResponseSchema = Type.Object(
  {
    id: Type.Integer({ readOnly: true }),
    name: Type.Optional(Type.String({ description: 'The name of the account' })),
    plan: PlanEnumSchema,
    run_slots: Type.Optional(
      Type.Integer({
        description: 'The total number of run slots the account may use',
        readOnly: true,
        default: 1,
      }),
    ),
    developer_seats: Type.Optional(
      Type.Integer({
        description: 'The total number of developer seats the account may use',
        readOnly: true,
        default: 0,
      }),
    ),
    it_seats: Type.Optional(
      Type.Integer({
        description: 'The total number of IT seats the account may use',
        readOnly: true,
        default: 0,
      }),
    ),
    explorer_seats: Type.Optional(
      Type.Integer({
        description: 'The total number of explorer seats the account may use',
        readOnly: true,
        default: 0,
      }),
    ),
    analyst_seats: Type.Optional(
      Type.Integer({
        description: 'The total number of pre-purchased analyst seats for the account',
        readOnly: true,
        default: 0,
      }),
    ),
    read_only_seats: Type.Optional(
      Type.Integer({
        description: 'The total number of Read Only seats the account may use',
        readOnly: true,
        default: 0,
      }),
    ),
    locked: Type.Optional(
      Type.Boolean({
        description: 'Whether the account is currently locked',
        readOnly: true,
        default: false,
      }),
    ),
    lock_reason: Type.String({ description: 'Why the account is locked', readOnly: true }),
    lock_cause: LockCauseEnumSchema,
    unlocked_at: Type.String({ format: 'date-time', readOnly: true }),
    pending_cancel: Type.Optional(
      Type.Boolean({
        description: 'Whether the account is pending cancellation',
        readOnly: true,
        default: false,
      }),
    ),
    billing_email_address: Type.String({
      description: 'The email address to send billing notifications to',
      readOnly: true,
    }),
    pod_memory_request_mebibytes: Type.Optional(
      Type.Integer({
        description: 'The amount of memory (in MiB) to request for run pods',
        readOnly: true,
        default: 600,
      }),
    ),
    develop_pod_memory_request_mebibytes: Type.Optional(
      Type.Integer({
        description: 'The amount of memory (in MiB) to request for develop pods',
        readOnly: true,
        default: 0,
      }),
    ),
    run_duration_limit_seconds: Type.Optional(
      Type.Integer({
        description:
          'The maximum duration that a run may is permitted to execute for before it is terminated',
        readOnly: true,
        default: 86400,
      }),
    ),
    queue_limit: Type.Optional(
      Type.Integer({
        description: 'The maximum number of runs that may be queued at once',
        readOnly: true,
        default: 50,
      }),
    ),
    enterprise_login_slug: Type.String({
      description: 'The enterprise login URL, if available',
      readOnly: true,
    }),
    business_critical: Type.Optional(
      Type.Boolean({
        description: 'Whether this account is on a Business Critical plan',
        readOnly: true,
        default: false,
      }),
    ),
    default_license_type: Type.Optional(
      Type.Intersect([DefaultLicenseTypeEnumSchema], {
        default: 'read_only',
        description:
          "The license type assigned to new users provisioned onto this account when no other license type is determined (e.g. no SSO group mapping, SCIM payload, or existing invite). Analyst and IT can only be set when the account's plan includes that license type.\n\n* `developer` - DEVELOPER\n* `read_only` - READ_ONLY\n* `analyst` - ANALYST\n* `it` - IT",
      }),
    ),
    starter_repo_url: Type.String({
      description: 'If defined, the URL used to initialize new dbt projects',
      readOnly: true,
    }),
    git_auth_level: Type.String({ readOnly: true }),
    identifier: Type.String({
      description: 'A globally unique (cross-cell) identifier',
      readOnly: true,
    }),
    trial_end_date: Type.String({ format: 'date-time', readOnly: true }),
    static_subdomain: Type.String({ readOnly: true }),
    vanity_subdomain: Type.String({ readOnly: true }),
    run_locked_until: Type.String({ format: 'date-time', readOnly: true }),
    state: Type.Optional(
      Type.Integer({
        description:
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        examples: [1],
        default: 1,
      }),
    ),
    docs_job_id: Type.Optional(Type.Integer({ description: '(Deprecated)' })),
    freshness_job_id: Type.Optional(Type.Integer({ description: '(Deprecated)' })),
    copilot_locked_until: Type.String({
      format: 'date-time',
      description: 'When copilot will be enabled again for the account',
      readOnly: true,
    }),
    agent_credit_locked: Type.Optional(
      Type.Boolean({
        description:
          "True when the account's agent-credit balance is depleted and dbt-owned-key agent calls should be refused. Cleared on successful top-up.",
        readOnly: true,
        default: false,
      }),
    ),
    account_migration_events: Type.Array(Type.Any(), {
      description: '(Deprecated)',
      readOnly: true,
    }),
    groups: Type.Optional(
      Type.Array(GroupSchema, {
        description: 'The user groups in the account',
        readOnly: true,
        default: [],
      }),
    ),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
  },
  { ref: 'AccountResponse' },
)

export type AccountResponse = Static<typeof AccountResponseSchema>

export const CustomPaginationSchema = Type.Object(
  {
    count: Type.Integer({ description: 'Number of items in the current page' }),
    total_count: Type.Integer({ description: 'Total number of items' }),
  },
  { ref: 'CustomPagination' },
)

export type CustomPagination = Static<typeof CustomPaginationSchema>

export const ExtraSchema = Type.Object(
  {
    filters: Type.Record(Type.String(), Type.Any(), {
      description: 'Filters applied to the request',
    }),
    order_by: Type.String({ description: 'Ordering applied to the request' }),
    pagination: CustomPaginationSchema,
  },
  { ref: 'Extra' },
)

export type Extra = Static<typeof ExtraSchema>

export const ResponseStatusSchema = Type.Object(
  {
    code: Type.Optional(Type.Integer({ description: 'HTTP status code', default: 200 })),
    is_success: Type.Boolean({ description: 'Whether the request was successful or not' }),
    user_message: Type.String({ description: 'End-user friendly success or error message' }),
    developer_message: Type.String({ description: 'Developer friendly success or error message' }),
  },
  { ref: 'ResponseStatus' },
)

export type ResponseStatus = Static<typeof ResponseStatusSchema>

export const AccountListEnvelopedSchema = Type.Object(
  { data: Type.Array(AccountResponseSchema), extra: ExtraSchema, status: ResponseStatusSchema },
  { ref: 'AccountListEnveloped' },
)

export type AccountListEnveloped = Static<typeof AccountListEnvelopedSchema>

export const UserSchema = Type.Object(
  { first_name: Type.String(), last_name: Type.String() },
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const Type34eEnumSchema = Type.Union(
  [Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)],
  {
    ref: 'Type34eEnum',
    description: '* `1` - CLOUD_CLI\n* `2` - GENERAL\n* `3` - NATIVE_APP_USER_LINK\n* `4` - SCIM',
  },
)

export type Type34eEnum = Static<typeof Type34eEnumSchema>

export const PermissionSetEnumSchema = Type.Union(
  [
    Type.Literal('account_admin'),
    Type.Literal('account_viewer'),
    Type.Literal('admin'),
    Type.Literal('analyst'),
    Type.Literal('analyst_read'),
    Type.Literal('billing_admin'),
    Type.Literal('cost_insights_admin'),
    Type.Literal('cost_insights_viewer'),
    Type.Literal('cost_management_admin'),
    Type.Literal('cost_management_viewer'),
    Type.Literal('database_admin'),
    Type.Literal('developer'),
    Type.Literal('fusion_admin'),
    Type.Literal('git_admin'),
    Type.Literal('job_admin'),
    Type.Literal('job_creator'),
    Type.Literal('job_runner'),
    Type.Literal('job_viewer'),
    Type.Literal('manage_marketplace_apps'),
    Type.Literal('member'),
    Type.Literal('metadata_only'),
    Type.Literal('notification_manager'),
    Type.Literal('owner'),
    Type.Literal('project_creator'),
    Type.Literal('readonly'),
    Type.Literal('scim_only'),
    Type.Literal('security_admin'),
    Type.Literal('semantic_layer_only'),
    Type.Literal('stakeholder'),
    Type.Literal('team_admin'),
    Type.Literal('webhooks_only'),
  ],
  {
    ref: 'PermissionSetEnum',
    description:
      '* `account_admin` - ACCOUNT_ADMIN\n* `account_viewer` - ACCOUNT_VIEWER\n* `admin` - ADMIN\n* `analyst` - ANALYST\n* `analyst_read` - ANALYST_READ\n* `billing_admin` - BILLING_ADMIN\n* `cost_insights_admin` - COST_INSIGHTS_ADMIN\n* `cost_insights_viewer` - COST_INSIGHTS_VIEWER\n* `cost_management_admin` - COST_MANAGEMENT_ADMIN\n* `cost_management_viewer` - COST_MANAGEMENT_VIEWER\n* `database_admin` - DATABASE_ADMIN\n* `developer` - DEVELOPER\n* `fusion_admin` - V2_MIGRATION_ADMIN\n* `git_admin` - GIT_ADMIN\n* `job_admin` - JOB_ADMIN\n* `job_creator` - JOB_CREATOR\n* `job_runner` - JOB_RUNNER\n* `job_viewer` - JOB_VIEWER\n* `manage_marketplace_apps` - MANAGE_MARKETPLACE_APPS\n* `member` - MEMBER\n* `metadata_only` - METADATA_ONLY\n* `notification_manager` - NOTIFICATION_MANAGER\n* `owner` - OWNER\n* `project_creator` - PROJECT_CREATOR\n* `readonly` - READONLY\n* `scim_only` - SCIM_ONLY\n* `security_admin` - SECURITY_ADMIN\n* `semantic_layer_only` - SEMANTIC_LAYER_ONLY\n* `stakeholder` - STAKEHOLDER\n* `team_admin` - TEAM_ADMIN\n* `webhooks_only` - WEBHOOKS_ONLY',
  },
)

export type PermissionSetEnum = Static<typeof PermissionSetEnumSchema>

export const ServiceTokenPermissionSchema = Type.Object(
  {
    account_id: Type.Integer(),
    service_token_id: Type.Integer(),
    project_id: Type.Optional(Type.Integer()),
    all_projects: Type.Boolean(),
    permission_set: PermissionSetEnumSchema,
    state: Type.Integer({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
    writable_environment_categories: Type.Array(Type.String(), {
      description:
        'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
    }),
  },
  { ref: 'ServiceTokenPermission' },
)

export type ServiceTokenPermission = Static<typeof ServiceTokenPermissionSchema>

export const AccountScopedPATResponseSchema = Type.Object(
  {
    id: Type.Integer({ readOnly: true }),
    account_id: Type.Optional(Type.Integer()),
    uid: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    token: Type.Optional(Type.String()),
    state: Type.Optional(
      Type.Integer({
        description:
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        examples: [1],
        default: 1,
      }),
    ),
    token_string: Type.String({ readOnly: true }),
    last_used: Type.String({ format: 'date-time', readOnly: true }),
    last_identify: Type.String({ format: 'date-time', readOnly: true }),
    user_id: Type.Optional(Type.Integer()),
    user: Type.Optional(UserSchema),
    type: Type.Optional(Type34eEnumSchema),
    expires_at: Type.Optional(Type.String({ format: 'date-time' })),
    metadata_only: Type.Optional(Type.Boolean({ default: false })),
    webhooks_only: Type.Optional(Type.Boolean({ default: false })),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
    service_token_permissions: Type.Optional(
      Type.Array(ServiceTokenPermissionSchema, { readOnly: true, default: [] }),
    ),
  },
  { ref: 'AccountScopedPATResponse' },
)

export type AccountScopedPATResponse = Static<typeof AccountScopedPATResponseSchema>

export const AccountScopedPATResponseEnvelopedSchema = Type.Object(
  { data: AccountScopedPATResponseSchema, status: ResponseStatusSchema },
  { ref: 'AccountScopedPATResponseEnveloped' },
)

export type AccountScopedPATResponseEnveloped = Static<
  typeof AccountScopedPATResponseEnvelopedSchema
>

export const AccountScopedPATRotateRequestRequestSchema = Type.Object(
  { expires_at: Type.Optional(Type.String({ format: 'date-time' })) },
  { ref: 'AccountScopedPATRotateRequestRequest' },
)

export type AccountScopedPATRotateRequestRequest = Static<
  typeof AccountScopedPATRotateRequestRequestSchema
>

export const LicenseTypeSchema = Type.Union(
  [
    Type.Literal('developer'),
    Type.Literal('read_only'),
    Type.Literal('analyst'),
    Type.Literal('it'),
  ],
  { ref: 'LicenseType', description: 'An enumeration.' },
)

export type LicenseType = Static<typeof LicenseTypeSchema>

export const AccountUserLicenseSchema = Type.Object(
  { id: Type.Integer(), license_type: LicenseTypeSchema },
  { ref: 'AccountUserLicense' },
)

export type AccountUserLicense = Static<typeof AccountUserLicenseSchema>

export const AccountUserSchema = Type.Object(
  {
    id: Type.Integer(),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    email: Type.String({ description: 'The email address of the user' }),
    first_name: Type.String({ description: 'The first name of the user' }),
    last_name: Type.String({ description: 'The last name of the user' }),
    fullname: Type.String({ description: 'The full name of the user' }),
    email_verified: Type.Boolean({ description: 'Whether the user has verified their email' }),
    license: AccountUserLicenseSchema,
    is_active: Type.Optional(
      Type.Boolean({ description: 'A boolean indicating if this user is active', default: false }),
    ),
    is_staff: Type.Optional(Type.Boolean({ default: false })),
    scim_managed: Type.Optional(
      Type.Boolean({ description: 'Whether the user is managed via SCIM' }),
    ),
  },
  { ref: 'AccountUser' },
)

export type AccountUser = Static<typeof AccountUserSchema>

export const ConnectionTypeEnumSchema = Type.Union(
  [
    Type.Literal('postgres'),
    Type.Literal('redshift'),
    Type.Literal('snowflake'),
    Type.Literal('bigquery'),
    Type.Literal('adapter'),
  ],
  {
    ref: 'ConnectionTypeEnum',
    description:
      '* `postgres` - postgres\n* `redshift` - redshift\n* `snowflake` - snowflake\n* `bigquery` - bigquery\n* `adapter` - adapter',
  },
)

export type ConnectionTypeEnum = Static<typeof ConnectionTypeEnumSchema>

export const AdapterPrivateLinkPropertiesSchema = Type.Object(
  {
    endpoint_type: ConnectionTypeEnumSchema,
    hostname_field: Type.Optional(
      Type.String({
        description: 'The field in the connection schema that contains the hostname',
        default: 'host',
      }),
    ),
    strip_suffix: Type.String({
      description:
        'Suffix to be stripped from the private link endpoint to obtain the hostname for the connection',
    }),
  },
  { ref: 'AdapterPrivateLinkProperties' },
)

export type AdapterPrivateLinkProperties = Static<typeof AdapterPrivateLinkPropertiesSchema>

export const AdapterMetadataSchema = Type.Object(
  {
    title: Type.String({ description: 'Brief human-facing name for the adapter' }),
    docs_link: Type.String({ description: 'Link to the dbt core docs for this adapter' }),
    image_link: Type.String(),
    private_link: Type.Optional(AdapterPrivateLinkPropertiesSchema),
  },
  { ref: 'AdapterMetadata' },
)

export type AdapterMetadata = Static<typeof AdapterMetadataSchema>

export const FieldGroupSchema = Type.Object(
  { name: Type.String(), members: Type.Array(Type.String()) },
  { ref: 'FieldGroup' },
)

export type FieldGroup = Static<typeof FieldGroupSchema>

export const SchemaSchema = Type.Object(
  {
    field_order: Type.Optional(
      Type.Array(Type.String(), { description: 'The field order for display in the UI' }),
    ),
    field_groups: Type.Optional(
      Type.Array(FieldGroupSchema, {
        description: 'Specification of how certain fields should be grouped',
      }),
    ),
  },
  { ref: 'Schema' },
)

export type Schema = Static<typeof SchemaSchema>

export const AdapterSchema = Type.Object(
  {
    metadata: AdapterMetadataSchema,
    connection: Type.Optional(SchemaSchema),
    credential: Type.Optional(SchemaSchema),
    platform_metadata_credentials: Type.Optional(SchemaSchema),
    analytics_credentials: Type.Optional(SchemaSchema),
    semantic_layer_credentials: Type.Optional(SchemaSchema),
    cost_insights_config: Type.Optional(SchemaSchema),
  },
  { ref: 'Adapter' },
)

export type Adapter = Static<typeof AdapterSchema>

export const AdapterConfigSchemaSchema = Type.Object({}, { ref: 'AdapterConfigSchema' })

export type AdapterConfigSchema = Static<typeof AdapterConfigSchemaSchema>

export const AdapterSchemaResponseSchema = Type.Object(
  { adapter: Type.Optional(AdapterSchema) },
  { ref: 'AdapterSchemaResponse' },
)

export type AdapterSchemaResponse = Static<typeof AdapterSchemaResponseSchema>

export const AdapterSchemaResponseEnvelopedSchema = Type.Object(
  { data: AdapterSchemaResponseSchema, status: ResponseStatusSchema },
  { ref: 'AdapterSchemaResponseEnveloped' },
)

export type AdapterSchemaResponseEnveloped = Static<typeof AdapterSchemaResponseEnvelopedSchema>

export const AdapterVersionEnumSchema = Type.Union(
  [
    Type.Literal('apache_spark_v0'),
    Type.Literal('databricks_spark_v0'),
    Type.Literal('databricks_v0'),
    Type.Literal('trino_v0'),
    Type.Literal('snowflake_v0'),
    Type.Literal('bigquery_v0'),
    Type.Literal('bigquery_v1'),
    Type.Literal('postgres_v0'),
    Type.Literal('redshift_v0'),
    Type.Literal('salesforce_v0'),
    Type.Literal('synapse_v0'),
    Type.Literal('fabric_v0'),
    Type.Literal('athena_v0'),
    Type.Literal('teradata_v0'),
    Type.Literal('clickhouse_v0'),
  ],
  {
    ref: 'AdapterVersionEnum',
    description:
      '* `apache_spark_v0` - apache_spark_v0\n* `databricks_spark_v0` - databricks_spark_v0\n* `databricks_v0` - databricks_v0\n* `trino_v0` - trino_v0\n* `snowflake_v0` - snowflake_v0\n* `bigquery_v0` - bigquery_v0\n* `bigquery_v1` - bigquery_v1\n* `postgres_v0` - postgres_v0\n* `redshift_v0` - redshift_v0\n* `salesforce_v0` - salesforce_v0\n* `synapse_v0` - synapse_v0\n* `fabric_v0` - fabric_v0\n* `athena_v0` - athena_v0\n* `teradata_v0` - teradata_v0\n* `clickhouse_v0` - clickhouse_v0',
  },
)

export type AdapterVersionEnum = Static<typeof AdapterVersionEnumSchema>

export const All597EnumSchema = Type.Literal(false, { ref: 'All597Enum' })

export type All597Enum = Static<typeof All597EnumSchema>

export const All61dEnumSchema = Type.Literal(true, { ref: 'All61dEnum' })

export type All61dEnum = Static<typeof All61dEnumSchema>

export const SelectionEnumSchema = Type.Literal('all', { ref: 'SelectionEnum' })

export type SelectionEnum = Static<typeof SelectionEnumSchema>

export const StatusEnumSchema = Type.Union([Type.Literal('complete'), Type.Literal('partial')], {
  ref: 'StatusEnum',
})

export type StatusEnum = Static<typeof StatusEnumSchema>

export const StopReasonEnumSchema = Type.Literal('request_limit', { ref: 'StopReasonEnum' })

export type StopReasonEnum = Static<typeof StopReasonEnumSchema>

export const AllEnvironmentOverridesResourceSchema = Type.Object(
  {
    selection: SelectionEnumSchema,
    status: StatusEnumSchema,
    processed_environment_count: Type.Integer(),
    changed_environment_count: Type.Integer(),
    unchanged_environment_count: Type.Integer(),
    skipped_environment_count: Type.Integer(),
    remaining_environment_count: Type.Integer({
      description: "Matching environments still after this request's slice when it committed.",
    }),
    stop_reason: Type.Union([StopReasonEnumSchema, Type.Null()]),
    next_cursor: Type.Union([
      Type.String({ description: 'Resume with the identical all-mode selection and action.' }),
      Type.Null(),
    ]),
  },
  { ref: 'AllEnvironmentOverridesResource' },
)

export type AllEnvironmentOverridesResource = Static<typeof AllEnvironmentOverridesResourceSchema>

export const AnalyticsCredentialsDeleteSchema = Type.Object(
  { id: Type.Integer({ description: 'The id of the deleted credentials' }) },
  { ref: 'AnalyticsCredentialsDelete' },
)

export type AnalyticsCredentialsDelete = Static<typeof AnalyticsCredentialsDeleteSchema>

export const AnalyticsCredentialsDeleteResponseSchema = Type.Object(
  {
    status: Type.Optional(StatusSchema),
    data: AnalyticsCredentialsDeleteSchema,
    extra: Type.Optional(Type.Object({})),
    error_code: Type.Optional(Type.Integer()),
  },
  { ref: 'AnalyticsCredentialsDeleteResponse' },
)

export type AnalyticsCredentialsDeleteResponse = Static<
  typeof AnalyticsCredentialsDeleteResponseSchema
>

export const AnalyticsCredentialsDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The ID for the credential' }),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    account_id: Type.Integer({ description: 'The ID of the associated account' }),
    connection_id: Type.Integer({ description: 'The Connection ID' }),
    adapter_version: Type.String({ description: 'The adapter version' }),
    config: AdapterConfigSchemaSchema,
  },
  { ref: 'AnalyticsCredentialsDetail' },
)

export type AnalyticsCredentialsDetail = Static<typeof AnalyticsCredentialsDetailSchema>

export const AnalyticsCredentialsDetailResponseSchema = Type.Object(
  {
    status: Type.Optional(StatusSchema),
    data: AnalyticsCredentialsDetailSchema,
    extra: Type.Optional(Type.Object({})),
    error_code: Type.Optional(Type.Integer()),
  },
  { ref: 'AnalyticsCredentialsDetailResponse' },
)

export type AnalyticsCredentialsDetailResponse = Static<
  typeof AnalyticsCredentialsDetailResponseSchema
>

export const AnalyticsCredentialsListSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The ID for the credential' }),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    account_id: Type.Integer({ description: 'The ID of the associated account' }),
    connection_id: Type.Integer({ description: 'The Connection ID' }),
    adapter_version: Type.String({ description: 'The adapter version' }),
  },
  { ref: 'AnalyticsCredentialsList' },
)

export type AnalyticsCredentialsList = Static<typeof AnalyticsCredentialsListSchema>

export const V3RequestParamsSchema = Type.Object(
  {},
  {
    ref: 'V3RequestParams',
    description:
      'Base class for all URL request parameters.\nIt is expected that each endpoint extends this class to define its own parameters format',
  },
)

export type V3RequestParams = Static<typeof V3RequestParamsSchema>

export const V3ResponsePaginationSchema = Type.Object(
  { count: Type.Integer(), total_count: Type.Integer() },
  { ref: 'V3ResponsePagination' },
)

export type V3ResponsePagination = Static<typeof V3ResponsePaginationSchema>

export const V3ResponseExtraDataSchema = Type.Object(
  {
    filters: Type.Optional(V3RequestParamsSchema),
    order_by: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
    pagination: V3ResponsePaginationSchema,
  },
  { ref: 'V3ResponseExtraData' },
)

export type V3ResponseExtraData = Static<typeof V3ResponseExtraDataSchema>

export const AnalyticsCredentialsListResponseSchema = Type.Object(
  {
    status: Type.Optional(StatusSchema),
    data: Type.Array(AnalyticsCredentialsListSchema),
    extra: V3ResponseExtraDataSchema,
    error_code: Type.Optional(Type.Integer()),
  },
  { ref: 'AnalyticsCredentialsListResponse' },
)

export type AnalyticsCredentialsListResponse = Static<typeof AnalyticsCredentialsListResponseSchema>

export const AssignGroupsRequestRequestSchema = Type.Object(
  {
    user_id: Type.Integer(),
    desired_group_ids: Type.Optional(Type.Array(Type.Integer())),
    add_group_ids: Type.Optional(Type.Array(Type.Integer())),
    remove_group_ids: Type.Optional(Type.Array(Type.Integer())),
  },
  { ref: 'AssignGroupsRequestRequest' },
)

export type AssignGroupsRequestRequest = Static<typeof AssignGroupsRequestRequestSchema>

export const AuditLogBulkExportDownloadResponseSchema = Type.Object(
  { download_url: Type.Optional(Type.String()) },
  { ref: 'AuditLogBulkExportDownloadResponse' },
)

export type AuditLogBulkExportDownloadResponse = Static<
  typeof AuditLogBulkExportDownloadResponseSchema
>

export const AuditLogBulkExportDownloadResponseEnvelopedSchema = Type.Object(
  { data: AuditLogBulkExportDownloadResponseSchema, status: ResponseStatusSchema },
  { ref: 'AuditLogBulkExportDownloadResponseEnveloped' },
)

export type AuditLogBulkExportDownloadResponseEnveloped = Static<
  typeof AuditLogBulkExportDownloadResponseEnvelopedSchema
>

export const AuditLogBulkExportStatusResponseSchema = Type.Object(
  { is_running: Type.Optional(Type.Boolean()) },
  { ref: 'AuditLogBulkExportStatusResponse' },
)

export type AuditLogBulkExportStatusResponse = Static<typeof AuditLogBulkExportStatusResponseSchema>

export const AuditLogBulkExportStatusResponseEnvelopedSchema = Type.Object(
  { data: AuditLogBulkExportStatusResponseSchema, status: ResponseStatusSchema },
  { ref: 'AuditLogBulkExportStatusResponseEnveloped' },
)

export type AuditLogBulkExportStatusResponseEnveloped = Static<
  typeof AuditLogBulkExportStatusResponseEnvelopedSchema
>

export const AuditLogStartBulkExportResponseSchema = Type.Object(
  { job_id: Type.Optional(Type.String()) },
  { ref: 'AuditLogStartBulkExportResponse' },
)

export type AuditLogStartBulkExportResponse = Static<typeof AuditLogStartBulkExportResponseSchema>

export const AuditLogStartBulkExportResponseEnvelopedSchema = Type.Object(
  { data: AuditLogStartBulkExportResponseSchema, status: ResponseStatusSchema },
  { ref: 'AuditLogStartBulkExportResponseEnveloped' },
)

export type AuditLogStartBulkExportResponseEnveloped = Static<
  typeof AuditLogStartBulkExportResponseEnvelopedSchema
>

export const AvailabilityEnumSchema = Type.Union(
  [Type.Literal('available'), Type.Literal('empty'), Type.Literal('unavailable')],
  { ref: 'AvailabilityEnum' },
)

export type AvailabilityEnum = Static<typeof AvailabilityEnumSchema>

export const BaseConnectionV3Schema = Type.Object(
  {
    account_id: Type.Integer({ description: 'The account the connection is associated with' }),
    project_id: Type.Integer({ description: 'The project the connection is associated with' }),
    name: Type.String({ description: 'The name of the connection' }),
    type: ConnectionTypeEnumSchema,
    adapter_version: Type.Optional(AdapterVersionEnumSchema),
    created_by_id: Type.Optional(Type.Integer()),
    created_by_service_token_id: Type.Optional(Type.Integer()),
    state: Type.Integer({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
    private_link_endpoint_id: Type.Optional(Type.String()),
    oauth_configuration_id: Type.Optional(
      Type.Integer({
        description:
          'The OAuth Configuration associated with this connection. When set,developer credentials leveraging OAuth may be created.',
      }),
    ),
  },
  { ref: 'BaseConnectionV3' },
)

export type BaseConnectionV3 = Static<typeof BaseConnectionV3Schema>

export const BaseConnectionV3ResponseSchema = Type.Object(
  {
    id: Type.Integer({ readOnly: true }),
    account_id: Type.Optional(
      Type.Integer({ description: 'The account the connection is associated with' }),
    ),
    project_id: Type.Optional(
      Type.Integer({ description: 'The project the connection is associated with' }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the connection' })),
    type: Type.Optional(ConnectionTypeEnumSchema),
    adapter_version: Type.Optional(AdapterVersionEnumSchema),
    created_by_id: Type.Optional(Type.Integer()),
    created_by_service_token_id: Type.Optional(Type.Integer()),
    state: Type.Optional(
      Type.Integer({
        description:
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        examples: [1],
        default: 1,
      }),
    ),
    private_link_endpoint_id: Type.Optional(Type.String()),
    oauth_redirect_uri: Type.String({
      description:
        'If OAuth is enabled for this connection, this field is used internally by dbt Cloud',
      readOnly: true,
    }),
    oauth_configuration_id: Type.Optional(
      Type.Integer({
        description:
          'The OAuth Configuration associated with this connection. When set,developer credentials leveraging OAuth may be created.',
      }),
    ),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
  },
  { ref: 'BaseConnectionV3Response' },
)

export type BaseConnectionV3Response = Static<typeof BaseConnectionV3ResponseSchema>

export const BaseConnectionV3EnvelopedSchema = Type.Object(
  { data: BaseConnectionV3ResponseSchema, status: ResponseStatusSchema },
  { ref: 'BaseConnectionV3Enveloped' },
)

export type BaseConnectionV3Enveloped = Static<typeof BaseConnectionV3EnvelopedSchema>

export const BaseConnectionV3ListEnvelopedSchema = Type.Object(
  {
    data: Type.Array(BaseConnectionV3ResponseSchema),
    extra: ExtraSchema,
    status: ResponseStatusSchema,
  },
  { ref: 'BaseConnectionV3ListEnveloped' },
)

export type BaseConnectionV3ListEnveloped = Static<typeof BaseConnectionV3ListEnvelopedSchema>

export const BaseConnectionV3RequestSchema = Type.Object(
  {
    account_id: Type.Integer({ description: 'The account the connection is associated with' }),
    project_id: Type.Integer({ description: 'The project the connection is associated with' }),
    name: Type.String({ minLength: 1, description: 'The name of the connection' }),
    type: ConnectionTypeEnumSchema,
    adapter_version: Type.Optional(AdapterVersionEnumSchema),
    created_by_id: Type.Optional(Type.Integer()),
    created_by_service_token_id: Type.Optional(Type.Integer()),
    state: Type.Integer({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
    private_link_endpoint_id: Type.Optional(Type.String({ minLength: 1 })),
    oauth_configuration_id: Type.Optional(
      Type.Integer({
        description:
          'The OAuth Configuration associated with this connection. When set,developer credentials leveraging OAuth may be created.',
      }),
    ),
  },
  { ref: 'BaseConnectionV3Request' },
)

export type BaseConnectionV3Request = Static<typeof BaseConnectionV3RequestSchema>

export const BasisEnumSchema = Type.Literal('effective', { ref: 'BasisEnum' })

export type BasisEnum = Static<typeof BasisEnumSchema>

export const BigqueryCredentialsSchema = Type.Object(
  {
    account_id: Type.Integer(),
    project_id: Type.Optional(Type.Integer()),
    type: ConnectionTypeEnumSchema,
    state: Type.Integer({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
    threads: Type.Integer(),
    schema: Type.String(),
    target_name: Type.String(),
    _refresh_token: Type.Optional(Type.String()),
    adapter_version: Type.Optional(AdapterVersionEnumSchema),
  },
  { ref: 'BigqueryCredentials' },
)

export type BigqueryCredentials = Static<typeof BigqueryCredentialsSchema>

export const BigqueryCredentialsRequestSchema = Type.Object(
  {
    account_id: Type.Integer(),
    project_id: Type.Optional(Type.Integer()),
    type: ConnectionTypeEnumSchema,
    state: Type.Integer({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
    threads: Type.Integer(),
    schema: Type.String({ minLength: 1 }),
    target_name: Type.String({ minLength: 1 }),
    _refresh_token: Type.Optional(Type.String({ minLength: 1 })),
    adapter_version: Type.Optional(AdapterVersionEnumSchema),
  },
  { ref: 'BigqueryCredentialsRequest' },
)

export type BigqueryCredentialsRequest = Static<typeof BigqueryCredentialsRequestSchema>

export const BlockedReasonEnumSchema = Type.Union(
  [Type.Literal('not_legacy'), Type.Literal('no_develop_access'), Type.Literal('unavailable')],
  { ref: 'BlockedReasonEnum' },
)

export type BlockedReasonEnum = Static<typeof BlockedReasonEnumSchema>

export const BulkPutErrorResponseSchema = Type.Object(
  { reason: Type.Optional(Type.String()) },
  { ref: 'BulkPutErrorResponse' },
)

export type BulkPutErrorResponse = Static<typeof BulkPutErrorResponseSchema>

export const BulkPutErrorResponseEnvelopedSchema = Type.Object(
  { data: BulkPutErrorResponseSchema, status: ResponseStatusSchema },
  { ref: 'BulkPutErrorResponseEnveloped' },
)

export type BulkPutErrorResponseEnveloped = Static<typeof BulkPutErrorResponseEnvelopedSchema>

export const BulkPutSuccessResponseSchema = Type.Object(
  {
    message: Type.Optional(Type.String()),
    new_var_ids: Type.Optional(Type.Array(Type.Integer())),
    deleted_var_ids: Type.Optional(Type.Array(Type.Integer())),
    failures: Type.Optional(
      Type.Any({ description: 'Map of environment name to failure reason.' }),
    ),
  },
  { ref: 'BulkPutSuccessResponse' },
)

export type BulkPutSuccessResponse = Static<typeof BulkPutSuccessResponseSchema>

export const BulkPutSuccessResponseEnvelopedSchema = Type.Object(
  { data: BulkPutSuccessResponseSchema, status: ResponseStatusSchema },
  { ref: 'BulkPutSuccessResponseEnveloped' },
)

export type BulkPutSuccessResponseEnveloped = Static<typeof BulkPutSuccessResponseEnvelopedSchema>

export const CohortEnumSchema = Type.Literal('baseline_legacy', { ref: 'CohortEnum' })

export type CohortEnum = Static<typeof CohortEnumSchema>

export const ComplianceCountsResourceSchema = Type.Object(
  { total: Type.Integer(), compliant: Type.Integer(), non_compliant: Type.Integer() },
  { ref: 'ComplianceCountsResource' },
)

export type ComplianceCountsResource = Static<typeof ComplianceCountsResourceSchema>

export const ScopeEnumSchema = Type.Union([Type.Literal('account'), Type.Literal('project')], {
  ref: 'ScopeEnum',
})

export type ScopeEnum = Static<typeof ScopeEnumSchema>

export const ComplianceSummaryResourceSchema = Type.Object(
  {
    basis: BasisEnumSchema,
    scope: ScopeEnumSchema,
    projects: ComplianceCountsResourceSchema,
    environments: ComplianceCountsResourceSchema,
    jobs: ComplianceCountsResourceSchema,
  },
  { ref: 'ComplianceSummaryResource' },
)

export type ComplianceSummaryResource = Static<typeof ComplianceSummaryResourceSchema>

export const ServiceTokenTypeSchema = Type.Union(
  [Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)],
  { ref: 'ServiceTokenType', description: 'An enumeration.' },
)

export type ServiceTokenType = Static<typeof ServiceTokenTypeSchema>

export const CreateAccountScopedPATSchema = Type.Object(
  {
    id: Type.Integer(),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    account_id: Type.Integer({ description: 'The account the service token is associated with' }),
    user_id: Type.Optional(Type.Integer()),
    type: Type.Optional(ServiceTokenTypeSchema),
    uid: Type.String({ description: 'The unique identifier for the service token' }),
    name: Type.String({ description: 'The name of the service token' }),
    state: Type.Integer({
      description:
        'The liveness state of the service token. A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    }),
    token: Type.Optional(Type.String({ description: 'The hashed token secret' })),
    token_string: Type.String({
      description: 'The full token string used to authenticate clients',
    }),
    expires_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the token stops authenticating. Null means it never expires.',
      }),
    ),
    last_used: Type.Optional(Type.String({ format: 'date-time', description: 'Deprecated.' })),
    last_identify: Type.Optional(Type.String({ format: 'date-time', description: 'Deprecated.' })),
    user: Type.Optional(Type.Object({}, { description: 'Deprecated.' })),
    service_token_permissions: Type.Optional(
      Type.Array(Type.Object({}), { description: 'Deprecated.' }),
    ),
    semantic_layer_credentials: Type.Optional(
      Type.Array(Type.Object({}), { description: 'Deprecated.' }),
    ),
    metadata_only: Type.Optional(Type.Boolean({ description: 'Deprecated.', default: false })),
    webhooks_only: Type.Optional(Type.Boolean({ description: 'Deprecated.', default: false })),
  },
  { ref: 'CreateAccountScopedPAT' },
)

export type CreateAccountScopedPAT = Static<typeof CreateAccountScopedPATSchema>

export const CreateAccountScopedPATBodyTypeEnumSchema = Type.Union(
  [Type.Literal(1), Type.Literal(2)],
  { ref: 'CreateAccountScopedPATBodyTypeEnum' },
)

export type CreateAccountScopedPATBodyTypeEnum = Static<
  typeof CreateAccountScopedPATBodyTypeEnumSchema
>

export const CreateAccountScopedPATBodyRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    type: Type.Optional(CreateAccountScopedPATBodyTypeEnumSchema),
    expires_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the token stops authenticating, ISO 8601 with a timezone offset. Omit for no expiry.',
      }),
    ),
  },
  {
    ref: 'CreateAccountScopedPATBodyRequest',
    description: 'Request body for creating an account-scoped personal access token.',
  },
)

export type CreateAccountScopedPATBodyRequest = Static<
  typeof CreateAccountScopedPATBodyRequestSchema
>

export const CreateAnalyticsCredentialBodyRequestSchema = Type.Object(
  {
    connection_id: Type.Integer({ description: 'The Connection ID' }),
    config: Type.Optional(
      Type.Object({}, { description: 'The adapter-specific configuration for the credentials' }),
    ),
    account_id: Type.Optional(Type.Integer({ description: 'Read-only, ignored.' })),
  },
  {
    ref: 'CreateAnalyticsCredentialBodyRequest',
    additionalProperties: false,
    description: 'Analytics credentials for a connection.',
  },
)

export type CreateAnalyticsCredentialBodyRequest = Static<
  typeof CreateAnalyticsCredentialBodyRequestSchema
>

export const CreateEnvironmentVariableValuesBodySchema = Type.Object(
  {
    new_name: Type.String({ description: 'Name of the variable to create.' }),
    project: Type.Optional(Type.String({ description: 'The project-wide default value.' })),
  },
  {
    ref: 'CreateEnvironmentVariableValuesBody',
    additionalProperties: Type.Union([
      Type.String({
        description:
          'Value keyed by either an existing env var ID (to update) or an environment name (to create a new override). Set a value to empty string or null to delete that variable override.',
      }),
      Type.Null(),
    ]),
    description: 'A new variable, keyed by `new_name`, and its value per environment name.',
  },
)

export type CreateEnvironmentVariableValuesBody = Static<
  typeof CreateEnvironmentVariableValuesBodySchema
>

export const CreateEnvironmentVariablesBulkBodyRequestSchema = Type.Object(
  {
    env_var: Type.Union([
      Type.Array(CreateEnvironmentVariableValuesBodySchema),
      CreateEnvironmentVariableValuesBodySchema,
    ]),
  },
  {
    ref: 'CreateEnvironmentVariablesBulkBodyRequest',
    additionalProperties: false,
    description: 'One variable, or a list of variables, to create.',
  },
)

export type CreateEnvironmentVariablesBulkBodyRequest = Static<
  typeof CreateEnvironmentVariablesBulkBodyRequestSchema
>

export const CreateGroupBodyRequestSchema = Type.Object(
  {
    name: Type.String(),
    account_id: Type.Optional(
      Type.Integer({ description: 'Defaults to the account in the path.' }),
    ),
    state: Type.Optional(
      Type.Integer({ description: '1 is active, 2 deletes the group.', default: 1 }),
    ),
    assign_by_default: Type.Optional(Type.Boolean({ default: false })),
    sso_mapping_groups: Type.Optional(Type.Array(Type.String())),
    id: Type.Optional(Type.Integer({ description: 'Read-only, ignored.' })),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Read-only, ignored.' }),
    ),
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Read-only, ignored.' }),
    ),
    group_permissions: Type.Optional(
      Type.Array(Type.Object({}), { description: 'Read-only, ignored.' }),
    ),
    member_count: Type.Optional(Type.Integer({ description: 'Read-only, ignored.' })),
    scim_managed: Type.Optional(Type.Boolean({ description: 'Read-only, ignored.' })),
  },
  {
    ref: 'CreateGroupBodyRequest',
    additionalProperties: false,
    description: 'A permission group.',
  },
)

export type CreateGroupBodyRequest = Static<typeof CreateGroupBodyRequestSchema>

export const IPRestrictionTypeSchema = Type.Union([Type.Literal(1), Type.Literal(2)], {
  ref: 'IPRestrictionType',
  description: 'An enumeration.',
})

export type IPRestrictionType = Static<typeof IPRestrictionTypeSchema>

export const IPRestrictionCidrBodySchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    cidr: Type.String(),
    enabled: Type.Optional(Type.Boolean({ default: true })),
    state: Type.Optional(Type.Integer({ description: '1 keeps the range, 2 deletes it.' })),
    ip_restriction_rule_id: Type.Optional(Type.Integer({ description: 'Read-only, ignored.' })),
    cidr_ipv6: Type.Optional(Type.String({ description: 'Read-only, ignored.' })),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Read-only, ignored.' }),
    ),
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Read-only, ignored.' }),
    ),
  },
  {
    ref: 'IPRestrictionCidrBody',
    additionalProperties: false,
    description:
      'A CIDR range in an IP restriction rule. Include `id` to update an existing range.',
  },
)

export type IPRestrictionCidrBody = Static<typeof IPRestrictionCidrBodySchema>

export const CreateIPRestrictionBodyRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    type: IPRestrictionTypeSchema,
    description: Type.Optional(Type.String()),
    rule_set_enabled: Type.Optional(Type.Boolean()),
    cidrs: Type.Optional(Type.Array(IPRestrictionCidrBodySchema, { default: [] })),
    account_id: Type.Optional(Type.Integer({ description: 'Read-only, ignored.' })),
    ip_restriction_rule_set_id: Type.Optional(Type.Integer({ description: 'Read-only, ignored.' })),
    state: Type.Optional(Type.Integer({ description: 'Read-only, ignored.' })),
    created_by_id: Type.Optional(Type.Integer({ description: 'Read-only, ignored.' })),
    enabled_for_service_tokens: Type.Optional(Type.Boolean({ description: 'Read-only, ignored.' })),
  },
  {
    ref: 'CreateIPRestrictionBodyRequest',
    additionalProperties: false,
    description: 'An IP restriction rule and its CIDR ranges.',
  },
)

export type CreateIPRestrictionBodyRequest = Static<typeof CreateIPRestrictionBodyRequestSchema>

export const CreateManagedRepositoryRequestRequestSchema = Type.Object(
  { name: Type.String({ minLength: 1 }) },
  { ref: 'CreateManagedRepositoryRequestRequest' },
)

export type CreateManagedRepositoryRequestRequest = Static<
  typeof CreateManagedRepositoryRequestRequestSchema
>

export const GroupMemberComponentSchema = Type.Object(
  {
    value: Type.String({ description: 'The ID of the member' }),
    display: Type.String({ description: 'The display name of the member' }),
  },
  { ref: 'GroupMemberComponent' },
)

export type GroupMemberComponent = Static<typeof GroupMemberComponentSchema>

export const CreateOrReplaceGroupSCIMRequestRequestSchema = Type.Object(
  {
    schemas: Type.Array(Type.String(), { description: 'The SCIM schema of the request' }),
    externalId: Type.Optional(
      Type.String({ description: 'The external ID of the group', examples: ['12uhdfs0'] }),
    ),
    displayName: Type.String({ description: 'The display name of the group' }),
    members: Type.Optional(
      Type.Array(GroupMemberComponentSchema, { description: 'The members of the group' }),
    ),
  },
  {
    ref: 'CreateOrReplaceGroupSCIMRequestRequest',
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export type CreateOrReplaceGroupSCIMRequestRequest = Static<
  typeof CreateOrReplaceGroupSCIMRequestRequestSchema
>

export const CreateProfileBodyRequestSchema = Type.Object(
  {
    key: Type.String({
      description:
        'Unique name for the profile. The profile key must be unique per project and can only contain letters, numbers, dashes, and underscores. It must begin with a letter and end with a letter or number. It cannot contain consecutive dashes or underscores.',
    }),
    connection_id: Type.Integer({ description: 'The ID of the connection' }),
    credentials_id: Type.Integer({ description: 'The ID of the credentials' }),
    extended_attributes_id: Type.Optional(
      Type.Integer({ description: 'The ID of the extended attributes' }),
    ),
    account_id: Type.Optional(Type.Integer({ description: 'Read-only, ignored.' })),
    project_id: Type.Optional(Type.Integer({ description: 'Read-only, ignored.' })),
  },
  {
    ref: 'CreateProfileBodyRequest',
    additionalProperties: false,
    description: 'A profile: a connection, credentials and optional extended attributes.',
  },
)

export type CreateProfileBodyRequest = Static<typeof CreateProfileBodyRequestSchema>

export const CreateSCIMConfigurationRequestRequestSchema = Type.Object(
  {
    enabled: Type.Boolean(),
    manual_updates_allowed: Type.Boolean(),
    scim_controlled_license_type: Type.Optional(Type.Boolean()),
  },
  {
    ref: 'CreateSCIMConfigurationRequestRequest',
    additionalProperties: false,
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export type CreateSCIMConfigurationRequestRequest = Static<
  typeof CreateSCIMConfigurationRequestRequestSchema
>

export const CreateSCIMTokenSchema = Type.Object(
  {
    id: Type.Integer(),
    name: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    last_used: Type.Optional(Type.String({ format: 'date-time' })),
    token_string: Type.String(),
  },
  { ref: 'CreateSCIMToken' },
)

export type CreateSCIMToken = Static<typeof CreateSCIMTokenSchema>

export const CreateSCIMTokenRequestRequestSchema = Type.Object(
  { name: Type.String() },
  {
    ref: 'CreateSCIMTokenRequestRequest',
    additionalProperties: false,
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export type CreateSCIMTokenRequestRequest = Static<typeof CreateSCIMTokenRequestRequestSchema>

export const PredefinedPermissionSetSchema = Type.Union(
  [
    Type.Literal('account_admin'),
    Type.Literal('account_viewer'),
    Type.Literal('admin'),
    Type.Literal('analyst'),
    Type.Literal('analyst_read'),
    Type.Literal('billing_admin'),
    Type.Literal('cost_insights_admin'),
    Type.Literal('cost_insights_viewer'),
    Type.Literal('cost_management_admin'),
    Type.Literal('cost_management_viewer'),
    Type.Literal('database_admin'),
    Type.Literal('developer'),
    Type.Literal('fusion_admin'),
    Type.Literal('git_admin'),
    Type.Literal('job_admin'),
    Type.Literal('job_creator'),
    Type.Literal('job_runner'),
    Type.Literal('job_viewer'),
    Type.Literal('manage_marketplace_apps'),
    Type.Literal('member'),
    Type.Literal('metadata_only'),
    Type.Literal('notification_manager'),
    Type.Literal('owner'),
    Type.Literal('project_creator'),
    Type.Literal('readonly'),
    Type.Literal('scim_only'),
    Type.Literal('security_admin'),
    Type.Literal('semantic_layer_only'),
    Type.Literal('stakeholder'),
    Type.Literal('team_admin'),
    Type.Literal('webhooks_only'),
  ],
  { ref: 'PredefinedPermissionSet', description: 'An enumeration.' },
)

export type PredefinedPermissionSet = Static<typeof PredefinedPermissionSetSchema>

export const ServiceTokenPermissionGrantSchema = Type.Object(
  {
    permission_set: PredefinedPermissionSetSchema,
    project_id: Type.Optional(
      Type.Integer({
        description:
          'The project to which the permissions are scoped. If none, then the permissions apply to all projects.',
      }),
    ),
    writable_environment_categories: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
      }),
    ),
  },
  { ref: 'ServiceTokenPermissionGrant' },
)

export type ServiceTokenPermissionGrant = Static<typeof ServiceTokenPermissionGrantSchema>

export const CreateServiceTokenSchema = Type.Object(
  {
    id: Type.Integer(),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    account_id: Type.Integer({ description: 'The account the service token is associated with' }),
    uid: Type.String({ description: 'The unique identifier for the service token' }),
    name: Type.String({ description: 'The name of the service token' }),
    state: Type.Integer({
      description:
        'The liveness state of the service token. A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    }),
    permission_grants: Type.Optional(
      Type.Array(ServiceTokenPermissionGrantSchema, {
        description: 'The permissions to be assigned to the service token',
      }),
    ),
    last_used: Type.Optional(
      Type.String({ format: 'date-time', description: 'The time the service token was last used' }),
    ),
    expires_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the token stops authenticating. Null means it never expires.',
      }),
    ),
    semantic_layer_credentials: Type.Optional(Type.Array(Type.Object({}))),
    metadata_only: Type.Optional(
      Type.Boolean({
        description: 'Deprecated. Use the metadata_only permission set instead.',
        default: false,
      }),
    ),
    webhooks_only: Type.Optional(Type.Boolean({ default: false })),
    service_principal_id: Type.Optional(
      Type.Integer({ description: 'The service principal the token acts as, if any.' }),
    ),
    is_expired: Type.Optional(Type.Boolean({ default: false })),
    token: Type.Optional(Type.String({ description: 'The hashed token secret' })),
    token_string: Type.String({
      description: 'The full token string used to authenticate clients',
    }),
    last_identify: Type.Optional(Type.String({ format: 'date-time' })),
    user_id: Type.Optional(Type.Integer()),
    user: Type.Optional(Type.Object({})),
    type: Type.Optional(ServiceTokenTypeSchema),
    service_token_permissions: Type.Optional(Type.Array(Type.Object({}))),
  },
  { ref: 'CreateServiceToken' },
)

export type CreateServiceToken = Static<typeof CreateServiceTokenSchema>

export const CreateServiceTokenRequestRequestSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the service token' }),
    permission_grants: Type.Optional(
      Type.Array(ServiceTokenPermissionGrantSchema, {
        description: 'Permissions to assign to the service token',
      }),
    ),
    expires_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the token stops authenticating. Omit for no expiry. Must be in the future, no more than 365 days out, with a timezone offset.',
      }),
    ),
    service_principal_id: Type.Optional(
      Type.Integer({
        description:
          'Issues the token on this service principal, which holds its permissions. Takes no permission grants.',
      }),
    ),
    metadata_only: Type.Optional(
      Type.Boolean({
        description: 'Deprecated. Use the metadata_only permission set instead.',
        default: false,
      }),
    ),
    webhooks_only: Type.Optional(Type.Boolean({ default: false })),
  },
  {
    ref: 'CreateServiceTokenRequestRequest',
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export type CreateServiceTokenRequestRequest = Static<typeof CreateServiceTokenRequestRequestSchema>

export const SubscriptionSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    name: Type.String({ description: 'Webhook name' }),
    description: Type.Optional(Type.String({ description: 'Webhook description' })),
    event_types: Type.Array(Type.Any(), {
      description: 'Event types that trigger this webhook. Must not be empty.',
    }),
    job_ids: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'Job IDs that trigger this webhook. Leave empty to trigger for all jobs.',
      }),
    ),
    client_url: Type.String({ description: 'Endpoint where events are sent' }),
    active: Type.Boolean({ description: 'Whether or not this Webhook is currently active' }),
    http_status_code: Type.Optional(
      Type.String({
        description:
          'The latest HTTP status code received from the client URL. 0 indicates that the webhook has not been dispatched.',
      }),
    ),
    dispatched_at: Type.Optional(
      Type.String({ description: 'Timestamp of when the webhook was last dispatched.' }),
    ),
    deactivate_reason: Type.Optional(Type.String({ description: 'Reason for deactivation' })),
    account_id: Type.Optional(Type.Integer()),
    account_identifier: Type.Optional(Type.String()),
  },
  { ref: 'Subscription' },
)

export type Subscription = Static<typeof SubscriptionSchema>

export const WebhookResponseStatusSchema = Type.Object(
  { code: Type.Integer() },
  { ref: 'WebhookResponseStatus' },
)

export type WebhookResponseStatus = Static<typeof WebhookResponseStatusSchema>

export const CreateSubscriptionResponseEnvelopeSchema = Type.Object(
  { data: SubscriptionSchema, status: WebhookResponseStatusSchema },
  { ref: 'CreateSubscriptionResponseEnvelope' },
)

export type CreateSubscriptionResponseEnvelope = Static<
  typeof CreateSubscriptionResponseEnvelopeSchema
>

export const UserNameComponentSchema = Type.Object(
  {
    givenName: Type.Optional(
      Type.String({ description: 'The given name of the user', default: '' }),
    ),
    familyName: Type.Optional(
      Type.String({ description: 'The family name of the user', default: '' }),
    ),
  },
  {
    ref: 'UserNameComponent',
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export type UserNameComponent = Static<typeof UserNameComponentSchema>

export const UserEmailComponentSchema = Type.Object(
  {
    value: Type.Optional(
      Type.String({ description: 'The email address of the user', default: '' }),
    ),
    primary: Type.Optional(
      Type.Boolean({
        description: 'Whether the email address is the primary email address of the user',
        default: false,
      }),
    ),
    type: Type.Optional(
      Type.String({ description: 'The type of the email address', default: 'work' }),
    ),
  },
  {
    ref: 'UserEmailComponent',
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export type UserEmailComponent = Static<typeof UserEmailComponentSchema>

export const CustomAttributesComponentSchema = Type.Object(
  { licenseType: LicenseTypeSchema },
  {
    ref: 'CustomAttributesComponent',
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export type CustomAttributesComponent = Static<typeof CustomAttributesComponentSchema>

export const CreateUserSCIMRequestRequestSchema = Type.Object(
  {
    schemas: Type.Array(Type.String(), {
      description: 'The user schemas supported by the SCIM provider',
    }),
    externalId: Type.Optional(
      Type.String({
        description: "The external ID of the user (user's scim id)",
        examples: ['12uhdfs0'],
      }),
    ),
    userName: Type.String({
      description: 'The username for the user which is their email address',
    }),
    active: Type.Boolean({ description: 'Whether the user is active' }),
    name: UserNameComponentSchema,
    emails: Type.Array(UserEmailComponentSchema, {
      description: "The user's email addresses",
      examples: [[{ value: 'john.smith@example.com', primary: true }]],
    }),
    'urn:ietf:params:scim:schemas:extension:dbtLabs:2.0:User': Type.Optional(
      CustomAttributesComponentSchema,
    ),
  },
  {
    ref: 'CreateUserSCIMRequestRequest',
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export type CreateUserSCIMRequestRequest = Static<typeof CreateUserSCIMRequestRequestSchema>

export const PostgresCredentialsRequestSchema = Type.Object(
  {
    account_id: Type.Integer(),
    project_id: Type.Optional(Type.Integer()),
    type: ConnectionTypeEnumSchema,
    state: Type.Integer({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
    threads: Type.Integer(),
    username: Type.String({ minLength: 1 }),
    default_schema: Type.String({ minLength: 1 }),
    target_name: Type.String({ minLength: 1 }),
    password: Type.Optional(Type.String({ minLength: 1, writeOnly: true })),
    adapter_version: Type.Optional(AdapterVersionEnumSchema),
  },
  { ref: 'PostgresCredentialsRequest' },
)

export type PostgresCredentialsRequest = Static<typeof PostgresCredentialsRequestSchema>

export const RedshiftCredentialsAuthTypeEnumSchema = Type.Union(
  [Type.Literal('password'), Type.Literal('external_oauth')],
  {
    ref: 'RedshiftCredentialsAuthTypeEnum',
    description: '* `password` - PASSWORD\n* `external_oauth` - OAUTH',
  },
)

export type RedshiftCredentialsAuthTypeEnum = Static<typeof RedshiftCredentialsAuthTypeEnumSchema>

export const RedshiftCredentialsRequestSchema = Type.Object(
  {
    account_id: Type.Integer(),
    project_id: Type.Optional(Type.Integer()),
    type: ConnectionTypeEnumSchema,
    state: Type.Integer({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
    threads: Type.Integer(),
    auth_type: RedshiftCredentialsAuthTypeEnumSchema,
    username: Type.Optional(Type.String({ minLength: 1, default: '' })),
    default_schema: Type.String({ minLength: 1 }),
    target_name: Type.String({ minLength: 1 }),
    password: Type.Optional(Type.String({ minLength: 1, writeOnly: true })),
    adapter_version: Type.Optional(AdapterVersionEnumSchema),
  },
  { ref: 'RedshiftCredentialsRequest' },
)

export type RedshiftCredentialsRequest = Static<typeof RedshiftCredentialsRequestSchema>

export const SnowflakeCredentialsAuthTypeEnumSchema = Type.Union(
  [
    Type.Literal('password'),
    Type.Literal('keypair'),
    Type.Literal('sso'),
    Type.Literal('external_oauth'),
  ],
  {
    ref: 'SnowflakeCredentialsAuthTypeEnum',
    description:
      '* `password` - PASSWORD\n* `keypair` - KEYPAIR\n* `sso` - SSO\n* `external_oauth` - EXTERNAL_OAUTH',
  },
)

export type SnowflakeCredentialsAuthTypeEnum = Static<typeof SnowflakeCredentialsAuthTypeEnumSchema>

export const SnowflakeCredentialsRequestSchema = Type.Object(
  {
    account_id: Type.Integer(),
    project_id: Type.Optional(Type.Integer()),
    type: ConnectionTypeEnumSchema,
    state: Type.Integer({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
    threads: Type.Integer(),
    auth_type: SnowflakeCredentialsAuthTypeEnumSchema,
    schema: Type.String({ minLength: 1 }),
    user: Type.Optional(Type.String({ minLength: 1 })),
    target_name: Type.String({ minLength: 1 }),
    role: Type.Optional(Type.String({ minLength: 1 })),
    database: Type.Optional(Type.String({ minLength: 1 })),
    warehouse: Type.Optional(Type.String({ minLength: 1 })),
    _refresh_token: Type.Optional(Type.String({ minLength: 1 })),
    password: Type.Optional(Type.String({ minLength: 1, writeOnly: true })),
    private_key: Type.Optional(Type.String({ minLength: 1, writeOnly: true })),
    private_key_passphrase: Type.Optional(Type.String({ minLength: 1, writeOnly: true })),
    adapter_version: Type.Optional(AdapterVersionEnumSchema),
  },
  { ref: 'SnowflakeCredentialsRequest' },
)

export type SnowflakeCredentialsRequest = Static<typeof SnowflakeCredentialsRequestSchema>

export const EncryptedJSONValueRequestSchema = Type.Object(
  { _ciphertext: Type.Optional(Type.String({ minLength: 1, default: 'NOT_SET' })) },
  { ref: 'EncryptedJSONValueRequest' },
)

export type EncryptedJSONValueRequest = Static<typeof EncryptedJSONValueRequestSchema>

export const DbtAdapterCredentialsRequestSchema = Type.Object(
  {
    account_id: Type.Integer(),
    project_id: Type.Optional(Type.Integer()),
    type: ConnectionTypeEnumSchema,
    state: Type.Integer({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
    threads: Type.Integer(),
    adapter_id: Type.Optional(Type.Integer()),
    credential_details: Type.Optional(EncryptedJSONValueRequestSchema),
    target_name: Type.String({ minLength: 1 }),
    adapter_version: Type.Optional(AdapterVersionEnumSchema),
  },
  { ref: 'DbtAdapterCredentialsRequest' },
)

export type DbtAdapterCredentialsRequest = Static<typeof DbtAdapterCredentialsRequestSchema>

export const CredentialsRequestRequestSchema = Type.Union(
  [
    Type.Intersect([
      PostgresCredentialsRequestSchema,
      Type.Object({ type: Type.Literal('postgres') }),
    ]),
    Type.Intersect([
      RedshiftCredentialsRequestSchema,
      Type.Object({ type: Type.Literal('redshift') }),
    ]),
    Type.Intersect([
      SnowflakeCredentialsRequestSchema,
      Type.Object({ type: Type.Literal('snowflake') }),
    ]),
    Type.Intersect([
      BigqueryCredentialsRequestSchema,
      Type.Object({ type: Type.Literal('bigquery') }),
    ]),
    Type.Intersect([
      DbtAdapterCredentialsRequestSchema,
      Type.Object({ type: Type.Literal('adapter') }),
    ]),
  ],
  { ref: 'CredentialsRequestRequest' },
)

export type CredentialsRequestRequest = Static<typeof CredentialsRequestRequestSchema>

export const PostgresCredentialsSchema = Type.Object(
  {
    account_id: Type.Integer(),
    project_id: Type.Optional(Type.Integer()),
    type: ConnectionTypeEnumSchema,
    state: Type.Integer({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
    threads: Type.Integer(),
    username: Type.String(),
    default_schema: Type.String(),
    target_name: Type.String(),
    adapter_version: Type.Optional(AdapterVersionEnumSchema),
  },
  { ref: 'PostgresCredentials' },
)

export type PostgresCredentials = Static<typeof PostgresCredentialsSchema>

export const RedshiftCredentialsSchema = Type.Object(
  {
    account_id: Type.Integer(),
    project_id: Type.Optional(Type.Integer()),
    type: ConnectionTypeEnumSchema,
    state: Type.Integer({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
    threads: Type.Integer(),
    auth_type: RedshiftCredentialsAuthTypeEnumSchema,
    username: Type.Optional(Type.String({ default: '' })),
    default_schema: Type.String(),
    target_name: Type.String(),
    adapter_version: Type.Optional(AdapterVersionEnumSchema),
  },
  { ref: 'RedshiftCredentials' },
)

export type RedshiftCredentials = Static<typeof RedshiftCredentialsSchema>

export const SnowflakeCredentialsSchema = Type.Object(
  {
    account_id: Type.Integer(),
    project_id: Type.Optional(Type.Integer()),
    type: ConnectionTypeEnumSchema,
    state: Type.Integer({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
    threads: Type.Integer(),
    auth_type: SnowflakeCredentialsAuthTypeEnumSchema,
    schema: Type.String(),
    user: Type.Optional(Type.String()),
    target_name: Type.String(),
    role: Type.Optional(Type.String()),
    database: Type.Optional(Type.String()),
    warehouse: Type.Optional(Type.String()),
    _refresh_token: Type.Optional(Type.String()),
    adapter_version: Type.Optional(AdapterVersionEnumSchema),
  },
  { ref: 'SnowflakeCredentials' },
)

export type SnowflakeCredentials = Static<typeof SnowflakeCredentialsSchema>

export const DbtAdapterCredentialsSchema = Type.Object(
  {
    account_id: Type.Integer(),
    project_id: Type.Optional(Type.Integer()),
    type: ConnectionTypeEnumSchema,
    state: Type.Integer({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
    threads: Type.Integer(),
    adapter_id: Type.Optional(Type.Integer()),
    target_name: Type.String(),
    adapter_version: Type.Optional(AdapterVersionEnumSchema),
  },
  { ref: 'DbtAdapterCredentials' },
)

export type DbtAdapterCredentials = Static<typeof DbtAdapterCredentialsSchema>

export const CredentialsResponseSchema = Type.Union(
  [
    Type.Intersect([PostgresCredentialsSchema, Type.Object({ type: Type.Literal('postgres') })]),
    Type.Intersect([RedshiftCredentialsSchema, Type.Object({ type: Type.Literal('redshift') })]),
    Type.Intersect([SnowflakeCredentialsSchema, Type.Object({ type: Type.Literal('snowflake') })]),
    Type.Intersect([BigqueryCredentialsSchema, Type.Object({ type: Type.Literal('bigquery') })]),
    Type.Intersect([DbtAdapterCredentialsSchema, Type.Object({ type: Type.Literal('adapter') })]),
  ],
  { ref: 'CredentialsResponse' },
)

export type CredentialsResponse = Static<typeof CredentialsResponseSchema>

export const CredentialsResponseEnvelopedSchema = Type.Object(
  { data: CredentialsResponseSchema, status: ResponseStatusSchema },
  { ref: 'CredentialsResponseEnveloped' },
)

export type CredentialsResponseEnveloped = Static<typeof CredentialsResponseEnvelopedSchema>

export const CredentialsResponseListSchema = Type.Union(
  [
    Type.Intersect([PostgresCredentialsSchema, Type.Object({ type: Type.Literal('postgres') })]),
    Type.Intersect([RedshiftCredentialsSchema, Type.Object({ type: Type.Literal('redshift') })]),
    Type.Intersect([SnowflakeCredentialsSchema, Type.Object({ type: Type.Literal('snowflake') })]),
    Type.Intersect([BigqueryCredentialsSchema, Type.Object({ type: Type.Literal('bigquery') })]),
    Type.Intersect([DbtAdapterCredentialsSchema, Type.Object({ type: Type.Literal('adapter') })]),
  ],
  { ref: 'CredentialsResponseList' },
)

export type CredentialsResponseList = Static<typeof CredentialsResponseListSchema>

export const CredentialsResponseListEnvelopedSchema = Type.Object(
  {
    data: Type.Array(CredentialsResponseListSchema),
    extra: ExtraSchema,
    status: ResponseStatusSchema,
  },
  { ref: 'CredentialsResponseListEnveloped' },
)

export type CredentialsResponseListEnveloped = Static<typeof CredentialsResponseListEnvelopedSchema>

export const ResponseDataSchema = Type.Object(
  {
    message: Type.String(),
    new_var_ids: Type.Array(Type.Integer()),
    failures: Type.Optional(
      Type.Any({
        description:
          'This field will detail specific failures within a single environment variable you are attempting to create.',
      }),
    ),
  },
  { ref: 'ResponseData' },
)

export type ResponseData = Static<typeof ResponseDataSchema>

export const CustomEnvironmentVariableBulkResponseSchema = Type.Object(
  {
    status: Type.Optional(Type.String()),
    status_code: Type.Optional(Type.Integer()),
    key_name: Type.Optional(Type.String()),
    data: Type.Optional(ResponseDataSchema),
  },
  { ref: 'CustomEnvironmentVariableBulkResponse' },
)

export type CustomEnvironmentVariableBulkResponse = Static<
  typeof CustomEnvironmentVariableBulkResponseSchema
>

export const CustomEnvironmentVariableBulkResponseFailResponseSchema = Type.Object(
  {
    status: Type.Optional(Type.String()),
    status_code: Type.Optional(Type.Integer()),
    key_name: Type.Optional(Type.String()),
    reason: Type.Optional(Type.String()),
  },
  { ref: 'CustomEnvironmentVariableBulkResponseFailResponse' },
)

export type CustomEnvironmentVariableBulkResponseFailResponse = Static<
  typeof CustomEnvironmentVariableBulkResponseFailResponseSchema
>

export const CustomEnvironmentVariableBulkResponseFailListEnvelopedSchema = Type.Object(
  {
    data: Type.Array(CustomEnvironmentVariableBulkResponseFailResponseSchema),
    status: ResponseStatusSchema,
  },
  { ref: 'CustomEnvironmentVariableBulkResponseFailListEnveloped' },
)

export type CustomEnvironmentVariableBulkResponseFailListEnveloped = Static<
  typeof CustomEnvironmentVariableBulkResponseFailListEnvelopedSchema
>

export const CustomEnvironmentVariableBulkResponseListEnvelopedSchema = Type.Object(
  { data: Type.Array(CustomEnvironmentVariableBulkResponseSchema), status: ResponseStatusSchema },
  { ref: 'CustomEnvironmentVariableBulkResponseListEnveloped' },
)

export type CustomEnvironmentVariableBulkResponseListEnveloped = Static<
  typeof CustomEnvironmentVariableBulkResponseListEnvelopedSchema
>

export const CustomEnvironmentVariableTypeEnumSchema = Type.Union(
  [Type.Literal('project'), Type.Literal('environment'), Type.Literal('job'), Type.Literal('user')],
  {
    ref: 'CustomEnvironmentVariableTypeEnum',
    description:
      '* `project` - project\n* `environment` - environment\n* `job` - job\n* `user` - user',
  },
)

export type CustomEnvironmentVariableTypeEnum = Static<
  typeof CustomEnvironmentVariableTypeEnumSchema
>

export const Type76eEnumSchema = Type.Union(
  [Type.Literal('development'), Type.Literal('deployment')],
  { ref: 'Type76eEnum', description: '* `development` - DEVELOPMENT\n* `deployment` - DEPLOYMENT' },
)

export type Type76eEnum = Static<typeof Type76eEnumSchema>

export const DeploymentTypeEnumSchema = Type.Union(
  [Type.Literal('production'), Type.Literal('staging')],
  { ref: 'DeploymentTypeEnum', description: '* `production` - production\n* `staging` - staging' },
)

export type DeploymentTypeEnum = Static<typeof DeploymentTypeEnumSchema>

export const EnvironmentV3Schema = Type.Object(
  {
    account_id: Type.Integer({ description: 'The account the environment is associated with' }),
    project_id: Type.Integer({ description: 'The project the environment is associated with' }),
    credentials_id: Type.Optional(
      Type.Integer({
        description:
          'The id of the associated credentials. Null for development environments. Must be included when updating a deployment environment or the value will be reset to null.',
      }),
    ),
    connection_id: Type.Optional(
      Type.Integer({
        description:
          'The id of the associated connection. Must be included when updating an environment or the value will be reset to null.',
      }),
    ),
    extended_attributes_id: Type.Optional(Type.Integer()),
    name: Type.String({ description: 'The name of the environment' }),
    dbt_version: Type.String({
      description: 'The default dbt Version to use for this environment',
    }),
    type: Type76eEnumSchema,
    use_custom_branch: Type.Boolean(),
    custom_branch: Type.Optional(Type.String()),
    supports_docs: Type.Boolean(),
    deployment_type: Type.Optional(DeploymentTypeEnumSchema),
    enable_model_query_history: Type.Optional(Type.Boolean({ default: false })),
    enable_dbt_state: Type.Optional(Type.Boolean({ default: false })),
    enable_dbt_state_model_lock: Type.Boolean(),
    state: Type.Integer({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
    primary_profile_id: Type.Optional(
      Type.Integer({ description: 'The id of the primary profile for this environment' }),
    ),
  },
  { ref: 'EnvironmentV3' },
)

export type EnvironmentV3 = Static<typeof EnvironmentV3Schema>

export const CustomEnvironmentVariableResponseSchema = Type.Object(
  {
    id: Type.Integer({ readOnly: true }),
    account_id: Type.Optional(Type.Integer()),
    project_id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    type: Type.Optional(CustomEnvironmentVariableTypeEnumSchema),
    user_id: Type.Optional(Type.Integer()),
    environment_id: Type.Optional(Type.Integer()),
    job_definition_id: Type.Optional(Type.Integer()),
    display_value: Type.Optional(Type.String()),
    state: Type.Optional(
      Type.Integer({
        description:
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        examples: [1],
        default: 1,
      }),
    ),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
    environment: EnvironmentV3Schema,
  },
  { ref: 'CustomEnvironmentVariableResponse' },
)

export type CustomEnvironmentVariableResponse = Static<
  typeof CustomEnvironmentVariableResponseSchema
>

export const CustomEnvironmentVariableEnvelopedSchema = Type.Object(
  { data: CustomEnvironmentVariableResponseSchema, status: ResponseStatusSchema },
  { ref: 'CustomEnvironmentVariableEnveloped' },
)

export type CustomEnvironmentVariableEnveloped = Static<
  typeof CustomEnvironmentVariableEnvelopedSchema
>

export const CustomEnvironmentVariableRequestSchema = Type.Object(
  {
    account_id: Type.Integer(),
    project_id: Type.Integer(),
    name: Type.String({ minLength: 1 }),
    type: CustomEnvironmentVariableTypeEnumSchema,
    user_id: Type.Optional(Type.Integer()),
    environment_id: Type.Optional(Type.Integer()),
    job_definition_id: Type.Optional(Type.Integer()),
    raw_value: Type.Optional(Type.String({ minLength: 1, writeOnly: true })),
    display_value: Type.Optional(Type.String({ minLength: 1 })),
    state: Type.Optional(
      Type.Integer({
        description:
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        examples: [1],
        default: 1,
      }),
    ),
  },
  { ref: 'CustomEnvironmentVariableRequest' },
)

export type CustomEnvironmentVariableRequest = Static<typeof CustomEnvironmentVariableRequestSchema>

export const DbtAdapterResponseSchema = Type.Object(
  {
    id: Type.Integer({ readOnly: true }),
    account_id: Type.Optional(Type.Integer()),
    project_id: Type.Optional(Type.Integer()),
    created_by_id: Type.Optional(Type.Integer()),
    created_by_service_token_id: Type.Optional(Type.Integer()),
    adapter_version: Type.Optional(AdapterVersionEnumSchema),
    metadata_json: Type.Optional(Type.Any()),
    state: Type.Optional(
      Type.Integer({
        description:
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        examples: [1],
        default: 1,
      }),
    ),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
  },
  { ref: 'DbtAdapterResponse' },
)

export type DbtAdapterResponse = Static<typeof DbtAdapterResponseSchema>

export const DbtAdapterEnvelopedSchema = Type.Object(
  { data: DbtAdapterResponseSchema, status: ResponseStatusSchema },
  { ref: 'DbtAdapterEnveloped' },
)

export type DbtAdapterEnveloped = Static<typeof DbtAdapterEnvelopedSchema>

export const DbtAdapterRequestSchema = Type.Object(
  {
    account_id: Type.Integer(),
    project_id: Type.Integer(),
    created_by_id: Type.Optional(Type.Integer()),
    created_by_service_token_id: Type.Optional(Type.Integer()),
    adapter_version: AdapterVersionEnumSchema,
    metadata_json: Type.Any(),
    state: Type.Integer({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
  },
  { ref: 'DbtAdapterRequest' },
)

export type DbtAdapterRequest = Static<typeof DbtAdapterRequestSchema>

export const DeleteSubscriptionResponseDataSchema = Type.Object(
  { id: Type.String() },
  { ref: 'DeleteSubscriptionResponseData' },
)

export type DeleteSubscriptionResponseData = Static<typeof DeleteSubscriptionResponseDataSchema>

export const DeleteSubscriptionResponseStatusSchema = Type.Object(
  { code: Type.Integer(), is_success: Type.Boolean() },
  { ref: 'DeleteSubscriptionResponseStatus' },
)

export type DeleteSubscriptionResponseStatus = Static<typeof DeleteSubscriptionResponseStatusSchema>

export const DeleteSubscriptionResponseEnvelopeSchema = Type.Object(
  { data: DeleteSubscriptionResponseDataSchema, status: DeleteSubscriptionResponseStatusSchema },
  { ref: 'DeleteSubscriptionResponseEnvelope' },
)

export type DeleteSubscriptionResponseEnvelope = Static<
  typeof DeleteSubscriptionResponseEnvelopeSchema
>

export const DeployKeySchema = Type.Object(
  {
    account_id: Type.Integer(),
    public_key: Type.String(),
    state: Type.Optional(Type.Integer({ description: '(Deprecated)', examples: [1], default: 1 })),
  },
  { ref: 'DeployKey' },
)

export type DeployKey = Static<typeof DeployKeySchema>

export const DetailAccountUserResponseSchema = Type.Object(
  {
    status: Type.Optional(StatusSchema),
    data: AccountUserSchema,
    extra: Type.Optional(Type.Object({})),
    error_code: Type.Optional(Type.Integer()),
  },
  { ref: 'DetailAccountUserResponse' },
)

export type DetailAccountUserResponse = Static<typeof DetailAccountUserResponseSchema>

export const DetailCreateAccountScopedPATResponseSchema = Type.Object(
  {
    status: Type.Optional(StatusSchema),
    data: CreateAccountScopedPATSchema,
    extra: Type.Optional(Type.Object({})),
    error_code: Type.Optional(Type.Integer()),
  },
  { ref: 'DetailCreateAccountScopedPATResponse' },
)

export type DetailCreateAccountScopedPATResponse = Static<
  typeof DetailCreateAccountScopedPATResponseSchema
>

export const DetailCreateSCIMTokenResponseSchema = Type.Object(
  {
    status: Type.Optional(StatusSchema),
    data: CreateSCIMTokenSchema,
    extra: Type.Optional(Type.Object({})),
    error_code: Type.Optional(Type.Integer()),
  },
  { ref: 'DetailCreateSCIMTokenResponse' },
)

export type DetailCreateSCIMTokenResponse = Static<typeof DetailCreateSCIMTokenResponseSchema>

export const DetailCreateServiceTokenResponseSchema = Type.Object(
  {
    status: Type.Optional(StatusSchema),
    data: CreateServiceTokenSchema,
    extra: Type.Optional(Type.Object({})),
    error_code: Type.Optional(Type.Integer()),
  },
  { ref: 'DetailCreateServiceTokenResponse' },
)

export type DetailCreateServiceTokenResponse = Static<typeof DetailCreateServiceTokenResponseSchema>

export const FavoriteAssetSchema = Type.Object(
  {
    id: Type.Integer(),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    project_id: Type.Optional(
      Type.Integer({
        description:
          'The project ID the favorited asset is associated with. Can be null for data warehouse assets.',
      }),
    ),
    environment_id: Type.Optional(
      Type.Integer({ description: 'The environment ID the favorited asset is associated with' }),
    ),
    asset_id: Type.String({ description: 'The asset ID of the favorited asset' }),
    name: Type.String({ description: 'The name of the favorited asset' }),
    platform: Type.String({ description: 'The platform of the favorited asset' }),
    asset_type: Type.Optional(
      Type.String({ description: 'The resource type of the favorited asset' }),
    ),
  },
  { ref: 'FavoriteAsset' },
)

export type FavoriteAsset = Static<typeof FavoriteAssetSchema>

export const DetailFavoriteAssetResponseSchema = Type.Object(
  {
    status: Type.Optional(StatusSchema),
    data: FavoriteAssetSchema,
    extra: Type.Optional(Type.Object({})),
    error_code: Type.Optional(Type.Integer()),
  },
  { ref: 'DetailFavoriteAssetResponse' },
)

export type DetailFavoriteAssetResponse = Static<typeof DetailFavoriteAssetResponseSchema>

export const GithubApplicationSchema = Type.Object(
  {
    id: Type.Integer(),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    account_id: Type.Integer(),
    app_id: Type.Integer(),
    github_base_url: Type.String(),
    github_api_url: Type.String(),
    install_url: Type.Optional(Type.String()),
    client_id: Type.String(),
    oauth_redirect_uri: Type.String(),
    private_link_endpoint_id: Type.Optional(Type.String()),
  },
  { ref: 'GithubApplication' },
)

export type GithubApplication = Static<typeof GithubApplicationSchema>

export const DetailGithubApplicationResponseSchema = Type.Object(
  {
    status: Type.Optional(StatusSchema),
    data: GithubApplicationSchema,
    extra: Type.Optional(Type.Object({})),
    error_code: Type.Optional(Type.Integer()),
  },
  { ref: 'DetailGithubApplicationResponse' },
)

export type DetailGithubApplicationResponse = Static<typeof DetailGithubApplicationResponseSchema>

export const MetaComponentSchema = Type.Object(
  {
    resourceType: Type.String({ description: 'The resource type of the metadata' }),
    location: Type.String({ description: 'The location of the resource' }),
    created: Type.Optional(
      Type.String({ description: 'The date and time the resource was created' }),
    ),
    lastModified: Type.Optional(
      Type.String({ description: 'The date and time the resource was last modified' }),
    ),
  },
  {
    ref: 'MetaComponent',
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export type MetaComponent = Static<typeof MetaComponentSchema>

export const GroupSCIMSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the group' }),
    externalId: Type.Optional(Type.String({ description: 'The external ID of the group' })),
    displayName: Type.String({ description: 'The display name of the group' }),
    members: Type.Optional(
      Type.Array(GroupMemberComponentSchema, { description: 'The members of the group' }),
    ),
    meta: MetaComponentSchema,
    schemas: Type.Optional(
      Type.Array(Type.Any(), { default: ['urn:ietf:params:scim:schemas:core:2.0:Group'] }),
    ),
  },
  { ref: 'GroupSCIM' },
)

export type GroupSCIM = Static<typeof GroupSCIMSchema>

export const DetailGroupSCIMResponseSchema = Type.Object(
  {
    status: Type.Optional(StatusSchema),
    data: GroupSCIMSchema,
    extra: Type.Optional(Type.Object({})),
    error_code: Type.Optional(Type.Integer()),
  },
  { ref: 'DetailGroupSCIMResponse' },
)

export type DetailGroupSCIMResponse = Static<typeof DetailGroupSCIMResponseSchema>

export const LineageIntegrationSchema = Type.Object(
  {
    id: Type.Integer({ description: "The integration's ID" }),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    account_id: Type.Integer({ description: 'The account the integration is associated with' }),
    project_id: Type.Integer({ description: 'The project the integration is associated with' }),
    name: Type.String({ description: 'The name of the integration' }),
  },
  { ref: 'LineageIntegration' },
)

export type LineageIntegration = Static<typeof LineageIntegrationSchema>

export const DetailLineageIntegrationResponseSchema = Type.Object(
  {
    status: Type.Optional(StatusSchema),
    data: LineageIntegrationSchema,
    extra: Type.Optional(Type.Object({})),
    error_code: Type.Optional(Type.Integer()),
  },
  { ref: 'DetailLineageIntegrationResponse' },
)

export type DetailLineageIntegrationResponse = Static<typeof DetailLineageIntegrationResponseSchema>

export const SCIMConfigSchema = Type.Object(
  {
    enabled: Type.Boolean(),
    manual_updates_allowed: Type.Boolean(),
    scim_controlled_license_type: Type.Boolean(),
  },
  { ref: 'SCIMConfig' },
)

export type SCIMConfig = Static<typeof SCIMConfigSchema>

export const DetailSCIMConfigResponseSchema = Type.Object(
  {
    status: Type.Optional(StatusSchema),
    data: SCIMConfigSchema,
    extra: Type.Optional(Type.Object({})),
    error_code: Type.Optional(Type.Integer()),
  },
  { ref: 'DetailSCIMConfigResponse' },
)

export type DetailSCIMConfigResponse = Static<typeof DetailSCIMConfigResponseSchema>

export const SCIMListSchema = Type.Object(
  {
    schemas: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The SCIM schema of the response',
        default: ['urn:ietf:params:scim:api:messages:2.0:ListResponse'],
      }),
    ),
    totalResults: Type.Integer({ description: 'The total number of results' }),
    startIndex: Type.Integer({ description: 'The start index of the results' }),
    itemsPerPage: Type.Integer({ description: 'The number of results per page' }),
    Resources: Type.Array(Type.Any(), { description: 'The list of resources' }),
  },
  { ref: 'SCIMList' },
)

export type SCIMList = Static<typeof SCIMListSchema>

export const DetailSCIMListResponseSchema = Type.Object(
  {
    status: Type.Optional(StatusSchema),
    data: SCIMListSchema,
    extra: Type.Optional(Type.Object({})),
    error_code: Type.Optional(Type.Integer()),
  },
  { ref: 'DetailSCIMListResponse' },
)

export type DetailSCIMListResponse = Static<typeof DetailSCIMListResponseSchema>

export const SCIMSchemaExtensionSchema = Type.Object(
  {
    schema: Type.String({
      description: 'The URI of an extension schema supported by the resource type',
    }),
    required: Type.Boolean({
      description: 'Whether the extension schema is required for the resource type',
    }),
  },
  { ref: 'SCIMSchemaExtension' },
)

export type SCIMSchemaExtension = Static<typeof SCIMSchemaExtensionSchema>

export const SCIMResourceTypeSchema = Type.Object(
  {
    schemas: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The SCIM schema of the resource type',
        default: ['urn:ietf:params:scim:schemas:core:2.0:ResourceType'],
      }),
    ),
    id: Type.String({ description: 'The ID of the resource type' }),
    name: Type.String({ description: 'The name of the resource type' }),
    endpoint: Type.String({ description: 'The endpoint to access the resource type' }),
    description: Type.String({ description: 'The description of the resource type' }),
    schema: Type.String({ description: 'The schema of the resource type' }),
    schemaExtensions: Type.Optional(
      Type.Array(SCIMSchemaExtensionSchema, {
        description: 'The extension schemas supported by the resource type',
      }),
    ),
    meta: MetaComponentSchema,
  },
  { ref: 'SCIMResourceType' },
)

export type SCIMResourceType = Static<typeof SCIMResourceTypeSchema>

export const DetailSCIMResourceTypeResponseSchema = Type.Object(
  {
    status: Type.Optional(StatusSchema),
    data: SCIMResourceTypeSchema,
    extra: Type.Optional(Type.Object({})),
    error_code: Type.Optional(Type.Integer()),
  },
  { ref: 'DetailSCIMResourceTypeResponse' },
)

export type DetailSCIMResourceTypeResponse = Static<typeof DetailSCIMResourceTypeResponseSchema>

export const SCIMTokenSchema = Type.Object(
  {
    id: Type.Integer(),
    name: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    last_used: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'SCIMToken' },
)

export type SCIMToken = Static<typeof SCIMTokenSchema>

export const DetailSCIMTokenResponseSchema = Type.Object(
  {
    status: Type.Optional(StatusSchema),
    data: SCIMTokenSchema,
    extra: Type.Optional(Type.Object({})),
    error_code: Type.Optional(Type.Integer()),
  },
  { ref: 'DetailSCIMTokenResponse' },
)

export type DetailSCIMTokenResponse = Static<typeof DetailSCIMTokenResponseSchema>

export const ServiceTokenSchema = Type.Object(
  {
    id: Type.Integer(),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    account_id: Type.Integer({ description: 'The account the service token is associated with' }),
    uid: Type.String({ description: 'The unique identifier for the service token' }),
    name: Type.String({ description: 'The name of the service token' }),
    state: Type.Integer({
      description:
        'The liveness state of the service token. A value of 1 means this entity is active and a value of 2 means this entity is deleted',
    }),
    permission_grants: Type.Optional(
      Type.Array(ServiceTokenPermissionGrantSchema, {
        description: 'The permissions to be assigned to the service token',
      }),
    ),
    last_used: Type.Optional(
      Type.String({ format: 'date-time', description: 'The time the service token was last used' }),
    ),
    expires_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the token stops authenticating. Null means it never expires.',
      }),
    ),
    semantic_layer_credentials: Type.Optional(
      Type.Array(Type.Object({}), {
        description: 'The semantic layer credentials associated with the service token',
      }),
    ),
    metadata_only: Type.Optional(
      Type.Boolean({
        description: 'Deprecated. Use the metadata_only permission set instead.',
        default: false,
      }),
    ),
    webhooks_only: Type.Optional(Type.Boolean({ default: false })),
    service_principal_id: Type.Optional(
      Type.Integer({ description: 'The service principal the token acts as, if any.' }),
    ),
    is_expired: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'ServiceToken' },
)

export type ServiceToken = Static<typeof ServiceTokenSchema>

export const DetailServiceTokenResponseSchema = Type.Object(
  {
    status: Type.Optional(StatusSchema),
    data: ServiceTokenSchema,
    extra: Type.Optional(Type.Object({})),
    error_code: Type.Optional(Type.Integer()),
  },
  { ref: 'DetailServiceTokenResponse' },
)

export type DetailServiceTokenResponse = Static<typeof DetailServiceTokenResponseSchema>

export const UserGroupComponentSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the group' }),
    externalId: Type.Optional(Type.String({ description: 'The external ID of the group' })),
    displayName: Type.String({ description: 'The display name of the group' }),
    members: Type.Optional(
      Type.Array(GroupMemberComponentSchema, { description: 'The members of the group' }),
    ),
    meta: MetaComponentSchema,
    schemas: Type.Optional(
      Type.Array(Type.Any(), { default: ['urn:ietf:params:scim:schemas:core:2.0:Group'] }),
    ),
    value: Type.String({ description: 'The ID of the group' }),
    display: Type.String({ description: 'The display name of the group' }),
  },
  { ref: 'UserGroupComponent' },
)

export type UserGroupComponent = Static<typeof UserGroupComponentSchema>

export const UserSCIMSchema = Type.Object(
  {
    id: Type.String({ description: 'The unique identifier for the user' }),
    externalId: Type.Optional(
      Type.String({
        description: "The external ID of the user (user's scim id)",
        examples: ['12uhdfs0'],
      }),
    ),
    userName: Type.String({
      description: 'The username for the user which is their email address',
    }),
    active: Type.Boolean({ description: 'Whether the user is active' }),
    schemas: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The schemas supported by the SCIM provider',
        default: [
          'urn:ietf:params:scim:schemas:core:2.0:User',
          'urn:ietf:params:scim:schemas:extension:dbtLabs:2.0:User',
        ],
      }),
    ),
    name: UserNameComponentSchema,
    emails: Type.Array(UserEmailComponentSchema, {
      description: "The user's email addresses",
      examples: [[{ value: 'john.smith@example.com', primary: 'True' }]],
    }),
    groups: Type.Optional(
      Type.Array(UserGroupComponentSchema, {
        description: 'The groups the user belongs to',
        examples: [[{ value: '1234', externalId: 'group-1234', display: 'Example Group' }]],
      }),
    ),
    meta: MetaComponentSchema,
    'urn:ietf:params:scim:schemas:extension:dbtLabs:2.0:User': Type.Optional(
      CustomAttributesComponentSchema,
    ),
  },
  { ref: 'UserSCIM' },
)

export type UserSCIM = Static<typeof UserSCIMSchema>

export const DetailUserSCIMResponseSchema = Type.Object(
  {
    status: Type.Optional(StatusSchema),
    data: UserSCIMSchema,
    extra: Type.Optional(Type.Object({})),
    error_code: Type.Optional(Type.Integer()),
  },
  { ref: 'DetailUserSCIMResponse' },
)

export type DetailUserSCIMResponse = Static<typeof DetailUserSCIMResponseSchema>

export const ViewEnumSchema = Type.Union([Type.Literal('all'), Type.Literal('enabled')], {
  ref: 'ViewEnum',
})

export type ViewEnum = Static<typeof ViewEnumSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const DisableEnvironmentOverridesBodyRequestSchema = Type.Union([Type.Any(), Type.Any()], {
  ref: 'DisableEnvironmentOverridesBodyRequest',
  description:
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
})

export type DisableEnvironmentOverridesBodyRequest = Static<
  typeof DisableEnvironmentOverridesBodyRequestSchema
>

export const TargetDbtVersionEnumSchema = Type.Literal('latest', { ref: 'TargetDbtVersionEnum' })

export type TargetDbtVersionEnum = Static<typeof TargetDbtVersionEnumSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const EnableEnvironmentOverridesBodyRequestSchema = Type.Union([Type.Any(), Type.Any()], {
  ref: 'EnableEnvironmentOverridesBodyRequest',
  description:
    'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
})

export type EnableEnvironmentOverridesBodyRequest = Static<
  typeof EnableEnvironmentOverridesBodyRequestSchema
>

export const EnableIPRestrictionsBodyRequestSchema = Type.Object(
  {
    enabled: Type.Boolean(),
    account_id: Type.Optional(Type.Integer({ description: 'Read-only, ignored.' })),
    state: Type.Optional(Type.Integer({ description: 'Read-only, ignored.' })),
  },
  {
    ref: 'EnableIPRestrictionsBodyRequest',
    additionalProperties: false,
    description: 'Turns IP restrictions on or off for the account.',
  },
)

export type EnableIPRestrictionsBodyRequest = Static<typeof EnableIPRestrictionsBodyRequestSchema>

export const EncryptedJSONValueSchema = Type.Object(
  { _ciphertext: Type.Optional(Type.String({ default: 'NOT_SET' })) },
  { ref: 'EncryptedJSONValue' },
)

export type EncryptedJSONValue = Static<typeof EncryptedJSONValueSchema>

export const EntraExtraDataSchema = Type.Object(
  { application_id_uri: Type.String() },
  { ref: 'EntraExtraData' },
)

export type EntraExtraData = Static<typeof EntraExtraDataSchema>

export const EntraExtraDataRequestSchema = Type.Object(
  { application_id_uri: Type.String({ minLength: 1 }) },
  { ref: 'EntraExtraDataRequest' },
)

export type EntraExtraDataRequest = Static<typeof EntraExtraDataRequestSchema>

export const EnvVarValueSchema = Type.Object(
  { id: Type.Integer(), value: Type.Optional(Type.String()) },
  {
    ref: 'EnvVarValue',
    description: 'A single environment variable override: its database ID and display value.',
  },
)

export type EnvVarValue = Static<typeof EnvVarValueSchema>

export const EnvVarEnvironmentDataSchema = Type.Object(
  {
    environments: Type.Array(Type.String(), {
      description: "Ordered list of environment names (includes 'project' as the first entry).",
    }),
    variables: Type.Record(Type.String(), Type.Record(Type.String(), EnvVarValueSchema), {
      description:
        "Dict keyed by variable name. Each value is a dict keyed by environment name (or 'project') mapping to {id, value} pairs.",
    }),
  },
  { ref: 'EnvVarEnvironmentData' },
)

export type EnvVarEnvironmentData = Static<typeof EnvVarEnvironmentDataSchema>

export const EnvVarEnvironmentResponseSchema = Type.Object(
  {
    status: Type.Optional(StatusSchema),
    data: EnvVarEnvironmentDataSchema,
    extra: Type.Optional(Type.Object({})),
    error_code: Type.Optional(Type.Integer()),
  },
  {
    ref: 'EnvVarEnvironmentResponse',
    description: 'Response envelope for the environment/ environment-variable endpoint.',
  },
)

export type EnvVarEnvironmentResponse = Static<typeof EnvVarEnvironmentResponseSchema>

export const EnvVarJobScopeMapSchema = Type.Object(
  {
    project: Type.Optional(EnvVarValueSchema),
    environment: Type.Optional(EnvVarValueSchema),
    job: Type.Optional(EnvVarValueSchema),
  },
  {
    ref: 'EnvVarJobScopeMap',
    description:
      'Overrides for a single variable on the job/ endpoint.\n\nEach scope is optional because a variable may only be set at some levels.',
  },
)

export type EnvVarJobScopeMap = Static<typeof EnvVarJobScopeMapSchema>

export const EnvVarJobResponseSchema = Type.Object(
  {
    status: Type.Optional(StatusSchema),
    data: Type.Record(Type.String(), EnvVarJobScopeMapSchema),
    extra: Type.Optional(Type.Object({})),
    error_code: Type.Optional(Type.Integer()),
  },
  {
    ref: 'EnvVarJobResponse',
    description:
      'Response envelope for the job/ environment-variable endpoint.\n\n``data`` is a dict keyed by variable name, where each value is a dict keyed by\nscope (``project``, ``environment``, ``job``) mapping to ``{id, value}`` pairs.',
  },
)

export type EnvVarJobResponse = Static<typeof EnvVarJobResponseSchema>

export const EnvVarUserScopeMapSchema = Type.Object(
  {
    project: Type.Optional(EnvVarValueSchema),
    environment: Type.Optional(EnvVarValueSchema),
    user: Type.Optional(EnvVarValueSchema),
  },
  {
    ref: 'EnvVarUserScopeMap',
    description:
      'Overrides for a single variable on the user/ endpoint.\n\nEach scope is optional because a variable may only be set at some levels.',
  },
)

export type EnvVarUserScopeMap = Static<typeof EnvVarUserScopeMapSchema>

export const EnvVarUserResponseSchema = Type.Object(
  {
    status: Type.Optional(StatusSchema),
    data: Type.Record(Type.String(), EnvVarUserScopeMapSchema),
    extra: Type.Optional(Type.Object({})),
    error_code: Type.Optional(Type.Integer()),
  },
  {
    ref: 'EnvVarUserResponse',
    description:
      'Response envelope for the user/ environment-variable endpoint.\n\n``data`` is a dict keyed by variable name, where each value is a dict keyed by\nscope (``project``, ``environment``, ``user``) mapping to ``{id, value}`` pairs.',
  },
)

export type EnvVarUserResponse = Static<typeof EnvVarUserResponseSchema>

export const EnvironmentOverrideResultResourceSchema = Type.Object(
  {
    migration_target: Type.Optional(
      Type.Union([
        Type.String({ description: 'Current override target; null when disabled.' }),
        Type.Null(),
      ]),
    ),
    migration_enabled: Type.Boolean({ description: 'Whether an override target is set.' }),
    migration_change_id: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'ID of the current upgrade or revert. Trial results only count runs attributed to this change. Null when the environment has never been upgraded.',
        }),
        Type.Null(),
      ]),
    ),
    migration_changed_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'When the current change was made; null when the environment has never been upgraded.',
        }),
        Type.Null(),
      ]),
    ),
    environment_id: Type.Integer(),
    changed: Type.Boolean(),
  },
  { ref: 'EnvironmentOverrideResultResource' },
)

export type EnvironmentOverrideResultResource = Static<
  typeof EnvironmentOverrideResultResourceSchema
>

export const EnvironmentOverridesResourceSchema = Type.Object(
  {
    results: Type.Array(EnvironmentOverrideResultResourceSchema),
    changed_environment_count: Type.Integer(),
  },
  { ref: 'EnvironmentOverridesResource' },
)

export type EnvironmentOverridesResource = Static<typeof EnvironmentOverridesResourceSchema>

export const EnvironmentOverridesResponseSchema = Type.Object(
  {
    status: Type.Optional(StatusSchema),
    data: Type.Union([EnvironmentOverridesResourceSchema, AllEnvironmentOverridesResourceSchema]),
    extra: Type.Optional(Type.Object({})),
    error_code: Type.Optional(Type.Integer()),
  },
  { ref: 'EnvironmentOverridesResponse' },
)

export type EnvironmentOverridesResponse = Static<typeof EnvironmentOverridesResponseSchema>

export const Type24eEnumSchema = Type.Union([Type.Literal(0), Type.Literal(1)], {
  ref: 'Type24eEnum',
  description: '* `0` - DEFAULT\n* `1` - HYBRID',
})

export type Type24eEnum = Static<typeof Type24eEnumSchema>

export const ProjectSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the project' }),
    account_id: Type.Integer({ description: 'The account the project is associated with' }),
    description: Type.Optional(Type.String({ description: 'The description of the project' })),
    connection_id: Type.Optional(Type.Integer({ description: 'The active connection' })),
    repository_id: Type.Optional(Type.Integer({ description: 'The active repository' })),
    semantic_layer_config_id: Type.Optional(
      Type.Integer({ description: 'The active semantic layer configuration' }),
    ),
    state: Type.Integer({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
    dbt_project_subdirectory: Type.Optional(
      Type.String({
        description: 'The path in the associated repository where a dbt project can be found',
      }),
    ),
    docs_job_id: Type.Optional(Type.Integer({ description: 'The job used for docs generation' })),
    freshness_job_id: Type.Optional(
      Type.Integer({ description: 'The job used for source freshness generation' }),
    ),
    type: Type24eEnumSchema,
  },
  { ref: 'Project' },
)

export type Project = Static<typeof ProjectSchema>

export const EnvironmentV3ResponseSchema = Type.Object(
  {
    id: Type.Integer({ readOnly: true }),
    account_id: Type.Optional(
      Type.Integer({ description: 'The account the environment is associated with' }),
    ),
    project_id: Type.Optional(
      Type.Integer({ description: 'The project the environment is associated with' }),
    ),
    credentials_id: Type.Optional(
      Type.Integer({
        description:
          'The id of the associated credentials. Null for development environments. Must be included when updating a deployment environment or the value will be reset to null.',
      }),
    ),
    connection_id: Type.Optional(
      Type.Integer({
        description:
          'The id of the associated connection. Must be included when updating an environment or the value will be reset to null.',
      }),
    ),
    extended_attributes_id: Type.Optional(Type.Integer()),
    name: Type.Optional(
      Type.String({ description: 'The name of the environment', default: 'New Environment' }),
    ),
    dbt_version: Type.Optional(
      Type.String({
        description: 'The default dbt Version to use for this environment',
        default: 'latest',
      }),
    ),
    raw_dbt_version: Type.String({ readOnly: true }),
    type: Type.Optional(Type.Intersect([Type76eEnumSchema], { default: 'deployment' })),
    use_custom_branch: Type.Optional(Type.Boolean({ default: false })),
    custom_branch: Type.Optional(Type.String()),
    supports_docs: Type.Optional(Type.Boolean({ default: false })),
    deployment_type: Type.Optional(DeploymentTypeEnumSchema),
    is_deferrable: Type.Boolean({ readOnly: true }),
    enable_model_query_history: Type.Optional(Type.Boolean({ default: false })),
    enable_dbt_state: Type.Optional(Type.Boolean({ default: false })),
    enable_dbt_state_model_lock: Type.Optional(Type.Boolean({ default: true })),
    state: Type.Optional(
      Type.Integer({
        description:
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        examples: [1],
        default: 1,
      }),
    ),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
    project: ProjectSchema,
    primary_profile_id: Type.Optional(
      Type.Integer({ description: 'The id of the primary profile for this environment' }),
    ),
    credentials: PostgresCredentialsSchema,
    fusion_readiness: Type.Any({ readOnly: true }),
  },
  { ref: 'EnvironmentV3Response' },
)

export type EnvironmentV3Response = Static<typeof EnvironmentV3ResponseSchema>

export const EnvironmentV3EnvelopedSchema = Type.Object(
  { data: EnvironmentV3ResponseSchema, status: ResponseStatusSchema },
  { ref: 'EnvironmentV3Enveloped' },
)

export type EnvironmentV3Enveloped = Static<typeof EnvironmentV3EnvelopedSchema>

export const EnvironmentV3ListEnvelopedSchema = Type.Object(
  {
    data: Type.Array(EnvironmentV3ResponseSchema),
    extra: ExtraSchema,
    status: ResponseStatusSchema,
  },
  { ref: 'EnvironmentV3ListEnveloped' },
)

export type EnvironmentV3ListEnveloped = Static<typeof EnvironmentV3ListEnvelopedSchema>

export const EnvironmentV3RequestSchema = Type.Object(
  {
    account_id: Type.Integer({ description: 'The account the environment is associated with' }),
    project_id: Type.Integer({ description: 'The project the environment is associated with' }),
    credentials_id: Type.Optional(
      Type.Integer({
        description:
          'The id of the associated credentials. Null for development environments. Must be included when updating a deployment environment or the value will be reset to null.',
      }),
    ),
    connection_id: Type.Optional(
      Type.Integer({
        description:
          'The id of the associated connection. Must be included when updating an environment or the value will be reset to null.',
      }),
    ),
    extended_attributes_id: Type.Optional(Type.Integer()),
    name: Type.String({ minLength: 1, description: 'The name of the environment' }),
    dbt_version: Type.String({
      minLength: 1,
      description: 'The default dbt Version to use for this environment',
    }),
    type: Type76eEnumSchema,
    use_custom_branch: Type.Boolean(),
    custom_branch: Type.Optional(Type.String({ minLength: 1 })),
    supports_docs: Type.Boolean(),
    deployment_type: Type.Optional(DeploymentTypeEnumSchema),
    enable_model_query_history: Type.Optional(Type.Boolean({ default: false })),
    enable_dbt_state: Type.Optional(Type.Boolean({ default: false })),
    enable_dbt_state_model_lock: Type.Boolean(),
    state: Type.Integer({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
    primary_profile_id: Type.Optional(
      Type.Integer({ description: 'The id of the primary profile for this environment' }),
    ),
  },
  { ref: 'EnvironmentV3Request' },
)

export type EnvironmentV3Request = Static<typeof EnvironmentV3RequestSchema>

export const EventSchema = Type.Object(
  {
    id: Type.String(),
    subscription_id: Type.String(),
    account_identifier: Type.String(),
    job_id: Type.String(),
    trigger_event_type: Type.String(),
    payload: Type.String(),
    http_status_code: Type.String(),
    account_id: Type.String(),
  },
  { ref: 'Event' },
)

export type Event = Static<typeof EventSchema>

export const EventResponseEnvelopeSchema = Type.Object(
  { data: EventSchema, status: WebhookResponseStatusSchema },
  { ref: 'EventResponseEnvelope' },
)

export type EventResponseEnvelope = Static<typeof EventResponseEnvelopeSchema>

export const ExtendedAttributesSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The ID of the extended attributes record' }),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    account_id: Type.Integer({ description: 'The ID of the parent account' }),
    project_id: Type.Integer({ description: 'The ID of the parent project' }),
    extended_attributes: Type.Object(
      {},
      { description: 'The key-value pairs stored as extended attributes' },
    ),
    state: Type.Optional(
      Type.Integer({
        description:
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        default: 1,
      }),
    ),
  },
  { ref: 'ExtendedAttributes' },
)

export type ExtendedAttributes = Static<typeof ExtendedAttributesSchema>

export const ExtendedAttributesCreateBodyRequestSchema = Type.Object(
  {
    extended_attributes: Type.Object(
      {},
      {
        description:
          'The key-value pairs to be stored as extended attributes. dbt guarantees to support extended attributes up to 4096 bytes in serialized JSON form.',
      },
    ),
  },
  {
    ref: 'ExtendedAttributesCreateBodyRequest',
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export type ExtendedAttributesCreateBodyRequest = Static<
  typeof ExtendedAttributesCreateBodyRequestSchema
>

export const ExtendedAttributesResponseSchema = Type.Object(
  {
    status: Type.Optional(StatusSchema),
    data: ExtendedAttributesSchema,
    extra: Type.Optional(Type.Object({})),
    error_code: Type.Optional(Type.Integer()),
  },
  { ref: 'ExtendedAttributesResponse' },
)

export type ExtendedAttributesResponse = Static<typeof ExtendedAttributesResponseSchema>

export const ExtendedAttributesUpdateBodyRequestSchema = Type.Object(
  {
    extended_attributes: Type.Object(
      {},
      {
        description:
          'The key-value pairs to be stored as extended attributes. dbt guarantees to support extended attributes up to 4096 bytes in serialized JSON form.',
      },
    ),
    state: Type.Optional(Type.Integer()),
  },
  {
    ref: 'ExtendedAttributesUpdateBodyRequest',
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export type ExtendedAttributesUpdateBodyRequest = Static<
  typeof ExtendedAttributesUpdateBodyRequestSchema
>

export const FiltersSchema = Type.Object(
  { offset: Type.Integer(), limit: Type.Integer() },
  { ref: 'Filters' },
)

export type Filters = Static<typeof FiltersSchema>

export const GetLineageIntegrationWatchSelectionResponseSchema = Type.Object(
  {
    added: Type.Integer({ description: 'Number of collections additionally being watched' }),
    removed: Type.Integer({ description: 'Number of collections no longer being watched' }),
  },
  { ref: 'GetLineageIntegrationWatchSelectionResponse' },
)

export type GetLineageIntegrationWatchSelectionResponse = Static<
  typeof GetLineageIntegrationWatchSelectionResponseSchema
>

export const ReceiptSchema = Type.Object(
  {
    id: Type.String(),
    event_id: Type.String(),
    subscription_id: Type.String(),
    dispatched_at: Type.String(),
    http_status_code: Type.String(),
    error_info: Type.String(),
    request_body: Type.String(),
    request_headers: Type.String(),
    response_body: Type.String(),
  },
  { ref: 'Receipt' },
)

export type Receipt = Static<typeof ReceiptSchema>

export const GetWebhooksReceiptResponseEnvelopeSchema = Type.Object(
  { data: ReceiptSchema, status: WebhookResponseStatusSchema },
  { ref: 'GetWebhooksReceiptResponseEnvelope' },
)

export type GetWebhooksReceiptResponseEnvelope = Static<
  typeof GetWebhooksReceiptResponseEnvelopeSchema
>

export const GitCloneStrategyEnumSchema = Type.Union(
  [
    Type.Literal('azure_active_directory_app'),
    Type.Literal('deploy_key'),
    Type.Literal('deploy_token'),
    Type.Literal('github_app'),
    Type.Literal('git_token'),
  ],
  {
    ref: 'GitCloneStrategyEnum',
    description:
      '* `azure_active_directory_app` - azure_active_directory_app\n* `deploy_key` - deploy_key\n* `deploy_token` - deploy_token\n* `github_app` - github_app\n* `git_token` - git_token',
  },
)

export type GitCloneStrategyEnum = Static<typeof GitCloneStrategyEnumSchema>

export const GroupPermissionSchema = Type.Object(
  {
    account_id: Type.Integer(),
    group_id: Type.Integer(),
    project_id: Type.Optional(Type.Integer()),
    all_projects: Type.Boolean(),
    permission_set: PermissionSetEnumSchema,
    permission_level: Type.Optional(Type.Integer()),
    state: Type.Optional(
      Type.Integer({
        description:
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        examples: [1],
        default: 1,
      }),
    ),
    writable_environment_categories: Type.Array(Type.String(), {
      description:
        'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
    }),
  },
  { ref: 'GroupPermission' },
)

export type GroupPermission = Static<typeof GroupPermissionSchema>

export const GroupResponseSchema = Type.Object(
  {
    id: Type.Integer({ readOnly: true }),
    account_id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    state: Type.Optional(
      Type.Integer({
        description:
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        examples: [1],
        default: 1,
      }),
    ),
    assign_by_default: Type.Optional(Type.Boolean({ default: false })),
    sso_mapping_groups: Type.Optional(Type.Array(Type.String())),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
    group_permissions: Type.Optional(
      Type.Array(GroupPermissionSchema, { readOnly: true, default: [] }),
    ),
    member_count: Type.Integer({ readOnly: true }),
    scim_managed: Type.Boolean({ readOnly: true }),
  },
  { ref: 'GroupResponse' },
)

export type GroupResponse = Static<typeof GroupResponseSchema>

export const GroupEnvelopedSchema = Type.Object(
  { data: GroupResponseSchema, status: ResponseStatusSchema },
  { ref: 'GroupEnveloped' },
)

export type GroupEnveloped = Static<typeof GroupEnvelopedSchema>

export const GroupListEnvelopedSchema = Type.Object(
  { data: Type.Array(GroupResponseSchema), extra: ExtraSchema, status: ResponseStatusSchema },
  { ref: 'GroupListEnveloped' },
)

export type GroupListEnveloped = Static<typeof GroupListEnvelopedSchema>

export const GroupPermissionResponseSchema = Type.Object(
  {
    id: Type.Integer({ readOnly: true }),
    account_id: Type.Optional(Type.Integer()),
    group_id: Type.Optional(Type.Integer()),
    project_id: Type.Optional(Type.Integer()),
    all_projects: Type.Optional(Type.Boolean()),
    permission_set: Type.Optional(PermissionSetEnumSchema),
    permission_level: Type.Optional(Type.Integer()),
    state: Type.Optional(
      Type.Integer({
        description:
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        examples: [1],
        default: 1,
      }),
    ),
    writable_environment_categories: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
        default: [],
      }),
    ),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
  },
  { ref: 'GroupPermissionResponse' },
)

export type GroupPermissionResponse = Static<typeof GroupPermissionResponseSchema>

export const GroupPermissionListEnvelopedSchema = Type.Object(
  {
    data: Type.Array(GroupPermissionResponseSchema),
    extra: ExtraSchema,
    status: ResponseStatusSchema,
  },
  { ref: 'GroupPermissionListEnveloped' },
)

export type GroupPermissionListEnveloped = Static<typeof GroupPermissionListEnvelopedSchema>

export const GroupPermissionRequestSchema = Type.Object(
  {
    account_id: Type.Integer(),
    group_id: Type.Integer(),
    project_id: Type.Optional(Type.Integer()),
    all_projects: Type.Boolean(),
    permission_set: PermissionSetEnumSchema,
    permission_level: Type.Optional(Type.Integer()),
    state: Type.Optional(
      Type.Integer({
        description:
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        examples: [1],
        default: 1,
      }),
    ),
    writable_environment_categories: Type.Array(Type.String({ minLength: 1 }), {
      description:
        'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
    }),
  },
  { ref: 'GroupPermissionRequest' },
)

export type GroupPermissionRequest = Static<typeof GroupPermissionRequestSchema>

export const GroupPermissionListRequestSchema = Type.Object(
  { '': Type.Array(GroupPermissionRequestSchema) },
  { ref: 'GroupPermissionListRequest' },
)

export type GroupPermissionListRequest = Static<typeof GroupPermissionListRequestSchema>

export const GroupRequestSchema = Type.Object(
  {
    account_id: Type.Integer(),
    name: Type.String({ minLength: 1 }),
    state: Type.Integer({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
    assign_by_default: Type.Boolean(),
    sso_mapping_groups: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  },
  { ref: 'GroupRequest' },
)

export type GroupRequest = Static<typeof GroupRequestSchema>

export const HumanReadableDateStrategyTypeEnumSchema = Type.Union(
  [
    Type.Literal('every_day'),
    Type.Literal('days_of_week'),
    Type.Literal('custom_cron'),
    Type.Literal('interval_cron'),
  ],
  {
    ref: 'HumanReadableDateStrategyTypeEnum',
    description:
      '* `every_day` - every_day\n* `days_of_week` - days_of_week\n* `custom_cron` - custom_cron\n* `interval_cron` - interval_cron',
  },
)

export type HumanReadableDateStrategyTypeEnum = Static<
  typeof HumanReadableDateStrategyTypeEnumSchema
>

export const HumanReadableTimeStrategTypeEnumSchema = Type.Union(
  [Type.Literal('every_hour'), Type.Literal('at_exact_hours')],
  {
    ref: 'HumanReadableTimeStrategTypeEnum',
    description: '* `every_hour` - every_hour\n* `at_exact_hours` - at_exact_hours',
  },
)

export type HumanReadableTimeStrategTypeEnum = Static<typeof HumanReadableTimeStrategTypeEnumSchema>

export const IPRestrictionCidrSchema = Type.Object(
  {
    state: Type.Integer({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
    ip_restriction_rule_id: Type.Integer(),
    enabled: Type.Boolean(),
    cidr: Type.String(),
    cidr_ipv6: Type.Optional(Type.String()),
  },
  { ref: 'IPRestrictionCidr' },
)

export type IPRestrictionCidr = Static<typeof IPRestrictionCidrSchema>

export const IPRestrictionRuleSchema = Type.Object(
  {
    name: Type.String(),
    type: Type.Integer(),
    state: Type.Integer({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
    ip_restriction_rule_set_id: Type.Integer(),
    rule_set_enabled: Type.Boolean(),
    account_id: Type.Integer(),
    cidrs: Type.Optional(Type.Array(IPRestrictionCidrSchema)),
    created_by_id: Type.Optional(Type.Integer()),
    created_by_service_token_id: Type.Optional(Type.Integer()),
    description: Type.Optional(Type.String()),
  },
  { ref: 'IPRestrictionRule' },
)

export type IPRestrictionRule = Static<typeof IPRestrictionRuleSchema>

export const IPRestrictionRuleResponseSchema = Type.Object(
  {
    id: Type.Integer({ readOnly: true }),
    name: Type.Optional(Type.String()),
    type: Type.Optional(Type.Integer()),
    state: Type.Optional(
      Type.Integer({
        description:
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        examples: [1],
        default: 1,
      }),
    ),
    ip_restriction_rule_set_id: Type.Optional(Type.Integer()),
    rule_set_enabled: Type.Optional(Type.Boolean()),
    account_id: Type.Optional(Type.Integer()),
    cidrs: Type.Optional(Type.Array(IPRestrictionCidrSchema)),
    created_by_id: Type.Optional(Type.Integer()),
    created_by_service_token_id: Type.Optional(Type.Integer()),
    enabled_for_service_tokens: Type.Boolean({ readOnly: true }),
    description: Type.Optional(Type.String()),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
  },
  { ref: 'IPRestrictionRuleResponse' },
)

export type IPRestrictionRuleResponse = Static<typeof IPRestrictionRuleResponseSchema>

export const IPRestrictionRuleEnvelopedSchema = Type.Object(
  { data: IPRestrictionRuleResponseSchema, status: ResponseStatusSchema },
  { ref: 'IPRestrictionRuleEnveloped' },
)

export type IPRestrictionRuleEnveloped = Static<typeof IPRestrictionRuleEnvelopedSchema>

export const IPRestrictionRuleListEnvelopedSchema = Type.Object(
  {
    data: Type.Array(IPRestrictionRuleResponseSchema),
    extra: ExtraSchema,
    status: ResponseStatusSchema,
  },
  { ref: 'IPRestrictionRuleListEnveloped' },
)

export type IPRestrictionRuleListEnveloped = Static<typeof IPRestrictionRuleListEnvelopedSchema>

export const IPRestrictionRuleSetResponseSchema = Type.Object(
  {
    id: Type.Integer({ readOnly: true }),
    account_id: Type.Optional(Type.Integer()),
    enabled: Type.Optional(Type.Boolean()),
    state: Type.Optional(
      Type.Integer({
        description:
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        examples: [1],
        default: 1,
      }),
    ),
    enabled_for_service_tokens: Type.Boolean({ readOnly: true }),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
  },
  { ref: 'IPRestrictionRuleSetResponse' },
)

export type IPRestrictionRuleSetResponse = Static<typeof IPRestrictionRuleSetResponseSchema>

export const IPRestrictionRuleSetEnvelopedSchema = Type.Object(
  { data: IPRestrictionRuleSetResponseSchema, status: ResponseStatusSchema },
  { ref: 'IPRestrictionRuleSetEnveloped' },
)

export type IPRestrictionRuleSetEnveloped = Static<typeof IPRestrictionRuleSetEnvelopedSchema>

export const IPRestrictionSetValidateSchema = Type.Object(
  { is_valid_for_admin: Type.Boolean() },
  { ref: 'IPRestrictionSetValidate' },
)

export type IPRestrictionSetValidate = Static<typeof IPRestrictionSetValidateSchema>

export const TargetCapabilityResourceSchema = Type.Object(
  {
    target: Type.String({
      description: 'Supported migration target. Currently only latest is offered.',
    }),
    display_name: Type.String(),
    can_enable: Type.Boolean(),
    blocked_reason: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Why enabling is blocked: insufficient_permissions or no_legacy_workloads.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'TargetCapabilityResource' },
)

export type TargetCapabilityResource = Static<typeof TargetCapabilityResourceSchema>

export const UnavailableReasonEnumSchema = Type.Union(
  [Type.Literal('runs_read_denied'), Type.Literal('no_change')],
  { ref: 'UnavailableReasonEnum' },
)

export type UnavailableReasonEnum = Static<typeof UnavailableReasonEnumSchema>

export const NullEnumSchema = Type.Null({ ref: 'NullEnum' })

export type NullEnum = Static<typeof NullEnumSchema>

export const MigrationRunCountsResourceSchema = Type.Union([
  Type.Object(
    {
      succeeded: Type.Integer(),
      failed: Type.Integer(),
      queued: Type.Integer(),
      starting: Type.Integer(),
      running: Type.Integer(),
      cancelled: Type.Integer(),
      unknown: Type.Integer(),
      no_qualifying_run: Type.Integer(),
    },
    { ref: 'MigrationRunCountsResource' },
  ),
  Type.Null(),
])

export type MigrationRunCountsResource = Static<typeof MigrationRunCountsResourceSchema>

export const MigrationRunSummaryResourceSchema = Type.Union([
  Type.Object(
    {
      cohort: CohortEnumSchema,
      job_count: Type.Integer(),
      change_id: Type.Optional(
        Type.Union([
          Type.Integer({
            description:
              'Migration change whose attributed runs are counted; null when there is none.',
          }),
          Type.Null(),
        ]),
      ),
      window_started_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description:
              'When that change was made. Display only: runs are selected by change, not by time.',
          }),
          Type.Null(),
        ]),
      ),
      availability: AvailabilityEnumSchema,
      unavailable_reason: Type.Optional(
        Type.Union([
          Type.Union([UnavailableReasonEnumSchema, NullEnumSchema], {
            description: 'no_change when the environment has never been upgraded.',
          }),
          Type.Null(),
        ]),
      ),
      counts: Type.Optional(Type.Union([MigrationRunCountsResourceSchema, Type.Null()])),
    },
    { ref: 'MigrationRunSummaryResource' },
  ),
  Type.Null(),
])

export type MigrationRunSummaryResource = Static<typeof MigrationRunSummaryResourceSchema>

export const InventoryEnvironmentSchema = Type.Object(
  {
    migration_target: Type.Optional(
      Type.Union([
        Type.String({ description: 'Current override target; null when disabled.' }),
        Type.Null(),
      ]),
    ),
    migration_enabled: Type.Boolean({ description: 'Whether an override target is set.' }),
    migration_change_id: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'ID of the current upgrade or revert. Trial results only count runs attributed to this change. Null when the environment has never been upgraded.',
        }),
        Type.Null(),
      ]),
    ),
    migration_changed_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'When the current change was made; null when the environment has never been upgraded.',
        }),
        Type.Null(),
      ]),
    ),
    environment_id: Type.Integer(),
    environment_name: Type.String(),
    project_id: Type.Integer(),
    project_name: Type.String(),
    environment_type: Type.String(),
    deployment_type: Type.Optional(Type.String()),
    configured_dbt_version: Type.Optional(Type.String()),
    baseline_dbt_version: Type.String({
      description: 'Resolved version before applying the migration override.',
    }),
    effective_dbt_version: Type.String({
      description: 'Resolved version after applying a supported migration override.',
    }),
    is_legacy: Type.Boolean(),
    job_count: Type.Integer(),
    legacy_job_count: Type.Integer(),
    effective_legacy_job_count: Type.Integer(),
    overridden_job_count: Type.Integer(),
    can_enable: Type.Boolean({
      description: 'Whether this actor may enable or replace the override.',
    }),
    can_disable: Type.Boolean({ description: 'Whether this actor may disable the override.' }),
    enable_blocked_reason: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'insufficient_permissions or no_legacy_workloads; null when enabling is allowed.',
        }),
        Type.Null(),
      ]),
    ),
    disable_blocked_reason: Type.Optional(
      Type.Union([
        Type.String({
          description: 'insufficient_permissions when the actor cannot disable; null otherwise.',
        }),
        Type.Null(),
      ]),
    ),
    can_read_runs: Type.Optional(
      Type.Boolean({ description: 'Omitted when include_run_summary is false.', default: false }),
    ),
    last_run_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Creation time of the most recent readable run across all current inventory jobs. Omitted when include_run_summary is false.',
        }),
        Type.Null(),
      ]),
    ),
    resolved_execution_version: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Execution version; currently always equal to effective_dbt_version.',
        }),
        Type.Null(),
      ]),
    ),
    execution_blocked_reason: Type.Optional(
      Type.Union([Type.String({ description: 'Currently always null.' }), Type.Null()]),
    ),
    target_capabilities: Type.Array(TargetCapabilityResourceSchema),
    migration_run_summary: Type.Union([MigrationRunSummaryResourceSchema, Type.Null()]),
  },
  { ref: 'InventoryEnvironment' },
)

export type InventoryEnvironment = Static<typeof InventoryEnvironmentSchema>

export const OverrideActionCountsResourceSchema = Type.Object(
  {
    eligible_environment_count: Type.Integer(),
    legacy_job_count: Type.Integer(),
    excluded_environment_count: Type.Integer(),
  },
  { ref: 'OverrideActionCountsResource' },
)

export type OverrideActionCountsResource = Static<typeof OverrideActionCountsResourceSchema>

export const OverrideActionPreviewsResourceSchema = Type.Union([
  Type.Object(
    {
      enable_latest: OverrideActionCountsResourceSchema,
      disable: OverrideActionCountsResourceSchema,
    },
    { ref: 'OverrideActionPreviewsResource' },
  ),
  Type.Null(),
])

export type OverrideActionPreviewsResource = Static<typeof OverrideActionPreviewsResourceSchema>

export const InventorySummaryResourceSchema = Type.Object(
  {
    account_id: Type.Integer(),
    compliance: ComplianceSummaryResourceSchema,
    environment_count: Type.Integer({
      description: 'Environment count in the selected worklist, before pagination.',
    }),
    supported_targets: Type.Array(Type.String(), {
      description: 'Targets offered for new overrides; currently only latest.',
    }),
    actions: Type.Optional(Type.Union([OverrideActionPreviewsResourceSchema, Type.Null()])),
  },
  { ref: 'InventorySummaryResource' },
)

export type InventorySummaryResource = Static<typeof InventorySummaryResourceSchema>

export const InventoryEnvironmentExtraDataSchema = Type.Object(
  {
    filters: Type.Optional(V3RequestParamsSchema),
    order_by: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
    pagination: V3ResponsePaginationSchema,
    migration_summary: Type.Optional(Type.Union([InventorySummaryResourceSchema, Type.Null()])),
  },
  { ref: 'InventoryEnvironmentExtraData' },
)

export type InventoryEnvironmentExtraData = Static<typeof InventoryEnvironmentExtraDataSchema>

export const InventoryEnvironmentResponseSchema = Type.Object(
  {
    status: Type.Optional(StatusSchema),
    data: Type.Array(InventoryEnvironmentSchema),
    extra: InventoryEnvironmentExtraDataSchema,
    error_code: Type.Optional(Type.Integer()),
  },
  { ref: 'InventoryEnvironmentResponse' },
)

export type InventoryEnvironmentResponse = Static<typeof InventoryEnvironmentResponseSchema>

export const VersionGroupEnumSchema = Type.Union(
  [Type.Literal('compliant'), Type.Literal('legacy')],
  { ref: 'VersionGroupEnum' },
)

export type VersionGroupEnum = Static<typeof VersionGroupEnumSchema>

export const LatestJobRunResourceSchema = Type.Union([
  Type.Object(
    {
      id: Type.Integer(),
      status: Type.Integer(),
      status_humanized: Type.String(),
      status_message: Type.Union([Type.String(), Type.Null()]),
    },
    { ref: 'LatestJobRunResource' },
  ),
  Type.Null(),
])

export type LatestJobRunResource = Static<typeof LatestJobRunResourceSchema>

export const LastJobRunResourceSchema = Type.Union([
  Type.Object(
    {
      id: Type.Integer(),
      status: Type.Integer(),
      status_humanized: Type.String(),
      status_message: Type.Union([Type.String(), Type.Null()]),
      created_at: Type.String({ format: 'date-time' }),
      dbt_version: Type.Union([
        Type.String({
          description:
            'Version saved on this run; null when execution has not started or the version is unknown.',
        }),
        Type.Null(),
      ]),
    },
    { ref: 'LastJobRunResource' },
  ),
  Type.Null(),
])

export type LastJobRunResource = Static<typeof LastJobRunResourceSchema>

export const InventoryJobResourceSchema = Type.Object(
  {
    migration_target: Type.Union([Type.String(), Type.Null()]),
    migration_enabled: Type.Boolean({ description: 'Whether an override target is set.' }),
    migration_change_id: Type.Union([Type.Integer(), Type.Null()]),
    migration_changed_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    job_id: Type.Integer(),
    job_name: Type.String(),
    environment_id: Type.Integer(),
    configured_dbt_version: Type.Union([Type.String(), Type.Null()]),
    baseline_dbt_version: Type.String(),
    effective_dbt_version: Type.String(),
    version_source: Type.String(),
    is_legacy: Type.Boolean(),
    is_effectively_legacy: Type.Boolean(),
    is_overridden: Type.Boolean(),
    is_deactivated: Type.Boolean(),
    version_group: VersionGroupEnumSchema,
    can_read_runs: Type.Boolean(),
    latest_run: Type.Union([LatestJobRunResourceSchema, Type.Null()]),
    last_run: Type.Union([LastJobRunResourceSchema, Type.Null()]),
    resolved_execution_version: Type.Union([Type.String(), Type.Null()]),
    execution_blocked_reason: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'InventoryJobResource' },
)

export type InventoryJobResource = Static<typeof InventoryJobResourceSchema>

export const InventoryJobPaginationResourceSchema = Type.Object(
  {
    count: Type.Integer(),
    total_count: Type.Integer(),
    limit: Type.Integer(),
    offset: Type.Integer(),
  },
  { ref: 'InventoryJobPaginationResource' },
)

export type InventoryJobPaginationResource = Static<typeof InventoryJobPaginationResourceSchema>

export const InventoryJobGroupPageResourceSchema = Type.Object(
  {
    jobs: Type.Array(InventoryJobResourceSchema),
    pagination: InventoryJobPaginationResourceSchema,
  },
  { ref: 'InventoryJobGroupPageResource' },
)

export type InventoryJobGroupPageResource = Static<typeof InventoryJobGroupPageResourceSchema>

export const InventoryJobGroupsSchema = Type.Object(
  {
    environment_id: Type.Integer(),
    compliant: InventoryJobGroupPageResourceSchema,
    legacy: InventoryJobGroupPageResourceSchema,
  },
  { ref: 'InventoryJobGroups' },
)

export type InventoryJobGroups = Static<typeof InventoryJobGroupsSchema>

export const InventoryJobGroupsResponseSchema = Type.Object(
  {
    status: Type.Optional(StatusSchema),
    data: InventoryJobGroupsSchema,
    extra: Type.Optional(Type.Object({})),
    error_code: Type.Optional(Type.Integer()),
  },
  { ref: 'InventoryJobGroupsResponse' },
)

export type InventoryJobGroupsResponse = Static<typeof InventoryJobGroupsResponseSchema>

export const InventorySummarySchema = Type.Object(
  {
    account_id: Type.Integer(),
    compliance: ComplianceSummaryResourceSchema,
    environment_count: Type.Integer({
      description: 'Environment count in the selected worklist, before pagination.',
    }),
    supported_targets: Type.Array(Type.String(), {
      description: 'Targets offered for new overrides; currently only latest.',
    }),
    actions: Type.Optional(Type.Union([OverrideActionPreviewsResourceSchema, Type.Null()])),
  },
  { ref: 'InventorySummary' },
)

export type InventorySummary = Static<typeof InventorySummarySchema>

export const InventorySummaryResponseSchema = Type.Object(
  {
    status: Type.Optional(StatusSchema),
    data: InventorySummarySchema,
    extra: Type.Optional(Type.Object({})),
    error_code: Type.Optional(Type.Integer()),
  },
  { ref: 'InventorySummaryResponse' },
)

export type InventorySummaryResponse = Static<typeof InventorySummaryResponseSchema>

export const LicenseTypeEnumSchema = Type.Union(
  [
    Type.Literal('developer'),
    Type.Literal('read_only'),
    Type.Literal('analyst'),
    Type.Literal('it'),
  ],
  {
    ref: 'LicenseTypeEnum',
    description:
      '* `developer` - DEVELOPER\n* `read_only` - READ_ONLY\n* `analyst` - ANALYST\n* `it` - IT',
  },
)

export type LicenseTypeEnum = Static<typeof LicenseTypeEnumSchema>

export const InviteUsersRequestRequestSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    email_addresses: Type.Array(Type.String({ minLength: 1 })),
    license_type: LicenseTypeEnumSchema,
    group_ids: Type.Optional(Type.Array(Type.Integer())),
  },
  { ref: 'InviteUsersRequestRequest' },
)

export type InviteUsersRequestRequest = Static<typeof InviteUsersRequestRequestSchema>

export const InviteUsersResponseSchema = Type.Object(
  { sent: Type.Optional(Type.Array(Type.String())) },
  { ref: 'InviteUsersResponse' },
)

export type InviteUsersResponse = Static<typeof InviteUsersResponseSchema>

export const InviteUsersResponseEnvelopedSchema = Type.Object(
  { data: InviteUsersResponseSchema, status: ResponseStatusSchema },
  { ref: 'InviteUsersResponseEnveloped' },
)

export type InviteUsersResponseEnveloped = Static<typeof InviteUsersResponseEnvelopedSchema>

export const JobDefinitionExecutionSchema = Type.Object(
  { timeout_seconds: Type.Integer() },
  { ref: 'JobDefinitionExecution' },
)

export type JobDefinitionExecution = Static<typeof JobDefinitionExecutionSchema>

export const JobDefinitionScheduleSchema = Type.Object(
  {
    cron: Type.String({ description: 'Cron syntax schedule for the job string' }),
    date: HumanReadableDateStrategyTypeEnumSchema,
    time: HumanReadableTimeStrategTypeEnumSchema,
  },
  { ref: 'JobDefinitionSchedule' },
)

export type JobDefinitionSchedule = Static<typeof JobDefinitionScheduleSchema>

export const JobDefinitionSettingsSchema = Type.Object(
  {
    threads: Type.Integer({
      description: 'The maximum number of models to run in parallel in a single dbt run',
    }),
    target_name: Type.String({
      description:
        'Informational field that can be consumed in dbt project code with `{{ target.name }}`',
    }),
  },
  { ref: 'JobDefinitionSettings' },
)

export type JobDefinitionSettings = Static<typeof JobDefinitionSettingsSchema>

export const JobDefinitionTriggersSchema = Type.Object(
  {
    github_webhook: Type.Boolean(),
    schedule: Type.Boolean(),
    git_provider_webhook: Type.Optional(Type.Boolean()),
    on_merge: Type.Optional(Type.Boolean()),
    custom_branch_only: Type.Optional(Type.Boolean({ description: '(Deprecated)' })),
  },
  { ref: 'JobDefinitionTriggers' },
)

export type JobDefinitionTriggers = Static<typeof JobDefinitionTriggersSchema>

export const JobTypeEnumSchema = Type.Union(
  [
    Type.Literal('ci'),
    Type.Literal('scheduled'),
    Type.Literal('other'),
    Type.Literal('merge'),
    Type.Literal('exposure_sync'),
    Type.Literal('adaptive'),
    Type.Literal('hybrid'),
  ],
  {
    ref: 'JobTypeEnum',
    description:
      '* `ci` - ci\n* `scheduled` - scheduled\n* `other` - other\n* `merge` - merge\n* `exposure_sync` - exposure_sync\n* `adaptive` - adaptive\n* `hybrid` - hybrid',
  },
)

export type JobTypeEnum = Static<typeof JobTypeEnumSchema>

export const JobDefinitionV2Schema = Type.Object(
  {
    environment_id: Type.Integer(),
    account_id: Type.Integer(),
    project_id: Type.Integer(),
    name: Type.String({ description: 'The name of the job' }),
    description: Type.Optional(Type.String()),
    generate_docs: Type.Boolean({
      description: 'When true, `dbt docs generate` will be run at the end of all runs for this Job',
    }),
    run_generate_sources: Type.Boolean(),
    state: Type.Integer({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
    dbt_version: Type.Optional(
      Type.String({
        description: "When set, overrides the dbt_version specified in the Job's Environment",
      }),
    ),
    triggers: Type.Optional(JobDefinitionTriggersSchema),
    settings: JobDefinitionSettingsSchema,
    execution: JobDefinitionExecutionSchema,
    schedule: Type.Optional(JobDefinitionScheduleSchema),
    execute_steps: Type.Optional(
      Type.Array(Type.String(), { description: 'A list of dbt commands to run' }),
    ),
    job_type: Type.Optional(JobTypeEnumSchema),
    triggers_on_draft_pr: Type.Optional(Type.Boolean({ default: false })),
    run_compare_changes: Type.Optional(Type.Boolean({ default: false })),
    compare_changes_flags: Type.Optional(
      Type.String({
        description: 'dbt syntax flags to be used for compare changes',
        default: '--select state:modified',
      }),
    ),
    run_lint: Type.Optional(Type.Boolean({ default: false })),
    errors_on_lint_failure: Type.Optional(Type.Boolean({ default: true })),
    deferring_environment_id: Type.Optional(Type.Integer()),
    deferring_job_definition_id: Type.Optional(Type.Integer()),
    cost_optimization_features: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of cost optimization features to enable for this job.\n            <br/><br/>\n            <b>Valid values:</b>\n            <ul>\n              <li>"state_aware_orchestration" - Enable orchestration that adapts to state changes (Private beta, requires fusion)</li>\n              <li>"efficient_testing" - Aggregate generic tests into a single query and reuse redundant tests (Private beta, requires fusion)</li>\n              <li>"dbt_state" - Enable orchestration that adapts to state changes (does not require fusion)</li>\n              <li>"inherit_environment" - Inherit this job\'s dbt State setting from its environment. Must be sent on its own; it cannot be combined with any other value.</li>\n            </ul>\n            <b>Example:</b> ["dbt_state"]\n            ',
      }),
    ),
  },
  { ref: 'JobDefinitionV2' },
)

export type JobDefinitionV2 = Static<typeof JobDefinitionV2Schema>

export const JobTimezonesSchema = Type.Object(
  {
    timezones: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Sorted IANA timezone names a job schedule may use, including UTC.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'JobTimezones' },
)

export type JobTimezones = Static<typeof JobTimezonesSchema>

export const JobTimezonesResponseSchema = Type.Object(
  {
    status: Type.Optional(StatusSchema),
    data: JobTimezonesSchema,
    extra: Type.Optional(Type.Object({})),
    error_code: Type.Optional(Type.Integer()),
  },
  { ref: 'JobTimezonesResponse' },
)

export type JobTimezonesResponse = Static<typeof JobTimezonesResponseSchema>

export const LicenseMapResponseSchema = Type.Object(
  {
    id: Type.Integer({ readOnly: true }),
    account_id: Type.Optional(Type.Integer()),
    license_type: Type.Optional(LicenseTypeEnumSchema),
    state: Type.Optional(
      Type.Integer({
        description:
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        examples: [1],
        default: 1,
      }),
    ),
    sso_license_mapping_groups: Type.Optional(Type.Array(Type.String())),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
  },
  { ref: 'LicenseMapResponse' },
)

export type LicenseMapResponse = Static<typeof LicenseMapResponseSchema>

export const LicenseMapEnvelopedSchema = Type.Object(
  { data: LicenseMapResponseSchema, status: ResponseStatusSchema },
  { ref: 'LicenseMapEnveloped' },
)

export type LicenseMapEnveloped = Static<typeof LicenseMapEnvelopedSchema>

export const LicenseMapListEnvelopedSchema = Type.Object(
  { data: Type.Array(LicenseMapResponseSchema), extra: ExtraSchema, status: ResponseStatusSchema },
  { ref: 'LicenseMapListEnveloped' },
)

export type LicenseMapListEnveloped = Static<typeof LicenseMapListEnvelopedSchema>

export const LicenseMapRequestSchema = Type.Object(
  {
    account_id: Type.Integer(),
    license_type: LicenseTypeEnumSchema,
    state: Type.Optional(
      Type.Integer({
        description:
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        examples: [1],
        default: 1,
      }),
    ),
    sso_license_mapping_groups: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  },
  { ref: 'LicenseMapRequest' },
)

export type LicenseMapRequest = Static<typeof LicenseMapRequestSchema>

export const WatchSelectionTypeSchema = Type.Union(
  [Type.Literal('folder'), Type.Literal('dashboard')],
  { ref: 'WatchSelectionType', description: 'An enumeration.' },
)

export type WatchSelectionType = Static<typeof WatchSelectionTypeSchema>

export const WatchSelectionItemSchema = Type.Object(
  {
    identifier: Type.String(),
    name: Type.String(),
    type: WatchSelectionTypeSchema,
    watching: Type.Optional(Type.Boolean()),
  },
  { ref: 'WatchSelectionItem' },
)

export type WatchSelectionItem = Static<typeof WatchSelectionItemSchema>

export const LineageIntegrationCollectionSchema = Type.Object(
  { collections: Type.Array(WatchSelectionItemSchema, { description: 'List of collections' }) },
  { ref: 'LineageIntegrationCollection' },
)

export type LineageIntegrationCollection = Static<typeof LineageIntegrationCollectionSchema>

export const LineageIntegrationConfigSchemaSchema = Type.Object(
  {},
  { ref: 'LineageIntegrationConfigSchema' },
)

export type LineageIntegrationConfigSchema = Static<typeof LineageIntegrationConfigSchemaSchema>

export const LineageIntegrationTypeSchema = Type.Union(
  [Type.Literal('tableau'), Type.Literal('powerbi')],
  { ref: 'LineageIntegrationType', description: 'An enumeration.' },
)

export type LineageIntegrationType = Static<typeof LineageIntegrationTypeSchema>

export const ListGithubApplicationResponseSchema = Type.Object(
  {
    status: Type.Optional(StatusSchema),
    data: Type.Array(GithubApplicationSchema),
    extra: V3ResponseExtraDataSchema,
    error_code: Type.Optional(Type.Integer()),
  },
  { ref: 'ListGithubApplicationResponse' },
)

export type ListGithubApplicationResponse = Static<typeof ListGithubApplicationResponseSchema>

export const ListGroupSCIMResponseSchema = Type.Object(
  {
    status: Type.Optional(StatusSchema),
    data: Type.Array(GroupSCIMSchema),
    extra: V3ResponseExtraDataSchema,
    error_code: Type.Optional(Type.Integer()),
  },
  { ref: 'ListGroupSCIMResponse' },
)

export type ListGroupSCIMResponse = Static<typeof ListGroupSCIMResponseSchema>

export const ListLineageIntegrationCollectionResponseSchema = Type.Object(
  {
    status: Type.Optional(StatusSchema),
    data: Type.Array(LineageIntegrationCollectionSchema),
    extra: V3ResponseExtraDataSchema,
    error_code: Type.Optional(Type.Integer()),
  },
  { ref: 'ListLineageIntegrationCollectionResponse' },
)

export type ListLineageIntegrationCollectionResponse = Static<
  typeof ListLineageIntegrationCollectionResponseSchema
>

export const ListLineageIntegrationResponseSchema = Type.Object(
  {
    status: Type.Optional(StatusSchema),
    data: Type.Array(LineageIntegrationSchema),
    extra: V3ResponseExtraDataSchema,
    error_code: Type.Optional(Type.Integer()),
  },
  { ref: 'ListLineageIntegrationResponse' },
)

export type ListLineageIntegrationResponse = Static<typeof ListLineageIntegrationResponseSchema>

export const ListSCIMTokenResponseSchema = Type.Object(
  {
    status: Type.Optional(StatusSchema),
    data: Type.Array(SCIMTokenSchema),
    extra: V3ResponseExtraDataSchema,
    error_code: Type.Optional(Type.Integer()),
  },
  { ref: 'ListSCIMTokenResponse' },
)

export type ListSCIMTokenResponse = Static<typeof ListSCIMTokenResponseSchema>

export const ListServiceTokenResponseSchema = Type.Object(
  {
    status: Type.Optional(StatusSchema),
    data: Type.Array(ServiceTokenSchema),
    extra: V3ResponseExtraDataSchema,
    error_code: Type.Optional(Type.Integer()),
  },
  { ref: 'ListServiceTokenResponse' },
)

export type ListServiceTokenResponse = Static<typeof ListServiceTokenResponseSchema>

export const ListUserSCIMResponseSchema = Type.Object(
  {
    status: Type.Optional(StatusSchema),
    data: Type.Array(UserSCIMSchema),
    extra: V3ResponseExtraDataSchema,
    error_code: Type.Optional(Type.Integer()),
  },
  { ref: 'ListUserSCIMResponse' },
)

export type ListUserSCIMResponse = Static<typeof ListUserSCIMResponseSchema>

export const ListWebhooksReceiptsResponseEnvelopeSchema = Type.Object(
  { data: Type.Array(ReceiptSchema), status: WebhookResponseStatusSchema },
  { ref: 'ListWebhooksReceiptsResponseEnvelope' },
)

export type ListWebhooksReceiptsResponseEnvelope = Static<
  typeof ListWebhooksReceiptsResponseEnvelopeSchema
>

export const MantleStatusResourceSchema = Type.Object(
  {
    account_id: Type.Integer(),
    project_id: Type.Integer(),
    is_legacy: Type.Boolean({
      description: 'Whether any environment or job resolves to a pre-1.8 dbt Core version',
    }),
    oldest_legacy_version: Type.Union([
      Type.String({ description: 'Oldest legacy version as "major.minor"' }),
      Type.Null(),
    ]),
    legacy_job_count: Type.Integer({
      description: 'Jobs with an effective legacy version, pinned or inherited',
    }),
    target_dbt_version: Type.String({
      description: 'Migration target release track, currently "latest"',
    }),
  },
  { ref: 'MantleStatusResource' },
)

export type MantleStatusResource = Static<typeof MantleStatusResourceSchema>

export const MantleEligibilitySchema = Type.Object(
  {
    project_id: Type.Integer(),
    eligible: Type.Boolean(),
    blocked_reason: Type.Union([BlockedReasonEnumSchema, Type.Null()]),
    status: Type.Union([MantleStatusResourceSchema, Type.Null()]),
  },
  { ref: 'MantleEligibility' },
)

export type MantleEligibility = Static<typeof MantleEligibilitySchema>

export const MantleEligibilityResponseSchema = Type.Object(
  {
    status: Type.Optional(StatusSchema),
    data: Type.Array(MantleEligibilitySchema),
    extra: Type.Optional(Type.Object({})),
    error_code: Type.Optional(Type.Integer()),
  },
  { ref: 'MantleEligibilityResponse' },
)

export type MantleEligibilityResponse = Static<typeof MantleEligibilityResponseSchema>

export const NotFoundStatusSchema = Type.Object(
  {
    code: Type.Optional(Type.Integer({ default: 404 })),
    is_success: Type.Boolean({ description: 'Whether the request was successful or not' }),
    user_message: Type.String({ description: 'End-user friendly success or error message' }),
    developer_message: Type.String({ description: 'Developer friendly success or error message' }),
  },
  { ref: 'NotFoundStatus' },
)

export type NotFoundStatus = Static<typeof NotFoundStatusSchema>

export const NotFoundSchema = Type.Object(
  {
    data: Type.Optional(Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()])),
    status: NotFoundStatusSchema,
  },
  { ref: 'NotFound' },
)

export type NotFound = Static<typeof NotFoundSchema>

export const OAuthConfigurationResponseSchema = Type.Object(
  {
    id: Type.Integer({ readOnly: true }),
    account_id: Type.Optional(Type.Integer()),
    type: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    extra_data: Type.Optional(EntraExtraDataSchema),
    client_id: Type.Optional(Type.String()),
    authorize_url: Type.Optional(Type.String()),
    token_url: Type.Optional(Type.String()),
    redirect_uri: Type.Optional(Type.String()),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
  },
  { ref: 'OAuthConfigurationResponse' },
)

export type OAuthConfigurationResponse = Static<typeof OAuthConfigurationResponseSchema>

export const OAuthConfigurationEnvelopedSchema = Type.Object(
  { data: OAuthConfigurationResponseSchema, status: ResponseStatusSchema },
  { ref: 'OAuthConfigurationEnveloped' },
)

export type OAuthConfigurationEnveloped = Static<typeof OAuthConfigurationEnvelopedSchema>

export const OAuthConfigurationListEnvelopedSchema = Type.Object(
  {
    data: Type.Array(OAuthConfigurationResponseSchema),
    extra: ExtraSchema,
    status: ResponseStatusSchema,
  },
  { ref: 'OAuthConfigurationListEnveloped' },
)

export type OAuthConfigurationListEnveloped = Static<typeof OAuthConfigurationListEnvelopedSchema>

export const OAuthConfigurationRequestSchema = Type.Object(
  {
    account_id: Type.Integer(),
    type: Type.String({ minLength: 1 }),
    name: Type.Optional(Type.String({ minLength: 1 })),
    extra_data: Type.Optional(EntraExtraDataRequestSchema),
    client_id: Type.Optional(Type.String({ minLength: 1 })),
    client_secret: Type.Optional(Type.String({ minLength: 1, writeOnly: true })),
    authorize_url: Type.Optional(Type.String({ minLength: 1 })),
    token_url: Type.Optional(Type.String({ minLength: 1 })),
    redirect_uri: Type.Optional(Type.String({ minLength: 1 })),
  },
  { ref: 'OAuthConfigurationRequest' },
)

export type OAuthConfigurationRequest = Static<typeof OAuthConfigurationRequestSchema>

export const OptionalLineageIntegrationConfigSchemaSchema = Type.Object(
  {},
  { ref: 'OptionalLineageIntegrationConfigSchema' },
)

export type OptionalLineageIntegrationConfigSchema = Static<
  typeof OptionalLineageIntegrationConfigSchemaSchema
>

export const PaginationSchema = Type.Object(
  { total_count: Type.Integer(), count: Type.Integer() },
  { ref: 'Pagination' },
)

export type Pagination = Static<typeof PaginationSchema>

export const PaginationExtraSchema = Type.Object(
  { pagination: PaginationSchema, filters: FiltersSchema },
  { ref: 'PaginationExtra' },
)

export type PaginationExtra = Static<typeof PaginationExtraSchema>

export const PaginatedWebhooksEventsSchema = Type.Object(
  {
    data: Type.Array(EventSchema),
    status: WebhookResponseStatusSchema,
    extra: PaginationExtraSchema,
  },
  { ref: 'PaginatedWebhooksEvents' },
)

export type PaginatedWebhooksEvents = Static<typeof PaginatedWebhooksEventsSchema>

export const PaginatedWebhooksSubscriptionsSchema = Type.Object(
  {
    data: Type.Array(SubscriptionSchema),
    status: WebhookResponseStatusSchema,
    extra: PaginationExtraSchema,
  },
  { ref: 'PaginatedWebhooksSubscriptions' },
)

export type PaginatedWebhooksSubscriptions = Static<typeof PaginatedWebhooksSubscriptionsSchema>

export const PatchGithubApplicationRequestRequestSchema = Type.Object(
  {
    app_id: Type.Optional(Type.Integer({ description: "The GitHub App's ID" })),
    github_base_url: Type.Optional(
      Type.String({ description: 'The base URL of the GitHub instance' }),
    ),
    install_url: Type.Optional(
      Type.String({ description: 'The URL used to install the GitHub App' }),
    ),
    client_id: Type.Optional(
      Type.String({ description: 'The OAuth client ID for the GitHub App' }),
    ),
    client_secret: Type.Optional(
      Type.String({ description: 'The OAuth client secret for the GitHub App', writeOnly: true }),
    ),
    private_key: Type.Optional(
      Type.String({ description: 'The private key for the GitHub App', writeOnly: true }),
    ),
    private_link_endpoint_id: Type.Optional(
      Type.String({
        description:
          'The PrivateLink endpoint used to reach a GitHub Enterprise Server; null unlinks it',
      }),
    ),
  },
  {
    ref: 'PatchGithubApplicationRequestRequest',
    additionalProperties: false,
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export type PatchGithubApplicationRequestRequest = Static<
  typeof PatchGithubApplicationRequestRequestSchema
>

export const PatchOpSchema = Type.Union(
  [Type.Literal('add'), Type.Literal('remove'), Type.Literal('replace')],
  { ref: 'PatchOp', description: 'An enumeration.' },
)

export type PatchOp = Static<typeof PatchOpSchema>

export const PatchOperationSchema = Type.Object(
  {
    op: PatchOpSchema,
    path: Type.Optional(Type.String({ description: 'The target [sub]attribute of the operation' })),
    value: Type.Optional(Type.Any({ description: 'The value used by the operation' })),
  },
  { ref: 'PatchOperation' },
)

export type PatchOperation = Static<typeof PatchOperationSchema>

export const PatchGroupSCIMRequestRequestSchema = Type.Object(
  {
    Operations: Type.Array(PatchOperationSchema, { description: 'The operations to perform' }),
    schemas: Type.Optional(
      Type.Array(Type.Any(), { default: ['urn:ietf:params:scim:api:messages:2.0:PatchOp'] }),
    ),
  },
  {
    ref: 'PatchGroupSCIMRequestRequest',
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export type PatchGroupSCIMRequestRequest = Static<typeof PatchGroupSCIMRequestRequestSchema>

export const PatchLineageIntegrationRequestSchema = Type.Object(
  {
    name: Type.Optional(LineageIntegrationTypeSchema),
    account_id: Type.Optional(
      Type.Integer({ description: 'The account the integration is associated with' }),
    ),
    project_id: Type.Optional(
      Type.Integer({ description: 'The project the integration is associated with' }),
    ),
    config: Type.Optional(OptionalLineageIntegrationConfigSchemaSchema),
  },
  {
    ref: 'PatchLineageIntegrationRequest',
    additionalProperties: false,
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export type PatchLineageIntegrationRequest = Static<typeof PatchLineageIntegrationRequestSchema>

export const PostGithubApplicationRequestRequestSchema = Type.Object(
  {
    github_base_url: Type.String(),
    app_id: Type.Integer(),
    client_id: Type.String(),
    private_key: Type.String({ writeOnly: true }),
    client_secret: Type.String({ writeOnly: true }),
    install_url: Type.Optional(Type.String()),
    private_link_endpoint_id: Type.Optional(Type.String()),
  },
  {
    ref: 'PostGithubApplicationRequestRequest',
    additionalProperties: false,
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export type PostGithubApplicationRequestRequest = Static<
  typeof PostGithubApplicationRequestRequestSchema
>

export const PostLineageIntegrationRequestSchema = Type.Object(
  {
    name: LineageIntegrationTypeSchema,
    account_id: Type.Integer({ description: 'The account the integration is associated with' }),
    project_id: Type.Optional(
      Type.Integer({ description: 'The project the integration is associated with' }),
    ),
    config: Type.Optional(LineageIntegrationConfigSchemaSchema),
  },
  {
    ref: 'PostLineageIntegrationRequest',
    additionalProperties: false,
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export type PostLineageIntegrationRequest = Static<typeof PostLineageIntegrationRequestSchema>

export const PostLineageIntegrationWatchSelectionRequestSchema = Type.Object(
  {
    to_add: Type.Optional(
      Type.Array(WatchSelectionItemSchema, { description: 'Collections to start watching' }),
    ),
    to_remove: Type.Optional(
      Type.Array(Type.String(), { description: 'Identifiers of collections to stop watching' }),
    ),
  },
  {
    ref: 'PostLineageIntegrationWatchSelectionRequest',
    additionalProperties: false,
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export type PostLineageIntegrationWatchSelectionRequest = Static<
  typeof PostLineageIntegrationWatchSelectionRequestSchema
>

export const PrivateEndpointDetailSchema = Type.Object(
  {
    id: Type.String({ description: 'The unique identifier of the Private Endpoint.' }),
    account_id: Type.Integer({ description: 'The ID of the account' }),
    state: Type.Integer({ description: 'The soft-deletion state of the private endpoint record' }),
    name: Type.Optional(Type.String({ description: 'The name of the Private Endpoint.' })),
    type: Type.Optional(Type.String({ description: 'The type of the Private Endpoint.' })),
    private_link_endpoint: Type.Optional(
      Type.String({
        description: 'The PrivateLink endpoint (DNS entry that lives in the dbt Cloud VPC.',
      }),
    ),
    cidr_range: Type.Optional(
      Type.String({ description: 'The CIDR range associated with the Private Endpoint.' }),
    ),
    egress_cidr: Type.Optional(
      Type.String({
        description:
          'Egress CIDR block associated with the Private Endpoint. Used by the customer to allowlist this PLE in their warehouse.',
      }),
    ),
    endpoint_identifier: Type.Optional(
      Type.String({ description: "The cloud provider's PrivateLink endpoint ID." }),
    ),
    endpoint_state: Type.Optional(
      Type.String({ description: 'The current state of the Private Endpoint.' }),
    ),
    connectivity_status: Type.Optional(
      Type.String({ description: 'The connectivity status of the Private Endpoint.' }),
    ),
    connection_count: Type.Optional(
      Type.Integer({
        description: 'The number of active connections using this Private Endpoint.',
        default: 0,
      }),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The timestamp when the Private Endpoint was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The timestamp when the Private Endpoint was last updated.',
    }),
    port: Type.Optional(
      Type.Integer({ description: 'The network port associated with the Private Endpoint.' }),
    ),
    provisioning_status: Type.Optional(
      Type.String({
        description: 'Current provisioning status of the Private Endpoint, when known.',
      }),
    ),
    provisioning_status_message: Type.Optional(
      Type.String({
        description:
          'Customer-facing message describing the current provisioning status, when one is available.',
      }),
    ),
  },
  { ref: 'PrivateEndpointDetail' },
)

export type PrivateEndpointDetail = Static<typeof PrivateEndpointDetailSchema>

export const PrivateEndpointDetailResponseSchema = Type.Object(
  {
    status: Type.Optional(StatusSchema),
    data: PrivateEndpointDetailSchema,
    extra: Type.Optional(Type.Object({})),
    error_code: Type.Optional(Type.Integer()),
  },
  { ref: 'PrivateEndpointDetailResponse' },
)

export type PrivateEndpointDetailResponse = Static<typeof PrivateEndpointDetailResponseSchema>

export const PrivateEndpointListSchema = Type.Object(
  {
    id: Type.String({ description: 'The unique identifier of the Private Endpoint.' }),
    account_id: Type.Integer({ description: 'The ID of the account' }),
    state: Type.Integer({ description: 'The soft-deletion state of the private endpoint record' }),
    name: Type.Optional(Type.String({ description: 'The name of the Private Endpoint.' })),
    type: Type.Optional(Type.String({ description: 'The type of the Private Endpoint.' })),
    private_link_endpoint: Type.Optional(
      Type.String({
        description: 'The PrivateLink endpoint (DNS entry that lives in the dbt Cloud VPC.',
      }),
    ),
    cidr_range: Type.Optional(
      Type.String({ description: 'The CIDR range associated with the Private Endpoint.' }),
    ),
    egress_cidr: Type.Optional(
      Type.String({
        description:
          'Egress CIDR block associated with the Private Endpoint. Used by the customer to allowlist this PLE in their warehouse.',
      }),
    ),
    endpoint_identifier: Type.Optional(
      Type.String({ description: "The cloud provider's PrivateLink endpoint ID." }),
    ),
    endpoint_state: Type.Optional(
      Type.String({ description: 'The current state of the Private Endpoint.' }),
    ),
    connectivity_status: Type.Optional(
      Type.String({ description: 'The connectivity status of the Private Endpoint.' }),
    ),
    connection_count: Type.Optional(
      Type.Integer({
        description: 'The number of active connections using this Private Endpoint.',
        default: 0,
      }),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'The timestamp when the Private Endpoint was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The timestamp when the Private Endpoint was last updated.',
    }),
  },
  { ref: 'PrivateEndpointList' },
)

export type PrivateEndpointList = Static<typeof PrivateEndpointListSchema>

export const PrivateEndpointListResponseSchema = Type.Object(
  {
    status: Type.Optional(StatusSchema),
    data: Type.Array(PrivateEndpointListSchema),
    extra: V3ResponseExtraDataSchema,
    error_code: Type.Optional(Type.Integer()),
  },
  { ref: 'PrivateEndpointListResponse' },
)

export type PrivateEndpointListResponse = Static<typeof PrivateEndpointListResponseSchema>

export const ProfileEnvironmentBindingSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The ID of the environment binding' }),
    name: Type.String({ description: 'The name of the environment binding' }),
    type: Type.String({ description: 'The type of the environment binding' }),
    deployment_type: Type.String({ description: 'The deployment type of the environment binding' }),
  },
  { ref: 'ProfileEnvironmentBinding' },
)

export type ProfileEnvironmentBinding = Static<typeof ProfileEnvironmentBindingSchema>

export const ProfileDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The ID of the profile' }),
    account_id: Type.Integer({ description: 'The ID of the account' }),
    project_id: Type.Integer({ description: 'The ID of the project' }),
    key: Type.String({
      description:
        'Unique name for the profile. The profile key must be unique per project and can only contain letters, numbers, dashes, and underscores. It must begin with a letter and end with a letter or number. It cannot contain consecutive dashes or underscores.',
    }),
    connection_id: Type.Optional(
      Type.Integer({
        description:
          'The ID of the connection. Null for profiles that have not been assigned a connection.',
      }),
    ),
    credentials_id: Type.Optional(
      Type.Integer({
        description:
          'The ID of the credentials. Null for profiles that have not been assigned credentials.',
      }),
    ),
    extended_attributes_id: Type.Optional(
      Type.Integer({ description: 'The ID of the extended attributes' }),
    ),
    primary_bindings: Type.Array(ProfileEnvironmentBindingSchema, {
      description: 'The primary bindings for the profile',
    }),
    catalog_bindings: Type.Optional(
      Type.Array(ProfileEnvironmentBindingSchema, {
        description: 'The catalog bindings for the profile (deprecated)',
        default: [],
      }),
    ),
  },
  { ref: 'ProfileDetail' },
)

export type ProfileDetail = Static<typeof ProfileDetailSchema>

export const ProfileDetailResponseSchema = Type.Object(
  {
    status: Type.Optional(StatusSchema),
    data: ProfileDetailSchema,
    extra: Type.Optional(Type.Object({})),
    error_code: Type.Optional(Type.Integer()),
  },
  { ref: 'ProfileDetailResponse' },
)

export type ProfileDetailResponse = Static<typeof ProfileDetailResponseSchema>

export const ProfileListSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The ID of the profile' }),
    account_id: Type.Integer({ description: 'The ID of the account' }),
    project_id: Type.Integer({ description: 'The ID of the project' }),
    key: Type.String({
      description:
        'Unique name for the profile. The profile key must be unique per project and can only contain letters, numbers, dashes, and underscores. It must begin with a letter and end with a letter or number. It cannot contain consecutive dashes or underscores.',
    }),
    connection_id: Type.Optional(
      Type.Integer({
        description:
          'The ID of the connection. Null for profiles that have not been assigned a connection.',
      }),
    ),
    credentials_id: Type.Optional(
      Type.Integer({
        description:
          'The ID of the credentials. Null for profiles that have not been assigned credentials.',
      }),
    ),
    extended_attributes_id: Type.Optional(
      Type.Integer({ description: 'The ID of the extended attributes' }),
    ),
    primary_bindings: Type.Array(ProfileEnvironmentBindingSchema, {
      description: 'The primary bindings for the profile',
    }),
    catalog_bindings: Type.Optional(
      Type.Array(ProfileEnvironmentBindingSchema, {
        description: 'The catalog bindings for the profile (deprecated)',
        default: [],
      }),
    ),
  },
  { ref: 'ProfileList' },
)

export type ProfileList = Static<typeof ProfileListSchema>

export const ProfileListResponseSchema = Type.Object(
  {
    status: Type.Optional(StatusSchema),
    data: ProfileListSchema,
    extra: Type.Optional(Type.Object({})),
    error_code: Type.Optional(Type.Integer()),
  },
  { ref: 'ProfileListResponse' },
)

export type ProfileListResponse = Static<typeof ProfileListResponseSchema>

export const RemoteBackendEnumSchema = Type.Union(
  [
    Type.Literal('ado'),
    Type.Literal('github'),
    Type.Literal('managed'),
    Type.Literal('gitlab'),
    Type.Literal('manual_config'),
  ],
  {
    ref: 'RemoteBackendEnum',
    description:
      '* `ado` - ado\n* `github` - github\n* `managed` - managed\n* `gitlab` - gitlab\n* `manual_config` - manual_config',
  },
)

export type RemoteBackendEnum = Static<typeof RemoteBackendEnumSchema>

export const RepositoryV3Schema = Type.Object(
  {
    account_id: Type.Integer({ description: 'The account the repo is associated with' }),
    project_id: Type.Optional(
      Type.Integer({ description: 'The project the repo is associated with' }),
    ),
    full_name: Type.Optional(
      Type.String({
        description:
          "(Deprecated) The name of the repo. The returned value is computed from the remote URL, for example 'your_org/your_repo_name' for 'git://github.com/your_org/your_repo_name.git'.",
      }),
    ),
    remote_backend: Type.Optional(RemoteBackendEnumSchema),
    git_clone_strategy: Type.Optional(GitCloneStrategyEnumSchema),
    deploy_key_id: Type.Optional(Type.Integer()),
    repository_credentials_id: Type.Optional(Type.Integer()),
    github_installation_id: Type.Optional(Type.Integer()),
    github_webhook_id: Type.Optional(Type.Integer()),
    state: Type.Integer({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
    private_link_endpoint_id: Type.Optional(Type.String()),
    git_provider_id: Type.Optional(Type.Integer()),
  },
  { ref: 'RepositoryV3' },
)

export type RepositoryV3 = Static<typeof RepositoryV3Schema>

export const ProjectResponseSchema = Type.Object(
  {
    id: Type.Integer({ readOnly: true }),
    name: Type.Optional(Type.String({ description: 'The name of the project' })),
    account_id: Type.Optional(
      Type.Integer({ description: 'The account the project is associated with' }),
    ),
    description: Type.Optional(Type.String({ description: 'The description of the project' })),
    connection_id: Type.Optional(Type.Integer({ description: 'The active connection' })),
    repository_id: Type.Optional(Type.Integer({ description: 'The active repository' })),
    semantic_layer_config_id: Type.Optional(
      Type.Integer({ description: 'The active semantic layer configuration' }),
    ),
    state: Type.Optional(
      Type.Integer({
        description:
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        examples: [1],
        default: 1,
      }),
    ),
    dbt_project_subdirectory: Type.Optional(
      Type.String({
        description: 'The path in the associated repository where a dbt project can be found',
      }),
    ),
    docs_job_id: Type.Optional(Type.Integer({ description: 'The job used for docs generation' })),
    freshness_job_id: Type.Optional(
      Type.Integer({ description: 'The job used for source freshness generation' }),
    ),
    type: Type.Optional(
      Type.Intersect([Type24eEnumSchema], {
        default: 0,
        description: 'The type of the project\n\n* `0` - DEFAULT\n* `1` - HYBRID',
      }),
    ),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
    connection: BaseConnectionV3Schema,
    environments: Type.Array(EnvironmentV3Schema, { readOnly: true }),
    repository: RepositoryV3Schema,
    group_permissions: Type.Array(GroupPermissionSchema, { readOnly: true }),
    docs_job: JobDefinitionV2Schema,
    freshness_job: JobDefinitionV2Schema,
    fusion_readiness: Type.Any({ readOnly: true }),
    default_version: Type.String({
      description:
        'The default dbt version for new environments in this project. Only populated when the project is fetched directly; null when the project is included as a nested object on another resource.',
      readOnly: true,
    }),
  },
  { ref: 'ProjectResponse' },
)

export type ProjectResponse = Static<typeof ProjectResponseSchema>

export const ProjectEnvelopedSchema = Type.Object(
  { data: ProjectResponseSchema, status: ResponseStatusSchema },
  { ref: 'ProjectEnveloped' },
)

export type ProjectEnveloped = Static<typeof ProjectEnvelopedSchema>

export const ProjectListEnvelopedSchema = Type.Object(
  { data: Type.Array(ProjectResponseSchema), extra: ExtraSchema, status: ResponseStatusSchema },
  { ref: 'ProjectListEnveloped' },
)

export type ProjectListEnveloped = Static<typeof ProjectListEnvelopedSchema>

export const ProjectRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1, description: 'The name of the project' }),
    account_id: Type.Integer({ description: 'The account the project is associated with' }),
    description: Type.Optional(
      Type.String({ minLength: 1, description: 'The description of the project' }),
    ),
    connection_id: Type.Optional(Type.Integer({ description: 'The active connection' })),
    repository_id: Type.Optional(Type.Integer({ description: 'The active repository' })),
    semantic_layer_config_id: Type.Optional(
      Type.Integer({ description: 'The active semantic layer configuration' }),
    ),
    state: Type.Integer({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
    dbt_project_subdirectory: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'The path in the associated repository where a dbt project can be found',
      }),
    ),
    docs_job_id: Type.Optional(Type.Integer({ description: 'The job used for docs generation' })),
    freshness_job_id: Type.Optional(
      Type.Integer({ description: 'The job used for source freshness generation' }),
    ),
    type: Type24eEnumSchema,
  },
  { ref: 'ProjectRequest' },
)

export type ProjectRequest = Static<typeof ProjectRequestSchema>

export const PublicAuditLogResponseSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    account_id: Type.Optional(Type.Integer()),
    source: Type.Optional(Type.String()),
    service: Type.Optional(Type.String()),
    actor: Type.Optional(Type.Any()),
    event_type: Type.Optional(Type.String()),
    event_label: Type.Optional(Type.String()),
    event_context: Type.Optional(Type.Any()),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
  },
  { ref: 'PublicAuditLogResponse' },
)

export type PublicAuditLogResponse = Static<typeof PublicAuditLogResponseSchema>

export const PublicAuditLogListEnvelopedSchema = Type.Object(
  {
    data: Type.Array(PublicAuditLogResponseSchema),
    extra: ExtraSchema,
    status: ResponseStatusSchema,
  },
  { ref: 'PublicAuditLogListEnveloped' },
)

export type PublicAuditLogListEnveloped = Static<typeof PublicAuditLogListEnvelopedSchema>

export const ReplaceUserSCIMRequestRequestSchema = Type.Object(
  {
    schemas: Type.Array(Type.String(), {
      description: 'The user schemas supported by the SCIM provider',
    }),
    externalId: Type.Optional(
      Type.String({
        description: "The external ID of the user (user's scim id)",
        examples: ['12uhdfs0'],
      }),
    ),
    userName: Type.String({
      description: 'The username for the user which is their email address',
    }),
    active: Type.Boolean({ description: 'Whether the user is active' }),
    name: UserNameComponentSchema,
    emails: Type.Array(UserEmailComponentSchema, {
      description: "The user's email addresses",
      examples: [[{ value: 'john.smith@example.com', primary: true }]],
    }),
    'urn:ietf:params:scim:schemas:extension:dbtLabs:2.0:User': Type.Optional(
      CustomAttributesComponentSchema,
    ),
  },
  {
    ref: 'ReplaceUserSCIMRequestRequest',
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export type ReplaceUserSCIMRequestRequest = Static<typeof ReplaceUserSCIMRequestRequestSchema>

export const RepositoryGitlabSchema = Type.Object(
  {
    account_id: Type.Integer(),
    repository_id: Type.Optional(Type.Integer()),
    gitlab_project_id: Type.Integer(),
    state: Type.Integer({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
    project_access_token_id: Type.Optional(Type.Integer()),
    expires_at: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'RepositoryGitlab' },
)

export type RepositoryGitlab = Static<typeof RepositoryGitlabSchema>

export const RepositoryV3ResponseSchema = Type.Object(
  {
    id: Type.Integer({ readOnly: true }),
    account_id: Type.Optional(
      Type.Integer({ description: 'The account the repo is associated with' }),
    ),
    project_id: Type.Optional(
      Type.Integer({ description: 'The project the repo is associated with' }),
    ),
    full_name: Type.Optional(
      Type.String({
        description:
          "(Deprecated) The name of the repo. The returned value is computed from the remote URL, for example 'your_org/your_repo_name' for 'git://github.com/your_org/your_repo_name.git'.",
      }),
    ),
    remote_backend: Type.Optional(RemoteBackendEnumSchema),
    git_clone_strategy: Type.Optional(GitCloneStrategyEnumSchema),
    deploy_key_id: Type.Optional(Type.Integer()),
    repository_credentials_id: Type.Optional(Type.Integer()),
    github_installation_id: Type.Optional(Type.Integer()),
    github_webhook_id: Type.Optional(Type.Integer()),
    state: Type.Optional(
      Type.Integer({
        description:
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        examples: [1],
        default: 1,
      }),
    ),
    private_link_endpoint_id: Type.Optional(Type.String()),
    git_provider_id: Type.Optional(Type.Integer()),
    github_repo: Type.String({ readOnly: true }),
    name: Type.String({ readOnly: true }),
    web_url: Type.String({ readOnly: true }),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
    deploy_key: DeployKeySchema,
    git_provider: Type.Any({ readOnly: true }),
    gitlab: RepositoryGitlabSchema,
    is_private_link_enabled: Type.Optional(
      Type.Boolean({
        description: 'Whether the repository is using a private link endpoint',
        readOnly: true,
        default: false,
      }),
    ),
  },
  { ref: 'RepositoryV3Response' },
)

export type RepositoryV3Response = Static<typeof RepositoryV3ResponseSchema>

export const RepositoryV3EnvelopedSchema = Type.Object(
  { data: RepositoryV3ResponseSchema, status: ResponseStatusSchema },
  { ref: 'RepositoryV3Enveloped' },
)

export type RepositoryV3Enveloped = Static<typeof RepositoryV3EnvelopedSchema>

export const RepositoryV3ListEnvelopedSchema = Type.Object(
  {
    data: Type.Array(RepositoryV3ResponseSchema),
    extra: ExtraSchema,
    status: ResponseStatusSchema,
  },
  { ref: 'RepositoryV3ListEnveloped' },
)

export type RepositoryV3ListEnveloped = Static<typeof RepositoryV3ListEnvelopedSchema>

export const RepositoryV3RequestSchema = Type.Object(
  {
    account_id: Type.Integer({ description: 'The account the repo is associated with' }),
    project_id: Type.Optional(
      Type.Integer({ description: 'The project the repo is associated with' }),
    ),
    full_name: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          "(Deprecated) The name of the repo. The returned value is computed from the remote URL, for example 'your_org/your_repo_name' for 'git://github.com/your_org/your_repo_name.git'.",
      }),
    ),
    remote_backend: Type.Optional(RemoteBackendEnumSchema),
    git_clone_strategy: Type.Optional(GitCloneStrategyEnumSchema),
    deploy_key_id: Type.Optional(Type.Integer()),
    repository_credentials_id: Type.Optional(Type.Integer()),
    github_installation_id: Type.Optional(Type.Integer()),
    github_webhook_id: Type.Optional(Type.Integer()),
    state: Type.Integer({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
    private_link_endpoint_id: Type.Optional(Type.String({ minLength: 1 })),
    git_provider_id: Type.Optional(Type.Integer()),
  },
  { ref: 'RepositoryV3Request' },
)

export type RepositoryV3Request = Static<typeof RepositoryV3RequestSchema>

export const SchemaTypeEnumSchema = Type.Literal('semantic_layer_credentials', {
  ref: 'SchemaTypeEnum',
  description: '* `semantic_layer_credentials` - semantic_layer_credentials',
})

export type SchemaTypeEnum = Static<typeof SchemaTypeEnumSchema>

export const ServiceTokenLiteSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    account_id: Type.Integer(),
    uid: Type.String(),
    name: Type.String(),
  },
  { ref: 'ServiceTokenLite' },
)

export type ServiceTokenLite = Static<typeof ServiceTokenLiteSchema>

export const SemanticLayerCredentialsResponseSchema = Type.Object(
  {
    id: Type.Integer({ readOnly: true }),
    account_id: Type.Optional(
      Type.Integer({ description: 'The account the credentials are associated with' }),
    ),
    project_id: Type.Optional(
      Type.Integer({ description: 'The project the credentials are associated with' }),
    ),
    adapter_version: Type.Optional(AdapterVersionEnumSchema),
    schema_type: Type.Optional(
      Type.Intersect([SchemaTypeEnumSchema], {
        default: 'semantic_layer_credentials',
        description:
          "The adapter schema type. Always is 'semantic_layer_credentials'\n\n* `semantic_layer_credentials` - semantic_layer_credentials",
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The user-facing name to identify these credentials.' }),
    ),
    values: Type.Optional(
      Type.Any({
        description:
          'Key/val pairs of creds values. When returned via API, encrypted values will be excluded.',
      }),
    ),
    state: Type.Optional(
      Type.Integer({
        description:
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        examples: [1],
        default: 1,
      }),
    ),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
    service_tokens: Type.Array(ServiceTokenLiteSchema, { readOnly: true }),
  },
  { ref: 'SemanticLayerCredentialsResponse' },
)

export type SemanticLayerCredentialsResponse = Static<typeof SemanticLayerCredentialsResponseSchema>

export const SemanticLayerCredentialsListEnvelopedSchema = Type.Object(
  {
    data: Type.Array(SemanticLayerCredentialsResponseSchema),
    extra: ExtraSchema,
    status: ResponseStatusSchema,
  },
  { ref: 'SemanticLayerCredentialsListEnveloped' },
)

export type SemanticLayerCredentialsListEnveloped = Static<
  typeof SemanticLayerCredentialsListEnvelopedSchema
>

export const ServiceTokenResponseSchema = Type.Object(
  {
    id: Type.Integer({ readOnly: true }),
    account_id: Type.Optional(Type.Integer()),
    uid: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    token: Type.Optional(Type.String()),
    state: Type.Optional(
      Type.Integer({
        description:
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        examples: [1],
        default: 1,
      }),
    ),
    token_string: Type.String({ readOnly: true }),
    last_used: Type.String({ format: 'date-time', readOnly: true }),
    last_identify: Type.String({ format: 'date-time', readOnly: true }),
    user_id: Type.Optional(Type.Integer()),
    user: Type.Optional(UserSchema),
    type: Type.Optional(Type34eEnumSchema),
    expires_at: Type.Optional(Type.String({ format: 'date-time' })),
    metadata_only: Type.Optional(Type.Boolean({ default: false })),
    webhooks_only: Type.Optional(Type.Boolean({ default: false })),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
    service_token_permissions: Type.Optional(
      Type.Array(ServiceTokenPermissionSchema, { readOnly: true, default: [] }),
    ),
  },
  { ref: 'ServiceTokenResponse' },
)

export type ServiceTokenResponse = Static<typeof ServiceTokenResponseSchema>

export const ServiceTokenListEnvelopedSchema = Type.Object(
  {
    data: Type.Array(ServiceTokenResponseSchema),
    extra: ExtraSchema,
    status: ResponseStatusSchema,
  },
  { ref: 'ServiceTokenListEnveloped' },
)

export type ServiceTokenListEnveloped = Static<typeof ServiceTokenListEnvelopedSchema>

export const ServiceTokenPermissionResponseSchema = Type.Object(
  {
    id: Type.Integer({ readOnly: true }),
    account_id: Type.Optional(Type.Integer()),
    service_token_id: Type.Optional(Type.Integer()),
    project_id: Type.Optional(Type.Integer()),
    all_projects: Type.Optional(Type.Boolean()),
    permission_set: Type.Optional(PermissionSetEnumSchema),
    state: Type.Optional(
      Type.Integer({
        description:
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        examples: [1],
        default: 1,
      }),
    ),
    writable_environment_categories: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
        default: [],
      }),
    ),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
  },
  { ref: 'ServiceTokenPermissionResponse' },
)

export type ServiceTokenPermissionResponse = Static<typeof ServiceTokenPermissionResponseSchema>

export const ServiceTokenPermissionListEnvelopedSchema = Type.Object(
  {
    data: Type.Array(ServiceTokenPermissionResponseSchema),
    extra: ExtraSchema,
    status: ResponseStatusSchema,
  },
  { ref: 'ServiceTokenPermissionListEnveloped' },
)

export type ServiceTokenPermissionListEnveloped = Static<
  typeof ServiceTokenPermissionListEnvelopedSchema
>

export const SubscriptionRequestSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ minLength: 1 })),
    name: Type.String({ minLength: 1, description: 'Webhook name' }),
    description: Type.Optional(Type.String({ minLength: 1, description: 'Webhook description' })),
    event_types: Type.Array(Type.Any(), {
      description: 'Event types that trigger this webhook. Must not be empty.',
    }),
    job_ids: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'Job IDs that trigger this webhook. Leave empty to trigger for all jobs.',
      }),
    ),
    client_url: Type.String({ minLength: 1, description: 'Endpoint where events are sent' }),
    active: Type.Boolean({ description: 'Whether or not this Webhook is currently active' }),
    http_status_code: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'The latest HTTP status code received from the client URL. 0 indicates that the webhook has not been dispatched.',
      }),
    ),
    dispatched_at: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'Timestamp of when the webhook was last dispatched.',
      }),
    ),
    deactivate_reason: Type.Optional(
      Type.String({ minLength: 1, description: 'Reason for deactivation' }),
    ),
    account_id: Type.Optional(Type.Integer()),
    account_identifier: Type.Optional(Type.String({ minLength: 1 })),
  },
  { ref: 'SubscriptionRequest' },
)

export type SubscriptionRequest = Static<typeof SubscriptionRequestSchema>

export const SubscriptionResponseEnvelopeSchema = Type.Object(
  { data: SubscriptionSchema, status: WebhookResponseStatusSchema },
  { ref: 'SubscriptionResponseEnvelope' },
)

export type SubscriptionResponseEnvelope = Static<typeof SubscriptionResponseEnvelopeSchema>

export const TestSubscriptionResponseDataSchema = Type.Object(
  { event_id: Type.String() },
  { ref: 'TestSubscriptionResponseData' },
)

export type TestSubscriptionResponseData = Static<typeof TestSubscriptionResponseDataSchema>

export const TestSubscriptionResponseEnvelopeSchema = Type.Object(
  { data: TestSubscriptionResponseDataSchema, status: WebhookResponseStatusSchema },
  { ref: 'TestSubscriptionResponseEnvelope' },
)

export type TestSubscriptionResponseEnvelope = Static<typeof TestSubscriptionResponseEnvelopeSchema>

export const UpdateAnalyticsCredentialBodyRequestSchema = Type.Object(
  {
    config: Type.Optional(
      Type.Object({}, { description: 'The adapter-specific configuration for the credentials' }),
    ),
    account_id: Type.Optional(Type.Integer({ description: 'Read-only, ignored.' })),
  },
  {
    ref: 'UpdateAnalyticsCredentialBodyRequest',
    additionalProperties: false,
    description: 'New values for analytics credentials.',
  },
)

export type UpdateAnalyticsCredentialBodyRequest = Static<
  typeof UpdateAnalyticsCredentialBodyRequestSchema
>

export const UpdateEnvironmentVariableValuesBodySchema = Type.Object(
  {
    name: Type.String({ description: 'Current name of the environment variable.' }),
    new_name: Type.Optional(
      Type.String({
        description: "New name for the environment variable. Requires 'name' to also be set.",
      }),
    ),
  },
  {
    ref: 'UpdateEnvironmentVariableValuesBody',
    additionalProperties: Type.Union([
      Type.String({
        description:
          'Value keyed by either an existing env var ID (to update) or an environment name (to create a new override). Set a value to empty string or null to delete that variable override.',
      }),
      Type.Null(),
    ]),
    description: 'A variable, keyed by its current `name`, and its new name and values.',
  },
)

export type UpdateEnvironmentVariableValuesBody = Static<
  typeof UpdateEnvironmentVariableValuesBodySchema
>

export const UpdateEnvironmentVariablesBulkBodyRequestSchema = Type.Object(
  { env_vars: UpdateEnvironmentVariableValuesBodySchema },
  {
    ref: 'UpdateEnvironmentVariablesBulkBodyRequest',
    additionalProperties: false,
    description: 'The environment variable to update.',
  },
)

export type UpdateEnvironmentVariablesBulkBodyRequest = Static<
  typeof UpdateEnvironmentVariablesBulkBodyRequestSchema
>

export const UpdateIPRestrictionBodyRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    type: IPRestrictionTypeSchema,
    description: Type.Optional(Type.String()),
    rule_set_enabled: Type.Optional(Type.Boolean()),
    cidrs: Type.Optional(Type.Array(IPRestrictionCidrBodySchema, { default: [] })),
    account_id: Type.Optional(Type.Integer({ description: 'Read-only, ignored.' })),
    ip_restriction_rule_set_id: Type.Optional(Type.Integer({ description: 'Read-only, ignored.' })),
    state: Type.Optional(Type.Integer({ description: 'Read-only, ignored.' })),
    created_by_id: Type.Optional(Type.Integer({ description: 'Read-only, ignored.' })),
    enabled_for_service_tokens: Type.Optional(Type.Boolean({ description: 'Read-only, ignored.' })),
    id: Type.Optional(Type.Integer({ description: 'Read-only, ignored.' })),
  },
  {
    ref: 'UpdateIPRestrictionBodyRequest',
    additionalProperties: false,
    description: 'New values for an IP restriction rule and its CIDR ranges.',
  },
)

export type UpdateIPRestrictionBodyRequest = Static<typeof UpdateIPRestrictionBodyRequestSchema>

export const UpdateProfileBodyRequestSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({
        description:
          'Unique name for the profile. The profile key must be unique per project and can only contain letters, numbers, dashes, and underscores. It must begin with a letter and end with a letter or number. It cannot contain consecutive dashes or underscores.',
      }),
    ),
    connection_id: Type.Optional(
      Type.Integer({
        description:
          "The ID of the connection. Null is only accepted for a profile that has no connection; a profile's connection cannot be removed once set.",
      }),
    ),
    credentials_id: Type.Optional(
      Type.Integer({
        description:
          'The ID of the credentials. Null is only accepted for a profile that has no credentials; credentials cannot be removed once set.',
      }),
    ),
    extended_attributes_id: Type.Optional(
      Type.Integer({ description: 'The ID of the extended attributes. Set to null to unset.' }),
    ),
    id: Type.Optional(Type.Integer({ description: 'Read-only, ignored.' })),
    account_id: Type.Optional(Type.Integer({ description: 'Read-only, ignored.' })),
    project_id: Type.Optional(Type.Integer({ description: 'Read-only, ignored.' })),
  },
  {
    ref: 'UpdateProfileBodyRequest',
    additionalProperties: false,
    description: 'New values for a profile.',
  },
)

export type UpdateProfileBodyRequest = Static<typeof UpdateProfileBodyRequestSchema>

export const UpdateServiceTokenRequestRequestSchema = Type.Object(
  { name: Type.String({ description: 'The name of the service token' }) },
  {
    ref: 'UpdateServiceTokenRequestRequest',
    description: 'Request body for updating a service token name.',
  },
)

export type UpdateServiceTokenRequestRequest = Static<typeof UpdateServiceTokenRequestRequestSchema>

export const UpdateSubscriptionResponseEnvelopeSchema = Type.Object(
  { data: SubscriptionSchema, status: WebhookResponseStatusSchema },
  { ref: 'UpdateSubscriptionResponseEnvelope' },
)

export type UpdateSubscriptionResponseEnvelope = Static<
  typeof UpdateSubscriptionResponseEnvelopeSchema
>

export const UserValueComponentSchema = Type.Object(
  { active: Type.Boolean({ description: 'The active status of the user' }) },
  {
    ref: 'UserValueComponent',
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export type UserValueComponent = Static<typeof UserValueComponentSchema>

export const UserOperationComponentSchema = Type.Object(
  {
    op: PatchOpSchema,
    value: Type.Union([UserValueComponentSchema, Type.String()], {
      description: 'The value to perform the operation on',
    }),
    path: Type.Optional(
      Type.String({ description: 'The path to the value to perform the operation on' }),
    ),
  },
  {
    ref: 'UserOperationComponent',
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export type UserOperationComponent = Static<typeof UserOperationComponentSchema>

export const UpdateUserSCIMRequestRequestSchema = Type.Object(
  {
    schemas: Type.Array(Type.String(), {
      description: 'The user schemas supported by the SCIM provider',
    }),
    Operations: Type.Array(UserOperationComponentSchema, {
      description: 'The operations to perform on the user',
    }),
  },
  {
    ref: 'UpdateUserSCIMRequestRequest',
    description:
      'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
  },
)

export type UpdateUserSCIMRequestRequest = Static<typeof UpdateUserSCIMRequestRequestSchema>

export const UserCredentialsResponseSchema = Type.Object(
  {
    id: Type.Integer({ readOnly: true }),
    account_id: Type.Optional(
      Type.Integer({ description: 'The account the user credentials are associated with' }),
    ),
    user_id: Type.Optional(
      Type.Integer({ description: 'The user the user credentials are associated with' }),
    ),
    project_id: Type.Optional(
      Type.Integer({ description: 'The project the user credentials are associated with' }),
    ),
    credentials_id: Type.Optional(
      Type.Integer({ description: 'The credentials the user is associated with' }),
    ),
    state: Type.Optional(
      Type.Integer({
        description:
          'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
        examples: [1],
        default: 1,
      }),
    ),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    updated_at: Type.String({ format: 'date-time', readOnly: true }),
    credentials: PostgresCredentialsSchema,
    project: ProjectSchema,
  },
  { ref: 'UserCredentialsResponse' },
)

export type UserCredentialsResponse = Static<typeof UserCredentialsResponseSchema>

export const UserCredentialsEnvelopedSchema = Type.Object(
  { data: UserCredentialsResponseSchema, status: ResponseStatusSchema },
  { ref: 'UserCredentialsEnveloped' },
)

export type UserCredentialsEnveloped = Static<typeof UserCredentialsEnvelopedSchema>

export const UserCredentialsListEnvelopedSchema = Type.Object(
  {
    data: Type.Array(UserCredentialsResponseSchema),
    extra: ExtraSchema,
    status: ResponseStatusSchema,
  },
  { ref: 'UserCredentialsListEnveloped' },
)

export type UserCredentialsListEnveloped = Static<typeof UserCredentialsListEnvelopedSchema>

export const UserCredentialsRequestSchema = Type.Object(
  {
    account_id: Type.Integer({
      description: 'The account the user credentials are associated with',
    }),
    user_id: Type.Integer({ description: 'The user the user credentials are associated with' }),
    project_id: Type.Integer({
      description: 'The project the user credentials are associated with',
    }),
    credentials_id: Type.Integer({ description: 'The credentials the user is associated with' }),
    state: Type.Integer({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
  },
  { ref: 'UserCredentialsRequest' },
)

export type UserCredentialsRequest = Static<typeof UserCredentialsRequestSchema>

export const UserLicenseSchema = Type.Object(
  {
    license_type: Type.String({
      description: 'The type of license, e.g. `developer` or `read_only`',
    }),
    state: Type.Integer({
      description:
        'A value of 1 means this entity is active and a value of 2 means this entity is deleted',
      examples: [1],
    }),
  },
  { ref: 'UserLicense' },
)

export type UserLicense = Static<typeof UserLicenseSchema>

export const UserResponseSchema = Type.Object(
  {
    id: Type.Integer({ readOnly: true }),
    first_name: Type.Optional(Type.String()),
    last_name: Type.Optional(Type.String()),
    email: Type.String({ readOnly: true }),
    apitoken_last_used: Type.String({ format: 'date-time', readOnly: true }),
    azure_active_directory_connected: Type.Optional(
      Type.Boolean({ readOnly: true, default: false }),
    ),
    azure_active_directory_token_retrieval_failure: Type.Boolean({ readOnly: true }),
    azure_active_directory_username: Type.String({ readOnly: true }),
    email_connected: Type.Optional(Type.Boolean({ readOnly: true, default: false })),
    email_verified: Type.Optional(Type.Boolean({ readOnly: true, default: false })),
    enterprise_connected: Type.Optional(Type.Boolean({ readOnly: true, default: false })),
    enterprise_authentication_method: Type.String({ readOnly: true }),
    github_connected: Type.Optional(Type.Boolean({ readOnly: true, default: false })),
    github_username: Type.String({ readOnly: true }),
    gitlab_connected: Type.Optional(Type.Boolean({ readOnly: true, default: false })),
    gitlab_username: Type.String({ readOnly: true }),
    is_active: Type.Optional(Type.Boolean({ readOnly: true, default: false })),
    is_staff: Type.Optional(Type.Boolean({ readOnly: true, default: false })),
    last_login: Type.String({ format: 'date-time', readOnly: true }),
    show_existing_user_email_verification: Type.Boolean({ readOnly: true }),
    sso_only_user: Type.Boolean({ readOnly: true }),
    github_token_retrieval_failure: Type.Boolean({ readOnly: true }),
    gitlab_token_retrieval_failure: Type.Boolean({ readOnly: true }),
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    permissions: Type.Array(UserLicenseSchema, { readOnly: true }),
    auth_provider_infos: Type.Any({ readOnly: true }),
    licenses: Type.Any({ readOnly: true }),
  },
  { ref: 'UserResponse' },
)

export type UserResponse = Static<typeof UserResponseSchema>

export const UserListEnvelopedSchema = Type.Object(
  { data: Type.Array(UserResponseSchema), extra: ExtraSchema, status: ResponseStatusSchema },
  { ref: 'UserListEnveloped' },
)

export type UserListEnveloped = Static<typeof UserListEnvelopedSchema>

export const SchemasAdaptersLakeComputeConnectionSchemaAuthTypeSchema = Type.Literal('token', {
  ref: 'schemas__adapters__lake_compute__connection_schema__AuthType',
  description: 'An enumeration.',
})

export type SchemasAdaptersLakeComputeConnectionSchemaAuthType = Static<
  typeof SchemasAdaptersLakeComputeConnectionSchemaAuthTypeSchema
>

export const BearerAuthenticationSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'Bearer',
}
